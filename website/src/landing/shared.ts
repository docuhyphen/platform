import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../theme.ts";

export const BREAKPOINT_MOBILE = "@media (max-width: 48em)";
export const BREAKPOINT_COMPACT_NAVIGATION = "@media (max-width: 56em)";
export const WIDTH_CONTENT = "73rem";
export const WIDTH_HERO = "70rem";
export const WIDTH_SUBTITLE = "43.75rem";

export const SECTION_PADDING_DESKTOP = `calc(${tokens.spacingVerticalXXXL} * 2 + ${tokens.spacingVerticalL}) ${tokens.spacingHorizontalXXXL}`;
export const SECTION_PADDING_MOBILE = `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXL}`;
export const MENU_PADDING_DESKTOP = `0 ${tokens.spacingHorizontalXXXL}`;
export const MENU_PADDING_MOBILE = `0 ${tokens.spacingHorizontalL}`;

export const CARD_RADIUS = "1.1rem";
export const SECTION6_RADIUS_DESKTOP = "2rem";
export const SECTION6_RADIUS_MOBILE = "1rem";
export const TITLE_MIN_HEIGHT = "3em";
export const BUTTON_MIN_WIDTH = "8.125rem";
export const HEADER_HEIGHT = "4.5rem";
export const SECTION_TOP_RADIUS = "2.25rem";
export const SUBHEADING_FONT_WEIGHT = "100";
export const HERO_TITLE_FONT_SIZE = "3.75rem";
export const HERO_TITLE_LINE_HEIGHT = "4.5rem";
export const BRAND_SECTION_GRADIENT = `linear-gradient(135deg, ${brandVariants[60]} 0%, ${brandVariants[80]} 55%, ${brandVariants[120]} 100%)`;
export const NAVY_GRADIENT = "linear-gradient(135deg, #20344d 0%, #385980 55%, #7ea6d6 100%)";
export const SLATE_GRADIENT = "linear-gradient(135deg, #2d3953 0%, #4b678c 52%, #99b1cf 100%)";
export const INDIGO_GRADIENT = "linear-gradient(135deg, #2e3558 0%, #5c6da9 50%, #a2b5e8 100%)";
export const TEAL_GRADIENT = "linear-gradient(135deg, #24505a 0%, #3f8391 52%, #8fd0dc 100%)";
export const AZURE_GRADIENT = "linear-gradient(135deg, #243f63 0%, #3f6ba1 54%, #84b5ea 100%)";

export const SIGN_IN_URL = "https://app.docuhyphen.com/sign-in";
export const SIGN_UP_URL = "https://app.docuhyphen.com/sign-up";
export const SALES_EMAIL_URL = "mailto:sales@docuhyphen.com";

