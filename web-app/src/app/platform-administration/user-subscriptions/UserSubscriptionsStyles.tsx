import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useUserSubscriptionsStyles = makeStyles({
    container: {display: "flex", flexDirection: "column", ...shorthands.gap(tokens.spacingVerticalM)},
    toolbar: {display: "flex", flexWrap: "wrap", ...shorthands.gap(tokens.spacingHorizontalS)},
    pagination: {display: "flex", justifyContent: "flex-end", alignItems: "center", ...shorthands.gap(tokens.spacingHorizontalS)},
});
