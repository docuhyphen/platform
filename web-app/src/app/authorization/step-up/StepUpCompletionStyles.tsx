import {makeStyles, tokens} from "@fluentui/react-components";

export const useStepUpCompletionStyles = makeStyles({
    stepUpContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
        alignItems: "center",
        marginTop: `calc(${tokens.spacingVerticalXXXL} + ${tokens.spacingVerticalXXXL} + ${tokens.spacingVerticalL})`,
    },
});
