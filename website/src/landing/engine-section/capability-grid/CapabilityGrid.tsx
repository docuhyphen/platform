import type {CapabilityGridProps} from "../../../model/storySectionModels.ts";
import {useReadingPanel} from "../../../shared/reading-panel/useReadingPanel.ts";
import {CapabilityCard} from "./capability-card/CapabilityCard.tsx";
import {useCapabilityGridStyles} from "./CapabilityGridStyles.tsx";

export function CapabilityGrid({capabilities, demo}: CapabilityGridProps)
{
    const styles = useCapabilityGridStyles();
    const {openReading} = useReadingPanel();

    return (
        <ul
            id="capability-grid"
            className={styles.grid}
        >
            {capabilities.map((capability, index) => (
                <CapabilityCard
                    key={capability.id}
                    capability={capability}
                    demo={demo}
                    onRead={() => openReading(capabilities, index)}
                />
            ))}
        </ul>
    );
}
