import {makeStyles, tokens} from "@fluentui/react-components";

export const useIndustryDocumentPageControlsStyles = makeStyles({
    pagesInputContainer: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXXS,
        flexShrink: 0,
    },

    pagesInput: {
        "& input": {
            width: "50px",
            textAlign: "right",
        },
    },

    pagesInputAfter: {
        color: tokens.colorNeutralForeground2,
        whiteSpace: "nowrap",
    },
});
