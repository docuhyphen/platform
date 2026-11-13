import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpArticleViewStyles = makeStyles({
    content: {
        flex: 1,
        minWidth: 0,
        overflowY: "auto",
        padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalXXL} ${tokens.spacingVerticalXXL}`,
        color: tokens.colorNeutralForeground2,
        lineHeight: tokens.lineHeightBase300,
        fontSize: tokens.fontSizeBase300,
        "@media (max-width: 768px)": {
            padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL} ${tokens.spacingVerticalXL}`,
        },
    },
    paragraph: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
    },
    heading: {
        margin: `${tokens.spacingVerticalL} 0 ${tokens.spacingVerticalS}`,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
    },
    list: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
        paddingLeft: tokens.spacingHorizontalXL,
    },
    listItem: {
        marginBottom: tokens.spacingVerticalSNudge,
    },
    note: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
        borderLeft: `${tokens.strokeWidthThicker} solid ${tokens.colorBrandStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: tokens.colorNeutralBackground3,
        color: tokens.colorNeutralForeground1,
    },
    code: {
        fontFamily: tokens.fontFamilyMonospace,
        fontSize: tokens.fontSizeBase200,
        padding: `0 ${tokens.spacingHorizontalXXS}`,
        borderRadius: tokens.borderRadiusSmall,
        backgroundColor: tokens.colorNeutralBackground3,
        overflowWrap: "anywhere",
    },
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
    badges: {
        display: "flex",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalXS,
        marginBottom: tokens.spacingVerticalM,
    },
    footer: {
        marginTop: tokens.spacingVerticalXL,
        paddingTop: tokens.spacingVerticalM,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
    relatedList: {
        margin: `0 0 ${tokens.spacingVerticalL}`,
        paddingLeft: tokens.spacingHorizontalXL,
    },
    pager: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
    },
    pagerNext: {
        marginLeft: "auto",
    },
    pagerText: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
    },
    pagerTextNext: {
        alignItems: "flex-end",
        textAlign: "right",
    },
    pagerCaption: {
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
    },
});
