import type { ChartRows, Layout } from "./types";

/** Replaced at build time with the version in package.json. */
declare const __CARD_VERSION__: string;

export const CARD_VERSION = __CARD_VERSION__;

export const DEFAULT_ICON = "mdi:home-thermometer-outline";

export const LAYOUTS: readonly Layout[] = ["rows", "tiles", "compact", "line"];

export const CHART_ROWS: readonly ChartRows[] = [0.5, 1, 2, 3];
export const DEFAULT_CHART_ROWS: ChartRows = 1;

/** The comfort range and the trend's threshold by the temperature's unit. Fahrenheit's are Celsius's, rounded. */
export const CELSIUS = { temperature_min: 19, temperature_max: 23, trend_threshold: 0.2 };
export const FAHRENHEIT = { temperature_min: 66, temperature_max: 73, trend_threshold: 0.4 };

export const DEFAULT_HUMIDITY = { humidity_min: 30, humidity_max: 60 };

export const DEFAULT_BATTERY_THRESHOLD = 20;

/** How far back the curves, the minimum and the maximum go. */
export const HISTORY_HOURS = 24;

/** How often the statistics are fetched again. The recorder writes a 5-minute row every 5 minutes. */
export const REFETCH_MS = 5 * 60_000;

/**
 * How much a curve spans from its bottom to its top at the least, by unit, so a change of a few tenths stays as small on
 * the curve as it is in the room.
 */
export const MIN_SPAN = { celsius: 5, fahrenheit: 9, humidity: 25 };
