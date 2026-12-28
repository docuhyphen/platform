import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP} from "../shared.ts";
import {sectionStyles} from "../sectionStyles.ts";

export const useProcessCatalogSectionStyles = makeStyles({
    wrapper: {
        ...sectionStyles.wrapper,
        backgroundColor: tokens.colorNeutralBackground2,
    },

    container: sectionStyles.container,

    introduction: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacingVerticalM,
    },

    hint: {
        margin: 0,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
        textAlign: "center",
    },

    heading: {
        ...sectionStyles.heading,
        textAlign: "center",
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingHorizontalL,
        margin: 0,
        padding: 0,
        listStyleType: "none",

        [BREAKPOINT_TABLET_UP]: {
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        },

        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        },
    },
});
