import { describe, expect, it } from "vitest";

import { configFromForm, formData, tidyConfig } from "../src/config";
import type { ClimateOverviewCardConfig } from "../src/types";

const TYPE = "custom:climate-overview-card";

describe("tidying the editor's configuration", () => {
    it("leaves out the defaults for the unit and the switches left on", () => {
        const shown: ClimateOverviewCardConfig = {
            type: TYPE,
            layout: "rows",
            columns: "auto",
            trend: true,
            trend_threshold: 0.2,
            comfort: true,
            summary: true,
            battery_threshold: 20,
            icon: "mdi:home-thermometer-outline",
            icon_color: true,
            temperature_min: 19,
            temperature_max: 23,
            humidity_min: 30,
            humidity_max: 60,
        };
        expect(tidyConfig(shown, "°C")).toEqual({ type: TYPE });
    });

    it("keeps Celsius's defaults for a card in Fahrenheit, as they are none of its own", () => {
        expect(tidyConfig({ type: TYPE, temperature_min: 19, trend_threshold: 0.4 }, "°F")).toEqual({ type: TYPE, temperature_min: 19 });
    });

    it("keeps a switch turned off, a changed value and an empty title, and drops an empty value", () => {
        expect(tidyConfig({ type: TYPE, trend: false, battery_threshold: 15, title: "", humidity_max: undefined }, "°C")).toEqual({
            type: TYPE,
            trend: false,
            battery_threshold: 15,
            title: "",
        });
    });

    it("keeps the columns while another layout is chosen, so switching back finds them", () => {
        expect(tidyConfig({ type: TYPE, layout: "compact", columns: 3 }, "°C")).toEqual({
            type: TYPE,
            layout: "compact",
            columns: 3,
        });
    });

    it("writes each item's sensor first, without the card's comfort or bounds it doesn't use", () => {
        const items = [
            { name: "Hall", temperature: "sensor.hall", comfort: "card" as const, temperature_min: 5, group: "" },
            { humidity_max: 80, temperature: "sensor.cellar", comfort: "own" as const, temperature_min: 10 },
            { temperature: "sensor.yard", comfort: "none" as const, humidity_min: 10 },
            { temperature: "" },
        ];
        const tidied = tidyConfig({ type: TYPE, items }, "°C").items!;
        expect(tidied).toEqual([
            { temperature: "sensor.hall", name: "Hall" },
            { temperature: "sensor.cellar", humidity_max: 80, comfort: "own", temperature_min: 10 },
            { temperature: "sensor.yard", comfort: "none" },
        ]);
        expect(Object.keys(tidied[1]!)[0]).toBe("temperature");
    });

    it("leaves out an empty list of items", () => {
        expect(tidyConfig({ type: TYPE, items: [] }, "°C")).toEqual({ type: TYPE });
    });
});

describe("the forms' data", () => {
    const through = (config: ClimateOverviewCardConfig, change: Record<string, unknown> = {}) =>
        configFromForm({ ...formData(config, "°C"), ...change }, config, "°C");

    it("comes back as the configuration it was made from", () => {
        const config: ClimateOverviewCardConfig = {
            type: TYPE,
            layout: "tiles",
            columns: 3,
            chart_rows: 0.5,
            summary: false,
            title: "Cabin",
            items: [{ temperature: "sensor.hall" }],
        };
        expect(through(config)).toEqual(config);
        expect(through({ type: TYPE })).toEqual({ type: TYPE });
    });

    it("shows the default icon, and keeps one that is cleared as none", () => {
        expect(formData({ type: TYPE }, "°C")).toMatchObject({ icon: "mdi:home-thermometer-outline", icon_color: true });
        expect(through({ type: TYPE }, { icon: undefined })).toEqual({ type: TYPE, icon: "" });
        expect(through({ type: TYPE, icon: "" })).toEqual({ type: TYPE, icon: "" });
        expect(through({ type: TYPE }, { icon: "mdi:home", icon_color: false })).toEqual({
            type: TYPE,
            icon: "mdi:home",
            icon_color: false,
        });
    });

    it("turns an unticked part off and a ticked one back on", () => {
        expect(through({ type: TYPE }, { shown: ["trend"] })).toMatchObject({ summary: false, graph: false, battery: false });
        expect(through({ type: TYPE, trend: false }, { shown: ["summary", "trend", "battery"] })).not.toHaveProperty("trend");
    });

    it("offers the humidity's curve only with the temperature's, and keeps its setting meanwhile", () => {
        const config: ClimateOverviewCardConfig = { type: TYPE, graph: false };
        expect(formData(config, "°C").shown).not.toContain("humidity_graph");
        // Saved without its tick there, it isn't turned off.
        expect(through(config)).toEqual(config);
        expect(through({ ...config, humidity_graph: false })).toEqual({ ...config, humidity_graph: false });
    });

    it("leaves the parts a layout doesn't have as they are", () => {
        const config: ClimateOverviewCardConfig = { type: TYPE, layout: "compact", graph: false };
        expect(formData(config, "°C").shown).toEqual(["summary", "trend", "battery"]);
        expect(through(config, { shown: ["trend", "battery"] })).toEqual({ type: TYPE, layout: "compact", graph: false, summary: false });
    });
});
