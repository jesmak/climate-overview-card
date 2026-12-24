import { describe, expect, it } from "vitest";

import { gridOptions, hasHeader, lineShare, minRows, steadyHeight } from "../src/size";
import type { ClimateOverviewCardConfig } from "../src/types";

const config = (extra: Partial<ClimateOverviewCardConfig> = {}): ClimateOverviewCardConfig => ({
    type: "custom:climate-overview-card",
    items: [{ temperature: "sensor.hall", humidity: "sensor.hall_humidity" }],
    ...extra,
});

describe("the least rows", () => {
    it("hold the header and one item whole", () => {
        // 34 of frame, 40 of header, and a row of 46: 120 px, two rows to the pixel.
        expect(minRows(config())).toBe(2);
        expect(minRows(config({ layout: "compact" }))).toBe(3);
        expect(minRows(config({ layout: "tiles" }))).toBe(4);
        expect(minRows(config({ layout: "line" }))).toBe(1);
    });

    it("follow the parts of a tile and the height of its curve", () => {
        expect(minRows(config({ layout: "tiles", chart_rows: 3 }))).toBe(6);
        expect(minRows(config({ layout: "tiles", graph: false }))).toBe(3);
        // Without a header, 34 of frame and a tile of 152 are 186 px, 2 over three rows. Without its details they fit.
        const bare = config({ layout: "tiles", title: " ", icon: "", comfort: false });
        expect(minRows(bare)).toBe(4);
        expect(minRows({ ...bare, min_max: false })).toBe(3);
        // Every name blank leaves out the name's line too. An empty one is the area's.
        const named = (name: string) =>
            minRows({ ...bare, items: [{ temperature: "sensor.hall", humidity: "sensor.hall_humidity", name }] });
        expect(named(" ")).toBe(3);
        expect(named("")).toBe(4);
    });
});

describe("the header", () => {
    it("goes without a title and an icon when no item is held to a range, as there is nothing to count", () => {
        expect(hasHeader(config({ title: " ", icon: "" }))).toBe(true);
        expect(hasHeader(config({ title: " ", icon: "", items: [{ temperature: "sensor.yard", comfort: "none" }] }))).toBe(false);
    });

    it("goes only without a title, an icon and the count", () => {
        expect(hasHeader(config())).toBe(true);
        expect(hasHeader(config({ title: "" }))).toBe(true);
        expect(hasHeader(config({ title: " ", summary: false, icon: "" }))).toBe(false);
        expect(hasHeader(config({ title: " ", summary: false }))).toBe(true);
    });
});

describe("the columns", () => {
    it("are a whole section for rows, and down to half of one for the rest", () => {
        expect(gridOptions(config()).min_columns).toBe(12);
        expect(gridOptions(config({ layout: "tiles" })).min_columns).toBe(6);
        expect(gridOptions(config({ layout: "line" }))).toMatchObject({ rows: 1, max_rows: 1, min_columns: 6 });
        expect(gridOptions(config())).not.toHaveProperty("rows");
    });
});

describe("a line's share", () => {
    it("fills the room, in steps whose half can be drawn, never past it", () => {
        expect(lineShare(20, 11, "rows")).toBe(1.8125);
        expect(lineShare(0.005, 3, "rows")).toBe(0);
        expect(lineShare(20, 0, "rows")).toBe(0);
    });

    it("gives up a few pixels, or nothing when they aren't enough", () => {
        expect(lineShare(-17, 11, "rows")).toBe(-1.5625);
        expect(lineShare(-67, 11, "rows")).toBe(0);
        expect(lineShare(-13, 3, "tiles")).toBe(0);
    });
});

describe("the content's height", () => {
    it("follows every growth, and a shrinking only when it is more than the lines are drawn off by", () => {
        expect(steadyHeight(200.02, 200, 8)).toBe(200.02);
        expect(steadyHeight(199.5, 200, 8)).toBe(200);
        expect(steadyHeight(198.9, 200, 8)).toBe(198.9);
        expect(steadyHeight(199.99, 200, 0)).toBe(199.99);
    });
});
