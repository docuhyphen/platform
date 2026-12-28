import {tokens} from "@fluentui/react-components";
import type {GriffelStyle} from "@fluentui/react-components";
import {
    BREAKPOINT_DESKTOP_UP,
    BREAKPOINT_TABLET_UP,
    SECTION_PADDING_DESKTOP,
    SECTION_PADDING_MOBILE,
    WIDTH_CONTENT,
} from "./shared.ts";

export const sectionStyles = {
    wrapper: {
        width: "100%",
        boxSizing: "border-box",
        padding: SECTION_PADDING_MOBILE,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,

        [BREAKPOINT_TABLET_UP]: {
            padding: SECTION_PADDING_DESKTOP,
        },
    },

    container: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXL,
        width: "100%",
        maxWidth: WIDTH_CONTENT,
        margin: "0 auto",

        [BREAKPOINT_DESKTOP_UP]: {
            gap: `calc(${tokens.spacingVerticalXXL} * 1.75)`,
        },
    },

    heading: {
        margin: 0,
        maxWidth: "44rem",
        color: tokens.colorNeutralForeground1,
        fontSize: "clamp(1.75rem, 3.6vw, 2.5rem)",
        lineHeight: 1.18,
        fontWeight: tokens.fontWeightSemibold,
        letterSpacing: "-0.015em",
        textWrap: "balance",
    },
} satisfies Record<string, GriffelStyle>;
