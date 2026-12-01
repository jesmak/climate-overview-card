/**
 * The configuration as the editor writes it: the defaults it shows, and the tidying that leaves out every value that is
 * a default or empty, so an edited configuration stays as short as one written by hand.
 */
import { CELSIUS, DEFAULT_BATTERY_THRESHOLD, DEFAULT_HUMIDITY, DEFAULT_SCROLL_INDICATOR, FAHRENHEIT } from "./const";
import { tidyScrollIndicator } from "./fade";
import { tidyRowStep } from "./rows";
import type { ClimateOverviewCardConfig, ItemConfig } from "./types";

/** The switches that are on unless the configuration turns them off. */
export const ON_BY_DEFAULT = ["trend", "min_max", "humidity_graph", "thermostat", "battery", "comfort", "summary"] as const;

const OWN_BOUNDS = ["temperature_min", "temperature_max", "humidity_min", "humidity_max"];

/** The values the editor shows for what the configuration leaves out, by the temperature's unit. */
export function editorDefaults(unit: string): Record<string, unknown> {
    const base = unit === "°F" ? FAHRENHEIT : CELSIUS;
    return { ...base, ...DEFAULT_HUMIDITY, battery_threshold: DEFAULT_BATTERY_THRESHOLD, layout: "rows", columns: "auto" };
}

const empty = (value: unknown) => value === undefined || value === null || String(value) === "";

/**
 * Leaves out the defaults for the unit, the switches left on, empty values, the columns of a layout other than tiles, and
 * of each item its `comfort: card` and its own bounds unless it has a range of its own. An empty title is kept, as it
 * hides the title. Each item's sensor comes first, as it reads in YAML.
 */
export function tidyConfig(value: ClimateOverviewCardConfig, unit: string): ClimateOverviewCardConfig {
    const config: ClimateOverviewCardConfig = tidyScrollIndicator(tidyRowStep({ ...value }), DEFAULT_SCROLL_INDICATOR);
    const record = config as unknown as Record<string, unknown>;
    for (const [key, fallback] of Object.entries(editorDefaults(unit))) {
        if (record[key] === fallback) delete record[key];
    }
    for (const key of ON_BY_DEFAULT) {
        if (config[key] === true) delete config[key];
    }
    if (config.layout !== "tiles") delete config.columns;
    if (config.title == null) delete config.title;
    for (const key of Object.keys(record)) {
        if (key !== "title" && empty(record[key])) delete record[key];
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
