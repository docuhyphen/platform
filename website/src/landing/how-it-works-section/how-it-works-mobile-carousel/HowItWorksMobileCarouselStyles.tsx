import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../shared.ts";

export const useHowItWorksMobileCarouselStyles = makeStyles({
    mobileCarouselWrapper: {
        display: "none",

        [BREAKPOINT_MOBILE]: {
            display: "flex",
            flexDirection: "column",
            gap: tokens.spacingVerticalL,
        },
    },

    mobileCarousel: {
        width: "100%",
    },

    mobileCarouselSlider: {
        width: "100%",
        gap: tokens.spacingHorizontalM,
    },

    mobileCarouselCard: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
        width: "78%",
        minWidth: "78%",
        maxWidth: "78%",
    },

    mobileNavigation: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.spacingHorizontalM,
        width: "78%",
        maxWidth: "78%",
        margin: "0 auto",
    },

    mobileNavButton: {
        flex: "0 0 auto",
        minWidth: "unset",
    },

    mobileStepCount: {
        color: tokens.colorNeutralForeground2,
        fontWeight: tokens.fontWeightSemibold,
        whiteSpace: "nowrap",
    },
});
