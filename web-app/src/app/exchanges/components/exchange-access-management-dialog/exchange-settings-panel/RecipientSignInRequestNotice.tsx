import {MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

const RecipientSignInRequestNotice = () => (
    <DismissibleMessageBar id={"access-mgmt-sign-in-request-notice"}
                           intent={"warning"}>
        <MessageBarBody id={"access-mgmt-sign-in-request-notice-body"}>
            Access links on this Exchange&apos;s requests stop working. Someone added to a request by email who has
            not linked an account can respond again only after you assign their part to a recipient of this Exchange.
        </MessageBarBody>
    </DismissibleMessageBar>
);

export default RecipientSignInRequestNotice;
