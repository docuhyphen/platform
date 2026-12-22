import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeAcceptanceDialogSharedStyles} from "../ExchangeAcceptanceDialogSharedStyles.tsx";

export const useExchangeAcceptanceDocumentsSummaryStyles = makeStyles({
    section: exchangeAcceptanceDialogSharedStyles.section,
    sectionLabel: exchangeAcceptanceDialogSharedStyles.sectionLabel,
    sectionIcon: exchangeAcceptanceDialogSharedStyles.sectionIcon,
    labelText: exchangeAcceptanceDialogSharedStyles.labelText,
    sectionContent: exchangeAcceptanceDialogSharedStyles.sectionContent,
    documentList: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS,
    },
    documentItem: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },
    documentIcon: {
        fontSize: tokens.fontSizeBase300,
        color: tokens.colorNeutralForeground3,
        flexShrink: 0,
    },
    emptyText: {
        color: tokens.colorNeutralForeground3,
    },
    alreadySharedLabel: {
        color: tokens.colorNeutralForeground2,
        marginTop: tokens.spacingVerticalSNudge,
    },
});
