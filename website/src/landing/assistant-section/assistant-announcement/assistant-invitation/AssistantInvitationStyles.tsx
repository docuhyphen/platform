import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, REDUCED_MOTION, TOUCH_TARGET} from "../../../shared.ts";

export const useAssistantInvitationStyles = makeStyles({
    invitation: {
        position: "fixed",
        right: tokens.spacingHorizontalL,
        bottom: tokens.spacingVerticalL,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        maxWidth: `calc(100% - 2 * ${tokens.spacingHorizontalL})`,
        boxSizing: "border-box",
        padding: tokens.spacingHorizontalXXS,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
        animationName: {
            from: {opacity: 0, transform: "translateY(0.5rem)"},
            to: {opacity: 1, transform: "translateY(0)"},
        },
        animationDuration: tokens.durationUltraSlow,
        animationTimingFunction: tokens.curveDecelerateMid,

        [BREAKPOINT_TABLET_UP]: {
            right: tokens.spacingHorizontalXXL,
            bottom: tokens.spacingVerticalXXL,
        },

        [REDUCED_MOTION]: {
            animationName: "none",
        },
    },

    openButton: {
        minWidth: 0,
        minHeight: TOUCH_TARGET,
        paddingRight: tokens.spacingHorizontalS,
        fontWeight: tokens.fontWeightRegular,
    },

    dismissButton: {
        flexShrink: 0,
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,
        color: tokens.colorNeutralForeground3,
    },
});
