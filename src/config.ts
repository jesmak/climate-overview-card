/**
 * The configuration as the editor writes it: the defaults it shows, the parts it ticks, and the tidying that leaves out
 * every value that is a default or empty, so an edited configuration stays as short as one written by hand.
 */
import { CELSIUS, DEFAULT_BATTERY_THRESHOLD, DEFAULT_CHART_ROWS, DEFAULT_HUMIDITY, DEFAULT_ICON, FAHRENHEIT } from "./const";
import type { ClimateOverviewCardConfig, ItemConfig } from "./types";

/** The parts that show unless the configuration turns them off, in the order the card shows them. */
export const PARTS = ["summary", "trend", "min_max", "thermostat", "battery", "graph", "humidity_graph"] as const;
type Part = (typeof PARTS)[number];

/** The parts the card has to choose from. The line's are those of the whole card it opens, and no curve has no humidity's. */
export function partsOf(config: ClimateOverviewCardConfig): Part[] {
    if (config.layout === "compact") return ["summary", "trend", "battery"];
    return PARTS.filter((part) => part !== "humidity_graph" || config.graph !== false);
}

const OWN_BOUNDS = ["temperature_min", "temperature_max", "humidity_min", "humidity_max"];

/** The values the editor shows for what the configuration leaves out, by the temperature's unit. */
export function editorDefaults(unit: string): Record<string, unknown> {
    const base = unit === "°F" ? FAHRENHEIT : CELSIUS;
    return {
        ...base,
        ...DEFAULT_HUMIDITY,
        battery_threshold: DEFAULT_BATTERY_THRESHOLD,
        layout: "rows",
        icon: DEFAULT_ICON,
        icon_color: true,
        columns: "auto",
        chart_rows: DEFAULT_CHART_ROWS,
        comfort: true,
    };
}

/** The configuration as the forms' data: the defaults in force, the parts as ticks, and the dropdowns' numbers as texts. */
export function formData(config: ClimateOverviewCardConfig, unit: string): Record<string, unknown> {
    const data: Record<string, unknown> = { ...editorDefaults(unit), ...config };
    data.columns = String(data.columns);
    data.chart_rows = String(data.chart_rows);
    data.shown = partsOf(config).filter((part) => config[part] !== false);
    return data;
}

/** The forms' data as the configuration, its items kept as they were. The parts another layout has stay as they are. */
export function configFromForm(data: Record<string, unknown>, before: ClimateOverviewCardConfig, unit: string): ClimateOverviewCardConfig {
    const { shown, ...rest } = data;
    // The forms show the defaults, so an icon that is gone was cleared.
    const config: Record<string, unknown> = { ...rest, icon: rest.icon ?? "", items: before.items };
    if (Array.isArray(shown)) {
        for (const part of partsOf(before)) config[part] = shown.includes(part);
    }
    config.columns = config.columns === undefined || config.columns === "auto" ? undefined : Number(config.columns);
    config.chart_rows = Number(config.chart_rows ?? DEFAULT_CHART_ROWS);
    return tidyConfig(config as unknown as ClimateOverviewCardConfig, unit);
}

const empty = (value: unknown) => value === undefined || value === null || String(value) === "";

/**
 * Leaves out the defaults for the unit, the parts left on, empty values, and of each item its `comfort: card` and its own
 * bounds unless it has a range of its own. An empty title written in YAML is kept, as it hides the title, and so is an empty
 * icon, which is none. Each item's sensor comes first, as it reads in YAML.
 */
export function tidyConfig(value: ClimateOverviewCardConfig, unit: string): ClimateOverviewCardConfig {
    const config: ClimateOverviewCardConfig = { ...value };
    const record = config as unknown as Record<string, unknown>;
    for (const [key, fallback] of Object.entries(editorDefaults(unit))) {
        if (record[key] === fallback) delete record[key];
    }
    for (const key of PARTS) {
        if (config[key] === true) delete config[key];
    }
    for (const key of Object.keys(record)) {
        if (record[key] == null || (key !== "title" && key !== "icon" && empty(record[key]))) delete record[key];
    }
    config.items = (config.items ?? [])
        .filter((item) => item?.temperature)
        .map((item) => {
            const kept: Record<string, unknown> = Object.fromEntries(Object.entries(item).filter(([, value]) => !empty(value)));
            if (kept.comfort === "card") delete kept.comfort;
            if (kept.comfort !== "own") for (const key of OWN_BOUNDS) delete kept[key];
            const { temperature, ...rest } = kept;
            return { temperature, ...rest } as unknown as ItemConfig;
        });
    if (!config.items.length) delete config.items;
    return config;
}
