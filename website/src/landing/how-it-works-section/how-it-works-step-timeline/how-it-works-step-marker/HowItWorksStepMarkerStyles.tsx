import {makeStyles, tokens} from "@fluentui/react-components";

export const useHowItWorksStepMarkerStyles = makeStyles({
    stepMarker: {
        position: "relative",
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        flexGrow: 0,
        flexBasis: "3.25rem",
        width: "3.25rem",
        minWidth: "3.25rem",
        height: "3.25rem",
        minHeight: "3.25rem",
        aspectRatio: "1 / 1",
        color: tokens.colorBrandForeground1,
        backgroundColor: tokens.colorNeutralBackground1,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandStroke2}`,
        borderRadius: tokens.borderRadiusCircular,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        transitionProperty: "background-color, color, border-color, box-shadow",
        transitionDuration: tokens.durationNormal,
        transitionTimingFunction: tokens.curveEasyEase,
    },

    activeStepMarker: {
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundColor: tokens.colorBrandBackground,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandBackground}`,
        boxShadow: tokens.shadow4,
    },

    lastStepMarker: {
        zIndex: 2,
    },

    number: {
        fontWeight: tokens.fontWeightSemibold,
        lineHeight: tokens.lineHeightBase200,
    },
});
