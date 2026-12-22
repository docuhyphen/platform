import {GriffelStyle, tokens} from "@fluentui/react-components";

export const helpDocumentationNavSharedStyles = {
    navArticleList: {
        display: "flex",
        flexDirection: "column",
        paddingBottom: tokens.spacingVerticalXS,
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
} satisfies Record<string, GriffelStyle>;
