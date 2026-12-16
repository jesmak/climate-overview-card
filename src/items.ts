/**
 * What the card shows of each item: its readings, its name, the comfort range it is held to and whether it is outside it,
 * its thermostat and battery, and from the recorder its last 24 hours, the lowest and highest reading in them and which
 * way the temperature is going. Also the items an editor fills in from the areas.
 */
import { CELSIUS, DEFAULT_BATTERY_THRESHOLD, DEFAULT_HUMIDITY, FAHRENHEIT, HISTORY_HOURS, MIN_SPAN } from "./const";
import type { HassEntity, HomeAssistant } from "./hass";
import type { ClimateOverviewCardConfig, ComfortBounds, ItemConfig } from "./types";

const HOUR_MS = 3_600_000;

export interface Range {
    temperatureMin: number;
    temperatureMax: number;
    humidityMin: number;
    humidityMax: number;
}

export interface Status {
    temperature?: "cold" | "warm";
    humidity?: "dry" | "humid";
}

export interface Item {
    config: ItemConfig;
    entity: string;
    name: string;
    /** Whether Home Assistant has no such sensor, as after its entity was renamed. */
    missing: boolean;
    /** The reading, or null while the sensor has none. */
    temperature: number | null;
    humidity: number | null;
    unit: string;
    /** The comfort range it is held to, or undefined when it is held to none. */
    range?: Range;
    status: Status;
    climate?: HassEntity;
    /** The battery level of the temperature sensor's device, in percent, and its sensor, when it has one. */
    battery?: number;
    batteryEntity?: string;
    group: string;
}

/** A sensor's history as times in milliseconds and readings, oldest first. */
export type Series = [number, number][];

/** A reading, or null for a state that is none, such as unavailable. */
function numberOf(state: HassEntity | undefined): number | null {
    if (!state) return null;
    const value = Number.parseFloat(state.state);
    return Number.isFinite(value) ? value : null;
}

function isFahrenheit(unit: string): boolean {
    return unit === "°F";
}

/** The least a temperature curve spans in `unit`. */
export function temperatureSpan(unit: string): number {
    return isFahrenheit(unit) ? MIN_SPAN.fahrenheit : MIN_SPAN.celsius;
}

/** The card's own defaults for the temperature's unit, overridden by what the configuration sets. */
export function cardDefaults(config: ClimateOverviewCardConfig, unit: string) {
    const base = isFahrenheit(unit) ? FAHRENHEIT : CELSIUS;
    return {
        temperatureMin: config.temperature_min ?? base.temperature_min,
        temperatureMax: config.temperature_max ?? base.temperature_max,
        humidityMin: config.humidity_min ?? DEFAULT_HUMIDITY.humidity_min,
        humidityMax: config.humidity_max ?? DEFAULT_HUMIDITY.humidity_max,
        trendThreshold: config.trend_threshold ?? base.trend_threshold,
    };
}

/** The range an item is held to: the card's, its own with any bound it leaves out taken from the card's, or none. */
export function rangeOf(config: ClimateOverviewCardConfig, item: ItemConfig, unit: string): Range | undefined {
    if (config.comfort === false || item.comfort === "none") return undefined;
    const card = cardDefaults(config, unit);
    const own: ComfortBounds = item.comfort === "own" ? item : {};
    return {
        temperatureMin: own.temperature_min ?? card.temperatureMin,
        temperatureMax: own.temperature_max ?? card.temperatureMax,
        humidityMin: own.humidity_min ?? card.humidityMin,
        humidityMax: own.humidity_max ?? card.humidityMax,
    };
}

export function statusOf(temperature: number | null, humidity: number | null, range: Range | undefined): Status {
    if (!range) return {};
    const status: Status = {};
    if (temperature !== null && temperature < range.temperatureMin) status.temperature = "cold";
    if (temperature !== null && temperature > range.temperatureMax) status.temperature = "warm";
    if (humidity !== null && humidity < range.humidityMin) status.humidity = "dry";
    if (humidity !== null && humidity > range.humidityMax) status.humidity = "humid";
    return status;
}

export function outside(item: Item): boolean {
    return Boolean(item.status.temperature || item.status.humidity);
}

export function areaOf(hass: HomeAssistant, entity: string): string | undefined {
    const entry = hass.entities?.[entity];
    if (entry?.area_id) return entry.area_id;
    const device = entry?.device_id ? hass.devices?.[entry.device_id] : undefined;
    return device?.area_id ?? undefined;
}

