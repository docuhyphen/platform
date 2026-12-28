import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useDemoPointerOverlayStyles = makeStyles({
    pointer: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 2,
            display: "block",
            color: tokens.colorNeutralForeground1,
            filter: `drop-shadow(0 0 2px ${tokens.colorNeutralBackground1})`,
            pointerEvents: "none",
            transform: "translate(var(--demo-pointer-x, 50%), var(--demo-pointer-y, 50%))",
            transitionProperty: "transform",
            transitionDuration: "700ms",
            transitionTimingFunction: tokens.curveEasyEase,
        },
    },
});
