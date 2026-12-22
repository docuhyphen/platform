import {GriffelStyle, tokens} from "@fluentui/react-components";

export const helpArticleViewSharedStyles = {
    listItem: {
        marginBottom: tokens.spacingVerticalSNudge,
    },
    heading: {
        margin: `${tokens.spacingVerticalL} 0 ${tokens.spacingVerticalS}`,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
    },
} satisfies Record<string, GriffelStyle>;
