import {mergeClasses, Text} from "@fluentui/react-components";
import {CheckmarkCircle20Filled, Circle20Regular} from "@fluentui/react-icons";
import type {WorkspaceDocumentCardsProps} from "../../../../model/workspaceDemoModels.ts";
import {useIndustryDocumentCardsStyles} from "./IndustryDocumentCardsStyles.tsx";

const SKELETON_CARDS = [1, 2];

export function IndustryDocumentCards({documents, uploadedCount, isInteractive}: WorkspaceDocumentCardsProps)
{
    const styles = useIndustryDocumentCardsStyles();

    return (
        <div
            id="workspace-document-cards"
            className={mergeClasses(styles.cards, isInteractive && styles.cardsWide)}
        >
            {documents.map((document, index) =>
            {
                const id = `workspace-document-${index + 1}`;
                const isUploaded = index < uploadedCount;
                const StatusIcon = isUploaded ? CheckmarkCircle20Filled : Circle20Regular;
                return (
                    <article
                        id={id}
                        key={document.title}
                        className={mergeClasses(styles.card, index === 0 && styles.selectedCard)}
                    >
                        <Text
                            id={`${id}-title`}
                            weight="semibold"
                            truncate
                            wrap={false}
                            block
                        >
                            {document.title}
                        </Text>
                        <span
                            id={`${id}-status`}
                            className={mergeClasses(styles.status, isUploaded && styles.uploaded)}
                        >
                            <StatusIcon
                                id={`${id}-status-icon`}
                                aria-hidden="true"
                            />
                            {isUploaded ? "Uploaded" : "Pending"}
                        </span>
                    </article>
                );
            })}
            {SKELETON_CARDS.map((card) => (
                <div
                    id={`workspace-document-skeleton-${card}`}
                    key={card}
                    className={mergeClasses(
                        styles.card,
                        styles.skeleton,
                        card > 1 && styles.wideOnly,
                        card > 1 && isInteractive && styles.wideOnlyShown,
                    )}
                    aria-hidden="true"
                >
                    <span
                        id={`workspace-document-skeleton-${card}-title`}
                        className={styles.skeletonBar}
                    />
                    <span
                        id={`workspace-document-skeleton-${card}-file`}
                        className={mergeClasses(styles.skeletonBar, styles.skeletonBarShort)}
                    />
                </div>
            ))}
        </div>
    );
}
