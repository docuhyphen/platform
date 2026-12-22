import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useOrganizationSubscriptionFieldsStyles = makeStyles({
    policyGrid: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
        ...shorthands.gap(tokens.spacingHorizontalM),
        "@media (max-width: 600px)": {
            gridTemplateColumns: "1fr",
        },
    },
});
