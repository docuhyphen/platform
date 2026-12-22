import {makeStyles, tokens} from "@fluentui/react-components";
import {helpDocumentationNavSharedStyles} from "../HelpDocumentationNavSharedStyles.tsx";

export const useHelpDocumentationSearchResultsStyles = makeStyles({
    searchNoResults: {
        display: "block",
        padding: tokens.spacingHorizontalL,
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase300,
        textAlign: "center",
    },
    navArticleList: helpDocumentationNavSharedStyles.navArticleList,
    navArticleItem: helpDocumentationNavSharedStyles.navArticleItem,
    searchResultItem: {
        flexDirection: "column",
        alignItems: "flex-start",
        paddingLeft: tokens.spacingHorizontalL,
    },
    navArticleItemActive: helpDocumentationNavSharedStyles.navArticleItemActive,
    searchResultTitle: {
        display: "block",
        fontSize: tokens.fontSizeBase300,
    },
    searchResultSection: {
        display: "block",
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
        marginTop: tokens.spacingVerticalXXS,
    },
    searchResultSnippet: {
        display: "block",
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightRegular,
        color: tokens.colorNeutralForeground3,
        marginTop: tokens.spacingVerticalXXS,
    },
});
