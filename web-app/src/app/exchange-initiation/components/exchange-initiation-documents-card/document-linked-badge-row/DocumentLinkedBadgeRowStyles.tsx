import {makeStyles, tokens} from "@fluentui/react-components";

export const useDocumentLinkedBadgeRowStyles = makeStyles({
    docLinkedBadgeRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        marginTop: tokens.spacingVerticalSNudge,
    },
});
