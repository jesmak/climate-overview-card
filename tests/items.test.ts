import { describe, expect, it } from "vitest";

import type { HassEntity, HomeAssistant } from "../src/hass";
import {
    areaOf,
    batteryOf,
    bounds,
    curveBounds,
    batteryLow,
    sensorsByUnit,
    extremes,
    groupsOf,
    itemsFromAreas,
    itemsOf,
    points,
    rangeNow,
    rangeOf,
    readingAt,
    seriesFromHistory,
    seriesFromStatistics,
    statusOf,
    trendOf,
} from "../src/items";
import type { Series } from "../src/items";
import type { ClimateOverviewCardConfig } from "../src/types";

const HOUR = 3_600_000;
const NOW = Date.UTC(2026, 0, 15, 12);

function state(entity_id: string, value: string, attributes: Record<string, unknown> = {}): HassEntity {
    return { entity_id, state: value, last_changed: "", attributes };
}

/** A home of two rooms with a sensor of temperature and humidity each, a plug's own temperature and a thermostat. */
function home(): HomeAssistant {
    const states: Record<string, HassEntity> = {};
    const add = (s: HassEntity) => (states[s.entity_id] = s);
    add(state("sensor.kitchen_temperature", "21.4", { device_class: "temperature", unit_of_measurement: "°C" }));
    add(state("sensor.kitchen_humidity", "44", { device_class: "humidity", unit_of_measurement: "%" }));
    add(state("sensor.kitchen_battery", "12", { device_class: "battery", unit_of_measurement: "%" }));
    add(state("sensor.kitchen_plug_temperature", "35", { device_class: "temperature", unit_of_measurement: "°C" }));
    add(state("sensor.hall_temperature", "17.5", { device_class: "temperature", unit_of_measurement: "°C" }));
    add(state("sensor.hall_humidity", "unavailable", { device_class: "humidity", unit_of_measurement: "%" }));
    add(state("sensor.yard_temperature", "-4.2", { device_class: "temperature", unit_of_measurement: "°C" }));
    add(state("climate.kitchen_heat_pump", "heat", { temperature: 22, hvac_action: "heating" }));
    return {
        states,
        areas: {
            kitchen: { area_id: "kitchen", name: "Kitchen" },
            hall: { area_id: "hall", name: "Hall" },
            yard: { area_id: "yard", name: "Yard" },
        },
        devices: {
            k: { id: "k", name: "Kitchen sensor", name_by_user: null, area_id: "kitchen" },
            p: { id: "p", name: "Coffee plug", name_by_user: null, area_id: "kitchen" },
            h: { id: "h", name: "Hall sensor", name_by_user: null, area_id: "hall" },
            y: { id: "y", name: "Yard sensor", name_by_user: null, area_id: "yard" },
            c: { id: "c", name: "Heat pump", name_by_user: null, area_id: "kitchen" },
        },
        entities: {
            "sensor.kitchen_temperature": { entity_id: "sensor.kitchen_temperature", device_id: "k" },
            "sensor.kitchen_humidity": { entity_id: "sensor.kitchen_humidity", device_id: "k" },
            "sensor.kitchen_battery": { entity_id: "sensor.kitchen_battery", device_id: "k", entity_category: "diagnostic" },
            "sensor.kitchen_plug_temperature": { entity_id: "sensor.kitchen_plug_temperature", device_id: "p" },
            "sensor.hall_temperature": { entity_id: "sensor.hall_temperature", device_id: "h" },
            "sensor.hall_humidity": { entity_id: "sensor.hall_humidity", device_id: "h" },
            "sensor.yard_temperature": { entity_id: "sensor.yard_temperature", device_id: "y" },
            "climate.kitchen_heat_pump": { entity_id: "climate.kitchen_heat_pump", device_id: "c" },
        },
        callWS: async () => ({}) as never,
    };
}

const config = (extra: Partial<ClimateOverviewCardConfig> = {}): ClimateOverviewCardConfig => ({
    type: "custom:climate-overview-card",
    ...extra,
});