function deviceName(hass: HomeAssistant, state: HassEntity): string {
    if (hass.formatEntityName && hass.entities?.[state.entity_id]?.device_id) return hass.formatEntityName(state, [{ type: "device" }]);
    return String(state.attributes.friendly_name ?? state.entity_id);
}

type Entities = NonNullable<HomeAssistant["entities"]>;

/** Each device's sensors, gone through once for each registry, as Home Assistant hands the cards a new one when it changes. */
const deviceSensors = new WeakMap<Entities, Map<string, string[]>>();

function sensorsByDevice(entities: Entities): Map<string, string[]> {
    let devices = deviceSensors.get(entities);
    if (!devices) {
        devices = new Map();
        for (const entry of Object.values(entities)) {
            if (!entry?.device_id || !entry.entity_id.startsWith("sensor.")) continue;
            const sensors = devices.get(entry.device_id);
            if (sensors) sensors.push(entry.entity_id);
            else devices.set(entry.device_id, [entry.entity_id]);
        }
        deviceSensors.set(entities, devices);
    }
    return devices;
}

/** The battery sensor of a sensor's device and its level, when the device has one that reads. */
export function batteryOf(hass: HomeAssistant, entity: string): { entity: string; level: number } | undefined {
    const device = hass.entities?.[entity]?.device_id;
    if (!device || !hass.entities) return undefined;
    for (const sensor of sensorsByDevice(hass.entities).get(device) ?? []) {
        const state = hass.states[sensor];
        if (state?.attributes.device_class !== "battery") continue;
        const level = numberOf(state);
        if (level !== null) return { entity: sensor, level };
    }
    return undefined;
}

/**
 * The items of the configuration. An item with no name of its own is named by its area, or by its device where another
 * unnamed item shares the area, then by the sensor. One whose temperature sensor doesn't exist keeps its place, named by
 * the sensor's id, so a renamed entity shows as missing rather than takes its room off the card.
 */
export function itemsOf(hass: HomeAssistant, config: ClimateOverviewCardConfig): Item[] {
    // A sensor listed twice is shown once, by its first entry.
    const seen = new Set<string>();
    const configured = (config.items ?? []).filter((item) => {
        if (!item?.temperature || seen.has(item.temperature)) return false;
        seen.add(item.temperature);
        return true;
    });
    const areaCounts = new Map<string, number>();
    // An item with a name of its own takes no area's name, so it leaves the area's to the item that needs it.
    for (const item of configured.filter((item) => !item.name)) {
        const area = areaOf(hass, item.temperature);
        if (area) areaCounts.set(area, (areaCounts.get(area) ?? 0) + 1);
    }
    return configured.map((item) => {
        const state = hass.states[item.temperature];
        const unit = String(state?.attributes.unit_of_measurement ?? "");
        const area = areaOf(hass, item.temperature);
        const areaName = area && areaCounts.get(area) === 1 ? hass.areas?.[area]?.name : undefined;
        const temperature = numberOf(state);
        // Of a missing sensor nothing is shown, so its humidity marks nothing either.
        const humidity = state && item.humidity ? numberOf(hass.states[item.humidity]) : null;
        const range = rangeOf(config, item, unit);
        const battery = batteryOf(hass, item.temperature);
        return {
            config: item,
            entity: item.temperature,
            name: item.name || areaName || (state ? deviceName(hass, state) : item.temperature),
            missing: !state,
            temperature,
            humidity,
            unit,
            range,
            status: statusOf(temperature, humidity, range),
            climate: item.climate ? hass.states[item.climate] : undefined,
            battery: battery?.level,
            batteryEntity: battery?.entity,
            group: item.group?.trim() ?? "",
        };
    });
}

/**
 * The items' sensors by the unit of their temperature, so each item's history can be asked for in the unit it shows its
 * reading in, its humidity along with it. An empty unit is a sensor that names none.
 */
export function sensorsByUnit(items: Item[]): Map<string, string[]> {
    const groups = new Map<string, string[]>();
    for (const item of items) {
        if (item.missing) continue;
        const group = groups.get(item.unit) ?? [];
        for (const sensor of [item.entity, item.config.humidity]) if (sensor && !group.includes(sensor)) group.push(sensor);
        groups.set(item.unit, group);
    }
    return groups;
}

