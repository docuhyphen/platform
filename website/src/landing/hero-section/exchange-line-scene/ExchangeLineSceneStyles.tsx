import {makeStyles} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP} from "../../shared.ts";
import {SCENE_HEIGHT, SCENE_WIDTH} from "./sceneProjection.ts";

export const useExchangeLineSceneStyles = makeStyles({
    stage: {
        "--exchange-line-play-state": "paused",
        position: "relative",
        width: "100%",
        maxWidth: "21rem",
        marginRight: "auto",
        marginLeft: "auto",

        [BREAKPOINT_TABLET_UP]: {
            maxWidth: "35.5rem",
        },

        [BREAKPOINT_DESKTOP_UP]: {
            maxWidth: "min(36.5rem, 97.5%)",
            marginRight: 0,
        },
    },

    playing: {
        "--exchange-line-play-state": "running",
    },

    scene: {
        display: "block",
        width: "100%",
        height: "auto",
        aspectRatio: `${SCENE_WIDTH} / ${SCENE_HEIGHT}`,
        overflow: "visible",
    },
});
