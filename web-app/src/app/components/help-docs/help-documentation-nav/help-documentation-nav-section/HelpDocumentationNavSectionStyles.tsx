import {makeStyles, tokens} from "@fluentui/react-components";
import {helpDocumentationNavSharedStyles} from "../HelpDocumentationNavSharedStyles.tsx";

export const useHelpDocumentationNavSectionStyles = makeStyles({
    navArticleList: helpDocumentationNavSharedStyles.navArticleList,
    navGroupHeading: {
        display: "block",
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL} ${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalXXL}`,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground3,
    },
    navArticleItem: helpDocumentationNavSharedStyles.navArticleItem,
    navArticleItemActive: helpDocumentationNavSharedStyles.navArticleItemActive,
});