describe("comfort", () => {
    it("is the card's range in Celsius, or in Fahrenheit for a sensor in °F", () => {
        expect(rangeOf(config(), { temperature: "x" }, "°C")).toEqual({
            temperatureMin: 19,
            temperatureMax: 23,
            humidityMin: 30,
            humidityMax: 60,
        });
        expect(rangeOf(config(), { temperature: "x" }, "°F")).toMatchObject({ temperatureMin: 66, temperatureMax: 73 });
    });

    it("takes an item's own bounds and the card's for those it leaves out", () => {
        const card = config({ temperature_min: 20, humidity_max: 55 });
        expect(rangeOf(card, { temperature: "x", comfort: "own", temperature_min: 5, humidity_min: 20 }, "°C")).toEqual({
            temperatureMin: 5,
            temperatureMax: 23,
            humidityMin: 20,
            humidityMax: 55,
        });
        // Bounds of its own count only while the item says so.
        expect(rangeOf(card, { temperature: "x", temperature_min: 5 }, "°C")?.temperatureMin).toBe(20);
    });

    it("is none for an item left out, or for every item with the range turned off", () => {
        expect(rangeOf(config(), { temperature: "x", comfort: "none" }, "°C")).toBeUndefined();
        expect(rangeOf(config({ comfort: false }), { temperature: "x", comfort: "own" }, "°C")).toBeUndefined();
    });

    it("marks only what is outside, its bounds themselves inside", () => {
        const range = { temperatureMin: 19, temperatureMax: 23, humidityMin: 30, humidityMax: 60 };
        expect(statusOf(19, 30, range)).toEqual({});
        expect(statusOf(23, 60, range)).toEqual({});
        expect(statusOf(18.9, 61, range)).toEqual({ temperature: "cold", humidity: "humid" });
        expect(statusOf(23.1, 29, range)).toEqual({ temperature: "warm", humidity: "dry" });
        expect(statusOf(null, null, range)).toEqual({});
        expect(statusOf(40, 90, undefined)).toEqual({});
    });
});

describe("trend", () => {
    const steady: Series = [
        [NOW - 2 * HOUR, 20],
        [NOW - HOUR - 60_000, 20.5],
        [NOW - 30 * 60_000, 20.8],
    ];

    it("compares the reading now with the curve an hour ago", () => {
        expect(trendOf(steady, NOW, 20.8, 0.2)).toBe("up");
        expect(trendOf(steady, NOW, 20.2, 0.2)).toBe("down");
        expect(trendOf(steady, NOW, 20.6, 0.2)).toBe("flat");
    });

    it("counts a change of exactly the threshold as steady", () => {
        expect(trendOf(steady, NOW, 20.75, 0.25)).toBe("flat");
    });

    it("knows nothing without a reading or a curve from an hour ago", () => {
        expect(trendOf(steady, NOW, null, 0.2)).toBeUndefined();
        expect(trendOf([[NOW - 30 * 60_000, 20]], NOW, 21, 0.2)).toBeUndefined();
        // A curve that stopped hours ago says nothing about the last hour.
        expect(trendOf([[NOW - 5 * HOUR, 18]], NOW, 21, 0.2)).toBeUndefined();
    });
});

describe("history", () => {
    it("puts each 5-minute mean at the middle of its five minutes and skips the empty ones", () => {
        expect(
            seriesFromStatistics([
                { start: NOW, mean: 20 },
                { start: NOW + 300_000, mean: null },
            ]),
        ).toEqual([[NOW + 150_000, 20]]);
    });

    it("reads the history's states, leaving out those that are no reading", () => {
        expect(
            seriesFromHistory([
                { s: "20.5", lu: NOW / 1000 },
                { s: "unavailable", lu: NOW / 1000 + 60 },
            ]),
        ).toEqual([[NOW, 20.5]]);
    });

    it("finds the lowest and highest of the last 24 hours, the statistics' own and the reading now included", () => {
        const series: Series = [
            [NOW - 25 * HOUR, 5],
            [NOW - 2 * HOUR, 20],
        ];
        const rows = [
            { start: NOW - 3 * HOUR, mean: 20, min: 19.2, max: 20.4 },
            { start: NOW - 26 * HOUR, mean: 30, min: 30, max: 31 },
        ];
        expect(extremes(series, rows, NOW, 21)).toEqual([19.2, 21]);
        expect(extremes([], undefined, NOW, null)).toBeUndefined();
    });
});

