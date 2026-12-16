/**
 * The card's visual editor: its layout first, its title and icon, its items (each with settings of its own, in an order
 * that can be changed, filled in from the areas or added one by one), what each item shows, and the comfort range. A
 * setting that does nothing in the layout chosen is hidden. Rows and height are set in YAML only.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { configFromForm, formData, partsOf, tidyConfig } from "./config";
import { CHART_ROWS, LAYOUTS } from "./const";
import { Typing, dropdown, editorList, editorListStyle, editorTools, helperOf, layoutField, shownField, typedOnly } from "./editor-parts";
import type { Text } from "./editor-parts";
import { numberText } from "./format";
import type { HomeAssistant } from "./hass";
import { itemsFromAreas, itemsOf } from "./items";
import type { Item } from "./items";
import { browserLanguage, translate } from "./localize/localize";
import { iconOf } from "./size";
import type { ClimateOverviewCardConfig, ItemConfig } from "./types";

interface SchemaEntry {
    name: string;
}

const TEMPERATURE = { domain: "sensor", device_class: "temperature" };
const HUMIDITY = { domain: "sensor", device_class: "humidity" };

/** The fields typed into, whose changes wait for a pause in typing. */
const BOUNDS = ["temperature_min", "temperature_max", "humidity_min", "humidity_max"];
const TYPED = ["title", "trend_threshold", "battery_threshold", ...BOUNDS];
const ITEM_TYPED = ["name", "group", ...BOUNDS];

const bound = (name: string, unit: string) => ({ name, selector: { number: { mode: "box", step: 0.5, unit_of_measurement: unit } } });
const bounds = (unit: string) => [
    bound("temperature_min", unit),
    bound("temperature_max", unit),
    bound("humidity_min", "%"),
    bound("humidity_max", "%"),
];

function itemSchema(item: ItemConfig, unit: string, text: Text): unknown[] {
    return [
        { name: "temperature", required: true, selector: { entity: { filter: TEMPERATURE } } },
        { name: "humidity", selector: { entity: { filter: HUMIDITY } } },
        { name: "name", selector: { text: {} } },
        { name: "climate", selector: { entity: { filter: { domain: "climate" } } } },
        { name: "group", selector: { text: {} } },
        dropdown("comfort", ["card", "own", "none"], (key) => text(key.replace("editor.comfort_", "editor.item_comfort_"))),
        ...(item.comfort === "own" ? bounds(unit) : []),
    ];
}

