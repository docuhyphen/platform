import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeAcceptanceNavigationNoticeStyles = makeStyles({
    navigationActions: {
        display: "flex",
        justifyContent: "flex-end",
        gap: tokens.spacingHorizontalS,
        flexWrap: "wrap",
    },
});
