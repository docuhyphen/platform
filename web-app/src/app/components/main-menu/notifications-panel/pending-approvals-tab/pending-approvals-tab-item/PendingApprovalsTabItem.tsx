import React from 'react';
import {
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    Badge,
    Button,
    Spinner,
    Text,
    Textarea,
} from '@fluentui/react-components';
import {CheckmarkCircleRegular, DismissCircleRegular} from '@fluentui/react-icons';
import {PendingWorkflowStep} from '../../../../../../services/types/dtos';
import {usePendingApprovalsTabItemStyles} from './PendingApprovalsTabItemStyles';

interface PendingApprovalsTabItemProps
{
    step: PendingWorkflowStep;
    comment: string;
    deciding: boolean;
    onCommentChange: (value: string) => void;
    onDecision: (decision: 'APPROVE' | 'REJECT') => void;
}

const PendingApprovalsTabItem: React.FC<PendingApprovalsTabItemProps> = (
    {
        step,
        comment,
        deciding,
        onCommentChange,
        onDecision,
    }) =>
{
    const styles = usePendingApprovalsTabItemStyles();

    return (
        <AccordionItem
            id={`pending-approvals-tab-accordion-item-1-${step.stepInstanceId}`}
            value={step.stepInstanceId}
        >
            <AccordionHeader id={"pending-approvals-tab-accordion-header-1"}>
                <div
                    id={`pending-approval-header-${step.stepInstanceId}`}
                    className={styles.header}
                >
                    <Text id={"pending-approvals-tab-text-1"}
                          weight="semibold">{step.name || 'Exchange'}</Text>
                    <Badge
                        id={"pending-approvals-tab-badge-1"}
                        appearance="outline"
                        color="warning"
                    >
                        Pending
                    </Badge>
                </div>
            </AccordionHeader>
            <AccordionPanel id={"pending-approvals-tab-accordion-panel-1"}>
                <div
                    id={`pending-approval-panel-${step.stepInstanceId}`}
                    className={styles.panel}
                >
                    {step.requestedByName && (
                        <Text id={"pending-approvals-tab-text-2"}
                              size={200}>
                            Requested by {step.requestedByName}
                            {step.requestedByEmail ? ` (${step.requestedByEmail})` : ''}
                        </Text>
                    )}
                    {step.groupName && <Text id={"pending-approvals-tab-text-3"}
                                             size={200}>Group: {step.groupName}</Text>}
                    <Textarea
                        id={`pending-approval-comment-${step.stepInstanceId}`}
                        aria-label="Optional comment"
                        className={styles.comment}
                        placeholder="Optional comment..."
                        size="small"
                        value={comment}
                        onChange={(_event, data) => onCommentChange(data.value)}
                    />
                    <div
                        id={`pending-approval-actions-${step.stepInstanceId}`}
                        className={styles.actions}
                    >
                        <Button
                            id={`pending-approval-approve-${step.stepInstanceId}`}
                            appearance="primary"
                            size="small"
                            shape="circular"
                            icon={<CheckmarkCircleRegular/>}
                            disabled={deciding}
                            onClick={() => onDecision('APPROVE')}
                        >
                            {deciding ? <Spinner id={"pending-approvals-tab-spinner-1"}
                                                 size="tiny"/> : 'Approve'}
                        </Button>
                        <Button
                            id={`pending-approval-reject-${step.stepInstanceId}`}
                            appearance="secondary"
                            size="small"
                            shape="circular"
                            icon={<DismissCircleRegular/>}
                            disabled={deciding}
                            onClick={() => onDecision('REJECT')}
                        >
                            Reject
                        </Button>
                    </div>
                </div>
            </AccordionPanel>
        </AccordionItem>
    );
};

export default PendingApprovalsTabItem;
