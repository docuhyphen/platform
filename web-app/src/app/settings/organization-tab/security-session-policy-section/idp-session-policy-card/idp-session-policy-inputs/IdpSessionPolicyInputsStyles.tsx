import {makeStyles, tokens} from "@fluentui/react-components";

export const useIdpSessionPolicyInputsStyles = makeStyles({
    inputsGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: tokens.spacingHorizontalM,
        marginBottom: tokens.spacingVerticalS,
    },
    inputLabel: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS,
    },
});
