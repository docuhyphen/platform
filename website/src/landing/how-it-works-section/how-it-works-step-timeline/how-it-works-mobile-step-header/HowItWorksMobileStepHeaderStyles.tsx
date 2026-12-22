import {makeStyles, tokens} from "@fluentui/react-components";
import {howItWorksStepTimelineSharedStyles} from "../HowItWorksStepTimelineSharedStyles.tsx";

export const useHowItWorksMobileStepHeaderStyles = makeStyles({
    mobileStepHeader: {
        display: "flex",
        alignItems: "center",
        width: "100%",
        marginBottom: tokens.spacingVerticalM,
    },

    mobileStepProgressBar: {
        position: "relative",
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        minWidth: 0,
        marginLeft: tokens.spacingHorizontalM,
    },

    lastStepProgressTrack: howItWorksStepTimelineSharedStyles.lastStepProgressTrack,

    mobileStepCompletionDot: howItWorksStepTimelineSharedStyles.completionDot,

    stepCompletionDotVisible: howItWorksStepTimelineSharedStyles.stepCompletionDotVisible,
});
