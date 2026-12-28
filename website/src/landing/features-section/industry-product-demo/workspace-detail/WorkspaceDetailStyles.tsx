import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useWorkspaceDetailStyles = makeStyles({
    detail: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minWidth: 0,
    },

    panel: {
        boxSizing: "border-box",
        minHeight: "25rem",
        padding: tokens.spacingHorizontalL,
    },

    panelWide: {
        [BREAKPOINT_DESKTOP_UP]: {
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
            padding: `${tokens.spacingVerticalXL} ${tokens.spacingHorizontalXL}`,
        },
    },
});
