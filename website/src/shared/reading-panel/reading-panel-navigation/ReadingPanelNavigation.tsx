import {Button} from "@fluentui/react-components";
import {ChevronLeft20Regular, ChevronRight20Regular} from "@fluentui/react-icons";
import type {ReadingPanelNavigationProps} from "../../../model/readingPanelModels.ts";
import {useReadingPanelNavigationStyles} from "./ReadingPanelNavigationStyles.tsx";

export function ReadingPanelNavigation({index, total, onIndexChange}: ReadingPanelNavigationProps)
{
    const styles = useReadingPanelNavigationStyles();

    return (
        <div
            id="reading-panel-navigation"
            className={styles.navigation}
        >
            <Button
                id="reading-panel-previous"
                appearance="secondary"
                shape="circular"
                className={styles.button}
                disabledFocusable={index === 0}
                icon={<ChevronLeft20Regular id="reading-panel-previous-icon"/>}
                onClick={() => onIndexChange(index - 1)}
            >
                Previous
            </Button>
            <Button
                id="reading-panel-next"
                appearance="secondary"
                shape="circular"
                className={styles.button}
                disabledFocusable={index === total - 1}
                icon={<ChevronRight20Regular id="reading-panel-next-icon"/>}
                iconPosition="after"
                onClick={() => onIndexChange(index + 1)}
            >
                Next
            </Button>
        </div>
    );
}
