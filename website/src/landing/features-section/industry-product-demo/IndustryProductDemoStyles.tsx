import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../shared.ts";

export const useIndustryProductDemoStyles = makeStyles({
    demo: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        width: "100%",
        minWidth: 0,
    },

    actions: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
    },

    frame: {
        position: "relative",
        isolation: "isolate",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusLarge,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
    },

    body: {
        display: "flex",
        minWidth: 0,
    },

    bodyWide: {
        [BREAKPOINT_DESKTOP_UP]: {
            height: "38rem",
        },
    },
});
