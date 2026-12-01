import { describe, expect, it } from "vitest";

import { tidyConfig } from "../src/config";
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

    it("keeps the columns only for tiles", () => {
        expect(tidyConfig({ type: TYPE, layout: "tiles", columns: 3 }, "°C")).toEqual({ type: TYPE, layout: "tiles", columns: 3 });
        expect(tidyConfig({ type: TYPE, layout: "compact", columns: 3 }, "°C")).toEqual({ type: TYPE, layout: "compact" });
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
