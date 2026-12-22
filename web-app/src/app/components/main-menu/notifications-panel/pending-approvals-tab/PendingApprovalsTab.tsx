import React, {useState} from 'react';
import {
    Accordion,
    Button,
    MessageBar,
    MessageBarActions,
    MessageBarBody,
    Text,
} from '@fluentui/react-components';
import {DismissRegular} from '@fluentui/react-icons';
import {PendingApprovalsState} from './usePendingApprovals';
import {usePendingApprovalsTabStyles} from './PendingApprovalsTabStyles';
import PendingApprovalsTabItem from './pending-approvals-tab-item/PendingApprovalsTabItem';

interface PendingApprovalsTabProps
{
    state: PendingApprovalsState;
}

const PendingApprovalsTab: React.FC<PendingApprovalsTabProps> = ({state}) =>
{
    const styles = usePendingApprovalsTabStyles();
    const [openItemId, setOpenItemId] = useState<string | null>(null);

    if (state.items.length === 0)
    {
        return (
            <div
                id="pending-approvals-tab-empty"
                className={styles.emptyState}
            >
                <Text id="pending-approvals-tab-empty-text">No pending approvals</Text>
            </div>
        );
    }

    return (
        <div
            id="pending-approvals-tab-list"
            className={styles.list}
        >
            {state.decisionError && (
                <MessageBar
                    id="pending-approvals-tab-error"
                    intent="error"
                >
                    <MessageBarBody id={"pending-approvals-tab-message-bar-body-1"}>{state.decisionError}</MessageBarBody>
                    <MessageBarActions id={"pending-approvals-tab-message-bar-actions-1"}
                                       containerAction={
                                           <Button id={"pending-approvals-tab-error-dismiss-btn"}
                                                   appearance={"transparent"}
                                                   shape={"circular"}
                                                   aria-label={"Dismiss"}
                                                   icon={<DismissRegular/>}
                                                   onClick={state.dismissError}/>
                                       }/>
                </MessageBar>
            )}
            <Accordion
                id="pending-approvals-tab-accordion"
                collapsible
                openItems={openItemId ? [openItemId] : []}
                onToggle={(_event, data) => setOpenItemId(data.openItems[0]?.toString() ?? null)}
            >
                {state.items.map((step) => (
                    <PendingApprovalsTabItem
                        key={step.stepInstanceId}
                        step={step}
                        comment={state.comments[step.stepInstanceId] || ''}
                        deciding={state.deciding === step.stepInstanceId}
                        onCommentChange={(value) => state.updateComment(step.stepInstanceId, value)}
                        onDecision={(decision) => { void state.decide(step, decision); }}
                    />
                ))}
            </Accordion>
        </div>
    );
};

export default PendingApprovalsTab;
