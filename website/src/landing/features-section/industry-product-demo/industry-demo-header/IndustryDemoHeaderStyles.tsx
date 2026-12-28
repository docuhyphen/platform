import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useIndustryDemoHeaderStyles = makeStyles({
    header: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "flex",
            alignItems: "center",
            gap: tokens.spacingHorizontalL,
            height: "3.75rem",
            boxSizing: "border-box",
            padding: `0 ${tokens.spacingHorizontalL}`,
            borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        },
    },

    brand: {
        display: "flex",
        flex: 1,
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        minWidth: 0,
    },

    logo: {
        display: "block",
        width: "2.25rem",
        height: "auto",
    },

    organization: {
        color: tokens.colorNeutralForeground2,
        whiteSpace: "nowrap",
    },

    actions: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },

    persona: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },

    personaCopy: {
        display: "flex",
        flexDirection: "column",
    },
});
