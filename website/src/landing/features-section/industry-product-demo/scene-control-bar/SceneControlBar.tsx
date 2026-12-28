import {Button, mergeClasses} from "@fluentui/react-components";
import {ArrowCounterclockwise20Regular, Pause20Filled, Play20Filled} from "@fluentui/react-icons";
import type {SceneControlBarProps} from "../../../../model/workspaceDemoModels.ts";
import {useSceneControlBarStyles} from "./SceneControlBarStyles.tsx";

export function SceneControlBar({walkthrough}: SceneControlBarProps)
{
    const styles = useSceneControlBarStyles();
    const {isPlaying, togglePlayback, replay} = walkthrough;

    return (
        <div
            id="workspace-controls"
            className={styles.bar}
            role="group"
            aria-label="Workspace walkthrough"
        >
            <Button
                id="workspace-playback-toggle"
                appearance="secondary"
                shape="circular"
                className={styles.playbackButton}
                icon={isPlaying
                    ? <Pause20Filled id="workspace-pause-icon"/>
                    : <Play20Filled id="workspace-play-icon"/>}
                onClick={togglePlayback}
            >
                {isPlaying ? "Pause" : "Play"}
            </Button>
            <Button
                id="workspace-replay"
                appearance="subtle"
                shape="circular"
                className={mergeClasses(styles.playbackButton, styles.replayButton)}
                aria-label="Replay"
                icon={<ArrowCounterclockwise20Regular id="workspace-replay-icon"/>}
                onClick={replay}
            />
        </div>
    );
}
