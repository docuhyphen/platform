import {describe, expect, it} from "vitest";
import {contrastRatio, darkTheme, mainBrand} from "./theme.ts";

const textForegroundKeys = (theme: Record<string, unknown>) =>
    Object.keys(theme).filter((key) =>
        /^color\w*Foreground/.test(key)
        && !/Disabled|OnBrand|OnLight|Inverted|Static|Alpha/.test(key)
        && typeof theme[key] === "string"
        && /^#[0-9a-f]{6}$/i.test(theme[key] as string));

describe("theme text contrast", () =>
{
    it("keeps every dark text foreground at 4.5:1 or more on the dark surface", () =>
    {
        const theme = darkTheme as unknown as Record<string, string>;
        const failures = textForegroundKeys(theme)
            .map((key) => ({key, ratio: contrastRatio(theme[key], darkTheme.colorNeutralBackground1)}))
            .filter(({ratio}) => ratio < 4.5);

        expect(failures).toEqual([]);
    });

    it("moves dark link and brand text along the brand ramp", () =>
    {
        expect(darkTheme.colorBrandForegroundLink.toLowerCase()).toBe(mainBrand[130].toLowerCase());
        expect(darkTheme.colorBrandForeground1.toLowerCase()).toBe(mainBrand[130].toLowerCase());
    });
});
