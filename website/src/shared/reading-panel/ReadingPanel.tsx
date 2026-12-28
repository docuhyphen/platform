import {
    Button,
    DrawerBody,
    DrawerFooter,
    DrawerHeader,
    OverlayDrawer,
    Text,
    Title2,
} from "@fluentui/react-components";
import {Dismiss24Regular} from "@fluentui/react-icons";
import {MEDIA_QUERY_TABLET_UP} from "../../landing/shared.ts";
import {useMediaQuery} from "../../hooks/useMediaQuery.ts";
import type {ReadingPanelProps} from "../../model/readingPanelModels.ts";
import {ReadingPanelNavigation} from "./reading-panel-navigation/ReadingPanelNavigation.tsx";
import {useReadingPanelStyles} from "./ReadingPanelStyles.tsx";

export function ReadingPanel({session, isOpen, onClose, onIndexChange}: ReadingPanelProps)
{
    const styles = useReadingPanelStyles();
    const isSidePanel = useMediaQuery(MEDIA_QUERY_TABLET_UP);
    if (!session) return null;

    const {entries, index} = session;
    const entry = entries[index];

    return (
        <OverlayDrawer
            id="reading-panel"
            open={isOpen}
            position={isSidePanel ? "end" : "bottom"}
            className={isSidePanel ? styles.sidePanel : styles.bottomSheet}
            aria-labelledby="reading-panel-heading"
            onOpenChange={(_, data) =>
            {
                if (!data.open) onClose();
            }}
        >
            <DrawerHeader
                id="reading-panel-header"
                className={styles.header}
            >
                <div
                    id="reading-panel-top-bar"
                    className={styles.topBar}
                >
                    <Text
                        id="reading-panel-position"
                        className={styles.position}
                    >
                        {index + 1} of {entries.length}
                    </Text>
                    <Button
                        id="reading-panel-close"
                        appearance="subtle"
                        shape="circular"
                        aria-label="Close"
                        className={styles.closeButton}
                        icon={<Dismiss24Regular id="reading-panel-close-icon"/>}
                        onClick={onClose}
                    />
                </div>
            </DrawerHeader>
            <DrawerBody
                id="reading-panel-body"
                key={entry.id}
                className={styles.body}
            >
                <Title2
                    id="reading-panel-heading"
                    as="h2"
                    className={styles.heading}
                >
                    {entry.readingHeading}
                </Title2>
                {entry.readingParagraphs.map((paragraph, paragraphIndex) => (
                    <p
                        id={`reading-panel-paragraph-${paragraphIndex + 1}`}
                        key={paragraph}
                        className={styles.paragraph}
                    >
                        {paragraph}
                    </p>
                ))}
                {entry.takeaway && (
                    <aside
                        id="reading-panel-takeaway"
                        className={styles.takeaway}
                    >
                        <Text
                            id="reading-panel-takeaway-label"
                            className={styles.takeawayLabel}
                        >
                            In DocuHyphen
                        </Text>
                        <Text
                            id="reading-panel-takeaway-text"
                            className={styles.takeawayText}
                        >
                            {entry.takeaway}
                        </Text>
                    </aside>
                )}
            </DrawerBody>
            <DrawerFooter
                id="reading-panel-footer"
                className={styles.footer}
            >
                <ReadingPanelNavigation
                    index={index}
                    total={entries.length}
                    onIndexChange={onIndexChange}
                />
            </DrawerFooter>
        </OverlayDrawer>
    );
}
