import {makeStyles, tokens} from "@fluentui/react-components";
import {helpArticleViewSharedStyles} from "../HelpArticleViewSharedStyles.tsx";

export const useHelpArticleBlockStyles = makeStyles({
    listItem: helpArticleViewSharedStyles.listItem,
    heading: helpArticleViewSharedStyles.heading,
    note: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
        borderLeft: `${tokens.strokeWidthThicker} solid ${tokens.colorBrandStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: tokens.colorNeutralBackground3,
        color: tokens.colorNeutralForeground1,
    },
    list: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
        paddingLeft: tokens.spacingHorizontalXL,
    },
    paragraph: {
        margin: `0 0 ${tokens.spacingVerticalM}`,
    },
});
