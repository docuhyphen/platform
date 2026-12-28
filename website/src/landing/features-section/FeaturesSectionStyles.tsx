import {makeStyles, tokens} from "@fluentui/react-components";
import {sectionStyles} from "../sectionStyles.ts";
import {TOUCH_TARGET} from "../shared.ts";

export const useFeaturesSectionStyles = makeStyles({
    wrapper: {
        ...sectionStyles.wrapper,
        borderTopWidth: 0,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    container: sectionStyles.container,

    introduction: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacingVerticalL,
        textAlign: "center",
    },

    heading: {
        ...sectionStyles.heading,
        textAlign: "center",
    },

    readButton: {
        minHeight: TOUCH_TARGET,
    },
});
