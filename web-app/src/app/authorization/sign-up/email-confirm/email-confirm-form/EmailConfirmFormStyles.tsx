import {makeStyles} from "@fluentui/react-components";
import {signUpSharedStyles} from "../../SignUpSharedStyles.tsx";
import {authorizationSharedStyles} from "../../../AuthorizationSharedStyles.tsx";

export const useEmailConfirmFormStyles = makeStyles({
    signUpCompletionForm: signUpSharedStyles.signUpCompletionForm,
    authHasAccount: signUpSharedStyles.authHasAccount,
    authorizationFormSection: authorizationSharedStyles.authorizationFormSection,
});
