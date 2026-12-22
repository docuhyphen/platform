import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeAcceptanceDialogSharedStyles} from "../ExchangeAcceptanceDialogSharedStyles.tsx";

export const useExchangeAcceptanceRequestSummaryStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL
    },
    section: exchangeAcceptanceDialogSharedStyles.section,
    sectionLabel: exchangeAcceptanceDialogSharedStyles.sectionLabel,
    sectionIcon: exchangeAcceptanceDialogSharedStyles.sectionIcon,
    labelText: exchangeAcceptanceDialogSharedStyles.labelText,
    sectionContent: exchangeAcceptanceDialogSharedStyles.sectionContent,
    requesterCaption: {
        color: tokens.colorNeutralForeground2,
        marginTop: tokens.spacingVerticalXXS,
    },
    messageBox: {
        backgroundColor: tokens.colorNeutralBackground3,
        borderRadius: tokens.borderRadiusMedium,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
        borderLeftWidth: tokens.strokeWidthThicker,
        borderLeftStyle: "solid",
        borderLeftColor: tokens.colorBrandBackground,
    },
});
