import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpArticleTableStyles = makeStyles({
    tableScroller: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
        overflowX: "auto",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusMedium,
    },
    tableCell: {
        verticalAlign: "top",
        paddingTop: tokens.spacingVerticalXS,
        paddingBottom: tokens.spacingVerticalXS,
        overflowWrap: "anywhere",
    },
});
