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
});
