import {makeStyles, tokens} from "@fluentui/react-components";
import {sectionStyles} from "../sectionStyles.ts";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, TOUCH_TARGET} from "../shared.ts";

export const useContactInfoSectionStyles = makeStyles({
    wrapper: {
        ...sectionStyles.wrapper,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    container: {
        ...sectionStyles.container,

        [BREAKPOINT_DESKTOP_UP]: {
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr)",
            gap: `calc(${tokens.spacingHorizontalXXXL} * 2)`,
        },
    },

    introduction: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,

        [BREAKPOINT_DESKTOP_UP]: {
            order: 1,
        },
    },

    heading: sectionStyles.heading,

    subheading: {
        maxWidth: "40rem",
        margin: 0,
        color: tokens.colorNeutralForeground2,
        fontSize: "1.125rem",
        lineHeight: 1.55,
    },

    actions: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
        marginTop: tokens.spacingVerticalL,

        [BREAKPOINT_TABLET_UP]: {
            flexDirection: "row",
        },
    },

    action: {
        minHeight: TOUCH_TARGET,
    },

    cards: {
        display: "flex",
        flexDirection: "column",
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
});
