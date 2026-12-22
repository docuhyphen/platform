import {makeStyles} from "@fluentui/react-components";
import {authorizationSharedStyles} from "../../AuthorizationSharedStyles.tsx";

export const useOAuthLinkConfirmStyles = makeStyles({
    auth: authorizationSharedStyles.auth,
    authSection: authorizationSharedStyles.authSection,
    authSection1: authorizationSharedStyles.authSection1,
    authorizationFormSection: authorizationSharedStyles.authorizationFormSection,
});
