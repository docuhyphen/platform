import {Badge, Button, MessageBarBody, Spinner, Text} from "@fluentui/react-components";
import InformationRequestLoadError
    from "../../../information-requests/shared/load-error/InformationRequestLoadError.tsx";
import {InformationRequestTemplateStatus, InformationRequestTemplateSummaryDto} from "../../../models/models.tsx";
import {useTemplateListStyles} from "./TemplateListStyles.tsx";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface TemplateListProps
{
    templates: InformationRequestTemplateSummaryDto[];
    loading: boolean;
    error: string | null;
    refusal: string | null;
    openError: string | null;
    onRetry: () => void;
    onOpen: (template: InformationRequestTemplateSummaryDto) => void;
}

const statusText: Record<InformationRequestTemplateStatus, string> = {
    [InformationRequestTemplateStatus.DRAFT]: "Draft",
    [InformationRequestTemplateStatus.PUBLISHED]: "Published",
    [InformationRequestTemplateStatus.RETIRED]: "Retired",
};

const TemplateList = ({templates, loading, error, refusal, openError, onRetry, onOpen}: TemplateListProps) =>
{
    const styles = useTemplateListStyles();

    if (loading && templates.length === 0)
    {
        return (
            <Spinner id={"information-request-template-list-loading"}
                     size={"small"}
                     label={"Loading Templates"}/>
        );
    }
    if (error)
    {
        return (
            <InformationRequestLoadError id={"information-request-template-list-error"}
                                         message={error}
                                         onRetry={onRetry}/>
        );
    }
    if (refusal) {
        return (
            <DismissibleMessageBar id={"information-request-template-list-refusal"}
                                   intent={"warning"}
                                   resetKey={refusal}>
                <MessageBarBody id={"information-request-template-list-refusal-body"}>{refusal}</MessageBarBody>
            </DismissibleMessageBar>
        );
    }
    if (templates.length === 0)
    {
        return (
            <Text id={"information-request-template-list-empty"}
                  className={styles.muted}>
                No Information Request Templates in this scope yet.
            </Text>
        );
    }

    return (
        <div id={"information-request-template-list-region"}
             className={styles.region}>
            {openError && (
                <DismissibleMessageBar id={"information-request-template-open-error"}
                                       intent={"error"}
                                       resetKey={openError}>
                    <MessageBarBody id={"information-request-template-open-error-body"}>{openError}</MessageBarBody>
                </DismissibleMessageBar>
            )}
            <ul id={"information-request-template-list"}
                aria-label={"Information Request templates"}
                className={styles.list}>
                {templates.map(template => (
                    <li key={template.id}
                        id={`information-request-template-card-${template.id}`}
                        className={styles.card}>
                        <div id={`information-request-template-card-${template.id}-main`}
                             className={styles.main}>
                            <Text id={`information-request-template-card-${template.id}-name`}
                                  weight={"semibold"}>
                                {template.displayName}
                            </Text>
                            {template.description && (
                                <Text id={`information-request-template-card-${template.id}-description`}
                                      className={styles.muted}>
                                    {template.description}
                                </Text>
                            )}
                            <div id={`information-request-template-card-${template.id}-badges`}
                                 className={styles.badges}>
                                <Badge id={`information-request-template-card-${template.id}-status`}
                                       appearance={"tint"}
                                       color={template.status === InformationRequestTemplateStatus.PUBLISHED ? "success" : "warning"}>
                                    {statusText[template.status]}
                                </Badge>
                                {template.latestPublishedVersionNumber && (
                                    <Badge id={`information-request-template-card-${template.id}-published`}
                                           appearance={"outline"}
                                           color={"informative"}>
                                        {`Version ${template.latestPublishedVersionNumber} published`}
                                    </Badge>
                                )}
                                {template.hasEditableVersion && (
                                    <Badge id={`information-request-template-card-${template.id}-draft`}
                                           appearance={"outline"}
                                           color={"warning"}>
                                        Draft open
                                    </Badge>
                                )}
                            </div>
                        </div>
                        <Button id={`information-request-template-open-${template.id}`}
                                appearance={"secondary"}
                                shape={"circular"}
                                aria-label={`Open ${template.displayName}`}
                                onClick={() => onOpen(template)}>
                            Open
                        </Button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TemplateList;