describe("curve", () => {
    it("is at least the span tall, centred on a steady value", () => {
        expect(bounds([20, 20.4], 2)).toEqual([19.2, 21.2]);
        expect(bounds([10, 20], 2)).toEqual([10, 20]);
    });

    it("keeps a widened curve inside its limits, without cutting off a value", () => {
        expect(bounds([95, 99], 25, [0, 100])).toEqual([75, 100]);
        expect(bounds([2, 4], 25, [0, 100])).toEqual([0, 25]);
        expect(bounds([101, 103], 25, [0, 100])).toEqual([78, 103]);
        expect(bounds([40, 50], 25, [0, 100])).toEqual([32.5, 57.5]);
    });

    it("runs across the last 24 hours to the reading now, inside a pixel of the box's edges", () => {
        const series: Series = [
            [NOW - 30 * HOUR, 99],
            [NOW - 24 * HOUR, 18],
        ];
        const drawn = points(series, NOW, 22, 2, 100, 30);
        expect(drawn).toEqual([
            [0, 29],
            [100, 1],
        ]);
        expect(points([], NOW, 22, 2, 100, 30)).toEqual([]);
    });

    it("gives the bottom and top the curve is drawn between, for its scale", () => {
        const series: Series = [
            [NOW - 30 * HOUR, 99],
            [NOW - 20 * HOUR, 18],
        ];
        expect(curveBounds(series, NOW, 22, 2)).toEqual([18, 22]);
        expect(curveBounds(series, NOW, 20, 5)).toEqual([16.5, 21.5]);
        expect(curveBounds([], NOW, 22, 2)).toBeUndefined();
    });

    it("gives the reading nearest the pointer, where its curve draws it", () => {
        const series: Series = [
            [NOW - 30 * HOUR, 99],
            [NOW - 20 * HOUR, 18],
            [NOW - 10 * HOUR, 20],
        ];
        expect(readingAt(series, NOW, 22, 2, NOW - 14 * HOUR, 30)).toEqual({ time: NOW - 10 * HOUR, value: 20, y: 15 });
        expect(readingAt(series, NOW, 22, 2, NOW - HOUR, 30)).toEqual({ time: NOW, value: 22, y: 1 });
        expect(readingAt(series, NOW, 22, 2, NOW - 24 * HOUR, 30)).toEqual({ time: NOW - 20 * HOUR, value: 18, y: 29 });
        expect(readingAt([], NOW, 22, 2, NOW, 30)).toBeUndefined();
    });
});

describe("items", () => {
    it("are named by their area, and not where two share one", () => {
        const hass = home();
        const items = itemsOf(
            hass,
            config({
                items: [
                    { temperature: "sensor.kitchen_temperature", humidity: "sensor.kitchen_humidity" },
                    { temperature: "sensor.hall_temperature" },
                    { temperature: "sensor.missing" },
                ],
            }),
        );
        expect(items.map((item) => item.name)).toEqual(["Kitchen", "Hall", "sensor.missing"]);
        expect(items.map((item) => item.missing)).toEqual([false, false, true]);
        const shared = itemsOf(
            hass,
            config({ items: [{ temperature: "sensor.kitchen_temperature" }, { temperature: "sensor.kitchen_plug_temperature" }] }),
        );
        // Without formatEntityName, the frontend's own, the sensor's friendly name or its ID stands in for the device's.
        expect(shared.map((item) => item.name)).toEqual(["sensor.kitchen_temperature", "sensor.kitchen_plug_temperature"]);
        const named = itemsOf(
            hass,
            config({
                items: [{ temperature: "sensor.kitchen_temperature" }, { temperature: "sensor.kitchen_plug_temperature", name: "Plug" }],
            }),
        );
        expect(named.map((item) => item.name)).toEqual(["Kitchen", "Plug"]);
    });

    it("are named by their device where two share an area", () => {
        const hass = home();
        hass.formatEntityName = (state, parts) =>
            parts[0]?.type === "device" ? hass.devices![hass.entities![state.entity_id]!.device_id!]!.name! : "";
        const items = itemsOf(
            hass,
            config({ items: [{ temperature: "sensor.kitchen_temperature" }, { temperature: "sensor.kitchen_plug_temperature" }] }),
        );
        expect(items.map((item) => item.name)).toEqual(["Kitchen sensor", "Coffee plug"]);
    });

    it("aren't marked by the humidity left behind by a temperature sensor that is gone, nor is its history asked for", () => {
        const items = itemsOf(
            home(),
            config({ humidity_max: 40, items: [{ temperature: "sensor.missing", humidity: "sensor.kitchen_humidity" }] }),
        );
        expect(items[0]).toMatchObject({ missing: true, humidity: null, status: {} });
        expect(sensorsByUnit(items).size).toBe(0);
    });

    it("have a low battery under the threshold, not at it", () => {
        const items = [{ temperature: "sensor.kitchen_temperature" }];
        const [kitchen] = itemsOf(home(), config({ items }));
        expect(batteryLow(config({ battery_threshold: 12 }), kitchen!)).toBe(false);
        expect(batteryLow(config({ battery_threshold: 13 }), kitchen!)).toBe(true);
    });

    it("take the battery's level from the states now, and its sensor from a registry that has changed", () => {
        const hass = home();
        expect(batteryOf(hass, "sensor.kitchen_temperature")?.level).toBe(12);
        hass.states = { ...hass.states, "sensor.kitchen_battery": state("sensor.kitchen_battery", "90", { device_class: "battery" }) };
        expect(batteryOf(hass, "sensor.kitchen_temperature")?.level).toBe(90);
        const moved = { entity_id: "sensor.kitchen_battery", device_id: "h" };
        hass.entities = { ...hass.entities, "sensor.kitchen_battery": moved };
        expect(batteryOf(hass, "sensor.kitchen_temperature")).toBeUndefined();
        expect(batteryOf(hass, "sensor.hall_temperature")?.entity).toBe("sensor.kitchen_battery");
    });

    it("carry their readings, battery and thermostat", () => {
        const [kitchen, hall] = itemsOf(
            home(),
            config({
                items: [
                    {
                        temperature: "sensor.kitchen_temperature",
                        humidity: "sensor.kitchen_humidity",
                        climate: "climate.kitchen_heat_pump",
                    },
                    { temperature: "sensor.hall_temperature", humidity: "sensor.hall_humidity", name: "Entrance" },
                ],
            }),
        );
        expect(kitchen).toMatchObject({
            temperature: 21.4,
            humidity: 44,
            battery: 12,
            batteryEntity: "sensor.kitchen_battery",
            status: {},
        });
        expect(kitchen!.climate?.entity_id).toBe("climate.kitchen_heat_pump");
        expect(hall).toMatchObject({ name: "Entrance", humidity: null, battery: undefined, status: { temperature: "cold" } });
    });

    it("are grouped with the ungrouped first and the groups in the order they appear", () => {
        const items = itemsOf(
            home(),
            config({
                items: [
                    { temperature: "sensor.yard_temperature", group: "Outside" },
                    { temperature: "sensor.kitchen_temperature" },
                    { temperature: "sensor.hall_temperature", group: " Outside " },
                ],
            }),
        );
        expect(groupsOf(items).map((g) => [g.name, g.items.map((i) => i.entity)])).toEqual([
            ["", ["sensor.kitchen_temperature"]],
            ["Outside", ["sensor.yard_temperature", "sensor.hall_temperature"]],
        ]);
    });
});

