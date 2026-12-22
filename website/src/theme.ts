import {createDarkTheme, createLightTheme} from "@fluentui/react-components";
import type {BrandVariants, Theme} from "@fluentui/react-components";

export const brandVariants: BrandVariants = {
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

const fontFamily = "'Manrope Variable', 'Segoe UI', Arial, sans-serif";

export const lightTheme: Theme = {
    ...createLightTheme(brandVariants),
    fontFamilyBase: fontFamily,
};

export const darkTheme: Theme = {
    ...createDarkTheme(brandVariants),
    fontFamilyBase: fontFamily,
    colorBrandForeground1: brandVariants[110],
    colorBrandForeground2: brandVariants[120],
};

