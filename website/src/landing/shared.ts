import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../theme.ts";

export const BREAKPOINT_WIDE_PHONE_UP = "@media (min-width: 23em)";
export const BREAKPOINT_TABLET_UP = "@media (min-width: 48em)";
export const BREAKPOINT_DESKTOP_UP = "@media (min-width: 64em)";
export const MEDIA_QUERY_TABLET_UP = "(min-width: 48em)";
export const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
export const TOUCH_TARGET = "2.75rem";
export const BREAKPOINT_MOBILE = "@media (max-width: 48em)";
export const WIDTH_CONTENT = "73rem";
export const WIDTH_SUBTITLE = "43.75rem";

export const SECTION_PADDING_DESKTOP = `calc(${tokens.spacingVerticalXXXL} * 2 + ${tokens.spacingVerticalL}) ${tokens.spacingHorizontalXXXL}`;
export const SECTION_PADDING_MOBILE = `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXL}`;
export const MENU_PADDING_DESKTOP = `0 ${tokens.spacingHorizontalXXXL}`;
export const MENU_PADDING_MOBILE = `0 ${tokens.spacingHorizontalL}`;

export const CARD_RADIUS = "1.1rem";
export const HEADER_HEIGHT_MOBILE = "3.75rem";
export const HEADER_HEIGHT_DESKTOP = "6rem";
export const SUBHEADING_FONT_WEIGHT = tokens.fontWeightRegular;
export const NAVY_GRADIENT = `linear-gradient(135deg, ${brandVariants[40]} 0%, ${brandVariants[70]} 55%, ${brandVariants[130]} 100%)`;
export const SLATE_GRADIENT = `linear-gradient(135deg, ${brandVariants[50]} 0%, ${brandVariants[80]} 55%, ${brandVariants[140]} 100%)`;
export const INDIGO_GRADIENT = `linear-gradient(135deg, ${brandVariants[30]} 0%, ${brandVariants[60]} 55%, ${brandVariants[120]} 100%)`;
export const TEAL_GRADIENT = `linear-gradient(135deg, ${brandVariants[60]} 0%, ${brandVariants[90]} 55%, ${brandVariants[150]} 100%)`;
export const AZURE_GRADIENT = `linear-gradient(135deg, ${brandVariants[50]} 0%, ${brandVariants[90]} 55%, ${brandVariants[130]} 100%)`;

export const SNIPPET_WASH = `linear-gradient(125deg, ${tokens.colorBrandBackground2} 0%, color-mix(in srgb, ${tokens.colorBrandBackground2} 45%, ${tokens.colorNeutralBackground1}) 55%, color-mix(in srgb, ${tokens.colorPaletteLavenderBackground2} 55%, ${tokens.colorNeutralBackground1}) 100%)`;
export const CARD_WASH = `linear-gradient(125deg, color-mix(in srgb, ${tokens.colorBrandBackground2} 55%, ${tokens.colorNeutralBackground1}) 0%, color-mix(in srgb, ${tokens.colorBrandBackground2} 38%, ${tokens.colorNeutralBackground1}) 50%, color-mix(in srgb, ${tokens.colorPaletteLavenderBackground2} 45%, ${tokens.colorNeutralBackground1}) 100%)`;
export const LAVENDER_CARD_WASH = `linear-gradient(200deg, color-mix(in srgb, ${tokens.colorPaletteLavenderBackground2} 38%, ${tokens.colorNeutralBackground1}) 0%, color-mix(in srgb, ${tokens.colorBrandBackground2} 20%, ${tokens.colorNeutralBackground1}) 100%)`;
export const SKY_CARD_WASH = `linear-gradient(170deg, color-mix(in srgb, ${tokens.colorBrandBackground2} 15%, ${tokens.colorNeutralBackground1}) 0%, color-mix(in srgb, ${tokens.colorBrandBackground2} 50%, ${tokens.colorNeutralBackground1}) 100%)`;
export const SIGN_IN_URL = "https://app.docuhyphen.com/sign-in";
export const SIGN_UP_URL = "https://app.docuhyphen.com/sign-up";
export const SALES_EMAIL_URL = "mailto:sales@docuhyphen.com";

