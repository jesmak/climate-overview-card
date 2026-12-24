/**
 * The card's size from its configuration: the least rows it can be held to, its columns in a sections view, and how the
 * room its rows leave over is shared between its lines of items.
 */
import { DEFAULT_CHART_ROWS, DEFAULT_ICON } from "./const";
import { gridRows } from "./list-size";
import type { ChartRows, ClimateOverviewCardConfig } from "./types";

/** A tile's curve in pixels, by `chart_rows`. */
const CHART_PX: Record<ChartRows, number> = { 0.5: 28, 1: 56, 2: 120, 3: 184 };

/** The card's padding and border, its header with the gap under it, and one item of each kind, in pixels. */
const FRAME_PX = 34;
const HEADER_PX = 40;
const ROW_PX = 46;
const CHIP_PX = 62;
/** A tile's lines: the padding over its first, then the name, the temperature, the humidity and one for each detail. */
const TILE_PX = { padding: 8, name: 16, temperature: 32, humidity: 18, detail: 15, curveGap: 7 };

/** A name or title of only spaces is none. */
export const blank = (text: string): boolean => !text.trim();

export function chartRowsOf(config: ClimateOverviewCardConfig): ChartRows {
    return config.chart_rows ?? DEFAULT_CHART_ROWS;
}

/** The card's icon, or an empty text for none. */
export function iconOf(config: ClimateOverviewCardConfig): string {
    return config.icon ?? DEFAULT_ICON;
}

/** Whether the configuration can give the card a header: a title, an icon, or the count, which takes an item held to a range. */
export function hasHeader(config: ClimateOverviewCardConfig): boolean {
    const counts = config.comfort !== false && config.summary !== false && (config.items ?? []).some((item) => item.comfort !== "none");
    return config.title == null || !blank(config.title) || iconOf(config) !== "" || counts;
}

function tileHeight(config: ClimateOverviewCardConfig): number {
    const items = config.items ?? [];
    const named = !items.length || items.some((item) => !item.name || !blank(item.name));
    const thermostat = config.thermostat !== false && items.some((item) => item.climate);
    return (
        TILE_PX.padding +
        (named ? TILE_PX.name : 0) +
        TILE_PX.temperature +
        (items.some((item) => item.humidity) ? TILE_PX.humidity : 0) +
        (Number(config.min_max !== false) + Number(thermostat)) * TILE_PX.detail +
        (config.graph !== false ? TILE_PX.curveGap + CHART_PX[chartRowsOf(config)] : TILE_PX.padding)
    );
}

/** The least rows the card can be held to: its header and one item whole, the rest scrolling under it. */
export function minRows(config: ClimateOverviewCardConfig): number {
    const layout = config.layout ?? "rows";
    if (layout === "line") return 1;
    const item = layout === "rows" ? ROW_PX : layout === "compact" ? CHIP_PX : tileHeight(config);
    return Math.ceil((FRAME_PX + (hasHeader(config) ? HEADER_PX : 0) + item + 8) / 64);
}

/** Rows take a whole section, as a name, a curve and two readings don't fit in less. With no rows set, they are automatic. */
export function gridOptions(config: ClimateOverviewCardConfig): Record<string, number> {
    const layout = config.layout ?? "rows";
    if (layout === "line") return { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
    const rows = gridRows(config);
    return {
        columns: 12,
        min_columns: layout === "rows" ? 12 : 6,
        max_columns: 12,
        min_rows: minRows(config),
        ...(rows === undefined ? {} : { rows }),
    };
}

/** The most a line of items gives up to fit the card in a row less: a row and a chip of their padding, a tile of its curve. */
const SQUEEZE_PX = { rows: 6, compact: 4, tiles: 4 };

/** Room for a measure read in fractions of a pixel, smaller than the 1/64 px a browser lays out in. */
export const SLACK_PX = 0.01;

/** The most a line of items is drawn off the height it is counted as, on a page zoomed out as far as it goes. */
const DRAWN_PX = 1 / 8;

/**
 * The content's height to fill the rows by, from the one just measured and the last one used. A zoomed page draws each line
 * a hair off its counted height, and another hair off after its share has changed, so a card that followed every measure
 * would correct itself forever. A content lower than the last by no more than those hairs is taken as unchanged.
 */
export function steadyHeight(content: number, last: number, lines: number): number {
    return content < last && last - content <= lines * DRAWN_PX ? last : content;
}

/**
 * What each line of items grows by to fill the room to spare, or gives up, as a negative number, when the room is a few
 * pixels short. 0 when the lines can't give enough. It is in steps whose half the browser can lay out, so that at full size
 * what is drawn is what is counted. On a zoomed page it isn't, which `steadyHeight()` is for.
 */
export function lineShare(spare: number, lines: number, layout: "rows" | "compact" | "tiles"): number {
    if (!lines || Math.abs(spare) <= SLACK_PX) return 0;
    if (spare > 0) return Math.floor((spare / lines) * 32) / 32;
    const share = Math.ceil((-spare / lines) * 32) / 32;
    return share <= SQUEEZE_PX[layout] ? -share : 0;
}
