import {ProgressBar} from "@fluentui/react-components";
import type {WorkspaceDocumentsPanelProps} from "../../../../model/workspaceDemoModels.ts";
import {IndustryDocumentCards} from "../industry-document-cards/IndustryDocumentCards.tsx";
import {IndustryDocumentPreview} from "../industry-document-preview/IndustryDocumentPreview.tsx";
import {WorkspacePanelHeading} from "../workspace-panel-heading/WorkspacePanelHeading.tsx";
import {useWorkspaceDocumentsPanelStyles} from "./WorkspaceDocumentsPanelStyles.tsx";

export function WorkspaceDocumentsPanel({demo, secondDocumentUploaded, isInteractive}: WorkspaceDocumentsPanelProps)
{
    const styles = useWorkspaceDocumentsPanelStyles();
    const documentCount = demo.documents.length;
    const uploadedCount = secondDocumentUploaded ? documentCount : documentCount - 1;

    return (
        <div
            id="workspace-documents"
            className={styles.documents}
        >
            <div id="workspace-documents-progress">
                <WorkspacePanelHeading
                    id="workspace-documents-heading"
                    title="Required documents"
                    summary={`${uploadedCount} of ${documentCount} uploaded`}
                />
                <ProgressBar
                    id="workspace-documents-progress-bar"
                    value={uploadedCount / documentCount}
                    thickness="large"
                    aria-label="Documents uploaded"
                />
            </div>
            <IndustryDocumentCards
                documents={demo.documents}
                uploadedCount={uploadedCount}
                isInteractive={isInteractive}
            />
            {isInteractive && (
                <IndustryDocumentPreview
                    title={demo.documents[0].title}
                    previewSrc={demo.previewSrc}
                />
            )}
        </div>
    );
}
