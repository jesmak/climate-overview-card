import { afterEach, describe, expect, it, vi } from "vitest";

import "../src/climate-overview-card";
import type { ClimateOverviewCard } from "../src/climate-overview-card";
import type { HomeAssistant } from "../src/hass";
import { browserLanguage, translate } from "../src/localize/localize";
import type { ClimateOverviewCardConfig, Layout } from "../src/types";

const sensor = (entity_id: string, state: string, unit: string) => ({
    entity_id,
    state,
    attributes: { unit_of_measurement: unit, friendly_name: entity_id.slice(7) },
});

/** A hall within its range and a warm attic. */
const HASS = {
    language: "en",
    locale: { language: "en" },
    states: {
        "sensor.hall": sensor("sensor.hall", "21", "°C"),
        "sensor.hall_humidity": sensor("sensor.hall_humidity", "40", "%"),
        "sensor.attic": sensor("sensor.attic", "29", "°C"),
    },
    callWS: () => Promise.resolve({}),
} as unknown as HomeAssistant;

const HALL = { temperature: "sensor.hall", humidity: "sensor.hall_humidity", name: "Hall" };
const ATTIC = { temperature: "sensor.attic", name: "Attic" };
const GONE = { temperature: "sensor.gone", name: "Cellar" };

async function card(config: Partial<ClimateOverviewCardConfig>): Promise<ShadowRoot> {
    const element = document.createElement("climate-overview-card") as ClimateOverviewCard;
    element.setConfig({ type: "custom:climate-overview-card", items: [HALL], ...config });
    element.hass = HASS;
    document.body.append(element);
    await element.updateComplete;
    return element.shadowRoot!;
}

const text = (element: Element | null): string => (element?.textContent ?? "").replace(/\s+/g, " ").trim();

afterEach(() => document.body.replaceChildren());

describe("the icon", () => {
    it.each<Layout>(["rows", "line"])("is the default in the state's colour, a custom one, or none in the %s layout", async (layout) => {
        const disc = async (config: Partial<ClimateOverviewCardConfig>) =>
            (await card({ layout, ...config })).querySelector<HTMLElement>(".look-disc");
        const own = (await disc({}))!;
        expect(own.querySelector("ha-icon")!.getAttribute("icon")).toBe("mdi:home-thermometer-outline");
        expect(own.getAttribute("style")).toContain("--co-ok");
        expect((await disc({ items: [HALL, ATTIC] }))!.getAttribute("style")).toContain("--co-humid");
        const custom = (await disc({ icon: "mdi:home", icon_color: false }))!;
        expect(custom.querySelector("ha-icon")!.getAttribute("icon")).toBe("mdi:home");
        expect(custom.getAttribute("style")).toBeNull();
        expect((await disc({ comfort: false }))!.getAttribute("style")).toBeNull();
        expect(await disc({ icon: "" })).toBeNull();
    });

    it("refuses a colour setting that is neither on nor off", () => {
        const config = { type: "custom:climate-overview-card", icon_color: "yes" } as unknown as ClimateOverviewCardConfig;
        const element = document.createElement("climate-overview-card") as ClimateOverviewCard;
        expect(() => element.setConfig(config)).toThrow(translate(browserLanguage(), "common.invalid_icon_color"));
    });
});

describe("the header", () => {
    it("goes when only the count could be in it and no sensor has a reading", async () => {
        const bare = { title: " ", icon: "" };
        expect((await card({ ...bare, items: [GONE] })).querySelector(".look-header")).toBeNull();
        expect((await card(bare)).querySelector(".look-header .pill")).not.toBeNull();
    });

    it("shows a title given as a number", async () => {
        const root = await card({ title: 2026 } as unknown as Partial<ClimateOverviewCardConfig>);
        expect(text(root.querySelector(".look-title"))).toBe("2026");
    });

    it.each<Layout>(["rows", "tiles", "compact", "line"])("takes names and groups given as numbers in the %s layout", async (layout) => {
        const items = [{ ...HALL, name: 2026, group: 1 }] as unknown as ClimateOverviewCardConfig["items"];
        const root = await card({ layout, items });
        expect(root.querySelector("ha-card")!.textContent).toContain(layout === "line" ? "" : "2026");
    });

    it("has only the number or a tick for the count on a narrow card, with the words in its name", async () => {
        const pill = async (width: number, items: ClimateOverviewCardConfig["items"]) => {
            const measured = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(width);
            const root = await card({ items });
            await (root.host as ClimateOverviewCard).updateComplete;
            measured.mockRestore();
            return root.querySelector(".pill")!;
        };
        const out = await pill(299, [HALL, ATTIC]);
        expect(text(out)).toBe("1");
        expect(out.getAttribute("role")).toBe("img");
        expect(out.getAttribute("aria-label")).toBe("1 outside the comfort range");
        const ok = await pill(299, [HALL]);
        expect(ok.querySelector("ha-icon")!.getAttribute("icon")).toBe("mdi:check");
        expect(ok.getAttribute("aria-label")).toBe(translate("en", "common.summary_ok"));
        expect(text(await pill(300, [HALL, ATTIC]))).toBe("1 outside");
    });
});