describe("filling in from areas", () => {
    it("takes the sensor that measures humidity too over a plug's, with the area's thermostat, and an area's only sensor", () => {
        expect(itemsFromAreas(home())).toEqual([
            { temperature: "sensor.hall_temperature" },
            { temperature: "sensor.kitchen_temperature", humidity: "sensor.kitchen_humidity", climate: "climate.kitchen_heat_pump" },
            { temperature: "sensor.yard_temperature" },
        ]);
    });

    it("leaves out a device the card already has, by any of its sensors", () => {
        const hass = home();
        hass.states["sensor.hall_floor_temperature"] = state("sensor.hall_floor_temperature", "16", { device_class: "temperature" });
        hass.entities!["sensor.hall_floor_temperature"] = { entity_id: "sensor.hall_floor_temperature", device_id: "h" };
        expect(itemsFromAreas(hass, [{ temperature: "sensor.hall_floor_temperature" }]).map((item) => item.temperature)).not.toContain(
            "sensor.hall_temperature",
        );
    });

    it("leaves out what the card already has", () => {
        expect(itemsFromAreas(home(), [{ temperature: "sensor.kitchen_temperature" }]).map((item) => item.temperature)).toEqual([
            "sensor.hall_temperature",
            "sensor.yard_temperature",
        ]);
    });
});

