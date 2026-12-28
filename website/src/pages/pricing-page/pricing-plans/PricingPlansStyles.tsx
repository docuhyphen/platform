import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, TOUCH_TARGET} from "../../../landing/shared.ts";
import {pageSectionStyles} from "../../../shared/pageSectionStyles.ts";

export const usePricingPlansStyles = makeStyles({
    wrapper: {
        ...pageSectionStyles.wrapper,
        paddingTop: tokens.spacingVerticalL,

        [BREAKPOINT_TABLET_UP]: {
            ...pageSectionStyles.wrapper[BREAKPOINT_TABLET_UP],
            paddingTop: tokens.spacingVerticalL,
        },
    },

    container: pageSectionStyles.container,

    billing: {
        alignSelf: "center",
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingHorizontalL,
        margin: 0,
        padding: 0,
        listStyleType: "none",

        [BREAKPOINT_TABLET_UP]: {
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        },
    },

    action: {
        width: "100%",
        minHeight: TOUCH_TARGET,
    },
});
