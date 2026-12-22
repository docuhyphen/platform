import {GriffelStyle, tokens} from "@fluentui/react-components";

export const exchangeInitiationSharedStyles = {
    dialogTitle1: {
        display: "flex",
        justifyContent: "space-between",
    },
    sharingDetailsInput: {
        flex: 1,
    },
    exchangeDocumentsDropdown: {
        marginRight: tokens.spacingHorizontalXXXL,
        minWidth: "100px",
        "@media (max-width: 768px)": {
            marginRight: 0,
            width: "100%",
            minWidth: 0,
        },
    },
    shadingExchangeDocumentCard: {
        flex: 1,
    },
    iconDeleteFilled: {
        color: tokens.colorPaletteRedForeground1,
    },
    exchangeDocumentsRestriction: {
        display: "flex",
        gap: tokens.spacingHorizontalS,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        "@media (max-width: 768px)": {
            flexDirection: "column",
            alignItems: "stretch",
            gap: tokens.spacingHorizontalM,
        },
    },
    exchangeDocumentsRestrictionField: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        minWidth: 0,
        "@media (max-width: 768px)": {
            flexDirection: "column",
            alignItems: "stretch",
            gap: tokens.spacingHorizontalS,
        },
    },
    exchangeDocumentsTabContent: {
        display: "flex",
        gap: tokens.spacingHorizontalL,
        flexDirection: "column",
    },
    addDocumentButtonContainer: {
        display: "flex",
        justifyContent: "center",
        marginBottom: tokens.spacingVerticalL,
        gap: tokens.spacingHorizontalL,
    },
} satisfies Record<string, GriffelStyle>;
