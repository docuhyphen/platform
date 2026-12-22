import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useOrganizationEditorFormStyles = makeStyles({
    seatUsage: {
        display: "flex",
        flexWrap: "wrap",
        ...shorthands.gap(tokens.spacingHorizontalL),
    },
    statusOptions: {
        display: "flex",
        flexWrap: "wrap",
        ...shorthands.gap(tokens.spacingHorizontalL),
    },
    entitlements: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        ...shorthands.gap(tokens.spacingVerticalS),
    },
});
