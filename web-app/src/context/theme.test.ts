import {describe, expect, it} from "vitest";
import {contrastRatio, darkTheme, mainBrand} from "./theme.ts";

const textForegroundColors = (theme: Record<string, unknown>): [string, string][] =>
    Object.entries(theme).flatMap(([key, value]): [string, string][] =>
        /^color\w*Foreground/.test(key)
        && !/Disabled|OnBrand|OnLight|Inverted|Static|Alpha/.test(key)
        && typeof value === "string"
        && /^#[0-9a-f]{6}$/i.test(value)
            ? [[key, value]]
            : []);

describe("theme text contrast", () =>
{
    it("keeps every dark text foreground at 4.5:1 or more on the dark surface", () =>
    {
        const failures = textForegroundColors(darkTheme)
            .map(([key, color]) => ({key, ratio: contrastRatio(color, darkTheme.colorNeutralBackground1)}))
            .filter(({ratio}) => ratio < 4.5);

        expect(failures).toEqual([]);
    });

    it("moves dark link and brand text along the brand ramp", () =>
    {
        expect(darkTheme.colorBrandForegroundLink.toLowerCase()).toBe(mainBrand[130].toLowerCase());
        expect(darkTheme.colorBrandForeground1.toLowerCase()).toBe(mainBrand[130].toLowerCase());
    });
});
