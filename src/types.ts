import type { ScrollIndicatorConfig } from "./fade";
import type { RowStepConfig } from "./rows";

export type Layout = "rows" | "tiles" | "compact";

/** Whether an item is held to the card's comfort range, a range of its own, or none. */
export type ItemComfort = "card" | "own" | "none";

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

export interface ClimateOverviewCardConfig extends RowStepConfig, ScrollIndicatorConfig, ComfortBounds {
    type: string;
    title?: string;
    items?: ItemConfig[];
    layout?: Layout;
    /** The tiles' columns, or "auto" for as many as fit. */
    columns?: "auto" | number;
    trend?: boolean;
    /** How much the temperature changes in an hour before the trend arrow counts it as rising or falling. */
    trend_threshold?: number;
    min_max?: boolean;
    humidity_graph?: boolean;
    thermostat?: boolean;
    battery?: boolean;
    /** The battery level, in percent, below which an item shows a warning. */
    battery_threshold?: number;
    comfort?: boolean;
    /** The count of items outside their comfort range, in the header. */
    summary?: boolean;
}