/** The lowest and highest temperature now of the items held to the card's own range, or of them all when none is. */
export function rangeNow(items: Item[]): { low: number; high: number; unit: string } | undefined {
    const reading = items.filter((item) => item.temperature !== null);
    const own = reading.filter((item) => item.range && item.config.comfort !== "own");
    const shown = own.length ? own : reading;
    // Readings in different units have no common range.
    if (!shown.length || shown.some((item) => item.unit !== shown[0]!.unit)) return undefined;
    const values = shown.map((item) => item.temperature!);
    return { low: Math.min(...values), high: Math.max(...values), unit: shown[0]!.unit };
}

/** The items in their groups: the ungrouped first under no heading, then each group in the order it first appears. */
export function groupsOf(items: Item[]): { name: string; items: Item[] }[] {
    const groups: { name: string; items: Item[] }[] = [];
    for (const item of items) {
        let group = groups.find((g) => g.name === item.group);
        if (!group) groups.push((group = { name: item.group, items: [] }));
        group.items.push(item);
    }
    return groups.sort((a, b) => Number(Boolean(a.name)) - Number(Boolean(b.name)));
}

export function batteryLow(config: ClimateOverviewCardConfig, item: Item): boolean {
    return config.battery !== false && item.battery !== undefined && item.battery < (config.battery_threshold ?? DEFAULT_BATTERY_THRESHOLD);
}

/** One row of `recorder/statistics_during_period` for 5-minute periods: its start in milliseconds. */
export interface StatisticRow {
    start: number;
    mean?: number | null;
    min?: number | null;
    max?: number | null;
}

/** A curve from 5-minute statistics, each mean at the middle of its five minutes. */
export function seriesFromStatistics(rows: StatisticRow[]): Series {
    return rows.filter((row) => typeof row.mean === "number").map((row) => [row.start + 150_000, row.mean!]);
}

/** One state of `history/history_during_period` with `minimal_response`: the state and when it was last updated, in seconds. */
export interface HistoryRow {
    s: string;
    lu: number;
}

/** A curve from the history, for a sensor the recorder keeps no statistics of. States that are no reading are left out. */
export function seriesFromHistory(rows: HistoryRow[]): Series {
    return rows.map((row): [number, number] => [row.lu * 1000, Number.parseFloat(row.s)]).filter(([, value]) => Number.isFinite(value));
}

/** The lowest and highest of the last 24 hours: of the statistics' own minimums and maximums, the curve and the reading now. */
export function extremes(
    series: Series,
    rows: StatisticRow[] | undefined,
    now: number,
    current: number | null,
): [number, number] | undefined {
    const since = now - HISTORY_HOURS * HOUR_MS;
    const values = [
        ...series.filter(([time]) => time >= since).map(([, value]) => value),
        ...(rows ?? []).filter((row) => row.start >= since).flatMap((row) => [row.min, row.max]),
        current,
    ].filter((value): value is number => typeof value === "number");
    return values.length ? [Math.min(...values), Math.max(...values)] : undefined;
}

/**
 * Which way the temperature is going: the reading now against the curve an hour ago, rising or falling when it has changed
 * by more than the threshold. Undefined without a reading or without an hour of curve.
 */
export function trendOf(series: Series, now: number, current: number | null, threshold: number): "up" | "down" | "flat" | undefined {
    if (current === null) return undefined;
    const then = series.filter(([time]) => time <= now - HOUR_MS).at(-1);
    if (!then || then[0] < now - 2 * HOUR_MS) return undefined;
    const change = current - then[1];
    if (change > threshold) return "up";
    if (change < -threshold) return "down";
    return "flat";
}

/**
 * The curve's bottom and top: its lowest and highest values, widened evenly to at least `span`, and moved back inside
 * `limits` where the widening took them past one, as a humidity's past 100 %.
 */
export function bounds(values: number[], span: number, limits?: [number, number]): [number, number] {
    let low = Math.min(...values);
    let high = Math.max(...values);
    if (high - low >= span) return [low, high];
    const [lowest, highest] = [low, high];
    const middle = (high + low) / 2;
    low = middle - span / 2;
    high = middle + span / 2;
    // Never so far that a value falls outside the curve.
    let shift = 0;
    if (limits && high > limits[1]) shift = -Math.min(high - limits[1], high - highest);
    else if (limits && low < limits[0]) shift = Math.min(limits[0] - low, lowest - low);
    return [low + shift, high + shift];
}

