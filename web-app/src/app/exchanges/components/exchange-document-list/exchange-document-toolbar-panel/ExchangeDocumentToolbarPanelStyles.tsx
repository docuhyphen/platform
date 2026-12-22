import {makeStyles} from "@fluentui/react-components";

export const useExchangeDocumentToolbarPanelStyles = makeStyles({
    toolbarWrapper: {
        width: "100%",
        overflow: "hidden",
        transformOrigin: "top",
    },
    toolbarLeaving: {
        animationName: {
            from: {opacity: 1, transform: "translateY(0) scaleY(1)"},
            to: {opacity: 0, transform: "translateY(-8px) scaleY(0.95)"},
        },
        animationDuration: "180ms",
        animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    },
    toolbarEntering: {
        animationName: {
            from: {opacity: 0, transform: "translateY(-8px) scaleY(0.95)"},
            to: {opacity: 1, transform: "translateY(0) scaleY(1)"},
        },
        animationDuration: "180ms",
        animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    },
});
