import {makeStyles, tokens} from "@fluentui/react-components";

export const useBlueprintDetailsTabStyles = makeStyles({
    detailsFields: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
        paddingBottom: tokens.spacingVerticalS,
    },
});
