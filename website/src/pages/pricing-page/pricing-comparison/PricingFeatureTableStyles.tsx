import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP} from "../../../landing/shared.ts";

export const usePricingFeatureTableStyles = makeStyles({
    table: {
        width: "100%",
        tableLayout: "fixed",
        borderCollapse: "collapse",
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
        textAlign: "left",
    },

    header: {
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM} ${tokens.spacingVerticalS} 0`,
        color: tokens.colorNeutralForeground2,
        fontWeight: tokens.fontWeightSemibold,
    },

    cell: {
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM} 0`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        verticalAlign: "top",
        overflowWrap: "break-word",
    },

    label: {
        fontWeight: tokens.fontWeightRegular,
        color: tokens.colorNeutralForeground2,
    },

    unselected: {
        display: "none",

        [BREAKPOINT_TABLET_UP]: {
            display: "table-cell",
        },
    },
});
