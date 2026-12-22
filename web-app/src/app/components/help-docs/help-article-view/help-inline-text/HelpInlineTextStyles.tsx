import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpInlineTextStyles = makeStyles({
    code: {
        fontFamily: tokens.fontFamilyMonospace,
        fontSize: tokens.fontSizeBase200,
        padding: `0 ${tokens.spacingHorizontalXXS}`,
        borderRadius: tokens.borderRadiusSmall,
        backgroundColor: tokens.colorNeutralBackground3,
        overflowWrap: "anywhere",
    },
});
