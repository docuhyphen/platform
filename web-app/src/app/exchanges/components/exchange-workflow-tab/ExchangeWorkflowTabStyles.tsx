import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeWorkflowTabStyles = makeStyles({
    root: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
    },
    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalM,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground1,
        flexShrink: 0,
    },
    headerTitle: {
        fontSize: tokens.fontSizeBase400,
    },
    content: {
        flexGrow: 1,
        minHeight: 0,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        padding: `0 ${tokens.spacingHorizontalXXS}`,
        boxSizing: "border-box"
    },
    sectionHeading: {
        paddingBottom: tokens.spacingVerticalXS,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        marginBottom: tokens.spacingVerticalXS,
    },
    rejectionBanner: {
        marginBottom: tokens.spacingVerticalXS,
    },
    emptyCard: {
        padding: tokens.spacingHorizontalM,
        color: tokens.colorNeutralForeground3,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },
    centeredState: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: tokens.spacingVerticalXXL,
        gap: tokens.spacingVerticalM,
    },
});
