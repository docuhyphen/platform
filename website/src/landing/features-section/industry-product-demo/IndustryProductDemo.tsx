import {mergeClasses} from "@fluentui/react-components";
import {useRef} from "react";
import {useInView} from "../../../hooks/useInView.ts";
import {REDUCED_MOTION_QUERY, useMediaQuery} from "../../../hooks/useMediaQuery.ts";
import type {IndustryProductDemoProps} from "../../../model/workspaceDemoModels.ts";
import {LinkButton} from "../../../shared/link-button/LinkButton.tsx";
import {DemoPointerOverlay} from "./demo-pointer-overlay/DemoPointerOverlay.tsx";
import {IndustryDemoHeader} from "./industry-demo-header/IndustryDemoHeader.tsx";
import {IndustryExchangeList} from "./industry-exchange-list/IndustryExchangeList.tsx";
import {useIndustryProductDemoStyles} from "./IndustryProductDemoStyles.tsx";
import {SceneControlBar} from "./scene-control-bar/SceneControlBar.tsx";
import {useWorkspaceDemoWalkthrough} from "./useWorkspaceDemoWalkthrough.ts";
import {WorkspaceDetail} from "./workspace-detail/WorkspaceDetail.tsx";
import {WorkspaceMobileBar} from "./workspace-mobile-bar/WorkspaceMobileBar.tsx";

export function IndustryProductDemo({demo, mode = "interactive"}: IndustryProductDemoProps)
{
    const styles = useIndustryProductDemoStyles();
    const frameRef = useRef<HTMLDivElement>(null);
    const isVisible = useInView(frameRef, 0.25);
    const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
    const walkthrough = useWorkspaceDemoWalkthrough({isVisible, prefersReducedMotion});
    const isInteractive = mode === "interactive";

    return (
        <div
            id="industry-product-demo"
            className={styles.demo}
        >
            <div
                id="industry-demo-frame"
                ref={frameRef}
                className={styles.frame}
            >
                {isInteractive && <IndustryDemoHeader persona={demo.persona}/>}
                <WorkspaceMobileBar
                    persona={demo.persona}
                    activeExchange={demo.exchanges[0]}
                    isInteractive={isInteractive}
                />
                <div
                    id="industry-demo-app-body"
                    className={mergeClasses(styles.body, isInteractive && styles.bodyWide)}
                >
                    {isInteractive && <IndustryExchangeList exchanges={demo.exchanges}/>}
                    <WorkspaceDetail
                        demo={demo}
                        walkthrough={walkthrough}
                        isInteractive={isInteractive}
                    />
                </div>
                {isInteractive && walkthrough.isPlaying && (
                    <DemoPointerOverlay
                        containerRef={frameRef}
                        targetId={walkthrough.pointerTargetId}
                    />
                )}
            </div>
            <div
                id="industry-demo-actions"
                className={styles.actions}
            >
                <SceneControlBar walkthrough={walkthrough}/>
                {isInteractive && (
                    <LinkButton
                        id="industry-demo-other-processes"
                        to="/#beyond-one-process"
                        appearance="secondary"
                    >
                        Try another process
                    </LinkButton>
                )}
            </div>
        </div>
    );
}
