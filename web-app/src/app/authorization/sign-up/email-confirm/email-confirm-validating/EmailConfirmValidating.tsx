import {Spinner, Subtitle1} from "@fluentui/react-components";
import {useEmailConfirmValidatingStyles} from "./EmailConfirmValidatingStyles.tsx";

const EmailConfirmValidating = () =>
{
    const signUpStyles = useEmailConfirmValidatingStyles();

    return <div
        id={"email-confirm-validating"}
        className={signUpStyles.authorizationFormSection}>
        <Subtitle1
            id={"email-confirm-validating-title"}
            align={"center"}>
            Checking your verification link
        </Subtitle1>
        <div
            id={"email-confirm-validating-spinner-container"}
            className={signUpStyles.validatingSpinnerContainer}>
            <Spinner
                id={"email-confirm-validating-spinner"}
                size={"medium"}
                label={"Validating..."}
            />
        </div>
    </div>;
};

export default EmailConfirmValidating;
