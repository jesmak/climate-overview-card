/**
 * A dashboard card for many temperature sensors at once, with their humidity: each one's reading, which way it is going,
 * its last 24 hours and its lowest and highest in them, its thermostat and a low battery, as rows, tiles or a compact grid,
 * or one line that opens the whole card. A comfort range marks the items outside it, and the header counts them.
 */
import { LitElement, html, nothing, svg } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

import { CARD_VERSION, CHART_ROWS, HISTORY_HOURS, LAYOUTS, MIN_SPAN, REFETCH_MS } from "./const";
import "./editor";
import { ScrollFade } from "./fade";
import { numberText, timeText } from "./format";
import type { HomeAssistant } from "./hass";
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
    rangeNow,
    readingAt,
    sensorsByUnit,
    seriesFromHistory,
    seriesFromStatistics,
    temperatureSpan,
    trendOf,
} from "./items";
import type { HistoryRow, Item, Series, StatisticRow } from "./items";
import { heightStyle, removedOptions, rowsHeight, validHeight, validRows, wholeRows } from "./list-size";
import { browserLanguage, translate } from "./localize/localize";
import { idsInfo, markBar, measureLine, placeDialog, problem } from "./look";
import type { LineFit } from "./look";
import { SLACK_PX, blank, chartRowsOf, gridOptions, iconOf, lineShare, minRows, steadyHeight } from "./size";
import { styles } from "./styles";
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

/** Under this width the card has less padding, and its rows put the humidity under the temperature. */
const NARROW_PX = 400;

/** Under this width the header's count is without its words. */
const TIGHT_PX = 300;

/** The gap between a tile's temperature and each of its details on one line, and the room it must have left over. */
const INLINE_GAP_PX = 12;
const INLINE_SPARE_PX = 24;

/** How far the line's popup keeps from the card and from the window's edge, and the least height it is given. */
const POP_GAP_PX = 6;
const POP_EDGE_PX = 8;
const POP_LEAST_PX = 60;

/** The curves' boxes, in the SVG's own units. */
const ROW_CURVE = { width: 100, height: 26 };
const TILE_CURVE = { width: 100, height: 32 };

/** A humidity's curve keeps between 0 and 100 %, however little it changes. */
const HUMIDITY_LIMITS: [number, number] = [0, 100];

/** A thermostat's icon by its mode. It is lit only while the thermostat heats or cools. */
const MODE_ICONS: Record<string, string> = {
    heat: "mdi:fire",
    cool: "mdi:snowflake",
    heat_cool: "mdi:sun-snowflake-variant",
    auto: "mdi:thermostat-auto",
    dry: "mdi:water-percent",
    fan_only: "mdi:fan",
    off: "mdi:power",
};

/** The icon of a sensor that isn't there, as the shared problems have it. */
const MISSING_ICON = "mdi:help-circle-outline";

const px = (value: string) => parseFloat(value) || 0;