/** The icon's colour is offered only while there is an icon. */
function topSchema(config: ClimateOverviewCardConfig, text: Text): unknown[] {
    return [
        layoutField(LAYOUTS, text),
        { name: "title", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        ...(iconOf(config) ? [{ name: "icon_color", selector: { boolean: {} } }] : []),
    ];
}

function restSchema(config: ClimateOverviewCardConfig, unit: string, text: Text): unknown[] {
    const parts = partsOf(config);
    const shows = (part: (typeof parts)[number]) => parts.includes(part) && config[part] !== false;
    const tiles = config.layout === "tiles";
    return [
        ...(tiles
            ? [
                  {
                      name: "columns",
                      required: true,
                      selector: {
                          select: {
                              mode: "dropdown",
                              options: ["auto", "1", "2", "3", "4", "5", "6"].map((value) => ({
                                  value,
                                  label: value === "auto" ? text("editor.columns_auto") : value,
                              })),
                          },
                      },
                  },
              ]
            : []),
        shownField(parts, (part) => text(`editor.part_${part}`)),
        ...(shows("trend")
            ? [{ name: "trend_threshold", selector: { number: { min: 0, mode: "box", step: 0.1, unit_of_measurement: `${unit}/h` } } }]
            : []),
        ...(shows("battery")
            ? [{ name: "battery_threshold", selector: { number: { min: 0, max: 100, mode: "box", unit_of_measurement: "%" } } }]
            : []),
        ...(tiles && shows("graph") ? [dropdown("chart_rows", CHART_ROWS.map(String), (key) => text(key.replace(".5", "_5")))] : []),
        {
            type: "expandable",
            name: "comfort_section",
            flatten: true,
            schema: [{ name: "comfort", selector: { boolean: {} } }, ...(config.comfort !== false ? bounds(unit) : [])],
        },
    ];
}

@customElement("climate-overview-card-editor")
export class ClimateOverviewCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: ClimateOverviewCardConfig = { type: "custom:climate-overview-card" };
    /** The item whose settings are open in the list, one at a time, by its place. */
    @state() private open?: number;
    /** Whether the choice of a sensor to add is open. */
    @state() private adding = false;
    private readonly typing = new Typing(this, () => this.send());

    public setConfig(config: ClimateOverviewCardConfig): void {
        this.config = { ...config };
    }

    /** The unit of the first item's temperature, which the card's defaults and the editor's fields follow. */
    private unit(): string {
        const first = this.config.items?.find((item) => this.hass?.states[item.temperature]);
        const unit = first
            ? this.hass!.states[first.temperature]!.attributes.unit_of_measurement
            : this.hass?.config?.unit_system?.temperature;
        return typeof unit === "string" ? unit : "°C";
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) return nothing;
        const unit = this.unit();
        const data = formData(this.config, unit);
        const form = (entries: unknown[]) =>
            html`<ha-form
                .hass=${this.hass}
                .data=${data}
                .schema=${entries}
                .computeLabel=${(entry: SchemaEntry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry: SchemaEntry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>`;
        return html`${form(topSchema(this.config, this.text))} ${this.items()} ${form(restSchema(this.config, unit, this.text))}`;
    }

    /** The items in their order, each opening its own settings under it, with buttons to move and remove it. */
    private items(): TemplateResult {
        const hass = this.hass!;
        const items = this.config.items ?? [];
        const shown = itemsOf(hass, this.config);
        const tools = { up: this.text("editor.item_up"), down: this.text("editor.item_down"), remove: this.text("editor.item_remove") };
        return editorList(
            items.map((item, index) => {
                // By the sensor, as a sensor listed twice is shown by its first entry alone.
                const found = shown.find((s) => s.entity === item.temperature);
                return {
                    icon: "mdi:thermometer",
                    title: found?.name ?? item.temperature,
                    sub: [this.reading(found), item.group].filter(Boolean).join(" · "),
                    open: this.open === index,
                    toggle: () => (this.open = this.open === index ? undefined : index),
                    tools: editorTools(
                        index,
                        items.length,
                        tools,
                        (by) => this.move(index, by),
                        () => this.removeItem(index),
                    ),
                    form: () => this.itemForm(item, index, found?.name),
                };
            }),
            { heading: this.text("editor.items"), none: this.text("editor.items_none"), add: this.text("editor.item_add") },
            () => (this.adding = !this.adding),
            {
                adding: this.adding,
                after: html`${
                        this.adding
                            ? html`<ha-form
                                  .hass=${hass}
                                  .data=${{}}
                                  .schema=${[{ name: "add", selector: { entity: { filter: TEMPERATURE } } }]}
                                  .computeLabel=${() => this.text("editor.item_temperature")}
                                  @value-changed=${(event: CustomEvent<{ value: { add?: string } }>) => this.add(event.detail.value.add)}
                              ></ha-form>`
                            : nothing
                    }<button class="editor-add" @click=${this.fill}>
                        <ha-icon icon="mdi:home-search-outline"></ha-icon>${this.text("editor.fill")}
                    </button>`,
            },
        );
    }

    private reading(item: Item | undefined): string {
        if (!item || item.missing) return this.text("common.missing");
        const number = (value: number, digits: number) => numberText(this.language(), value, digits);
        return [
            item.temperature === null ? this.text("common.unavailable") : `${number(item.temperature, 1)} ${item.unit}`,
            item.humidity === null ? "" : `${number(item.humidity, 0)} %`,
        ]
            .filter(Boolean)
            .join(" · ");
    }

    private itemForm(item: ItemConfig, index: number, shown?: string): TemplateResult {
        return html`<ha-form
            .hass=${this.hass}
            .data=${{ comfort: "card", ...item }}
            .schema=${itemSchema(item, this.unit(), this.text)}
            .computeLabel=${(entry: SchemaEntry) => this.text(`editor.item_${entry.name}`)}
            .computeHelper=${(entry: SchemaEntry) =>
                entry.name === "name" && !item.name && shown
                    ? this.text("editor.item_name_default").replace("{name}", shown)
                    : this.helper(`item_${entry.name}`)}
            @value-changed=${(event: CustomEvent<{ value: ItemConfig }>) => this.setItem(event, index)}
        ></ha-form>`;
    }

    private setItem(event: CustomEvent<{ value: ItemConfig }>, index: number): void {
        event.stopPropagation();
        const items = [...(this.config.items ?? [])];
        const before = items[index];
        items[index] = event.detail.value;
        this.commit({ ...this.config, items }, typedOnly(event.detail.value, { comfort: "card", ...before }, ITEM_TYPED));
    }

    private move(index: number, by: number): void {
        const items = [...(this.config.items ?? [])];
        const [item] = items.splice(index, 1);
        items.splice(index + by, 0, item!);
        if (this.open === index) this.open = index + by;
        else if (this.open === index + by) this.open = index;
        this.commit({ ...this.config, items });
    }

    private removeItem(index: number): void {
        const items = (this.config.items ?? []).filter((_, i) => i !== index);
        if (this.open === index) this.open = undefined;
        else if (this.open !== undefined && this.open > index) this.open -= 1;
        this.commit({ ...this.config, items });
    }

    private add(entity?: string): void {
        if (!entity) return;
        this.adding = false;
        const items = this.config.items ?? [];
        if (items.some((item) => item.temperature === entity)) return;
        this.commit({ ...this.config, items: [...items, { temperature: entity }] });
    }

    private readonly fill = (): void => {
        const items = this.config.items ?? [];
        this.commit({ ...this.config, items: [...items, ...itemsFromAreas(this.hass!, items)] });
    };

    private valueChanged(event: CustomEvent<{ value: Record<string, unknown> }>): void {
        // The forms show the defaults. What they hand back is what the card is configured with.
        event.stopPropagation();
        const unit = this.unit();
        const typed = typedOnly(event.detail.value, formData(this.config, unit), TYPED);
        this.commit(configFromForm(event.detail.value, this.config, unit), typed);
    }

    /** Tidies a configuration and hands it to Home Assistant, a typed change once typing pauses. */
    private commit(value: ClimateOverviewCardConfig, typed = false): void {
        this.config = tidyConfig(value, this.unit());
        this.typing.changed(typed);
    }

    private send(): void {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }

    private readonly text = (key: string): string => translate(this.language(), key);

    private helper(name: string): string | undefined {
        return helperOf(this.text, name, this.text("common.title"));
    }

    private language(): string {
        return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
    }

    static styles = editorListStyle;
}

declare global {
    interface HTMLElementTagNameMap {
        "climate-overview-card-editor": ClimateOverviewCardEditor;
    }
}
