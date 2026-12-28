import {makeStyles} from "@fluentui/react-components";
import {lifePercent, MOVE_EASING, PAGE_SPACING, pageDelay, pageLoop} from "../sceneMotion.ts";
import {travelOffset} from "../sceneProjection.ts";

const MOVE_SHARE = 0.4;

const restingAt = (station: number) =>
{
    const {x, y} = travelOffset(station * PAGE_SPACING);
    return {
        opacity: 1,
        transform: `translate(${x}px, ${y}px) rotate(0deg)`,
        animationTimingFunction: MOVE_EASING,
    };
};

export const useTravellingPagesStyles = makeStyles({
    page: {
        ...pageLoop,
        transformBox: "fill-box",
        transformOrigin: "center",
        animationName: {
            "0%": {
                opacity: 0,
                transform: "translate(150px, -120px) rotate(22deg)",
                animationTimingFunction: "cubic-bezier(0.2, 0.7, 0.2, 1)",
            },
            [lifePercent(0, 0.12)]: {opacity: 1},
            [lifePercent(0, MOVE_SHARE)]: restingAt(0),
            [lifePercent(1, 0)]: restingAt(0),
            [lifePercent(1, MOVE_SHARE)]: restingAt(1),
            [lifePercent(2, 0)]: restingAt(1),
            [lifePercent(2, MOVE_SHARE)]: restingAt(2),
            [lifePercent(3, 0)]: restingAt(2),
            [lifePercent(3, MOVE_SHARE)]: restingAt(3),
            [lifePercent(3, 0.9)]: restingAt(3),
            "100%": {...restingAt(3), opacity: 0},
        },
    },

    seal: {
        ...pageLoop,
        transformBox: "fill-box",
        transformOrigin: "center",
        animationName: {
            "0%": {opacity: 0, transform: "scale(2.2)"},
            [lifePercent(1, 0.78)]: {
                opacity: 0,
                transform: "scale(2.2)",
                animationTimingFunction: "cubic-bezier(0.3, 0, 0.2, 1)",
            },
            [lifePercent(1, 0.88)]: {opacity: 1, transform: "scale(0.92)"},
            [lifePercent(1, 0.94)]: {opacity: 1, transform: "scale(1)"},
            "100%": {opacity: 1, transform: "scale(1)"},
        },
    },

    first: {
        animationDelay: pageDelay(0),
    },

    second: {
        animationDelay: pageDelay(1),
    },

    third: {
        animationDelay: pageDelay(2),
    },

    fourth: {
        animationDelay: pageDelay(3),
    },
});