/** How much smaller an element is drawn than laid out, as in a dialog's opening scale. 1 when it isn't drawn. */
function drawnScale(element: HTMLElement): number {
    const layout = px(getComputedStyle(element).width) || element.offsetWidth;
    return layout ? element.getBoundingClientRect().width / layout || 1 : 1;
}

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
    @state() private narrow = false;
    @state() private tight = false;
    /** The whole rows the card fills on a sections view's automatic rows, in pixels, or 0. */
    @state() private filled = 0;
    /** The pixels each line of items grows by to fill the card's rows. */
    @state() private share = 0;
    /** The content's height the rows were last filled by. */
    private content = 0;
    /** Whether every tile has room for its details on the line of its temperature. */
    @state() private inline = false;
    /** How the line fits its width, as `measureLine()` measured it. */
    @state() private lineFit: LineFit = { rest: "words", label: true };
    /** The line's popup of the items outside their range: shown by a hover, or pinned by a click or a tap. */
    @state() private pop?: "shown" | "pinned";
    @state() private popAbove = false;
    private fetchedFor = "";
    /** The sensors the last render wanted history for, so a card whose history is fetched doesn't draw on every change. */
    private wanted?: string;
    private fetchedAt = 0;
    private fetching = false;
    private timer?: number;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measure());
    private items: Item[] = [];
    private watched: string[] = [];
    /** The whole card in the line's dialog. */
    private inner?: ClimateOverviewCard;

    constructor() {
        super();
        new ScrollFade(this, () => (this.scrolls() ? this.renderRoot.querySelectorAll<HTMLElement>(".list") : []));
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("climate-overview-card-editor");
    }

    /** Every area's sensors, so the card shows something from the card picker. */
    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        return { items: hass ? itemsFromAreas(hass) : [] };
    }

    public setConfig(config: ClimateOverviewCardConfig): void {
        const fail = (key: string, values: Record<string, string | number> = {}): never => {
            throw new Error(this.format(translate(browserLanguage(), `common.${key}`), values));
        };
        const columns = config?.columns;
        if (
            !config ||
            (config.items != null && !Array.isArray(config.items)) ||
            (columns != null && columns !== "auto" && !(Number.isInteger(columns) && columns >= 1 && columns <= 6)) ||
            (config.items ?? []).some(
                (item) => !item || typeof item.temperature !== "string" || !["card", "own", "none", undefined].includes(item.comfort),
            )
        ) {
            fail("invalid_configuration");
        }
        // YAML reads a title such as 2026 as a number.
        if (config.title != null) config = { ...config, title: String(config.title) };
        const removed = removedOptions(config);
        if (removed.length) fail("removed_options", { options: removed.join(", ") });
        if (config.icon_color != null && typeof config.icon_color !== "boolean") fail("invalid_icon_color");
        if (config.layout != null && !LAYOUTS.includes(config.layout)) fail("invalid_layout");
        if (config.chart_rows != null && !CHART_ROWS.includes(config.chart_rows)) fail("invalid_chart_rows");
        const least = minRows(config);
        if (!validRows(config, least)) fail("invalid_rows", { min: least });
        if (!validHeight(config, least)) fail("invalid_height", { min: rowsHeight(least) });
        // The statistics are fetched again only when the sensors change, which willUpdate sees, not on every edit.
        this.config = { ...config };
    }

    public getCardSize(): number {
        return this.isLine() ? 2 : 1 + Math.min(this.items.length, 8);
    }

    public getGridOptions(): Record<string, unknown> {
        return gridOptions(this.config ?? { type: "" });
    }

    private layoutOf(): Layout {
        return this.config?.layout ?? "rows";
    }

    private isLine(): boolean {
        return this.layoutOf() === "line";
    }

    private heightStyle(): string {
        return this.isLine() ? "" : heightStyle(this.config ?? {}, this.layout);
    }

    /** Whether the list scrolls when it is too long: in a card held to a height, and in the line's dialog. */
    private scrolls(): boolean {
        return this.heightStyle() !== "" || this.hasAttribute("in-dialog");
    }

    /** The title shown: the default when none is set, and none for an empty or blank one. */
    private shownTitle(): string {
        const title = this.config?.title;
        return title == null ? this.text("common.title") : blank(title) ? "" : title;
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
        this.closePop();
        // Off the page a dialog keeps its `open`, and would come back open but not placed.
        this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog")?.close();
        this.stopFollowing();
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
        const sensors = this.items
            .filter((item) => !item.missing)
            .flatMap((item) => [item.entity, item.config.humidity ?? ""])
            .filter(Boolean);
        // A missing sensor is watched too, so it shows as soon as it exists.
        this.watched = [
            ...sensors,
            ...this.items.flatMap((item) => [item.entity, item.config.climate ?? "", item.batteryEntity ?? ""]).filter(Boolean),
        ];
        // The line shows no history. Its dialog's card fetches its own.
        const ids = this.isLine() ? "" : [...new Set(sensors)].join(",");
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
        // An update already queued still runs after the card has left the page, and must not start watching again.
        if (!this.isConnected) return;
        if (this.inner && this.inner.hass !== this.hass) this.inner.hass = this.hass;
        const card = this.renderRoot.querySelector("ha-card");
        if (card) this.resizes?.observe(card, { box: "border-box" });
        this.measure();
    }

    /** Fits the card to its width and its rows. What it finds goes into the state, and the render after it measures again. */
    private measure(): void {
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (!card?.offsetWidth) return;
        const narrow = card.offsetWidth < NARROW_PX;
        const tight = card.offsetWidth < TIGHT_PX;
        if (narrow !== this.narrow || tight !== this.tight) {
            this.narrow = narrow;
            this.tight = tight;
            return;
        }
        if (this.isLine()) {
            const fit = measureLine(this.renderRoot, this.lineFit);
            if (fit.rest !== this.lineFit.rest) this.lineFit = fit;
            this.placePop(card);
            return;
        }
        markBar(this, card.querySelector<HTMLElement>(".look-scroll"));
        this.nameCutTexts(card);
        const scale = drawnScale(card);
        // A change of the tiles' layout changes their height, so the rows are filled on the next render, after it.
        const inline = this.tilesFitInline(card, scale);
        if (inline !== this.inline) {
            this.inline = inline;
            return;
        }
        this.fillRows(card, scale);
    }

    /** A text cut short has the whole of it as its tooltip. */
    private nameCutTexts(card: HTMLElement): void {
        for (const part of card.querySelectorAll<HTMLElement>(".n, .sub > span, .group, .look-title")) {
            const cut = part.scrollWidth > part.clientWidth;
            if (cut) part.title = part.innerText.trim();
            else part.removeAttribute("title");
        }
    }

    /**
     * Following its content in a sections view, the card ends on a whole row, and every line of items grows by the same
     * amount to fill it, so the room left over never gathers into one gap. A card a few pixels over a whole row takes them
     * from its lines instead. Held to a height, it grows its lines the same way, and scrolls when its items need more.
     */
    private fillRows(card: HTMLElement, scale: number): void {
        const list = card.querySelector<HTMLElement>(":scope > .list");
        const held = this.heightStyle() !== "";
        const layout = this.layoutOf() as "rows" | "compact" | "tiles";
        if (!list || (!held && this.layout !== "grid")) {
            if (this.filled) this.filled = 0;
            if (this.share) this.share = 0;
            return;
        }
        const style = getComputedStyle(card);
        const top = card.getBoundingClientRect().top;
        // The list grows to whatever height the card is given, so its content is what counts, however far it is scrolled,
        // less what the last render gave the lines.
        const inside = list.firstElementChild!.getBoundingClientRect();
        const before = (list.getBoundingClientRect().top - top) / scale;
        const lines = this.lineCount(card);
        const measured = before + inside.height / scale + px(style.paddingBottom) + px(style.borderBottomWidth) - this.share * lines;
        const content = steadyHeight(measured, this.content, lines);
        this.content = content;
        let filled = held ? 0 : wholeRows(content - SLACK_PX);
        const fewer = filled - 64;
        if (fewer >= rowsHeight(minRows(this.config!)) && lineShare(fewer - content, lines, layout) < 0) filled = fewer;
        const share = lineShare((held ? px(style.height) : filled) - content, lines, layout);
        if (filled !== this.filled) this.filled = filled;
        if (Math.abs(share - this.share) > SLACK_PX) this.share = share;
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

    /** The lines of items: each row in rows, and each line of the grid in tiles and compact. */
    private lineCount(card: HTMLElement): number {
        const groups = [...card.querySelectorAll<HTMLElement>(".items")];
        if (this.layoutOf() === "rows") return groups.reduce((sum, group) => sum + group.children.length, 0);
        return groups.reduce((sum, group) => sum + new Set([...group.children].map((item) => (item as HTMLElement).offsetTop)).size, 0);
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.config || !this.hass) return nothing;
        if (this.isLine()) return this.line();
        const layout = this.layoutOf();
        const height = this.heightStyle();
        const style = [
            height,
            !height && this.filled ? `min-height: ${this.filled}px` : "",
            this.share ? `--co-line-share: ${this.share}px` : "",
        ]
            .filter(Boolean)
            .join("; ");
        const classes = [this.scrolls() ? "scrolls" : "follows", this.narrow && "narrow", this.inline && "inline"]
            .filter(Boolean)
            .join(" ");
        const now = Date.now();
        return html`<ha-card class=${classes} style=${style}>
            ${this.header()}
            <div class="list look-scroll ${this.items.length ? "" : "empty"}">
                <div class="groups ${layout === "rows" && this.items.length ? this.rowColumns() : ""}">
                    ${
                        this.items.length
                            ? groupsOf(this.items).map(
                                  (group) =>
                                      html`<div class=${group.name ? "panel" : ""}>
                                          ${group.name ? html`<div class="group">${group.name}</div>` : nothing}
                                          <div class="items ${layout}" style=${this.columnsStyle(layout)}>
                                              ${repeat(
                                                  group.items,
                                                  (item) => item.entity,
                                                  (item) => this.item(item, layout, now),
                                              )}
                                          </div>
                                      </div>`,
                              )
                            : problem("setup", this.text("common.no_items"))
                    }
                </div>
            </div>
            <div class="marker" hidden></div>
            <div class="look-tip" role="tooltip" hidden></div>
        </ha-card>`;
    }

    private columnsStyle(layout: Layout): string {
        const columns = this.config!.columns;
        if (layout !== "tiles" || columns == null || columns === "auto") return "";
        return `grid-template-columns: repeat(${columns}, minmax(0, 1fr))`;
    }

    /** How many items are outside their range, in a few words and in full, or nothing when none with a reading is held to one. */
    private summary(): { count: number; short: string; full: string } | undefined {
        if (!this.items.some((item) => item.range && (item.temperature !== null || item.humidity !== null))) return undefined;
        const count = this.items.filter(outside).length;
        if (!count) return { count, short: this.text("common.inside"), full: this.text("common.summary_ok") };
        const form = new Intl.PluralRules(this.language()).select(count) === "one" ? "one" : "other";
        return {
            count,
            short: this.format(this.text("common.outside"), { count }),
            full: this.format(this.text(`common.summary_outside_${form}`), { count }),
        };
    }

    /** The card's icon, in the colour of its state unless the user has turned that off, or nothing for an emptied icon. */
    private disc(summary: { count: number; full: string } | undefined): TemplateResult | typeof nothing {
        const icon = iconOf(this.config!);
        if (!icon) return nothing;
        const coloured = summary && this.config!.icon_color !== false;
        const tone = coloured ? `--look-state: var(${summary.count ? "--co-humid" : "--co-ok"})` : nothing;
        return html`<span class="look-disc" style=${tone} title=${summary?.full ?? nothing}><ha-icon icon=${icon}></ha-icon></span>`;
    }

    /** The icon, the title and the count, or nothing when there is none of them, as with a count alone and no readings. */
    private header(): TemplateResult | typeof nothing {
        const summary = this.summary();
        const counted = summary && this.config!.summary !== false;
        const title = this.shownTitle();
        if (!title && !counted && !iconOf(this.config!)) return nothing;
        return html`<div class="look-header">
            ${this.disc(summary)}
            <span class="look-title">${title}</span>
            ${counted ? this.countPill(summary) : nothing}
        </div>`;
    }

    /** The count of items outside their range. Where the words would leave the title no room, the number or a tick alone. */
    private countPill({ count, short, full }: { count: number; short: string; full: string }): TemplateResult {
        const words = this.tight ? (count ? String(count) : html`<ha-icon icon="mdi:check"></ha-icon>`) : short;
        return html`<span class="pill ${count ? "off" : "ok"}" role="img" title=${full} aria-label=${full}>${words}</span>`;
    }

    // ---- The items ----

    private item(item: Item, layout: Layout, now: number): TemplateResult {
        const status = item.status.temperature ?? (item.status.humidity ? "humid" : "");
        const opens = !item.missing;
        const reading = item.temperature === null ? this.text("common.unavailable") : this.temperature(item);
        const label = `${item.name} ${item.missing ? this.text("common.missing") : reading}`;
        // The clicks are taken by the whole item, so a tooltip on a part of it takes none away. The button under it is for the
        // keyboard, whose click ends up here too.
        return html`<div
            class="item ${this.kindOf(layout)} ${status} ${opens ? "opens" : ""}"
            @pointerleave=${this.hideTip}
            @pointermove=${(event: PointerEvent) => this.tip(event, item, now, layout === "tiles" ? TILE_CURVE.height : ROW_CURVE.height)}
            @click=${(event: Event) => opens && this.openPart(event, item.entity)}
        >
            ${opens ? html`<button class="cover" aria-label=${label}></button>` : html`<span class="cover"></span>`}
            ${layout === "tiles" ? this.tile(item, now) : layout === "compact" ? this.chip(item, now) : this.row(item, now)}
        </div>`;
    }

    private kindOf(layout: Layout): string {
        if (layout === "tiles") return this.config!.graph === false ? "tile plain" : "tile";
        if (layout === "compact") return "chip";
        return "row";
    }

    /** Which columns the rows have, without those of the curve or the humidity where there are none. */
    private rowColumns(): string {
        const dry = this.narrow || !this.hasHumidity();
        return ["rows", this.config!.graph === false && "plain", dry && "dry"].filter(Boolean).join(" ");
    }

    private hasHumidity(): boolean {
        return this.items.some((item) => item.config.humidity);
    }

    private name(item: Item): TemplateResult {
        const battery = batteryLow(this.config!, item) ? this.battery(item) : nothing;
        return html`<span class="name"><span class="n">${item.name}</span>${battery}</span>`;
    }

    private row(item: Item, now: number): TemplateResult {
        const trend = this.trend(item, now);
        // A row without an arrow keeps its place, so the temperatures stay under each other.
        const arrow = trend === nothing && this.config!.trend !== false ? html`<span class="no-arrow"></span>` : trend;
        const temperature = html`<span class="t-cell">${this.temperatureHtml(item)}${arrow}</span>`;
        const humidity = this.humidity(item);
        return html`<span class="who">${this.name(item)}${this.detail(item, now)}</span>
            ${this.config!.graph === false ? nothing : html`<span class="look-plot">${this.curve(item, now, ROW_CURVE)}</span>`}
            ${
                this.narrow
                    ? html`<span class="stack">${temperature}${humidity}</span>`
                    : html`${temperature}${this.hasHumidity() ? html`<span class="h-cell">${humidity}</span>` : nothing}`
            }`;
    }

    /** The line under a row's name: the day's lowest and highest and the thermostat, or that the sensor is missing. */
    private detail(item: Item, now: number): TemplateResult | typeof nothing {
        if (item.missing) return this.missing(item);
        const minMax = this.minMax(item, now);
        const thermostat = this.thermostat(item);
        if (!minMax && thermostat === nothing) return nothing;
        return html`<span class="sub"
            >${minMax ? html`<span>${minMax}</span>` : nothing}${minMax && thermostat !== nothing ? html`<span>·</span>` : nothing}${thermostat}</span
        >`;
    }

    private tile(item: Item, now: number): TemplateResult {
        // With every name blank, the tiles have no name line, so a battery warning goes beside the reading.
        const unnamed = this.items.every((each) => blank(each.name));
        const battery = unnamed && batteryLow(this.config!, item) ? this.battery(item) : nothing;
        const minMax = this.minMax(item, now);
        const thermostat = this.thermostat(item);
        return html`${unnamed ? nothing : this.name(item)}
            <span class="head">
                <span class="v">${this.temperatureHtml(item)}${this.trend(item, now)}${battery}</span>
                <span class="details"
                    >${
                        item.missing
                            ? this.missing(item)
                            : html`${this.humidity(item, true)}${minMax ? html`<span class="sub"><span>${minMax}</span></span>` : nothing}${
                                  thermostat === nothing ? nothing : html`<span class="sub">${thermostat}</span>`
                              }`
                    }</span
                >
            </span>
            ${this.config!.graph === false ? nothing : this.tilePlot(item, now)}`;
    }

    private chip(item: Item, now: number): TemplateResult {
        return html`${this.name(item)}
            <span class="v">${this.temperatureHtml(item)}${this.trend(item, now)}</span>
            ${item.missing ? this.missing(item) : this.humidity(item)}`;
    }

    /** What a missing sensor has in place of its details, with the sensor's ID in a popup. */
    private missing(item: Item): TemplateResult {
        return html`<span class="sub"><span>${this.text("common.missing")}</span>${idsInfo([item.entity])}</span>`;
    }

    /** The humidity, which opens its own sensor, as the rest of the item opens the temperature's. */
    private humidity(item: Item, icon = false): TemplateResult | typeof nothing {
        const entity = item.config.humidity;
        if (!entity || item.missing) return nothing;
        const status = item.status.humidity;
        const title = status ? this.text(`common.${status}`) : this.text("common.humidity");
        const text = item.humidity === null ? "–" : `${this.number(item.humidity, 0)} %`;
        return html`<button
            class="part h ${status ? "off" : ""}"
            title=${title}
            aria-label="${item.name} ${this.text("common.humidity")} ${text}"
            @click=${(event: Event) => this.openPart(event, entity)}
        >
            ${icon ? html`<ha-icon icon="mdi:water-percent"></ha-icon>` : nothing}${text}
        </button>`;
    }

    /** The thermostat's mode as an icon, lit while it heats or cools, and its target. It opens the thermostat. */
    private thermostat(item: Item): TemplateResult | typeof nothing {
        const climate = item.climate;
        if (!climate || this.config!.thermostat === false) return nothing;
        const mode = this.hass!.formatEntityState?.(climate) ?? climate.state;
        const attributes = climate.attributes;
        const number = (value: unknown) => (typeof value === "number" ? this.number(value, 1) : undefined);
        const low = number(attributes.target_temp_low);
        const high = number(attributes.target_temp_high);
        const target =
            climate.state === "off" ? undefined : (number(attributes.temperature) ?? (low && high ? `${low}–${high}` : undefined));
        const action = String(attributes.hvac_action ?? "");
        const lit = action === "heating" || action === "cooling" ? action : "";
        // Its targets are in the system's unit, which a sensor's own may differ from.
        const unit = this.hass!.config?.unit_system?.temperature ?? item.unit;
        const full = [mode, target ? `${target} ${unit}`.trim() : ""].filter(Boolean).join(" · ");
        return html`<button
            class="part thermo"
            title=${full}
            aria-label="${item.name} ${full}"
            @click=${(event: Event) => this.openPart(event, climate.entity_id)}
        >
            <ha-icon class=${lit} icon=${MODE_ICONS[climate.state] ?? "mdi:thermostat"}></ha-icon>${target ? `${target}°` : mode}
        </button>`;
    }

    private openPart(event: Event, entityId: string): void {
        event.stopPropagation();
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    }

    private battery(item: Item): TemplateResult {
        return html`<ha-icon
            class="battery"
            icon="mdi:battery-alert-variant-outline"
            title=${this.format(this.text("common.battery_low"), { level: Math.round(item.battery!) })}
        ></ha-icon>`;
    }

    /** A tile's curve, with its scale from one row of height up: the temperature's on the left and the humidity's on the right. */
    private tilePlot(item: Item, now: number): TemplateResult {
        const scaled = chartRowsOf(this.config!) >= 1;
        const temperature = scaled
            ? curveBounds(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit))
            : undefined;
        const humidityId = this.config!.humidity_graph !== false ? item.config.humidity : undefined;
        const humidity =
            scaled && humidityId
                ? curveBounds(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, HUMIDITY_LIMITS)
                : undefined;
        const plate = (value: number, side: string, digits: number, unit: string) =>
            html`<span class="look-plate ${side}">${this.number(value, digits)}${unit}</span>`;
        return html`<span class="plot rows-${String(chartRowsOf(this.config!)).replace(".", "-")}">
            ${this.curve(item, now, TILE_CURVE)}
            ${temperature ? [plate(temperature[1], "left top", 1, "°"), plate(temperature[0], "left bottom", 1, "°")] : nothing}
            ${humidity ? [plate(humidity[1], "right top", 0, " %"), plate(humidity[0], "right bottom", 0, " %")] : nothing}
        </span>`;
    }

    private temperature(item: Item): string {
        return `${this.number(item.temperature!, 1)} ${item.unit}`.trim();
    }

    private temperatureHtml(item: Item): TemplateResult {
        if (item.temperature === null) return html`<span class="t" title=${this.text("common.unavailable")}>–</span>`;
        const status = item.status.temperature;
        return html`<span class="t ${status ?? ""}" title=${status ? this.text(`common.${status}`) : nothing}
            >${this.number(item.temperature, 1)}<small>${item.unit}</small></span
        >`;
    }

    private trend(item: Item, now: number): TemplateResult | typeof nothing {
        if (this.config!.trend === false) return nothing;
        const threshold = cardDefaults(this.config!, item.unit).trendThreshold;
        const trend = trendOf(this.series.get(item.entity) ?? [], now, item.temperature, threshold);
        if (!trend) return nothing;
        const icon = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", flat: "mdi:arrow-right" }[trend];
        return html`<ha-icon class="arrow ${trend}" icon=${icon} title=${this.text(`common.trend_${trend}`)}></ha-icon>`;
    }

    private minMax(item: Item, now: number): string {
        if (this.config!.min_max === false) return "";
        const range = extremes(this.series.get(item.entity) ?? [], this.statistics.get(item.entity), now, item.temperature);
        if (!range) return "";
        return `${this.number(range[0], 1)} – ${this.number(range[1], 1)} ${item.unit}`.trim();
    }

    // ---- The line ----

    /**
     * One row: the title, and the items outside their range or without a sensor by name and reading, as counts where the names
     * don't fit, with a popup that says what is wrong with each. With none of them, the range the readings are in. The rest
     * of the line opens the whole card.
     */
    private line(): TemplateResult {
        if (!this.items.length) {
            return html`<ha-card class="line">
                <div class="look-line look-line-inset">${problem("setup", this.text("common.no_items"), { beside: true })}</div>
            </ha-card>`;
        }
        const summary = this.summary();
        const off = this.items.filter((item) => item.missing || outside(item));
        const now = rangeNow(this.items);
        const readings = now
            ? `${[...new Set([now.low, now.high].map((value) => this.number(value, 1)))].join(" – ")} ${now.unit}`.trim()
            : "";
        const title = this.shownTitle() || (summary?.count ? summary.short : summary?.full) || this.text("common.title");
        const label = [title, summary?.full, off.length ? off.map((item) => item.name).join(", ") : readings].filter(Boolean).join(", ");
        return html`<ha-card class="line">
            <div
                class="look-line look-line-inset look-fit-${this.lineFit.rest}"
                role="button"
                tabindex="0"
                aria-haspopup="dialog"
                aria-label=${label}
                @click=${this.openDialog}
                @keydown=${this.lineKey}
            >
                ${this.disc(summary)}
                <span class="look-line-main">${title}</span>
                <span class="look-line-rest">
                    ${
                        off.length
                            ? [this.offRest("long", this.offWords(off)), this.offRest("short", this.offCounts(off))]
                            : html`<span class="look-rest-long">${readings}</span>`
                    }
                </span>
            </div>
            ${off.length ? this.popBox(off) : nothing}
            <dialog class="look-dialog" aria-label=${title} @close=${this.dialogClosed} @click=${this.dialogClick}></dialog>
        </ha-card>`;
    }

    /** One wording of the items something is wrong with. A hover shows their popup and a click or a tap pins it. */
    private offRest(wording: "long" | "short", content: TemplateResult[]): TemplateResult {
        return html`<span
            class="look-rest-${wording} ${this.pop === "pinned" ? "open" : ""}"
            @pointerenter=${(event: PointerEvent) => event.pointerType !== "touch" && !this.pop && (this.pop = "shown")}
            @pointerleave=${() => this.pop === "shown" && (this.pop = undefined)}
            @click=${this.popClick}
            >${content}</span
        >`;
    }

    private offWords(off: Item[]): TemplateResult[] {
        return off.map((item, index) => {
            const { temperature } = item.status;
            if (item.missing) return html`${index ? " · " : ""}${item.name} <span>–</span>`;
            const value = temperature ? `${this.number(item.temperature!, 1)}°` : `${this.number(item.humidity!, 0)} %`;
            return html`${index ? " · " : ""}${item.name} <span class=${temperature ?? "humid"}>${value}</span>`;
        });
    }

    private offCounts(off: Item[]): TemplateResult[] {
        const kinds = [
            { kind: "cold", icon: "mdi:snowflake", count: off.filter((item) => item.status.temperature === "cold").length },
            { kind: "warm", icon: "mdi:fire", count: off.filter((item) => item.status.temperature === "warm").length },
            { kind: "humid", icon: "mdi:water-percent", count: off.filter((item) => outside(item) && !item.status.temperature).length },
            { kind: "", icon: MISSING_ICON, count: off.filter((item) => item.missing).length },
        ];
        return kinds
            .filter(({ count }) => count)
            .map(({ kind, icon, count }) => html`<span class="look-rest-item ${kind}"><ha-icon icon=${icon}></ha-icon>${count}</span>`);
    }

    /**
     * The popup: a block for each item outside its range, with each reading that is out and the limit it has passed, and for
     * each one whose sensor is missing, with the sensor's ID.
     */
    private popBox(off: Item[]): TemplateResult {
        const degrees = (value: number, unit: string) => `${this.number(value, Number.isInteger(value) ? 0 : 1)} ${unit}`.trim();
        const reason = (value: string, limit: string, over: boolean) =>
            this.format(this.text(over ? "common.over_limit" : "common.under_limit"), { value, limit });
        return html`<div class="pop ${this.pop ?? ""} ${this.popAbove ? "above" : ""}" role="tooltip" ?hidden=${!this.pop}>
            <div class="pop-in look-scroll">
                ${off.map((item) => {
                    if (item.missing) {
                        return html`<div class="pop-block">
                            <div class="pop-name"><ha-icon icon=${MISSING_ICON}></ha-icon><span>${item.name}</span></div>
                            <div>${this.text("common.missing")}</div>
                            <div class="pop-id">${item.entity}</div>
                        </div>`;
                    }
                    const { temperature, humidity } = item.status;
                    const range = item.range!;
                    const icon = temperature === "cold" ? "mdi:snowflake" : temperature === "warm" ? "mdi:fire" : "mdi:water-percent";
                    return html`<div class="pop-block">
                        <div class="pop-name">
                            <ha-icon class=${temperature ?? "humid"} icon=${icon}></ha-icon><span>${item.name}</span>
                        </div>
                        ${
                            temperature
                                ? html`<div>
                                      ${reason(
                                          this.temperature(item),
                                          degrees(temperature === "cold" ? range.temperatureMin : range.temperatureMax, item.unit),
                                          temperature === "warm",
                                      )}
                                  </div>`
                                : nothing
                        }
                        ${
                            humidity
                                ? html`<div>
                                      ${reason(
                                          `${this.number(item.humidity!, 0)} %`,
                                          degrees(humidity === "dry" ? range.humidityMin : range.humidityMax, "%"),
                                          humidity === "humid",
                                      )}
                                  </div>`
                                : nothing
                        }
                    </div>`;
                })}
            </div>
        </div>`;
    }

    private readonly popClick = (event: MouseEvent): void => {
        event.stopPropagation();
        if (this.pop === "pinned") {
            this.closePop();
            return;
        }
        this.pop = "pinned";
        document.addEventListener("click", this.outsideClick, true);
        document.addEventListener("keydown", this.popKey);
    };

    private closePop(): void {
        this.pop = undefined;
        document.removeEventListener("click", this.outsideClick, true);
        document.removeEventListener("keydown", this.popKey);
    }

    /** Escape closes a pinned popup wherever the focus is. */
    private readonly popKey = (event: KeyboardEvent): void => {
        if (event.key === "Escape") this.closePop();
    };

    /** A click anywhere but on the popup and what pins it closes a pinned popup. */
    private readonly outsideClick = (event: MouseEvent): void => {
        const inside = (event.composedPath() as HTMLElement[]).some((part) => part.matches?.(".pop, .look-rest-long, .look-rest-short"));
        if (!inside || !event.composedPath().includes(this)) this.closePop();
    };

    /** The popup goes under the line, or over it where the window has more room there, and scrolls past that room. */
    private placePop(card: HTMLElement): void {
        const pop = card.querySelector<HTMLElement>(".pop");
        const inside = pop?.querySelector<HTMLElement>(".pop-in");
        if (!pop || !inside || !this.pop) return;
        const box = card.getBoundingClientRect();
        const below = window.innerHeight - box.bottom - POP_GAP_PX - POP_EDGE_PX;
        const over = box.top - POP_GAP_PX - POP_EDGE_PX;
        const frame = pop.offsetHeight - inside.clientHeight;
        const above = inside.scrollHeight + frame > below && over > below;
        inside.style.maxHeight = `${Math.max((above ? over : below) - frame, POP_LEAST_PX)}px`;
        markBar(this, inside);
        if (above !== this.popAbove) this.popAbove = above;
    }

    private readonly lineKey = (event: KeyboardEvent): void => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        this.openDialog();
    };

    /** The whole card in rows, in a dialog over the line. Escape, a tap outside it, or its line closes it. */
    private readonly openDialog = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog");
        const line = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (!dialog || !line || dialog.open || !this.config) return;
        this.closePop();
        const inner = document.createElement("climate-overview-card") as ClimateOverviewCard;
        // Without what makes it the line or holds it to a height.
        const whole: ClimateOverviewCardConfig = { ...this.config };
        for (const key of ["layout", "rows", "height", "grid_options", "layout_options"] as const) delete whole[key];
        inner.toggleAttribute("in-dialog", true);
        inner.setConfig(whole);
        inner.hass = this.hass;
        this.inner = inner;
        dialog.replaceChildren(inner);
        dialog.showModal();
        placeDialog(dialog, line);
        // The whole card draws only once it is in the page.
        void inner.updateComplete.then(this.place);
        window.addEventListener("resize", this.place);
        window.addEventListener("scroll", this.place, true);
        this.grown?.observe(inner);
    };

    /** Places the dialog again when the card in it grows, as its history comes. */
    private readonly grown = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.place());

    private readonly place = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog");
        const line = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (dialog?.open && line) placeDialog(dialog, line);
    };

    private readonly dialogClosed = (): void => {
        this.stopFollowing();
        this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog")?.replaceChildren();
        this.inner = undefined;
        this.renderRoot.querySelector<HTMLElement>(".look-line")?.focus();
    };

    private stopFollowing(): void {
        window.removeEventListener("resize", this.place);
        window.removeEventListener("scroll", this.place, true);
        this.grown?.disconnect();
    }

    /** A tap on the backdrop, outside the dialog's box, closes it. */
    private readonly dialogClick = (event: MouseEvent): void => {
        const dialog = event.currentTarget as HTMLDialogElement;
        const box = dialog.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
        if (event.target === dialog && !inside) dialog.close();
    };

    // ---- The curves ----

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
        return html`<svg class="curve" viewBox="0 0 ${box.width} ${box.height}" preserveAspectRatio="none" aria-hidden="true">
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
     * The tooltip over a curve: the time under the mouse, the temperature and humidity nearest it, and a line down the
     * curve with a dot on each line. Drawn by hand, not with the redraw of the card, as it follows every movement of the
     * mouse. A finger's tap opens the item instead.
     */
    private tip(event: PointerEvent, item: Item, now: number, height: number): void {
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        const tip = card?.querySelector<HTMLElement>(":scope > .look-tip");
        const marker = card?.querySelector<HTMLElement>(":scope > .marker");
        const curve = (event.currentTarget as HTMLElement).querySelector(".curve");
        if (!card || !tip || !marker || !curve || event.pointerType === "touch") return;
        const box = curve.getBoundingClientRect();
        const over = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
        if (!over) return this.hideTip();
        const since = now - HISTORY_HOURS * HOUR_MS;
        const at = since + ((event.clientX - box.left) / box.width) * (now - since);
        const temperature = readingAt(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit), at, height);
        if (!temperature) return this.hideTip();
        const humidityId = this.config!.humidity_graph !== false ? item.config.humidity : undefined;
        const humidity = humidityId
            ? readingAt(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, at, height, HUMIDITY_LIMITS)
            : undefined;
        // The marker and the tooltip are placed from inside the card's border.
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
        for (const part of this.renderRoot.querySelectorAll<HTMLElement>("ha-card > .look-tip, ha-card > .marker")) part.hidden = true;
    };

    /** A time of the last 24 hours, with its weekday when it was not today. */
    private when(time: number, now: number): string {
        const today = new Date(time).toDateString() === new Date(now).toDateString();
        return timeText(this.language(), time, !today);
    }

    // ---- Texts ----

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
        return numberText(this.language(), value, digits);
    }

    static get styles(): CSSResultGroup {
        return styles;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "climate-overview-card": ClimateOverviewCard;
    }
}
