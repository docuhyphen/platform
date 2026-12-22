import {makeStyles, tokens} from "@fluentui/react-components";

export const useTrustedOrganizationRecipientsStyles = makeStyles({
    container: {
        display: "grid",
        gap: tokens.spacingVerticalM,
        width: "100%",
    },
    verification: {
        color: tokens.colorNeutralForeground2,
    },
});
