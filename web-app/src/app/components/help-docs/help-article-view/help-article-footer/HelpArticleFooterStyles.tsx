import {makeStyles, tokens} from "@fluentui/react-components";
import {helpArticleViewSharedStyles} from "../HelpArticleViewSharedStyles.tsx";

export const useHelpArticleFooterStyles = makeStyles({
    footer: {
        marginTop: tokens.spacingVerticalXL,
        paddingTop: tokens.spacingVerticalM,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
    heading: helpArticleViewSharedStyles.heading,
    relatedList: {
        margin: `0 0 ${tokens.spacingVerticalL}`,
        paddingLeft: tokens.spacingHorizontalXL,
    },
    listItem: helpArticleViewSharedStyles.listItem,
    pager: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
    },
    pagerText: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
    },
    pagerCaption: {
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
    },
    pagerNext: {
        marginLeft: "auto",
    },
    pagerTextNext: {
        alignItems: "flex-end",
        textAlign: "right",
    },
});
