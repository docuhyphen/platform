import {makeStyles, tokens} from "@fluentui/react-components";
import {authorizationSharedStyles} from "../authorization/AuthorizationSharedStyles.tsx";

export const useAppSessionExpiredStyles = makeStyles({
    mutedText: {
        color: tokens.colorNeutralForeground3,
    },
    auth: authorizationSharedStyles.auth,
    authSection: authorizationSharedStyles.authSection,
    authSection1: authorizationSharedStyles.authSection1,
    authorizationFormSection: authorizationSharedStyles.authorizationFormSection,
    authSection2: authorizationSharedStyles.authSection2,
});
