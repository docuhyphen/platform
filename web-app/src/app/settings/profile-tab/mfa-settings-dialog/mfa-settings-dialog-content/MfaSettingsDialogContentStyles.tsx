import {makeStyles, tokens} from "@fluentui/react-components";

export const useMfaSettingsDialogContentStyles = makeStyles({
    content: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
    },
    error: {
        color: tokens.colorPaletteRedForeground1,
    },
});
