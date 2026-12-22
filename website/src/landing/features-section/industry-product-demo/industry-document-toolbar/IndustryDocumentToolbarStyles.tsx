import {makeStyles, tokens} from "@fluentui/react-components";

export const useIndustryDocumentToolbarStyles = makeStyles({
    toolbar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "3rem",
        padding: tokens.spacingHorizontalS,
        marginBottom: tokens.spacingVerticalS,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground1,
        boxSizing: "border-box",
    },
});
