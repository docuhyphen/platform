import {Button, Title2, useRestoreFocusTarget} from "@fluentui/react-components";
import {Add20Regular} from "@fluentui/react-icons";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import {useReadingPanel} from "../../shared/reading-panel/useReadingPanel.ts";
import {useRealitySectionStyles} from "./RealitySectionStyles.tsx";
import {ScatteredTools} from "./scattered-tools/ScatteredTools.tsx";

export function RealitySection()
{
    const styles = useRealitySectionStyles();
    const restoreFocusTarget = useRestoreFocusTarget();
    const {activeProfile: {reality, workspaceDemo}} = useStoryProfile();
    const {openReading} = useReadingPanel();
    const readingEntries = reality.items.map((item) => ({...item, takeaway: item.exchangeResolution}));

    return (
        <section
            id="the-reality"
            className={styles.wrapper}
            aria-labelledby="the-reality-heading"
        >
            <div
                id="the-reality-content"
                className={styles.container}
            >
                <div
                    id="the-reality-thesis"
                    className={styles.thesis}
                >
                    <Title2
                        id="the-reality-heading"
                        as="h2"
                        className={styles.heading}
                    >
                        {reality.thesis.map((line, index) => (
                            <span
                                id={`the-reality-thesis-line-${index + 1}`}
                                key={line}
                                className={styles.thesisLine}
                            >
                                {line}{" "}
                            </span>
                        ))}
                    </Title2>
                    <Button
                        {...restoreFocusTarget}
                        id="the-reality-read"
                        appearance="secondary"
                        shape="circular"
                        className={styles.readButton}
                        aria-haspopup="dialog"
                        icon={<Add20Regular id="the-reality-read-icon"/>}
                        iconPosition="after"
                        onClick={() => openReading(readingEntries, 0)}
                    >
                        Read more
                    </Button>
                </div>
                <ScatteredTools demo={workspaceDemo}/>
            </div>
        </section>
    );
}
