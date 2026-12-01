/**
 * The card's visual editor: its items (each with settings of its own, in an order that can be changed, filled in from the
 * areas or added one by one), its layout, what each item shows, the comfort range, how the card rounds its height to the
 * rows of a sections view and how a list that scrolls shows that there is more. Its height mode is set in YAML only.
 */
import { LitElement, css, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { ON_BY_DEFAULT, editorDefaults, tidyConfig } from "./config";
import { DEFAULT_SCROLL_INDICATOR } from "./const";
import { scrollIndicatorData, scrollIndicatorSchema } from "./fade";
import type { HomeAssistant } from "./hass";
import { itemsFromAreas, itemsOf } from "./items";
import { browserLanguage, translate } from "./localize/localize";
import { rowStepData, rowStepSchema } from "./rows";
import type { ClimateOverviewCardConfig, ItemConfig } from "./types";

interface SchemaEntry {
    name: string;
}

const TEMPERATURE = { domain: "sensor", device_class: "temperature" };
const HUMIDITY = { domain: "sensor", device_class: "humidity" };

/** How long typing pauses before the change goes to Home Assistant. */
const TYPING_MS = 350;

const bound = (name: string, unit: string) => ({ name, selector: { number: { mode: "box", step: 0.5, unit_of_measurement: unit } } });

function itemSchema(item: ItemConfig, unit: string, text: (key: string) => string) {
    return [
        { name: "temperature", required: true, selector: { entity: { filter: TEMPERATURE } } },
        { name: "humidity", selector: { entity: { filter: HUMIDITY } } },
        { name: "name", selector: { text: {} } },
        { name: "climate", selector: { entity: { filter: { domain: "climate" } } } },
        { name: "group", selector: { text: {} } },
        {
            name: "comfort",
            selector: {
                select: {
                    mode: "dropdown",
                    options: ["card", "own", "none"].map((value) => ({ value, label: text(`editor.item_comfort_${value}`) })),
                },
            },
        },
        ...(item.comfort === "own"
            ? [bound("temperature_min", unit), bound("temperature_max", unit), bound("humidity_min", "%"), bound("humidity_max", "%")]
            : []),
    ];
}

function schema(config: ClimateOverviewCardConfig, text: (key: string) => string, unit: string) {
    const toggle = (name: string) => ({ name, selector: { boolean: {} } });
    return [
        {
            type: "expandable",
            name: "show_section",
            flatten: true,
            schema: [
                toggle("trend"),
                ...(config.trend !== false
                    ? [
                          {
                              name: "trend_threshold",
                              selector: { number: { min: 0, mode: "box", step: 0.1, unit_of_measurement: `${unit}/h` } },
                          },
                      ]
                    : []),
                toggle("min_max"),
                toggle("humidity_graph"),
                toggle("thermostat"),
                toggle("battery"),
                ...(config.battery !== false
                    ? [{ name: "battery_threshold", selector: { number: { min: 0, max: 100, mode: "box", unit_of_measurement: "%" } } }]
                    : []),
            ],
        },
        {
            type: "expandable",
            name: "comfort_section",
            flatten: true,
            schema: [
                toggle("comfort"),
                ...(config.comfort !== false
                    ? [
                          bound("temperature_min", unit),
                          bound("temperature_max", unit),
                          bound("humidity_min", "%"),
                          bound("humidity_max", "%"),
                          toggle("summary"),
                      ]
                    : []),
            ],
        },
        ...rowStepSchema(config, text),
        ...scrollIndicatorSchema(text),
    ];
}

@customElement("climate-overview-card-editor")
export class ClimateOverviewCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: ClimateOverviewCardConfig = { type: "custom:climate-overview-card" };
    /** The item whose settings are open in the list, one at a time, by its place. */
    @state() private open?: number;
    /** A typed change waiting to go to Home Assistant, so the card isn't rebuilt on every key. */
    private pending?: number;

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        // A dialog closed right after typing still saves what was typed.
        if (this.pending !== undefined) this.send();
    }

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
        const text = (key: string) => this.text(key);
        const data = {
            ...editorDefaults(this.unit()),
            ...Object.fromEntries(ON_BY_DEFAULT.map((key) => [key, true])),
            ...this.config,
            columns: String(this.config.columns ?? "auto"),
        };
        const layoutSchema = [
            { name: "title", selector: { text: {} } },
            {
                name: "layout",
                selector: {
                    select: {
                        mode: "dropdown",
                        options: ["rows", "tiles", "compact"].map((value) => ({ value, label: text(`editor.layout_${value}`) })),
                    },
                },
            },
            ...(this.config.layout === "tiles"
                ? [
                      {
                          name: "columns",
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
        ];
        const form = (entries: unknown[]) =>
            html`<ha-form
                .hass=${this.hass}
                .data=${scrollIndicatorData(rowStepData(data), DEFAULT_SCROLL_INDICATOR)}
                .schema=${entries}
                .computeLabel=${(entry: SchemaEntry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry: SchemaEntry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>`;
        return html`${form(layoutSchema)} ${this.items()} ${form(schema(this.config, text, this.unit()))}`;
    }

    /** The items in their order, each opening its own settings under it, with buttons to move and remove it. */
    private items(): TemplateResult {
        const hass = this.hass!;
        const items = this.config.items ?? [];
        const shown = itemsOf(hass, { ...this.config, items });
        const row = (item: ItemConfig, index: number) => {
            // By the sensor, as a sensor listed twice is shown by its first entry alone.
            const found = shown.find((s) => s.entity === item.temperature);
            const open = this.open === index;
            const number = (value: number, digits: number) =>
                new Intl.NumberFormat(this.language(), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
            const reading = found
                ? [
                      found.temperature === null ? this.text("common.unavailable") : `${number(found.temperature, 1)} ${found.unit}`,
                      found.humidity === null ? "" : `${number(found.humidity, 0)} %`,
                  ]
                      .filter(Boolean)
                      .join(" · ")
                : this.text("editor.item_missing");
            return html`<div class="item ${open ? "open" : ""}">
                    <button class="pick" @click=${() => (this.open = open ? undefined : index)}>
                        <span class="text">
                            <b>${found?.name ?? item.temperature}${item.group ? html`<span class="chip">${item.group}</span>` : nothing}</b>
                            <small>${reading}</small>
                        </span>
                        <ha-icon class="chev" icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
                    </button>
                    <button class="act" title=${this.text("editor.item_up")} ?disabled=${index === 0} @click=${() => this.move(index, -1)}>
                        <ha-icon icon="mdi:arrow-up"></ha-icon>
                    </button>
                    <button
                        class="act"
                        title=${this.text("editor.item_down")}
                        ?disabled=${index === items.length - 1}
                        @click=${() => this.move(index, 1)}
                    >
                        <ha-icon icon="mdi:arrow-down"></ha-icon>
                    </button>
                    <button class="act" title=${this.text("editor.item_remove")} @click=${() => this.removeItem(index)}>
                        <ha-icon icon="mdi:delete-outline"></ha-icon>
                    </button>
                </div>
                ${open ? this.itemForm(item, index, found?.name) : nothing}`;
        };
        return html`<div class="items">
            <div class="heading">${this.text("editor.items")}<span>${items.length}</span></div>
            ${items.length ? items.map(row) : html`<div class="none">${this.text("editor.items_none")}</div>`}
            <ha-form
                class="add"
                .hass=${hass}
                .data=${{}}
                .schema=${[{ name: "add", selector: { entity: { filter: TEMPERATURE } } }]}
                .computeLabel=${() => this.text("editor.item_add")}
                @value-changed=${(event: CustomEvent<{ value: { add?: string } }>) => this.add(event.detail.value.add)}
            ></ha-form>
            <button class="fill" @click=${this.fill}><ha-icon icon="mdi:home-search-outline"></ha-icon>${this.text("editor.fill")}</button>
        </div>`;
    }

    private itemForm(item: ItemConfig, index: number, shown?: string): TemplateResult {
        const entries = itemSchema(item, this.unit(), (key) => this.text(key));
        return html`<div class="item-form">
            <ha-form
                .hass=${this.hass}
                .data=${{ comfort: "card", ...item }}
                .schema=${entries}
                .computeLabel=${(entry: SchemaEntry) => this.text(`editor.item_${entry.name}`)}
                .computeHelper=${(entry: SchemaEntry) =>
                    entry.name === "name" && !item.name && shown
                        ? this.format("editor.item_name_default", { name: shown })
                        : this.helper(`item_${entry.name}`)}
                @value-changed=${(event: CustomEvent<{ value: ItemConfig }>) => this.setItem(index, event.detail.value)}
            ></ha-form>
        </div>`;
    }

    private setItem(index: number, item: ItemConfig): void {
        const items = [...(this.config.items ?? [])];
        items[index] = item;
        this.commit({ ...this.config, items }, true);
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
        const value = { ...event.detail.value, items: this.config.items } as ClimateOverviewCardConfig & { columns?: unknown };
        const columns = value.columns;
        value.columns = columns === undefined || columns === "auto" ? undefined : Number(columns);
        this.commit(value as ClimateOverviewCardConfig, true);
    }

    /** Tidies a configuration and hands it to Home Assistant. */
    private commit(value: ClimateOverviewCardConfig, typed = false): void {
        const config = tidyConfig(value, this.unit());
        this.config = config;
        // A typed change goes once typing pauses, a click at once, along with anything typed before it.
        window.clearTimeout(this.pending);
        if (typed) this.pending = window.setTimeout(() => this.send(), TYPING_MS);
        else this.send();
    }

    private send(): void {
        window.clearTimeout(this.pending);
        this.pending = undefined;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }

    private format(key: string, values: Record<string, string>): string {
        return Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), this.text(key));
    }

    private text(key: string): string {
        return translate(this.language(), key);
    }

    private helper(name: string): string | undefined {
        const key = `editor.${name}_helper`;
        const helper = translate(this.language(), key);
        return helper === key ? undefined : helper;
    }

    private language(): string {
        return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
    }

    static styles = css`
        .items {
            margin: 16px 0;
        }
        .heading {
            display: flex;
            justify-content: space-between;
            font-weight: 500;
            margin-bottom: 6px;
        }
        .heading span,
        .none {
            color: var(--secondary-text-color);
            font-weight: 400;
        }
        .item {
            display: flex;
            align-items: center;
            border-radius: 8px;
        }
        .item.open {
            background: var(--secondary-background-color);
            border-radius: 8px 8px 0 0;
        }
        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            cursor: pointer;
        }
        .pick {
            flex: 1;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 6px;
            text-align: left;
            border-radius: 8px;
        }
        .item:not(.open) .pick:hover {
            background: var(--secondary-background-color);
        }
        .text {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
        }
        .text b {
            font-weight: 500;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .text small {
            color: var(--secondary-text-color);
            font-size: 12px;
        }
        .chip {
            margin-left: 6px;
            padding: 1px 7px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 400;
            background: color-mix(in srgb, var(--primary-color) 20%, transparent);
            color: var(--primary-color);
        }
        .chev,
        .act {
            color: var(--secondary-text-color);
        }
        .act {
            flex: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: grid;
            place-items: center;
        }
        .act:hover:not(:disabled) {
            background: var(--secondary-background-color);
            color: var(--primary-text-color);
        }
        .act:disabled {
            opacity: 0.35;
            cursor: default;
        }
        .item-form {
            background: var(--secondary-background-color);
            border-radius: 0 0 8px 8px;
            padding: 4px 12px 12px;
            margin-bottom: 6px;
        }
        .add {
            display: block;
            margin-top: 8px;
        }
        .fill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-top: 8px;
            padding: 6px 12px;
            border-radius: 999px;
            color: var(--primary-color);
            border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
            --mdc-icon-size: 18px;
        }
    `;
}

declare global {
    interface HTMLElementTagNameMap {
        "climate-overview-card-editor": ClimateOverviewCardEditor;
    }
}
