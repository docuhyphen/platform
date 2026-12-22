import {makeStyles, tokens} from "@fluentui/react-components";
import {authorizationSharedStyles} from "../../../AuthorizationSharedStyles.tsx";

export const useEmailConfirmValidatingStyles = makeStyles({
    validatingSpinnerContainer: {
        display: "flex",
        justifyContent: "center",
        padding: `${tokens.spacingVerticalM} 0`,
    },
    authorizationFormSection: authorizationSharedStyles.authorizationFormSection,
});