describe("edges", () => {
    it("counts a curve point exactly an hour ago, and one exactly two hours old, but nothing older", () => {
        expect(trendOf([[NOW - HOUR, 20]], NOW, 20.5, 0.2)).toBe("up");
        expect(trendOf([[NOW - 2 * HOUR, 20]], NOW, 20.5, 0.2)).toBe("up");
        expect(trendOf([[NOW - 2 * HOUR - 1, 20]], NOW, 20.5, 0.2)).toBeUndefined();
    });

    it("passes over a point just under an hour old for the one before it", () => {
        expect(trendOf([[NOW - HOUR + 1, 20]], NOW, 20.5, 0.2)).toBeUndefined();
        const series: Series = [
            [NOW - 90 * 60_000, 20.4],
            [NOW - HOUR + 1, 20],
        ];
        expect(trendOf(series, NOW, 20.5, 0.2)).toBe("flat");
    });

    it("leaves hidden, diagnostic and unavailable sensors out of the areas", () => {
        const hass = home();
        hass.entities!["sensor.hall_temperature"]!.hidden = true;
        hass.entities!["sensor.kitchen_temperature"]!.entity_category = "diagnostic";
        hass.states["sensor.yard_temperature"]!.state = "unavailable";
        // The kitchen's plug is left, as the only sensor there that counts.
        expect(itemsFromAreas(hass).map((item) => item.temperature)).toEqual(["sensor.kitchen_plug_temperature"]);
    });

    it("gives an area's items no thermostat when it has two", () => {
        const hass = home();
        hass.states["climate.kitchen_radiator"] = state("climate.kitchen_radiator", "heat");
        hass.entities!["climate.kitchen_radiator"] = { entity_id: "climate.kitchen_radiator", device_id: "c" };
        expect(itemsFromAreas(hass).find((item) => item.temperature === "sensor.kitchen_temperature")?.climate).toBeUndefined();
    });

    it("finds a battery only in a reading battery sensor on the same device", () => {
        const hass = home();
        expect(batteryOf(hass, "sensor.kitchen_temperature")).toEqual({ entity: "sensor.kitchen_battery", level: 12 });
        hass.states["sensor.kitchen_battery"]!.state = "unknown";
        // The humidity sensor on the same device, which reads a percentage, is no battery either.
        expect(batteryOf(hass, "sensor.kitchen_temperature")).toBeUndefined();
        expect(batteryOf(hass, "sensor.not_in_registry")).toBeUndefined();
    });

    it("takes an entity's own area over its device's", () => {
        const hass = home();
        hass.entities!["sensor.kitchen_plug_temperature"]!.area_id = "hall";
        expect(areaOf(hass, "sensor.kitchen_plug_temperature")).toBe("hall");
        expect(areaOf(hass, "sensor.kitchen_temperature")).toBe("kitchen");
    });

    it("shows a sensor listed twice once, by its first entry", () => {
        const items = itemsOf(
            home(),
            config({
                items: [
                    { temperature: "sensor.hall_temperature", name: "First" },
                    { temperature: "sensor.hall_temperature", name: "Second" },
                ],
            }),
        );
        expect(items.map((item) => item.name)).toEqual(["First"]);
    });

    it("asks for each item's history in its own unit, its humidity along with it", () => {
        const hass = home();
        hass.states["sensor.yard_temperature"]!.attributes.unit_of_measurement = "°F";
        const items = itemsOf(
            hass,
            config({
                items: [
                    { temperature: "sensor.kitchen_temperature", humidity: "sensor.kitchen_humidity" },
                    { temperature: "sensor.yard_temperature" },
                    { temperature: "sensor.hall_temperature", humidity: "sensor.kitchen_humidity" },
                ],
            }),
        );
        expect([...sensorsByUnit(items)]).toEqual([
            ["°C", ["sensor.kitchen_temperature", "sensor.kitchen_humidity", "sensor.hall_temperature"]],
            ["°F", ["sensor.yard_temperature"]],
        ]);
    });
});

describe("the readings' range", () => {
    const range = (items: ClimateOverviewCardConfig["items"], extra: Partial<ClimateOverviewCardConfig> = {}) =>
        rangeNow(itemsOf(home(), config({ items, ...extra })));
    const kitchen = { temperature: "sensor.kitchen_temperature" };
    const hall = { temperature: "sensor.hall_temperature" };

    it("is of the items held to the card's range, so a yard or a cellar doesn't widen it", () => {
        const yard = { temperature: "sensor.yard_temperature", comfort: "none" as const };
        expect(range([kitchen, hall, yard])).toEqual({ low: 17.5, high: 21.4, unit: "°C" });
        expect(range([kitchen, { ...hall, comfort: "own" }])).toEqual({ low: 21.4, high: 21.4, unit: "°C" });
    });

    it("is nothing for readings in different units", () => {
        const hass = home();
        hass.states["sensor.hall_temperature"]!.attributes.unit_of_measurement = "°F";
        expect(rangeNow(itemsOf(hass, config({ items: [kitchen, hall] })))).toBeUndefined();
    });

    it("is of every item when none is held to a range, and nothing without a reading", () => {
        expect(range([kitchen, { temperature: "sensor.yard_temperature" }], { comfort: false })).toEqual({
            low: -4.2,
            high: 21.4,
            unit: "°C",
        });
        expect(range([{ temperature: "sensor.missing" }])).toBeUndefined();
    });
});
