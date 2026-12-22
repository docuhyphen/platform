import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpDocumentationBreadcrumbStyles = makeStyles({
    breadcrumbRow: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: tokens.spacingHorizontalSNudge,
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
    },
    crumbLink: {
        fontSize: tokens.fontSizeBase200,
    },
    crumbSeparator: {
        color: tokens.colorNeutralForeground4,
    },
});
