import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useUserSubscriptionEditorDialogStyles = makeStyles({
    dialogBody: {width: "min(680px, calc(100vw - 32px))", maxHeight: "calc(100vh - 64px)"},
    dialogContent: {display: "flex", flexDirection: "column", overflowY: "auto", ...shorthands.gap(tokens.spacingVerticalM)},
    footer: {display: "flex", justifyContent: "flex-end", ...shorthands.gap(tokens.spacingHorizontalS)},
});
