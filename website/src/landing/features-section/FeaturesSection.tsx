import {Button, Title2, useRestoreFocusTarget} from "@fluentui/react-components";
import {Add20Regular} from "@fluentui/react-icons";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import {useReadingPanel} from "../../shared/reading-panel/useReadingPanel.ts";
import {IndustryProductDemo} from "./industry-product-demo/IndustryProductDemo.tsx";
import {useFeaturesSectionStyles} from "./FeaturesSectionStyles.tsx";

export function FeaturesSection()
{
    const styles = useFeaturesSectionStyles();
    const {activeProfile: {slug, walkthrough, workspaceDemo}} = useStoryProfile();
    const {openReading} = useReadingPanel();
    const restoreFocusTarget = useRestoreFocusTarget();

    return (
        <section
            id="live-workspace"
            className={styles.wrapper}
            aria-labelledby="live-workspace-heading"
        >
            <div
                id="live-workspace-content"
                className={styles.container}
            >
                <div
                    id="live-workspace-introduction"
                    className={styles.introduction}
                >
                    <Title2
                        id="live-workspace-heading"
                        as="h2"
                        tabIndex={-1}
                        className={styles.heading}
                    >
                        {walkthrough.title}
                    </Title2>
                    <Button
                        {...restoreFocusTarget}
                        id="live-workspace-read"
                        appearance="secondary"
                        shape="circular"
                        className={styles.readButton}
                        aria-haspopup="dialog"
                        icon={<Add20Regular id="live-workspace-read-icon"/>}
                        iconPosition="after"
                        onClick={() => openReading(walkthrough.steps, 0)}
                    >
                        Read more
                    </Button>
                </div>
                <IndustryProductDemo
                    key={slug}
                    demo={workspaceDemo}
                />
            </div>
        </section>
    );
}
