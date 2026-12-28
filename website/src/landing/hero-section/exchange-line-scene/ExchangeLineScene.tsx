import {mergeClasses} from "@fluentui/react-components";
import {useRef} from "react";
import {useStoryProfile} from "../../../context/useStoryProfile.ts";
import {useInView} from "../../../hooks/useInView.ts";
import {ConnectedSystems} from "./connected-systems/ConnectedSystems.tsx";
import {useExchangeLineSceneStyles} from "./ExchangeLineSceneStyles.tsx";
import {IncomingSources} from "./incoming-sources/IncomingSources.tsx";
import {LineDeck} from "./line-deck/LineDeck.tsx";
import {RecordFolderBack} from "./record-folder/RecordFolderBack.tsx";
import {RecordFolderFront} from "./record-folder/RecordFolderFront.tsx";
import {ReviewBoothBack} from "./review-booth/ReviewBoothBack.tsx";
import {ReviewBoothFront} from "./review-booth/ReviewBoothFront.tsx";
import {SCENE_HEIGHT, SCENE_WIDTH} from "./sceneProjection.ts";
import {TravellingPages} from "./travelling-pages/TravellingPages.tsx";

export function ExchangeLineScene()
{
    const styles = useExchangeLineSceneStyles();
    const stageRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(stageRef);
    const {activeProfile: {workspaceDemo: {documents, exchanges}}} = useStoryProfile();

    return (
        <div
            id="home-hero-stage"
            ref={stageRef}
            className={mergeClasses(styles.stage, isInView && styles.playing)}
            aria-hidden="true"
        >
            <svg
                id="exchange-line-scene"
                className={styles.scene}
                viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
                focusable="false"
            >
                <LineDeck/>
                <IncomingSources/>
                <RecordFolderBack/>
                <ReviewBoothBack/>
                <TravellingPages titles={[documents[0].title, documents[1].title]}/>
                <ReviewBoothFront/>
                <RecordFolderFront code={exchanges[0].code}/>
                <ConnectedSystems/>
            </svg>
        </div>
    );
}
