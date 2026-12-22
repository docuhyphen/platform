import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useUserSubscriptionFieldsStyles = makeStyles({
    grid: {display: "grid", gridTemplateColumns: "1fr 1fr", ...shorthands.gap(tokens.spacingHorizontalM), "@media (max-width: 600px)": {gridTemplateColumns: "1fr"}},
});
