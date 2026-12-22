import {makeStyles, tokens} from "@fluentui/react-components";

const wireFlow = {
    from: {strokeDashoffset: 0},
    to: {strokeDashoffset: "-1.5rem"},
};

export const useOrchestrationWiresStyles = makeStyles({
    wireLayer: {
        position: "absolute",
        zIndex: 1,
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "visible",
        pointerEvents: "none",
    },

    wire: {
        fill: "none",
        stroke: tokens.colorBrandStroke1,
        strokeWidth: tokens.strokeWidthThin,
        strokeLinecap: "round",
        strokeDasharray: "0.5rem 0.35rem",
        opacity: 0.65,
        animationName: wireFlow,
        animationDuration: "3s",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
    },
});
