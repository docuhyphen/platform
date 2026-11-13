import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpDocumentationNavStyles = makeStyles({
    nav: {
        flex: 1,
        minWidth: 0,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
    },
    navWide: {
        flex: "0 0 auto",
        width: "300px",
        borderRight: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
    navArticleItem: {
        display: "flex",
        justifyContent: "flex-start",
        width: "100%",
        maxWidth: "none",
        minWidth: 0,
        textAlign: "left",
        padding: `${tokens.spacingVerticalSNudge} ${tokens.spacingHorizontalL} ${tokens.spacingVerticalSNudge} ${tokens.spacingHorizontalXXXL}`,
        color: tokens.colorNeutralForeground2,
        fontWeight: tokens.fontWeightRegular,
        lineHeight: tokens.lineHeightBase300,
        ":hover": {
            backgroundColor: tokens.colorNeutralBackground1Hover,
            color: tokens.colorNeutralForeground1,
        },
    },
    navArticleItemActive: {
        color: tokens.colorBrandForeground1,
        fontWeight: tokens.fontWeightSemibold,
    },
    navGroupHeading: {
        display: "block",
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL} ${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalXXL}`,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground3,
    },
    navArticleList: {
        display: "flex",
        flexDirection: "column",
        paddingBottom: tokens.spacingVerticalXS,
    },
    searchContainer: {
        padding: `${tokens.spacingVerticalMNudge} ${tokens.spacingHorizontalL}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        flexShrink: 0,
    },
    searchInput: {
        width: "100%",
        maxWidth: "none",
    },
    searchResultItem: {
        flexDirection: "column",
        alignItems: "flex-start",
        paddingLeft: tokens.spacingHorizontalL,
    },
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
    searchNoResults: {
        display: "block",
        padding: tokens.spacingHorizontalL,
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase300,
        textAlign: "center",
    },
});
