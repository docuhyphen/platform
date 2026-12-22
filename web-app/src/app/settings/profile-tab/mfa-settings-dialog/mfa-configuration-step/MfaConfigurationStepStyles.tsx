import {makeStyles, tokens} from "@fluentui/react-components";

export const useMfaConfigurationStepStyles = makeStyles({
    methodChange: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalM,
    },
    methodChangeCopy: {
        flexGrow: 1,
        flexBasis: "240px",
    },
    options: {
        display: "flex",
        flexDirection: "column",
    },
    appStoreBadgeImage: {
        height: "32px",
        width: "auto",
    },
    downloadLinks: {
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalM,
        paddingTop: tokens.spacingVerticalS,
        "& a": {
            height: "32px",
            display: "inline-flex",
            alignItems: "center",
            lineHeight: 0,
            overflow: "hidden",
        },
    },
    playStoreBadgeImage: {
        height: "46px",
        width: "auto",
    },
});
