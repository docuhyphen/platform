import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpArticleBadgesStyles = makeStyles({
    badges: {
        display: "flex",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalXS,
        marginBottom: tokens.spacingVerticalM,
    },
});
