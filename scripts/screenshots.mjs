/**
 * Writes docs/screenshots.json, the plan hass-screenshots takes the README's images from: a made-up home with its rooms'
 * temperature and humidity now and their last 24 hours as the recorder's 5-minute statistics, which the plan answers in
 * place of Home Assistant, as only hourly statistics can be imported. Every value is invented and the same on every run.
 *
 *   node scripts/screenshots.mjs
 */
import { writeFile } from "node:fs/promises";

import * as prettier from "prettier";

const CLOCK = "2026-11-24T19:40:00+02:00";
const NOW = Date.parse(CLOCK);
const STEP = 5 * 60_000;
const ROWS = 288;

/** A room's day: its level, how much the day warms it, the hour it peaks, its humidity, and a shower or a sauna's spike. */
const ROOMS = [
    { id: "living_room", name: "Living room", t: 21.2, swing: 0.9, peak: 18, h: 41, battery: 86, climate: true },
    { id: "kitchen", name: "Kitchen", t: 20.6, swing: 1.2, peak: 17.5, h: 45, battery: 74 },
    { id: "bedroom", name: "Bedroom", t: 19.3, swing: 0.6, peak: 16, h: 47, battery: 9 },
    { id: "study", name: "Study", t: 22.4, swing: 1.1, peak: 15, h: 37, battery: 91 },
    { id: "guest_room", name: "Guest room", t: 19.8, swing: 0.4, peak: 14, h: 43, battery: 64 },
    { id: "bathroom", name: "Bathroom", t: 17.9, swing: 0.3, peak: 20, h: 52, battery: 55, spike: { at: 7.25, height: 19 } },
    { id: "toilet", name: "Toilet", t: 23.6, swing: 0.5, peak: 12, h: 38, battery: 80, rise: 0.6 },
];
const CELLAR = { id: "wine_cellar", name: "Wine cellar", t: 12.8, swing: 0.2, peak: 16, h: 68, battery: 70 };
const OUTSIDE = { id: "yard", name: "Yard", t: -3.4, swing: 2.6, peak: 14, h: 88, battery: 77 };

/** A deterministic wobble, so a curve looks measured but every run draws the same. */
function noise(seed, i) {
    const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
    return x - Math.floor(x) - 0.5;
}

function seedOf(text) {
    return [...text].reduce((sum, c) => sum + c.charCodeAt(0), 0);
}

const hourOf = (time) => (new Date(time).getUTCHours() + 2 + new Date(time).getUTCMinutes() / 60) % 24;

/** A room's temperature and humidity at a time: the day's warmth, a slow wobble, and a spike that fades after it. */
function reading(room, time, i) {
    const seed = seedOf(room.id);
    const day = Math.cos(((hourOf(time) - room.peak) / 24) * 2 * Math.PI);
    // The last hour climbs for a room whose arrow points up.
    const rise = room.rise && NOW - time < 3_600_000 ? room.rise * (1 - (NOW - time) / 3_600_000) : 0;
    let t = room.t + room.swing * day + 0.08 * noise(seed, i) + rise;
    let h = room.h - 2 * day + 0.6 * noise(seed + 7, i);
    if (room.spike) {
        const since = (hourOf(time) - room.spike.at + 24) % 24;
        if (since < 3) {
            h += room.spike.height * Math.exp(-since * 2);
            t += 0.9 * Math.exp(-since * 2);
        }
    }
    return [t, h];
}

const round = (value, digits) => Math.round(value * 10 ** digits) / 10 ** digits;

const states = {};
const statistics = {};
const entities = {};
const devices = {};

function addRoom(room) {
    const temperature = `sensor.${room.id}_temperature`;
    const humidity = `sensor.${room.id}_humidity`;
    const battery = `sensor.${room.id}_battery`;
    const rows = { [temperature]: [], [humidity]: [] };
    for (let i = 0; i < ROWS; i++) {
        const start = NOW - (ROWS - i) * STEP;
        const [t, h] = reading(room, start + STEP / 2, i);
        const [t2] = reading(room, start + STEP, i + 0.5);
        rows[temperature].push({
            start,
            mean: round(t, 2),
            min: round(Math.min(t, t2) - 0.03, 2),
            max: round(Math.max(t, t2) + 0.03, 2),
        });
        rows[humidity].push({ start, mean: round(h, 1) });
    }
    const [t, h] = reading(room, NOW, ROWS);
    states[temperature] = {
        state: String(round(t, 1)),
        attributes: {
            unit_of_measurement: "°C",
            device_class: "temperature",
            state_class: "measurement",
            friendly_name: `${room.name} Temperature`,
        },
    };
    states[humidity] = {
        state: String(round(h, 0)),
        attributes: {
            unit_of_measurement: "%",
            device_class: "humidity",
            state_class: "measurement",
            friendly_name: `${room.name} Humidity`,
        },
    };
    states[battery] = {
        state: String(room.battery),
        attributes: {
            unit_of_measurement: "%",
            device_class: "battery",
            state_class: "measurement",
            friendly_name: `${room.name} Battery`,
        },
    };
    const device = `${room.id}_sensor`;
    devices[device] = { name: `${room.name} sensor`, area_id: room.id };
    for (const entity of [temperature, humidity, battery]) entities[entity] = { device_id: device };
    Object.assign(statistics, rows);
    return { temperature, humidity };
}

const items = ROOMS.map((room) => ({
    ...addRoom(room),
    name: room.name,
    ...(room.climate ? { climate: "climate.living_room_heat_pump" } : {}),
}));
const cellar = {
    ...addRoom(CELLAR),
    name: CELLAR.name,
    group: "Other",
    comfort: "own",
    temperature_min: 10,
    temperature_max: 14,
    humidity_min: 55,
    humidity_max: 75,
};
const yard = { ...addRoom(OUTSIDE), name: OUTSIDE.name, group: "Other", comfort: "none" };
states["climate.living_room_heat_pump"] = {
    state: "heat",
    attributes: {
        hvac_modes: ["off", "heat", "cool"],
        temperature: 21.5,
        current_temperature: 21.4,
        hvac_action: "heating",
        friendly_name: "Heat pump",
    },
};

const card = { type: "custom:climate-overview-card", title: "Home", icon: "mdi:home-thermometer-outline", items: [...items, cellar, yard] };
const plan = {
    clock: CLOCK,
    states,
    entities,
    devices,
    commands: { "recorder/statistics_during_period": [{ result: statistics }] },
    shots: [
        { name: "rows", width: 440, card },
        { name: "tiles", width: 440, card: { ...card, layout: "tiles", items: items.slice(0, 6) } },
        { name: "compact", width: 440, card: { ...card, layout: "compact" } },
        { name: "line", width: 440, card: { ...card, layout: "line" } },
    ],
};
const file = new URL("../docs/screenshots.json", import.meta.url);
// Formatted as the repo's check expects, so a new plan needs no run of Prettier of its own.
const options = await prettier.resolveConfig(file);
await writeFile(file, await prettier.format(JSON.stringify(plan), { ...options, parser: "json" }));
