/**
 * A dashboard card for many temperature sensors at once, with their humidity: each one's reading, which way it is going,
 * its last 24 hours and its lowest and highest in them, its thermostat and a low battery, as rows, tiles or a compact grid.
 * A comfort range marks the items outside it, and the header counts them.
 */
import { LitElement, css, html, nothing, svg } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { CARD_VERSION, DEFAULT_SCROLL_INDICATOR, HISTORY_HOURS, MIN_SPAN, REFETCH_MS } from "./const";
import "./editor";
import { ScrollFade, fadeStyles, scrollIndicator, validScrollIndicator } from "./fade";
import type { HomeAssistant } from "./hass";
import { gridMinRows, heightCardSize, heightStyle, validHeight } from "./height";
import {
    batteryLow,
    cardDefaults,
    curveBounds,
    extremes,
    groupsOf,
    itemsFromAreas,
    itemsOf,
    outside,
    points,
    readingAt,
    temperatureSpan,
    seriesFromHistory,
    seriesFromStatistics,
    sensorsByUnit,
    trendOf,
} from "./items";
import type { HistoryRow, Item, Series, StatisticRow } from "./items";
import { browserLanguage, translate } from "./localize/localize";
import { drawnScale, fillLimit, filledHeight, filledStyle, spareRoom, validRowStep } from "./rows";
import type { ClimateOverviewCardConfig, Layout } from "./types";

console.info(
    `%c  CLIMATE-OVERVIEW-CARD \n%c  ${CARD_VERSION}    `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray",
);

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

const registry = window as unknown as { customCards?: CardRegistration[] };
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
    type: "climate-overview-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/climate-overview-card",
    preview: true,
});

const HOUR_MS = 3_600_000;

const LAYOUTS: Layout[] = ["rows", "tiles", "compact"];

/**
 * A held card's least height by layout: its header and the gap under it, its tallest item at the narrowest, and its padding
 * and border. Measured live: the header 26 px and the gap 8, a row 47 px, a compact item 54, the padding 22 and the border
 * 2. A tile is 106 px with its readings and curve alone, and each line over them adds 16: the name, the lowest and highest,
 * and the thermostat. The humidity has a line of its own in tiles and chips, so their height is the same at any width.
 */
const HEADER_PX = 34;
const ITEM_PX: Record<Layout, number> = { rows: 47, tiles: 106, compact: 54 };
const TILE_LINE_PX = 16;
const FRAME_PX = 24;
/** The gap between a tile's temperature and each of its details on one line, and the room it must have left over. */
const INLINE_GAP_PX = 12;
const INLINE_SPARE_PX = 24;
/** A tile's curve at least this tall shows its scale at its top and bottom. */
const SCALE_MIN_PX = 64;

/** The curves' boxes, in the SVG's own units. */
const ROW_CURVE = { width: 100, height: 26 };
const TILE_CURVE = { width: 100, height: 32 };

/** A humidity's curve keeps between 0 and 100 %, however little it changes. */
const HUMIDITY_LIMITS: [number, number] = [0, 100];

/** A name of only spaces is blank, and when every item's is, the tiles have no name line, as when the card's title says it. */
const blank = (name: string) => !name.trim();

const px = (value: string) => parseFloat(value) || 0;

/** The parts the card itself puts in its ha-card, one after another. */
const CARD_PARTS = [".hd", ".list"].map((part) => `:scope > ${part}`).join(", ");

