import {GriffelStyle, tokens} from "@fluentui/react-components";

export const exchangeListSharedStyles = {
    listCard: {
        width: "100%",
        padding: tokens.spacingHorizontalS,
        borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        boxSizing: "border-box",
        minWidth: 0,
        overflow: "hidden",
    },
    listCardItem: {
        display: "flex",
        flexDirection: "row",
        gap: tokens.spacingHorizontalM,
        boxSizing: "border-box",
        maxWidth: "100%",
        minWidth: 0,
    },
    listCardItemDetails: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS,
        flex: 1,
        minWidth: 0,
    },
    listCardItemRow: {
        display: "flex",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalXS,
        minWidth: 0,
    },
    exchangesListSelectedItem: {
        background: tokens.colorNeutralBackground2,
        borderLeft: `${tokens.strokeWidthThicker} solid`,
        transition: "all 0.1s ease",
        borderLeftColor: tokens.colorBrandForeground1,
    },
} satisfies Record<string, GriffelStyle>;
