import {makeStyles, tokens} from "@fluentui/react-components";

export const useOAuthCallbackStyles = makeStyles({
    oauthCallbackContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: tokens.spacingHorizontalL,
        padding: tokens.spacingHorizontalXXXL,
        maxWidth: "480px",
        margin: "0 auto",
    },
    oauthMessageBar: {
        width: "100%",
    },
    oauthSpinnerContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: tokens.spacingHorizontalL,
    },
});