describe("filling the rows", () => {
    /** The height five rows are drawn at on a page at 75 %, which cuts each half of a row's share to 1/64 px of the screen. */
    const drawn = (share: number, row: number) => 5 * (row + (2 * Math.floor((share / 2) * 0.75 * 64)) / 64 / 0.75);

    it.each([
        ["growing its rows", 46.115],
        ["squeezing them", 40.6875],
        ["a hair over what they can give up", 45.6156],
    ])("settles on a zoomed page when %s", async (_, row) => {
        let measures = 0;
        const width = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(480);
        const box = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            if (!this.classList.contains("groups")) return { top: this.classList.contains("list") ? 34 : 0, width: 480 } as DOMRect;
            if (++measures > 20) throw new Error("The card keeps correcting itself");
            const style = this.closest("ha-card")!.getAttribute("style") ?? "";
            return { height: drawn(parseFloat(/--co-line-share: ([-\d.]+)px/.exec(style)?.[1] ?? "0"), row) } as DOMRect;
        });
        try {
            const element = document.createElement("climate-overview-card") as ClimateOverviewCard;
            const items = [1, 2, 3, 4, 5].map((room) => ({ temperature: `sensor.room_${room}` }));
            element.setConfig({ type: "custom:climate-overview-card", items });
            element.layout = "grid";
            element.hass = HASS;
            document.body.append(element);
            while (!(await element.updateComplete));
            expect(element.shadowRoot!.querySelectorAll(".item")).toHaveLength(5);
            expect(measures).toBeGreaterThan(1);
        } finally {
            width.mockRestore();
            box.mockRestore();
        }
    });
});

describe("what is missing", () => {
    it.each<Layout>(["rows", "tiles", "compact"])(
        "keeps its place with its ID in a popup in the %s layout, and opens nothing",
        async (layout) => {
            const root = await card({ layout, items: [HALL, GONE] });
            const item = root.querySelectorAll<HTMLElement>(".item")[1]!;
            expect(text(item.querySelector(".sub > span"))).toBe("Sensor not found");
            expect(text(item.querySelector(".look-ids"))).toBe("sensor.gone");
            const opened = vi.fn();
            root.host.addEventListener("hass-more-info", opened);
            item.click();
            expect(opened).not.toHaveBeenCalled();
        },
    );

    it("isn't said to be within its range when no sensor has a reading", async () => {
        const root = await card({ items: [GONE] });
        expect(root.querySelector(".pill")).toBeNull();
        expect(root.querySelector(".look-disc")!.getAttribute("style")).toBeNull();
    });

    it("is named on the line, with its ID in the line's popup", async () => {
        const root = await card({ layout: "line", items: [HALL, ATTIC, GONE] });
        expect(text(root.querySelector(".look-rest-long"))).toBe("Attic 29.0° · Cellar –");
        expect([...root.querySelectorAll(".look-rest-item")].map((count) => text(count))).toEqual(["1", "1"]);
        expect(text(root.querySelectorAll(".pop-block")[1]!)).toBe("Cellar Sensor not found sensor.gone");
    });

    it("asks for the sensors when there are none, under the icon and the title alone", async () => {
        const root = await card({ items: [] });
        expect(text(root.querySelector(".look-message-words"))).toBe(translate("en", "common.no_items"));
        expect(text(root.querySelector(".look-header"))).toBe("Climate");
        const line = await card({ items: [], layout: "line" });
        expect(text(line.querySelector(".look-message-words"))).toBe(translate("en", "common.no_items"));
        expect(line.querySelector('[role="button"]')).toBeNull();
    });
});

describe("a click", () => {
    it("on an item opens its temperature sensor, and on its humidity that one", async () => {
        const root = await card({});
        const opened: string[] = [];
        root.host.addEventListener("hass-more-info", (event) => opened.push((event as CustomEvent<{ entityId: string }>).detail.entityId));
        root.querySelector<HTMLElement>(".cover")!.click();
        root.querySelector<HTMLElement>(".h")!.click();
        expect(opened).toEqual(["sensor.hall", "sensor.hall_humidity"]);
    });
});
