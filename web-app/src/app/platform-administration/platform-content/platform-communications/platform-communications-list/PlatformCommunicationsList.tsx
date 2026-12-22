import {MessageBarBody, Spinner, Text} from "@fluentui/react-components";
import {CommunicationSummaryDto} from "../../../../models/models.tsx";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";
import PlatformCommunicationCard from "../../platform-communication-card/PlatformCommunicationCard.tsx";
import {usePlatformCommunicationsListStyles} from "./PlatformCommunicationsListStyles.tsx";

interface PlatformCommunicationsListProps
{
    communications: CommunicationSummaryDto[];
    loading: boolean;
    error: string | null;
    onDismissError: () => void;
    onEdit: (communication: CommunicationSummaryDto) => void;
    onTogglePublished: (communication: CommunicationSummaryDto) => void;
    onToggleActive: (communication: CommunicationSummaryDto) => void;
    onDelete: (communication: CommunicationSummaryDto) => void;
}

const PlatformCommunicationsList = ({
    communications,
    loading,
    error,
    onDismissError,
    onEdit,
    onTogglePublished,
    onToggleActive,
    onDelete,
}: PlatformCommunicationsListProps) =>
{
    const styles = usePlatformCommunicationsListStyles();

    return (
        <div
            id={"platform-communications-scrollable-content"}
            className={styles.scrollableContent}>
            {error && (
                <DismissibleMessageBar
                    id={"platform-communications-error"}
                    intent={"error"}
                    onDismiss={onDismissError}>
                    <MessageBarBody id={"platform-communications-error-body"}>{error}</MessageBarBody>
                </DismissibleMessageBar>
            )}
            {loading ? (
                <div
                    id={"platform-communications-loading"}
                    className={styles.loading}>
                    <Spinner
                        id={"platform-communications-spinner"}
                        label={"Loading platform communications"}/>
                </div>
            ) : communications.length === 0 ? (
                <Text id={"platform-communications-empty"}>No platform communications are available.</Text>
            ) : (
                <div
                    id={"platform-communications-grid"}
                    className={styles.grid}>
                    {communications.map(communication => (
                        <PlatformCommunicationCard
                            key={communication.id}
                            communication={communication}
                            onEdit={() => onEdit(communication)}
                            onTogglePublished={() => onTogglePublished(communication)}
                            onToggleActive={() => onToggleActive(communication)}
                            onDelete={() => onDelete(communication)}/>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PlatformCommunicationsList;
