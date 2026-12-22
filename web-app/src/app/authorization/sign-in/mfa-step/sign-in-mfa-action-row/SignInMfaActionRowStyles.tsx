import {makeStyles, tokens} from "@fluentui/react-components";

export const useSignInMfaActionRowStyles = makeStyles({
    actionRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalS,
    },
});
