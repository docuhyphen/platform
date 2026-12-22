import {GriffelStyle, tokens} from "@fluentui/react-components";

export const exchangeAcceptanceDialogSharedStyles = {
    section: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalSNudge,
    },
    sectionLabel: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalSNudge,
    },
    sectionIcon: {
        fontSize: tokens.fontSizeBase300,
        color: tokens.colorNeutralForeground3,
        flexShrink: 0,
    },
    labelText: {
        color: tokens.colorNeutralForeground3,
    },
    sectionContent: {
        paddingLeft: tokens.spacingHorizontalXL,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS,
    },
} satisfies Record<string, GriffelStyle>;
