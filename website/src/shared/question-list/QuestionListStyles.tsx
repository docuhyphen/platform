import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../landing/shared.ts";
import {pageSectionStyles} from "../pageSectionStyles.ts";

export const useQuestionListStyles = makeStyles({
    wrapper: {
        ...pageSectionStyles.wrapper,
        backgroundColor: tokens.colorNeutralBackground2,
    },

    container: pageSectionStyles.container,

    heading: pageSectionStyles.heading,

    list: {
        alignSelf: "center",
        width: "100%",
        maxWidth: "46rem",
    },

    item: {
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    button: {
        minHeight: `calc(${TOUCH_TARGET} * 1.4)`,
        paddingLeft: 0,
        paddingRight: 0,
    },

    panel: {
        margin: `0 0 ${tokens.spacingVerticalL}`,
    },

    answer: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
    },
});
