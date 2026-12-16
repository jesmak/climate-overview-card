import { describe, expect, it } from "vitest";

import { numberText } from "../src/format";

describe("a number", () => {
    it("is written in the viewer's language with the digits asked for", () => {
        expect(numberText("fi", 21, 1)).toBe("21,0");
        expect(numberText("en", 21.04, 1)).toBe("21.0");
        expect(numberText("en", 21.04, 0)).toBe("21");
    });

    it("has no minus when it rounds to zero", () => {
        expect(numberText("en", -0.04, 1)).toBe("0.0");
        expect(numberText("en", -0.06, 1)).toBe("-0.1");
    });
});
