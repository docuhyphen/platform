import {Text, Title2} from "@fluentui/react-components";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import {CapabilityGrid} from "./capability-grid/CapabilityGrid.tsx";
import {useEngineSectionStyles} from "./EngineSectionStyles.tsx";
import {FeatureBackdrop} from "./feature-backdrop/FeatureBackdrop.tsx";

export function EngineSection()
{
    const styles = useEngineSectionStyles();
    const {activeProfile: {engine, workspaceDemo}} = useStoryProfile();

    return (
        <section
            id="platform-engine"
            className={styles.wrapper}
            aria-labelledby="platform-engine-heading"
        >
            <FeatureBackdrop demo={workspaceDemo}/>
            <div
                id="platform-engine-content"
                className={styles.container}
            >
                <div
                    id="platform-engine-introduction"
                    className={styles.introduction}
                >
                    <Title2
                        id="platform-engine-heading"
                        as="h2"
                        className={styles.heading}
                    >
                        {engine.headline}
                    </Title2>
                    <Text
                        id="platform-engine-summary"
                        as="p"
                        className={styles.summary}
                    >
                        {engine.automationSummary}
                    </Text>
                </div>
                <CapabilityGrid
                    capabilities={engine.capabilities}
                    demo={workspaceDemo}
                />
            </div>
        </section>
    );
}
