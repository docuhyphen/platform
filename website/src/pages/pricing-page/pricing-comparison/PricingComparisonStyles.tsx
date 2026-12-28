import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, TOUCH_TARGET} from "../../../landing/shared.ts";
import {pageSectionStyles} from "../../../shared/pageSectionStyles.ts";

export const usePricingComparisonStyles = makeStyles({
    wrapper: pageSectionStyles.wrapper,

    container: pageSectionStyles.container,

    heading: pageSectionStyles.heading,

    planPicker: {
        width: "100%",

        [BREAKPOINT_TABLET_UP]: {
            display: "none",
        },
    },

    groups: {
        width: "100%",
    },

    group: {
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    groupButton: {
        minHeight: `calc(${TOUCH_TARGET} * 1.4)`,
        paddingLeft: 0,
        paddingRight: 0,
        fontWeight: tokens.fontWeightSemibold,
    },

    panel: {
        margin: `0 0 ${tokens.spacingVerticalXL}`,
    },

    note: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
    },
});