@customElement("climate-overview-card")
export class ClimateOverviewCard extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    /** Set by the dashboard: "grid" in a sections view. */
    @property({ attribute: false }) public layout?: string;
    @state() private config?: ClimateOverviewCardConfig;
    /** Each sensor's last 24 hours, by entity. */
    @state() private series = new Map<string, Series>();
    /** The 5-minute statistics, by entity, for their own minimums and maximums. */
    @state() private statistics = new Map<string, StatisticRow[]>();
    @state() private filled = 0;
    /** The pixels each line of items grows by to fill the card's rows. */
    @state() private share = 0;
    /** The lines of items the share was given to, as the last render drew them. */
    @state() private lines = 0;
    /** Whether a held card's list needs more room than it has, and so scrolls and keeps its scrollbar's room. */
    @state() private scrolls = false;
    /** Whether every tile has room for its details on the line of its temperature, which leaves its curve more room. */
    @state() private inline = false;
    private fetchedFor = "";
    /** The sensors the last render wanted history for, so a card whose history is fetched doesn't draw on every change. */
    private wanted?: string;
    private fetchedAt = 0;
    private fetching = false;
    private timer?: number;
    private frame?: number;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measureSoon());
    private items: Item[] = [];
    private watched: string[] = [];

    constructor() {
        super();
        new ScrollFade(
            this,
            () => (this.heightStyle() ? this.renderRoot.querySelectorAll<HTMLElement>(".list") : []),
            () => scrollIndicator(this.config ?? {}, DEFAULT_SCROLL_INDICATOR),
        );
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("climate-overview-card-editor");
    }

    /** Every area's sensors, so the card shows something from the card picker. */
    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        return { items: hass ? itemsFromAreas(hass) : [] };
    }

    public setConfig(config: ClimateOverviewCardConfig): void {
        const columns = config?.columns;
        if (
            !config ||
            (config.items !== undefined && !Array.isArray(config.items)) ||
            (config.layout !== undefined && !LAYOUTS.includes(config.layout)) ||
            (columns !== undefined && columns !== "auto" && !(Number.isInteger(columns) && columns >= 1 && columns <= 6)) ||
            (config.items ?? []).some(
                (item) => !item || typeof item.temperature !== "string" || !["card", "own", "none", undefined].includes(item.comfort),
            )
        ) {
            throw new Error(translate(browserLanguage(), "common.invalid_configuration"));
        }
        if (!validHeight(config)) throw new Error(translate(browserLanguage(), "common.invalid_height"));
        if (!validRowStep(config)) throw new Error(translate(browserLanguage(), "common.invalid_row_step"));
        if (!validScrollIndicator(config)) throw new Error(translate(browserLanguage(), "common.invalid_scroll_indicator"));
        // The statistics are fetched again only when the sensors change, which willUpdate sees, not on every edit.
        this.config = { ...config };
    }

    public getCardSize(): number {
        return heightCardSize(this.config ?? {}, 1 + Math.min(this.items.length, 8), this.minimumHeight());
    }

    public getGridOptions(): Record<string, unknown> {
        return { columns: 12, min_columns: 6, rows: "auto", min_rows: gridMinRows(this.minimumHeight()) };
    }

    private layoutOf(): Layout {
        return this.config?.layout ?? "rows";
    }

    private minimumHeight(): number {
        const layout = this.layoutOf();
        return FRAME_PX + (this.hasHeader() ? HEADER_PX : 0) + ITEM_PX[layout] + (layout === "tiles" ? this.tileLines() * TILE_LINE_PX : 0);
    }

    /**
     * The lines a tile can have over its readings and curve, from the configuration alone: the name unless every item's is
     * blank, the lowest and highest, and the thermostat where an item has one.
     */
    private tileLines(): number {
        const config = this.config ?? ({} as ClimateOverviewCardConfig);
        const items = config.items ?? [];
        const named = !items.length || items.some((item) => item.name === undefined || !blank(item.name));
        const thermostat = config.thermostat !== false && items.some((item) => item.climate);
        return Number(named) + Number(config.min_max !== false) + Number(thermostat);
    }

    private hasHeader(): boolean {
        const config = this.config ?? ({} as ClimateOverviewCardConfig);
        return this.shownTitle() !== "" || (config.comfort !== false && config.summary !== false);
    }

    /** The title shown: the default when none is set, and none for an empty or blank one, which takes no room. */
    private shownTitle(): string {
        const title = this.config?.title;
        return title === undefined ? this.text("common.title") : blank(title) ? "" : title;
    }

    public connectedCallback(): void {
        super.connectedCallback();
        this.timer = window.setInterval(() => {
            if (Date.now() - this.fetchedAt > REFETCH_MS) this.fetchedFor = "";
            this.requestUpdate();
        }, 60_000);
        // A card moved in edit mode is disconnected and connected again, and its observers start over at the next render.
        this.requestUpdate();
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        window.clearInterval(this.timer);
        this.resizes?.disconnect();
        cancelAnimationFrame(this.frame ?? 0);
    }

    protected shouldUpdate(changed: PropertyValues): boolean {
        if (changed.size > 1 || !changed.has("hass")) return true;
        const old = changed.get("hass") as HomeAssistant | undefined;
        const registries = ["entities", "devices", "areas", "locale", "language"] as const;
        if (!old || !this.hass || registries.some((key) => old[key] !== this.hass![key])) return true;
        return this.watched.some((entity) => old.states[entity] !== this.hass!.states[entity]) || this.wanted !== this.fetchedFor;
    }

    protected willUpdate(): void {
        if (!this.hass || !this.config) return;
        this.items = itemsOf(this.hass, this.config);
        const sensors = this.items.flatMap((item) => [item.entity, item.config.humidity ?? ""]).filter(Boolean);
        this.watched = [...sensors, ...this.items.flatMap((item) => [item.config.climate ?? "", item.batteryEntity ?? ""]).filter(Boolean)];
        const ids = [...new Set(sensors)].join(",");
        this.wanted = ids;
        if (ids !== this.fetchedFor && !this.fetching) void this.fetch(ids);
    }

    /**
     * The last 24 hours of every sensor: the recorder's 5-minute statistics, and the history for a sensor it keeps none of,
     * such as one without a state class.
     */
    private async fetch(ids: string): Promise<void> {
        if (!this.hass) return;
        if (!ids) {
            this.fetchedFor = ids;
            return;
        }
        this.fetching = true;
        const now = Date.now();
        const start = new Date(now - HISTORY_HOURS * HOUR_MS - 5 * 60_000).toISOString();
        const entities = ids.split(",");
        try {
            // Each item's statistics come in the unit it shows its reading in, even where a sensor's unit is set apart from
            // the system's, so sensors in different units are asked for apart, usually in one call.
            const answers = await Promise.all(
                [...sensorsByUnit(this.items)].map(([unit, sensors]) =>
                    this.hass!.callWS<Record<string, StatisticRow[]>>({
                        type: "recorder/statistics_during_period",
                        start_time: start,
                        statistic_ids: sensors,
                        period: "5minute",
                        types: ["mean", "min", "max"],
                        ...(unit ? { units: { temperature: unit } } : {}),
                    }),
                ),
            );
            const rows: Record<string, StatisticRow[]> = Object.assign({}, ...answers);
            const series = new Map(Object.entries(rows).map(([id, list]): [string, Series] => [id, seriesFromStatistics(list)]));
            this.series = series;
            this.statistics = new Map(Object.entries(rows));
            const missing = entities.filter((id) => !series.get(id)?.length);
            if (missing.length) {
                const history = await this.hass.callWS<Record<string, HistoryRow[]>>({
                    type: "history/history_during_period",
                    start_time: start,
                    entity_ids: missing,
                    minimal_response: true,
                    no_attributes: true,
                    significant_changes_only: false,
                });
                const withHistory = new Map(series);
                for (const [id, list] of Object.entries(history)) withHistory.set(id, seriesFromHistory(list));
                this.series = withHistory;
            }
        } catch (error) {
            // Without history the items still show their readings, so the card carries on and tries again later.
            console.warn("climate-overview-card: no history", error);
        } finally {
            this.fetchedFor = ids;
            this.fetchedAt = now;
            this.fetching = false;
        }
    }

    protected updated(): void {
        const card = this.renderRoot.querySelector("ha-card");
        if (card) this.resizes?.observe(card);
        this.measureSoon();
    }

    private measureSoon(): void {
        cancelAnimationFrame(this.frame ?? 0);
        this.frame = requestAnimationFrame(() => this.fillRows());
    }

    /**
     * In a sections view whose rows are left automatic, the card takes the whole rows its content needs, or the half rows
     * with `row_step: half` (each item at its own height being its least), up to the limit of a card that grows up to one.
     * Then every line of items grows by the same amount to fill them, so the room left over never gathers into one gap. A
     * card held to a height grows its lines the same way to fill it, and scrolls when its items need more.
     */
    private fillRows(): void {
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (!card || !card.clientWidth) return;
        const scale = drawnScale(card);
        // A change of the tiles' layout changes their height, so the rows are filled on the next render, after it.
        const inline = this.tilesFitInline(card, scale);
        if (inline !== this.inline) {
            this.inline = inline;
            return;
        }
        const limit = fillLimit(this.config ?? {}, this.layout, this.minimumHeight());
        const held = !limit && Boolean(this.heightStyle());
        if (!limit && !held) {
            if (this.filled) this.filled = 0;
            if (this.share) this.share = 0;
            if (this.scrolls) this.scrolls = false;
            return;
        }
        // Measured at the list's whole width first, without the scrollbar's room, which only a list that still needs more
        // than it has keeps.
        const list = card.querySelector<HTMLElement>(":scope > .list");
        list?.classList.remove("scrolls");
        let content = this.contentHeight(card, scale);
        const height = card.getBoundingClientRect().height / scale;
        const scrolls = held && content > height + 0.5;
        if (scrolls) {
            list?.classList.add("scrolls");
            content = this.contentHeight(card, scale);
        }
        const lines = this.lineCount(card);
        const filled = held ? 0 : filledHeight(content, this.config ?? {}, limit);
        const spare = spareRoom(held ? height : filled, content);
        const share = lines ? spare / lines : 0;
        if (filled !== this.filled) this.filled = filled;
        if (share !== this.share) this.share = share;
        if (lines !== this.lines) this.lines = lines;
        if (scrolls !== this.scrolls) this.scrolls = scrolls;
    }

    /**
     * Whether every tile's temperature and details, laid end to end with their gaps, fit its width with room to spare.
     * The texts are measured as they are, whichever layout is drawn, as their widths are the same in both, so the choice
     * never flips back and forth. All tiles take the same layout, so tiles side by side show their readings alike.
     */
    private tilesFitInline(card: HTMLElement, scale: number): boolean {
        if (this.layoutOf() !== "tiles") return false;
        const tiles = [...card.querySelectorAll<HTMLElement>(".tile")];
        const width = (element: Element) => {
            const range = document.createRange();
            range.selectNodeContents(element);
            return range.getBoundingClientRect().width / scale;
        };
        return (
            tiles.length > 0 &&
            tiles.every((tile) => {
                const head = tile.querySelector<HTMLElement>(".head");
                const v = head?.querySelector(".v");
                if (!head || !v) return false;
                const parts = [v, ...(head.querySelector(".details")?.children ?? [])];
                const need = parts.reduce((sum, part) => sum + width(part), 0) + (parts.length - 1) * INLINE_GAP_PX;
                return need + INLINE_SPARE_PX <= head.clientWidth;
            })
        );
    }

    /** The height the card's parts need, without what the last render gave each line of items. */
    private contentHeight(card: HTMLElement, scale: number): number {
        const style = getComputedStyle(card);
        let content = px(style.borderTopWidth) + px(style.borderBottomWidth) + px(style.paddingTop) + px(style.paddingBottom);
        const parts = [...card.querySelectorAll<HTMLElement>(CARD_PARTS)];
        for (const part of parts) {
            const partStyle = getComputedStyle(part);
            // The list grows to whatever height the card is given, so its own content is what it needs.
            const measured = part.classList.contains("list") ? (part.firstElementChild as HTMLElement | null) : part;
            content += px(partStyle.marginTop) + (measured?.getBoundingClientRect().height ?? 0) / scale + px(partStyle.marginBottom);
        }
        content += Math.max(0, parts.length - 1) * px(style.rowGap);
        // What the last render gave the lines is not content.
        return content - this.share * this.lines;
    }

    /** The lines of items: each row in rows, and each line of the grid in tiles and compact. */
    private lineCount(card: HTMLElement): number {
        const groups = [...card.querySelectorAll<HTMLElement>(".items")];
        if (this.layoutOf() === "rows") return groups.reduce((sum, group) => sum + group.children.length, 0);
        return groups.reduce((sum, group) => sum + new Set([...group.children].map((item) => (item as HTMLElement).offsetTop)).size, 0);
    }

    private heightStyle(): string {
        return heightStyle(this.config ?? {}, this.layout, this.minimumHeight());
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.config || !this.hass) return nothing;
        const layout = this.layoutOf();
        const held = Boolean(this.heightStyle());
        const share = this.share;
        const style = [filledStyle(this.config, this.layout, this.minimumHeight(), this.filled), share ? `--co-line-share: ${share}px` : ""]
            .filter(Boolean)
            .join("; ");
        const header = this.hasHeader();
        const classes = [held && "held", header ? "headed" : "bare", this.inline && "inline"].filter(Boolean).join(" ");
        const now = Date.now();
        return html`<ha-card class=${classes} style=${style}>
            ${header ? this.header() : nothing}
            <div class="list ${held && this.scrolls ? "scrolls" : ""}">
                <div class="list-body">
                    ${
                        this.items.length
                            ? groupsOf(this.items).map(
                                  (group) =>
                                      html`<div class="grp">
                                          ${group.name ? html`<div class="group" title=${group.name}>${group.name}</div>` : nothing}
                                          <div class="items ${layout}" style=${this.columnsStyle(layout)}>
                                              ${repeat(
                                                  group.items,
                                                  (item) => item.entity,
                                                  (item) => this.item(item, layout, now),
                                              )}
                                          </div>
                                      </div>`,
                              )
                            : html`<div class="empty">${this.text("common.no_items")}</div>`
                    }
                </div>
            </div>
            <div class="marker" hidden></div>
            <div class="tip" role="tooltip" hidden></div>
        </ha-card>`;
    }

    private columnsStyle(layout: Layout): string {
        const columns = this.config!.columns;
        if (layout !== "tiles" || columns === undefined || columns === "auto") return "";
        return `grid-template-columns: repeat(${columns}, minmax(0, 1fr))`;
    }

    private header(): TemplateResult {
        const config = this.config!;
        const title = this.shownTitle();
        const count = this.items.filter(outside).length;
        const summary =
            config.comfort !== false && config.summary !== false
                ? count
                    ? this.format(
                          this.text(
                              `common.summary_outside_${new Intl.PluralRules(this.language()).select(count) === "one" ? "one" : "other"}`,
                          ),
                          {
                              count,
                          },
                      )
                    : this.text("common.summary_ok")
                : "";
        return html`<div class="hd">
            ${title ? html`<div class="hd-title" title=${title}>${title}</div>` : nothing}
            ${summary ? html`<div class="hd-summary ${count ? "bad" : ""}" title=${summary}>${summary}</div>` : nothing}
        </div>`;
    }

    private item(item: Item, layout: Layout, now: number): TemplateResult {
        const config = this.config!;
        const status = item.status;
        const statusClass = status.temperature ?? (status.humidity ? "humid" : "");
        const temperature = this.temperatureHtml(item);
        const humidity =
            item.config.humidity !== undefined
                ? html`<span
                      class="h ${status.humidity ? "off" : ""}"
                      title=${status.humidity ? this.text(`common.${status.humidity}`) : nothing}
                      >${layout === "tiles" ? html`<ha-icon icon="mdi:water-percent"></ha-icon>` : nothing}${
                          item.humidity === null ? "–" : `${this.number(item.humidity, 0)} %`
                      }</span
                  >`
                : nothing;
        const trend = config.trend !== false ? this.trend(item, now) : nothing;
        const name = html`<span class="name"
            ><span class="n" title=${item.name}>${item.name}</span>${batteryLow(config, item) ? this.battery(item) : nothing}</span
        >`;
        const open = () => this.moreInfo(item.entity);
        const label = `${item.name} ${item.temperature === null ? this.text("common.unavailable") : this.temperature(item)}`;
        if (layout === "compact") {
            return html`<button class="item chip ${statusClass}" aria-label=${label} @click=${open}>
                ${name}
                <span class="v">${temperature}${trend}${humidity}</span>
            </button>`;
        }
        const minMax = config.min_max !== false ? this.minMax(item, now) : "";
        const thermostat = config.thermostat !== false ? this.thermostat(item) : undefined;
        if (layout === "tiles") {
            // With every name blank, the tiles have no name line, so a battery warning goes beside the reading.
            const unnamed = this.items.every((each) => blank(each.name));
            const battery = unnamed && batteryLow(config, item) ? this.battery(item) : nothing;
            const details = humidity !== nothing || minMax || thermostat;
            return html`<button class="item tile ${statusClass}" aria-label=${label} @click=${open}>
                ${unnamed ? nothing : name}
                <span class="head">
                    <span class="v">${temperature}${trend}${battery}</span>
                    ${
                        details
                            ? html`<span class="details"
                                  >${humidity}${minMax ? html`<span class="sub">${minMax}</span>` : nothing}${
                                      thermostat ? html`<span class="sub">${thermostat.icon}${thermostat.text}</span>` : nothing
                                  }</span
                              >`
                            : nothing
                    }
                </span>
                ${this.tilePlot(item, now)}
            </button>`;
        }
        const sub = [minMax, thermostat?.text].filter(Boolean).join(" · ");
        return html`<button class="item row ${statusClass}" aria-label=${label} @click=${open}>
            <span class="who">${name}${sub ? html`<span class="sub" title=${sub}>${sub}</span>` : nothing}</span>
            ${this.curve(item, now, ROW_CURVE)}
            <span class="t-cell">${temperature}${trend}</span>
            ${humidity}
        </button>`;
    }

    private battery(item: Item): TemplateResult {
        return html`<ha-icon
            class="battery"
            icon="mdi:battery-alert-variant-outline"
            title=${this.format(this.text("common.battery_low"), { level: Math.round(item.battery!) })}
        ></ha-icon>`;
    }

    /**
     * A tile's curve, and once it has grown tall enough, its scale: the temperature's top and bottom on the left and the
     * humidity's on the right.
     */
    private tilePlot(item: Item, now: number): TemplateResult {
        const scaled = TILE_CURVE.height + this.share >= SCALE_MIN_PX;
        const temperature = scaled
            ? curveBounds(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit))
            : undefined;
        const humidityId = this.config!.humidity_graph !== false ? item.config.humidity : undefined;
        const humidity =
            scaled && humidityId
                ? curveBounds(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, HUMIDITY_LIMITS)
                : undefined;
        const label = (value: number, side: string, digits: number, unit: string) =>
            html`<span class="scale ${side}">${this.number(value, digits)}${unit}</span>`;
        return html`<span class="plot">
            ${this.curve(item, now, TILE_CURVE)}
            ${temperature ? [label(temperature[1], "scale-t top", 1, "°"), label(temperature[0], "scale-t bottom", 1, "°")] : nothing}
            ${humidity ? [label(humidity[1], "scale-h top", 0, " %"), label(humidity[0], "scale-h bottom", 0, " %")] : nothing}
        </span>`;
    }

    private temperature(item: Item): string {
        return `${this.number(item.temperature!, 1)} ${item.unit}`.trim();
    }

    private temperatureHtml(item: Item): TemplateResult {
        const status = item.status.temperature;
        const title = status ? this.text(`common.${status}`) : item.temperature === null ? this.text("common.unavailable") : "";
        if (item.temperature === null) return html`<span class="t" title=${title}>–</span>`;
        return html`<span class="t ${status ?? ""}" title=${title || nothing}
            >${this.number(item.temperature, 1)}<small>${item.unit}</small></span
        >`;
    }

    private trend(item: Item, now: number): TemplateResult | typeof nothing {
        const threshold = cardDefaults(this.config!, item.unit).trendThreshold;
        const trend = trendOf(this.series.get(item.entity) ?? [], now, item.temperature, threshold);
        if (!trend) return nothing;
        const icon = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", flat: "mdi:arrow-right" }[trend];
        return html`<ha-icon class="arrow ${trend}" icon=${icon} title=${this.text(`common.trend_${trend}`)}></ha-icon>`;
    }

    private minMax(item: Item, now: number): string {
        const range = extremes(this.series.get(item.entity) ?? [], this.statistics.get(item.entity), now, item.temperature);
        if (!range) return "";
        return `${this.number(range[0], 1)} – ${this.number(range[1], 1)} ${item.unit}`.trim();
    }

    /** The thermostat's mode and target, its icon lit while it heats or cools. */
    private thermostat(item: Item): { icon: TemplateResult; text: string } | undefined {
        const climate = item.climate;
        if (!climate) return undefined;
        const mode = this.hass!.formatEntityState?.(climate) ?? climate.state;
        const attributes = climate.attributes;
        const number = (value: unknown) => (typeof value === "number" ? this.number(value, 1) : undefined);
        const low = number(attributes.target_temp_low);
        const high = number(attributes.target_temp_high);
        const target = number(attributes.temperature) ?? (low && high ? `${low}–${high}` : undefined);
        const action = String(attributes.hvac_action ?? "");
        const icon = action === "heating" ? "mdi:fire" : action === "cooling" ? "mdi:snowflake" : "mdi:thermostat";
        // A thermostat's targets are in the system's unit, which a sensor's own may differ from.
        const unit = this.hass!.config?.unit_system?.temperature ?? item.unit;
        const text = [mode, climate.state !== "off" && target ? `${target} ${unit}`.trim() : undefined].filter(Boolean).join(" · ");
        return { icon: html`<ha-icon class="thermo ${action}" icon=${icon}></ha-icon>`, text };
    }

    /** The last 24 hours' temperature, and the humidity's behind it, each scaled to its own values. */
    private curve(item: Item, now: number, box: { width: number; height: number }): TemplateResult {
        const line = (list: [number, number][]) => list.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
        const temperature = points(
            this.series.get(item.entity) ?? [],
            now,
            item.temperature,
            temperatureSpan(item.unit),
            box.width,
            box.height,
        );
        const humidity =
            this.config!.humidity_graph !== false && item.config.humidity
                ? points(
                      this.series.get(item.config.humidity) ?? [],
                      now,
                      item.humidity,
                      MIN_SPAN.humidity,
                      box.width,
                      box.height,
                      HUMIDITY_LIMITS,
                  )
                : [];
        return html`<svg
            class="curve"
            viewBox="0 0 ${box.width} ${box.height}"
            preserveAspectRatio="none"
            aria-hidden="true"
            @pointermove=${(event: PointerEvent) => this.tip(event, item, now, box.height)}
            @pointerleave=${this.hideTip}
            @pointercancel=${this.hideTip}
        >
            ${this.grid(now, box)} ${humidity.length ? svg`<polyline class="hum" points=${line(humidity)} />` : nothing}
            ${
                temperature.length
                    ? svg`<polyline class="fill" points="0,${box.height} ${line(temperature)} ${box.width},${box.height}" />
                          <polyline class="temp" points=${line(temperature)} />`
                    : nothing
            }
        </svg>`;
    }

    /** The curve's grid: its quarters across, and down it every six hours of the clock. */
    private grid(now: number, box: { width: number; height: number }): TemplateResult {
        const since = now - HISTORY_HOURS * HOUR_MS;
        const hour = new Date(since);
        hour.setMinutes(0, 0, 0);
        const times: number[] = [];
        for (let time = hour.getTime() + HOUR_MS; time < now; time += HOUR_MS) {
            if (new Date(time).getHours() % 6 === 0) times.push(time);
        }
        return svg`${[0.25, 0.5, 0.75].map((share) => svg`<line class="grid" x1="0" x2=${box.width} y1=${share * box.height} y2=${share * box.height} />`)}
            ${times.map((time) => {
                const x = ((time - since) / (now - since)) * box.width;
                return svg`<line class="grid" x1=${x} x2=${x} y1="0" y2=${box.height} />`;
            })}`;
    }

    /**
     * The popup over a curve: the time under the mouse, the temperature and humidity nearest it, and a line down the curve
     * with a dot on each line. Drawn by hand, not with the redraw of the card, as it follows every movement of the mouse. A
     * finger's tap opens the item instead, as the curve is part of its button.
     */
    private tip(event: PointerEvent, item: Item, now: number, height: number): void {
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        const tip = card?.querySelector<HTMLElement>(":scope > .tip");
        const marker = card?.querySelector<HTMLElement>(":scope > .marker");
        if (!card || !tip || !marker || event.pointerType === "touch") return;
        const curve = event.currentTarget as SVGElement;
        // The lines are drawn inside the curve's border.
        const style = getComputedStyle(curve);
        const outer = curve.getBoundingClientRect();
        const border = (side: string) => px(style.getPropertyValue(`border-${side}-width`));
        const box = {
            left: outer.left + border("left"),
            width: outer.width - border("left") - border("right"),
            top: outer.top + border("top"),
            height: outer.height - border("top") - border("bottom"),
        };
        const since = now - HISTORY_HOURS * HOUR_MS;
        const at = since + Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * (now - since);
        const temperature = readingAt(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit), at, height);
        if (!temperature) return this.hideTip();
        const humidityId = this.config!.humidity_graph !== false ? item.config.humidity : undefined;
        const humidity = humidityId
            ? readingAt(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, at, height, HUMIDITY_LIMITS)
            : undefined;
        // The marker and the popup are placed from inside the card's border.
        const cardBox = card.getBoundingClientRect();
        const left = cardBox.left + card.clientLeft;
        const top = cardBox.top + card.clientTop;
        const x = box.left - left + ((temperature.time - since) / (now - since)) * box.width;
        marker.style.left = `${x}px`;
        marker.style.top = `${box.top - top}px`;
        marker.style.height = `${box.height}px`;
        const dot = (reading: { y: number }, kind: string) =>
            Object.assign(document.createElement("b"), { className: kind, style: `top: ${(reading.y / height) * 100}%` });
        marker.replaceChildren(document.createElement("span"), ...(humidity ? [dot(humidity, "hum")] : []), dot(temperature, "temp"));
        marker.hidden = false;
        const readings = [
            `${this.number(temperature.value, 1)} ${item.unit}`.trim(),
            ...(humidity ? [`${this.number(humidity.value, 0)} %`] : []),
        ].join(" · ");
        tip.replaceChildren(
            ...[this.when(temperature.time, now), readings].map((line) =>
                Object.assign(document.createElement("div"), { textContent: line }),
            ),
        );
        tip.hidden = false;
        const half = tip.offsetWidth / 2;
        tip.style.left = `${Math.min(card.clientWidth - half - 4, Math.max(half + 4, x))}px`;
        tip.style.top = `${box.top - top - 6}px`;
    }

    private readonly hideTip = (): void => {
        for (const part of this.renderRoot.querySelectorAll<HTMLElement>("ha-card > .tip, ha-card > .marker")) part.hidden = true;
    };

    /** A time of the last 24 hours, with its weekday when it was not today. */
    private when(time: number, now: number): string {
        const today = new Date(time).toDateString() === new Date(now).toDateString();
        return new Intl.DateTimeFormat(this.language(), {
            ...(today ? {} : { weekday: "short" }),
            hour: "numeric",
            minute: "2-digit",
        }).format(time);
    }

    private moreInfo(entityId: string): void {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    }

    private language(): string {
        return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
    }

    private text(key: string): string {
        return translate(this.language(), key);
    }

    private format(text: string, values: Record<string, string | number>): string {
        return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
    }

    private number(value: number, digits: number): string {
        return new Intl.NumberFormat(this.language(), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
    }

    static get styles(): CSSResultGroup {
        return [
            fadeStyles,
            css`
                :host {
                    --co-warm: var(--error-color, #db4437);
                    --co-cold: var(--blue-color, #2196f3);
                    --co-humid: var(--warning-color, #ffa600);
                    --co-rise: var(--deep-orange-color, #ff6f22);
                    --co-fall: var(--blue-color, #2196f3);
                    --co-temperature: var(--orange-color, #ff9800);
                    --co-humidity: var(--blue-color, #2196f3);
                    --co-item: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
                    /* What each line of items grows by to fill the card's rows: a row's padding, a tile's curve, a chip's padding. */
                    --co-line-share: 0px;
                }
                ha-card {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 12px 12px 10px;
                    box-sizing: border-box;
                    transition: none;
                    container-type: inline-size;
                }
                ha-card.bare {
                    justify-content: center;
                }
                /* Held, the list scrolls with a thin scrollbar, its room kept so the items don't move when it shows. */
                ha-card.held .list {
                    flex: 1 1 0;
                    min-height: 0;
                    overflow-y: auto;
                    scrollbar-width: thin;
                }
                /* Only a list that needs more room than it has keeps its scrollbar's room, and a little more beside it. */
                ha-card.held .list.scrolls {
                    scrollbar-gutter: stable;
                }
                ha-card.held .list.scrolls .list-body {
                    padding-right: 6px;
                }
                .list-body,
                .grp {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                button {
                    font: inherit;
                    color: inherit;
                    background: none;
                    border: 0;
                    padding: 0;
                    cursor: pointer;
                    text-align: inherit;
                }
                small {
                    color: var(--secondary-text-color);
                    font-weight: 400;
                    margin-left: 2px;
                }
                ha-icon {
                    --mdc-icon-size: 16px;
                    display: inline-flex;
                    flex: none;
                }
                .hd {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: baseline;
                    column-gap: 12px;
                    row-gap: 2px;
                    min-width: 0;
                }
                .hd-title {
                    flex: 1 1 auto;
                    font-size: 16px;
                    font-weight: 600;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .hd-summary {
                    font-size: 12px;
                    color: var(--secondary-text-color);
                    margin-left: auto;
                }
                .hd-summary.bad {
                    color: var(--co-humid);
                }
                /* Held, the header keeps to one line, so the card's height depends on its width alone. */
                ha-card.held .hd {
                    flex-wrap: nowrap;
                }
                ha-card.held .hd-summary {
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .group {
                    font-size: 12px;
                    color: var(--secondary-text-color);
                    margin: 4px 7px -2px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                /* The group's name starts where its items' names do, at their border and padding. */
                .group:has(+ .items.tiles) {
                    margin-inline: 11px;
                }
                .group:has(+ .items.compact) {
                    margin-inline: 9px;
                }
                .empty {
                    color: var(--secondary-text-color);
                    padding: 8px 0;
                }
                .item {
                    box-sizing: border-box;
                    min-width: 0;
                    border: 1px solid transparent;
                }
                /* Outside its comfort range, an item stands out by a 2 px border and a tint of the same colour. The border's
                   second pixel is an outline, so the item's content stays where it is on the others, and is drawn over a
                   tile's curve, which a shadow would go under. */
                .item.warm,
                .item.cold,
                .item.humid {
                    --co-status: var(--co-warm);
                    border-color: var(--co-status);
                    outline: 1px solid var(--co-status);
                    outline-offset: -2px;
                    background: color-mix(in srgb, var(--co-status) 12%, transparent);
                }
                .item.cold {
                    --co-status: var(--co-cold);
                }
                .item.humid {
                    --co-status: var(--co-humid);
                }
                .name {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    min-width: 0;
                }
                .n {
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .battery {
                    color: var(--co-warm);
                }
                .t {
                    font-weight: 500;
                    white-space: nowrap;
                }
                .t.warm {
                    color: var(--co-warm);
                }
                .t.cold {
                    color: var(--co-cold);
                }
                .h {
                    color: var(--secondary-text-color);
                    white-space: nowrap;
                    display: inline-flex;
                    align-items: center;
                }
                .h.off {
                    color: var(--co-humid);
                }
                .arrow {
                    color: var(--secondary-text-color);
                }
                .arrow.up {
                    color: var(--co-rise);
                }
                .arrow.down {
                    color: var(--co-fall);
                }
                .thermo.heating {
                    color: var(--co-rise);
                }
                .thermo.cooling {
                    color: var(--co-fall);
                }
                .sub {
                    font-size: 11px;
                    line-height: 15px;
                    color: var(--secondary-text-color);
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    display: flex;
                    align-items: center;
                    gap: 3px;
                }
                .sub ha-icon {
                    --mdc-icon-size: 13px;
                }
                /* The curve sits on a faint background with a grid, framed on every side in rows and along the top in tiles,
                   whose own border frames the rest. */
                .curve {
                    display: block;
                    overflow: visible;
                    background: color-mix(in srgb, var(--secondary-text-color) 5%, transparent);
                    --co-frame: color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
                }
                .curve .grid {
                    stroke: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    stroke-width: 1;
                }
                .curve polyline,
                .curve line {
                    fill: none;
                    vector-effect: non-scaling-stroke;
                    stroke-linejoin: round;
                }
                .curve .temp {
                    stroke: var(--co-temperature);
                    stroke-width: 2;
                }
                .curve .fill {
                    fill: color-mix(in srgb, var(--co-temperature) 12%, transparent);
                    stroke: none;
                }
                .curve .hum {
                    stroke: color-mix(in srgb, var(--co-humidity) 55%, transparent);
                    stroke-width: 1.5;
                }
                .tip {
                    position: absolute;
                    z-index: 2;
                    transform: translate(-50%, -100%);
                    pointer-events: none;
                    white-space: nowrap;
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 12px;
                    line-height: 1.4;
                    background: var(--card-background-color, #fff);
                    color: var(--primary-text-color);
                    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
                }
                .tip[hidden],
                .marker[hidden] {
                    display: none;
                }
                /* The hovered time's line down the curve and a dot on each of its lines. */
                .marker {
                    position: absolute;
                    z-index: 1;
                    width: 0;
                    pointer-events: none;
                }
                .marker span {
                    position: absolute;
                    inset: 0 auto 0 -0.5px;
                    width: 1px;
                    background: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
                }
                .marker b {
                    position: absolute;
                    left: -3px;
                    width: 6px;
                    height: 6px;
                    margin-top: -3px;
                    border-radius: 50%;
                    background: var(--co-temperature);
                    box-shadow: 0 0 0 2px var(--card-background-color, #fff);
                }
                .marker b.hum {
                    background: var(--co-humidity);
                }

                /* Rows: the name over its details, the curve, the temperature and the humidity. */
                .items.rows {
                    display: flex;
                    flex-direction: column;
                }
                .row {
                    position: relative;
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) 84px 88px 44px;
                    gap: 8px;
                    align-items: center;
                    padding: calc(6px + var(--co-line-share) / 2) 6px;
                    border-radius: 8px;
                }
                /* The divider is drawn over a row's top border, and left out next to an item outside its range, so no line
                   runs into its border. */
                .row + .row::before {
                    content: "";
                    position: absolute;
                    top: -1px;
                    left: 6px;
                    right: 6px;
                    height: 1px;
                    background: var(--divider-color);
                }
                .row:is(.warm, .cold, .humid)::before,
                .row:is(.warm, .cold, .humid) + .row::before {
                    display: none;
                }
                .row:is(.warm, .cold, .humid) + .row:is(.warm, .cold, .humid) {
                    margin-top: 4px;
                }
                .row .name {
                    line-height: 18px;
                }
                /* A card of 380 px and less gives its room to the name. Its padding and border take 26 px. */
                @container (max-width: 354px) {
                    .row {
                        grid-template-columns: minmax(0, 1fr) 52px 80px 38px;
                        gap: 5px;
                    }
                }
                .who {
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                }
                .row .curve {
                    box-sizing: border-box;
                    width: 100%;
                    height: 28px;
                    border: 1px solid var(--co-frame);
                    border-radius: 4px;
                }
                .t-cell {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 2px;
                    font-size: 17px;
                }
                .t-cell small {
                    font-size: 12px;
                }
                .row .h {
                    font-size: 13px;
                    justify-content: flex-end;
                }

                /* Tiles: the name, the readings, the details and the curve along the bottom. */
                .items.tiles {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                    gap: 8px;
                }
                .tile {
                    display: flex;
                    flex-direction: column;
                    padding: 8px 10px 0;
                    border-radius: 12px;
                    background: var(--co-item);
                    border-color: var(--divider-color);
                    overflow: hidden;
                }
                .tile .name {
                    font-size: 12px;
                    line-height: 16px;
                    color: var(--secondary-text-color);
                }
                /* The temperature over its details, each on a line of its own, so the tiles side by side show their readings
                   alike, however wide each temperature is. With room for them all, the details go on the temperature's line,
                   at the tile's right edge. */
                .tile .head,
                .tile .details {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    min-width: 0;
                }
                ha-card.inline .tile .head {
                    flex-direction: row;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                }
                ha-card.inline .tile .details {
                    flex-direction: row;
                    align-items: center;
                    gap: 12px;
                }
                ha-card.inline .tile .sub {
                    margin-top: 0;
                }
                .tile .v {
                    display: flex;
                    align-items: center;
                    column-gap: 6px;
                    margin-top: 2px;
                }
                .tile .t {
                    font-size: 24px;
                    line-height: 30px;
                    letter-spacing: -0.5px;
                }
                .tile .t small {
                    font-size: 13px;
                    letter-spacing: 0;
                }
                /* The humidity has a line of its own, so the chips side by side show their readings alike, however wide each
                   temperature is. */
                .chip .h {
                    flex-basis: 100%;
                }
                .tile .h {
                    font-size: 13px;
                }
                /* An icon's glyph starts where its box does plus the side its drawing leaves empty: 6 of 24 units on
                   mdi:water-percent, 5 on mdi:fire and 2 to 3 on the other thermostat icons, so each is moved back by that
                   to line up with the text. */
                .tile .h ha-icon {
                    margin-left: -4px;
                }
                .tile .sub ha-icon {
                    margin-left: -1px;
                }
                .tile .sub .thermo.heating {
                    margin-left: -3px;
                }
                .tile .arrow {
                    --mdc-icon-size: 18px;
                }
                .tile .sub {
                    margin-top: 1px;
                }
                /* A tile stretched to a taller neighbour's height keeps its curve along its bottom. */
                .tile .plot {
                    position: relative;
                    display: block;
                    width: calc(100% + 20px);
                    margin: auto -10px 0;
                }
                .tile .curve {
                    width: 100%;
                    height: calc(32px + var(--co-line-share));
                    border-top: 1px solid var(--co-frame);
                    box-sizing: content-box;
                }
                /* What comes before the curve keeps clear of it, however far the curve is pushed down. */
                .tile > :has(+ .plot) {
                    margin-bottom: 6px;
                }
                /* The scale sits in the curve's corners, under the mouse's popup and out of the way of its pointer. */
                .scale {
                    position: absolute;
                    pointer-events: none;
                    font-size: 10px;
                    line-height: 12px;
                    padding: 0 8px;
                    opacity: 0.8;
                }
                .scale.scale-t {
                    left: 0;
                    color: var(--co-temperature);
                }
                .scale.scale-h {
                    right: 0;
                    color: var(--co-humidity);
                }
                /* Clear of the tile's rounded corners, 12 px in radius, by a few pixels. */
                .scale.top {
                    top: 4px;
                }
                .scale.bottom {
                    bottom: 4px;
                }

                /* Compact: the name over the readings, as many to a line as fit. */
                .items.compact {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
                    gap: 6px;
                }
                .chip {
                    display: flex;
                    flex-direction: column;
                    padding: calc(5px + var(--co-line-share) / 2) 8px;
                    border-radius: 10px;
                    background: var(--co-item);
                    border-color: var(--divider-color);
                }
                .chip .name {
                    font-size: 11px;
                    line-height: 15px;
                    color: var(--secondary-text-color);
                }
                .chip .v {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    column-gap: 4px;
                    line-height: 22px;
                }
                .chip .t {
                    font-size: 16px;
                }
                .chip .t small {
                    font-size: 11px;
                }
                .chip .h {
                    font-size: 11px;
                }
                .chip .arrow {
                    --mdc-icon-size: 14px;
                }
                .item:focus-visible {
                    outline: 2px solid var(--primary-color);
                    outline-offset: 1px;
                }
            `,
        ];
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "climate-overview-card": ClimateOverviewCard;
    }
}
