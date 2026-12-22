import {makeStyles, tokens} from "@fluentui/react-components";
import {authorizationSharedStyles} from "../../AuthorizationSharedStyles.tsx";

export const useAccountRecoveryFormStyles = makeStyles({
    signUpCompletionForm: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS,
    },
    authHasAccount: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },
    authorizationFormSection: authorizationSharedStyles.authorizationFormSection,
});
