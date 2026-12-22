import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useOrganizationEditorDialogStyles = makeStyles({
    dialogSurface: {
        width: "min(680px, calc(100vw - 32px))",
        maxWidth: "calc(100vw - 32px)",
        maxHeight: "calc(100vh - 32px)",
        boxSizing: "border-box",
    },
    dialogBody: {
        minWidth: 0,
        minHeight: 0,
        maxHeight: "100%",
    },
    content: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        ...shorthands.gap(tokens.spacingVerticalM),
        ...shorthands.padding(tokens.spacingVerticalXS, tokens.spacingHorizontalXS),
    },
    footer: {
        display: "flex",
        justifyContent: "flex-end",
        ...shorthands.gap(tokens.spacingHorizontalS),
    },
});
