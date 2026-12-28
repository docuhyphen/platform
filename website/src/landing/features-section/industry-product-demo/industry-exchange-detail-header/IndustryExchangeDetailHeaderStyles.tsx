import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useIndustryExchangeDetailHeaderStyles = makeStyles({
    header: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
            gap: tokens.spacingHorizontalM,
            height: "3rem",
            padding: `0 ${tokens.spacingHorizontalL}`,
        },
    },

    title: {
        display: "block",
        minWidth: 0,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
        fontWeight: tokens.fontWeightSemibold,
    },

    actions: {
        display: "flex",
        flexShrink: 0,
        gap: tokens.spacingHorizontalXS,
    },
});
