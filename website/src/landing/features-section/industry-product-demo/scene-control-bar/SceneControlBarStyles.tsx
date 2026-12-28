import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../../shared.ts";

export const useSceneControlBarStyles = makeStyles({
    bar: {
        display: "flex",
        gap: tokens.spacingHorizontalS,
    },

    playbackButton: {
        minHeight: TOUCH_TARGET,
    },

    replayButton: {
        minWidth: TOUCH_TARGET,
    },
});
