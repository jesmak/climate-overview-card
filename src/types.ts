import type { ActionConfig } from "./hass";
import type { SizeConfig } from "./list-size";

export type Layout = "rows" | "tiles" | "compact" | "line";

/** The height of a tile's curve, in rows of a sections view. */
export type ChartRows = 0.5 | 1 | 2 | 3;

/** Whether an item is held to the card's comfort range, a range of its own, or none. */
type ItemComfort = "card" | "own" | "none";

/** The bounds of a comfort range. One left out is the card's, or the default's. */
export interface ComfortBounds {
    temperature_min?: number;
    temperature_max?: number;
    humidity_min?: number;
    humidity_max?: number;
}

/** One place the card shows, such as a room, a fridge or the yard, by its temperature sensor. */
export interface ItemConfig extends ComfortBounds {
    temperature: string;
    humidity?: string;
    name?: string;
    /** A thermostat or heat pump whose mode and target the item shows. */
    climate?: string;
    /** Items with the same group are shown under its heading, after the items with none. */
    group?: string;
    comfort?: ItemComfort;
}

/** What a tap, a hold and a double tap on an item do, with its temperature sensor as the entity. */
export interface ActionsConfig {
    tap_action?: ActionConfig;
    hold_action?: ActionConfig;
    double_tap_action?: ActionConfig;
}

export interface ClimateOverviewCardConfig extends Omit<SizeConfig, "list_rows">, ActionsConfig, ComfortBounds {
    type: string;
    title?: string;
    icon?: string;
    items?: ItemConfig[];
    layout?: Layout;
    /** The tiles' columns, or "auto" for as many as fit. */
    columns?: "auto" | number;
    trend?: boolean;
    /** How much the temperature changes in an hour before the trend arrow counts it as rising or falling. */
    trend_threshold?: number;
    min_max?: boolean;
    /** The curve of the last 24 hours, in rows and tiles. */
    graph?: boolean;
    humidity_graph?: boolean;
    /** The height of the tiles' curves. From 1 up they have a scale. */
    chart_rows?: ChartRows;
    thermostat?: boolean;
    battery?: boolean;
    /** The battery level, in percent, below which an item shows a warning. */
    battery_threshold?: number;
    comfort?: boolean;
    /** The count of items outside their comfort range, in the header. */
    summary?: boolean;
}
