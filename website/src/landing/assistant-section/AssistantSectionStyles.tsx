import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, CARD_RADIUS} from "../shared.ts";
import {sectionStyles} from "../sectionStyles.ts";

export const useAssistantSectionStyles = makeStyles({
    wrapper: {
        ...sectionStyles.wrapper,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    container: {
        ...sectionStyles.container,
        boxSizing: "border-box",
        padding: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXL}`,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground3,

        [BREAKPOINT_TABLET_UP]: {
            padding: `calc(${tokens.spacingHorizontalXXXL} * 1.5)`,
        },

        [BREAKPOINT_DESKTOP_UP]: {
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            alignItems: "center",
            gap: `calc(${tokens.spacingHorizontalXXXL} * 2)`,
            padding: `calc(${tokens.spacingHorizontalXXXL} * 2)`,
        },
    },

    copy: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalL,
    },

    availability: {
        padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalM}`,
        borderRadius: tokens.borderRadiusCircular,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandStroke1}`,
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },

    heading: sectionStyles.heading,

    text: {
        maxWidth: "31rem",
        margin: 0,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
    },
});
