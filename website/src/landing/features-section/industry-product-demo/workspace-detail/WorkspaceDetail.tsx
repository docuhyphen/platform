import {mergeClasses} from "@fluentui/react-components";
import type {WorkspaceDetailProps} from "../../../../model/workspaceDemoModels.ts";
import {IndustryExchangeDetailHeader} from "../industry-exchange-detail-header/IndustryExchangeDetailHeader.tsx";
import {IndustryExchangeTabsHeader} from "../industry-exchange-tabs-header/IndustryExchangeTabsHeader.tsx";
import {WorkspaceAuditPanel} from "../workspace-audit-panel/WorkspaceAuditPanel.tsx";
import {WorkspaceDetailsPanel} from "../workspace-details-panel/WorkspaceDetailsPanel.tsx";
import {WorkspaceDocumentsPanel} from "../workspace-documents-panel/WorkspaceDocumentsPanel.tsx";
import {WorkspaceInformationRequestsPanel} from "../workspace-information-requests-panel/WorkspaceInformationRequestsPanel.tsx";
import {WorkspaceWorkflowPanel} from "../workspace-workflow-panel/WorkspaceWorkflowPanel.tsx";
import {useWorkspaceDetailStyles} from "./WorkspaceDetailStyles.tsx";

export function WorkspaceDetail({demo, walkthrough, isInteractive}: WorkspaceDetailProps)
{
    const styles = useWorkspaceDetailStyles();
    const {beat, decision, selectTab, decide} = walkthrough;

    return (
        <section
            id="industry-demo-exchange-detail"
            className={styles.detail}
            aria-label={demo.exchanges[0].title}
        >
            {isInteractive && <IndustryExchangeDetailHeader exchange={demo.exchanges[0]}/>}
            <IndustryExchangeTabsHeader
                activeTab={beat.tab}
                onSelect={selectTab}
            />
            <div
                id="workspace-panel"
                className={mergeClasses(styles.panel, isInteractive && styles.panelWide)}
                role="tabpanel"
                aria-labelledby={`workspace-tab-${beat.tab}`}
            >
                {beat.tab === "documents" && (
                    <WorkspaceDocumentsPanel
                        demo={demo}
                        secondDocumentUploaded={beat.secondDocumentUploaded}
                        isInteractive={isInteractive}
                    />
                )}
                {beat.tab === "details" && <WorkspaceDetailsPanel fields={demo.businessFields}/>}
                {beat.tab === "information-requests" && (
                    <WorkspaceInformationRequestsPanel requests={demo.informationRequests}/>
                )}
                {beat.tab === "workflow" && (
                    <WorkspaceWorkflowPanel
                        steps={demo.workflowSteps}
                        beat={beat}
                        decision={decision}
                        onDecide={decide}
                    />
                )}
                {beat.tab === "audit" && <WorkspaceAuditPanel entries={demo.auditEntries}/>}
            </div>
        </section>
    );
}
