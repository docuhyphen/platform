import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeWorkflowTabSharedStyles} from "../ExchangeWorkflowTabSharedStyles.tsx";

export const useWorkflowSummaryCardStyles = makeStyles({
    summaryCard: {
        padding: tokens.spacingHorizontalM,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXS,
    },
    summaryNameRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        flexWrap: "wrap",
    },
    summaryMetaRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
    },
    metaText: exchangeWorkflowTabSharedStyles.metaText,
    progressRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        marginTop: tokens.spacingVerticalXS,
    },
    progressBar: {
        flexGrow: 1,
    },
    slaRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        marginTop: tokens.spacingVerticalXS,
    },
});