/** A curve's readings: the last 24 hours up to now, ending at the reading now. */
function shownSeries(series: Series, now: number, current: number | null): Series {
    const since = now - HISTORY_HOURS * HOUR_MS;
    const shown: Series = series.filter(([time]) => time >= since && time <= now);
    if (current !== null) shown.push([now, current]);
    return shown;
}

/** Where `value` is drawn in a box `height` tall, from the top, with a pixel of room at the top and bottom for the stroke. */
function drawnY(value: number, [low, high]: [number, number], height: number): number {
    return height - 1 - ((value - low) / (high - low)) * (height - 2);
}

/** The points of a curve in a box `width` by `height`, the last 24 hours across, ending at the reading now. */
export function points(
    series: Series,
    now: number,
    current: number | null,
    span: number,
    width: number,
    height: number,
    limits?: [number, number],
): [number, number][] {
    const shown = shownSeries(series, now, current);
    if (shown.length < 2) return [];
    const since = now - HISTORY_HOURS * HOUR_MS;
    const range = bounds(
        shown.map(([, value]) => value),
        span,
        limits,
    );
    return shown.map(([time, value]) => [((time - since) / (now - since)) * width, drawnY(value, range, height)]);
}

/** The bottom and top of a curve as `points` draws it, or undefined for a curve too short to draw. */
export function curveBounds(
    series: Series,
    now: number,
    current: number | null,
    span: number,
    limits?: [number, number],
): [number, number] | undefined {
    const shown = shownSeries(series, now, current);
    return shown.length < 2
        ? undefined
        : bounds(
              shown.map(([, value]) => value),
              span,
              limits,
          );
}

/**
 * The reading of a curve nearest to `at`, and its place in a box `height` tall, as `points` draws it, or undefined for a
 * curve too short to draw.
 */
export function readingAt(
    series: Series,
    now: number,
    current: number | null,
    span: number,
    at: number,
    height: number,
    limits?: [number, number],
): { time: number; value: number; y: number } | undefined {
    const shown = shownSeries(series, now, current);
    if (shown.length < 2) return undefined;
    let [time, value] = shown[0]!;
    for (const [t, v] of shown) if (Math.abs(t - at) < Math.abs(time - at)) [time, value] = [t, v];
    const range = bounds(
        shown.map(([, v]) => v),
        span,
        limits,
    );
    return { time, value, y: drawnY(value, range, height) };
}

function isSensor(hass: HomeAssistant, entity: string, deviceClass: string): boolean {
    const state = hass.states[entity];
    const entry = hass.entities?.[entity];
    return (
        entity.startsWith("sensor.") &&
        state?.attributes.device_class === deviceClass &&
        !entry?.hidden &&
        !entry?.entity_category &&
        state.state !== "unavailable"
    );
}

/**
 * Items for every area's temperature sensors, one per device, with the humidity and the area's thermostat where there is
 * one. Of an area's devices only those that measure humidity too are taken when there are any, as a plug's or a heat
 * pump's own temperature sensor isn't the room's. Devices already among `existing` are left out, so filling in again adds
 * only what is new.
 */
export function itemsFromAreas(hass: HomeAssistant, existing: ItemConfig[] = []): ItemConfig[] {
    const deviceOf = (entity: string) => hass.entities?.[entity]?.device_id ?? entity;
    const devices = new Set(existing.map((item) => deviceOf(item.temperature)));
    const areas = Object.values(hass.areas ?? {})
        .filter((area) => area !== undefined)
        .sort((a, b) => a.name.localeCompare(b.name));
    const sensors = Object.keys(hass.states).sort();
    const items: ItemConfig[] = [];
    for (const area of areas) {
        const inArea = (deviceClass: string) => sensors.filter((e) => isSensor(hass, e, deviceClass) && areaOf(hass, e) === area.area_id);
        const humidity = inArea("humidity");
        const found = inArea("temperature").map((temperature) => ({
            temperature,
            humidity: humidity.find((h) => deviceOf(h) === deviceOf(temperature)),
        }));
        const withHumidity = found.filter((f) => f.humidity);
        const climates = Object.keys(hass.states).filter((e) => e.startsWith("climate.") && areaOf(hass, e) === area.area_id);
        for (const f of withHumidity.length ? withHumidity : found) {
            if (devices.has(deviceOf(f.temperature))) continue;
            devices.add(deviceOf(f.temperature));
            items.push({
                temperature: f.temperature,
                ...(f.humidity ? { humidity: f.humidity } : {}),
                ...(climates.length === 1 ? { climate: climates[0] } : {}),
            });
        }
    }
    return items;
}
