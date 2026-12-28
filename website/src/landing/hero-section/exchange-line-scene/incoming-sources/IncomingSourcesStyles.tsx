import {makeStyles} from "@fluentui/react-components";
import {REDUCED_MOTION} from "../../../shared.ts";

export const useIncomingSourcesStyles = makeStyles({
    float: {
        animationDuration: "7s",
        animationIterationCount: "infinite",
        animationDirection: "alternate",
        animationTimingFunction: "ease-in-out",
        animationPlayState: "var(--exchange-line-play-state, paused)",
        animationName: {
            from: {transform: "translateY(-7px)"},
            to: {transform: "translateY(9px)"},
        },

        [REDUCED_MOTION]: {
            animationPlayState: "paused",
        },
    },

    offbeat: {
        animationDelay: "-3s",
    },

    late: {
        animationDelay: "-5s",
    },
});
