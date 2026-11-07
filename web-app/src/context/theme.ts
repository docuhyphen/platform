import {
    BrandVariants,
    createDarkTheme,
    createLightTheme,
    Theme,
} from "@fluentui/react-components";

export type ThemeMode = "light" | "dark" | "system";

export const mainBrand: BrandVariants = {
    10: "#030204",
    20: "#17161E",
    30: "#232433",
    40: "#2D2F46",
    50: "#363C59",
    60: "#3E496C",
    70: "#455681",
    80: "#4B6496",
    90: "#5073AB",
    100: "#5482C1",
    110: "#5691D7",
    120: "#5EA1E7",
    130: "#77AFEB",
    140: "#8FBEEE",
    150: "#A7CDF2",
    160: "#BFDBF5",
};

export const lightTheme: Theme = {
    ...createLightTheme(mainBrand),
};

function lighten(hex: string, ratio: number): string {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return hex;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 0xff;
    const g = (n >> 8) & 0xff;
    const b = n & 0xff;
    const lr = Math.round(r + (255 - r) * ratio);
    const lg = Math.round(g + (255 - g) * ratio);
    const lb = Math.round(b + (255 - b) * ratio);
    return (
        "#" +
        [lr, lg, lb]
            .map((v) => v.toString(16).padStart(2, "0"))
            .join("")
    );
}

const baseDarkTheme = createDarkTheme(mainBrand);

const LIGHTEN_RATIO = 0.08;
const tokensToLighten: (keyof Theme)[] = [
    "colorNeutralBackground1",
    "colorNeutralBackground1Hover",
    "colorNeutralBackground1Pressed",
    "colorNeutralBackground1Selected",
    "colorNeutralBackground2",
    "colorNeutralBackground2Hover",
    "colorNeutralBackground2Pressed",
    "colorNeutralBackground2Selected",
    "colorNeutralBackground3",
    "colorNeutralBackground3Hover",
    "colorNeutralBackground3Pressed",
    "colorNeutralBackground3Selected",
    "colorNeutralBackground4",
    "colorNeutralBackground4Hover",
    "colorNeutralBackground4Pressed",
    "colorNeutralBackground4Selected",
    "colorNeutralBackground5",
    "colorNeutralBackground5Hover",
    "colorNeutralBackground5Pressed",
    "colorNeutralBackground5Selected",
    "colorNeutralBackground6",
    "colorNeutralBackgroundAlpha",
    "colorNeutralBackgroundAlpha2",
    "colorNeutralBackgroundStatic",
    "colorNeutralBackgroundInverted",
    "colorSubtleBackground",
    "colorSubtleBackgroundHover",
    "colorSubtleBackgroundPressed",
    "colorSubtleBackgroundSelected",
    "colorNeutralStencil1",
    "colorNeutralStencil2",
    "colorNeutralStencil1Alpha",
    "colorNeutralStencil2Alpha",
    "colorBackgroundOverlay",
    "colorScrollbarOverlay",
    "colorNeutralStroke1",
    "colorNeutralStroke2",
    "colorNeutralStroke3",
];

const lightenedOverrides = tokensToLighten.reduce<Partial<Theme>>((acc, key) => {
    const value = baseDarkTheme[key];
    if (typeof value === "string" && /^#?[0-9a-f]{6}$/i.test(value)) {
        (acc as Record<string, string>)[key as string] = lighten(value, LIGHTEN_RATIO);
    }
    return acc;
}, {});

export const darkTheme: Theme = {
    ...baseDarkTheme,
    ...lightenedOverrides,
};

darkTheme.colorBrandForeground1 = mainBrand[110];
darkTheme.colorBrandForeground2 = mainBrand[120];

const MIN_TEXT_CONTRAST = 4.5;
const HEX_COLOR = /^#?[0-9a-f]{6}$/i;
const LIFTABLE_FOREGROUND = /^color\w*Foreground/;
const NON_TEXT_SURFACE_FOREGROUND = /Disabled|OnBrand|OnLight|Inverted|Static|Alpha/;

function relativeLuminance(hex: string): number {
    const n = parseInt(hex.replace("#", ""), 16);
    const [r, g, b] = [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff].map((channel) => {
        const value = channel / 255;
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(first: string, second: string): number {
    const a = relativeLuminance(first);
    const b = relativeLuminance(second);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const brandSteps = Object.values(mainBrand).map((step) => step.toLowerCase());

function liftToContrast(color: string, background: string): string {
    const brandIndex = brandSteps.indexOf(color.toLowerCase());
    if (brandIndex >= 0) {
        const brandStep = brandSteps
            .slice(brandIndex)
            .find((step) => contrastRatio(step, background) >= MIN_TEXT_CONTRAST);
        if (brandStep) return brandStep;
    }
    let candidate = color;
    for (let ratio = 0.02; contrastRatio(candidate, background) < MIN_TEXT_CONTRAST && ratio <= 1; ratio += 0.02) {
        candidate = lighten(color, ratio);
    }
    return candidate;
}

const darkTextSurface = darkTheme.colorNeutralBackground1;

for (const key of Object.keys(darkTheme)) {
    const value = (darkTheme as unknown as Record<string, unknown>)[key];
    if (!LIFTABLE_FOREGROUND.test(key) || NON_TEXT_SURFACE_FOREGROUND.test(key)) continue;
    if (typeof value !== "string" || !HEX_COLOR.test(value)) continue;
    if (contrastRatio(value, darkTextSurface) >= MIN_TEXT_CONTRAST) continue;
    (darkTheme as unknown as Record<string, string>)[key] = liftToContrast(value, darkTextSurface);
}

