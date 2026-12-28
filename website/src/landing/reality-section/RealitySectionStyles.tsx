import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, TOUCH_TARGET} from "../shared.ts";
import {sectionStyles} from "../sectionStyles.ts";

export const useRealitySectionStyles = makeStyles({
    wrapper: {
        ...sectionStyles.wrapper,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    container: {
        ...sectionStyles.container,

        [BREAKPOINT_DESKTOP_UP]: {
            display: "grid",
            gridTemplateColumns: "minmax(0, 3fr) minmax(0, 2fr)",
            alignItems: "center",
            gap: `calc(${tokens.spacingHorizontalXXXL} * 2)`,
        },
    },

    thesis: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalXXL,

        [BREAKPOINT_DESKTOP_UP]: {
            order: 1,
        },
    },

    heading: {
        ...sectionStyles.heading,
        opacity: 1,
    },

    thesisLine: {
        display: "block",

        ":first-child": {
            opacity: 0.9,
        },

        ":not(:first-child)": {
            marginTop: tokens.spacingVerticalM,
            color: tokens.colorNeutralForeground3,
        },
    },

    readButton: {
        minHeight: TOUCH_TARGET,
    },
});
