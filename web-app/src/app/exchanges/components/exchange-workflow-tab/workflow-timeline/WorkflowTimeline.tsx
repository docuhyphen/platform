import { Accordion } from "@fluentui/react-components";
import { WorkflowInstanceDetailDto } from "../../../../models/models.tsx";
import {useWorkflowTimelineStyles} from "./WorkflowTimelineStyles.tsx";
import WorkflowTimelineItem from "../workflow-timeline-item/WorkflowTimelineItem.tsx";

interface Props
{
    instance: WorkflowInstanceDetailDto;
}

const WorkflowTimeline = ({ instance }: Props) =>
{
    const styles = useWorkflowTimelineStyles();

    return (
        <div id={"workflow-timeline-div-1"}
             className={styles.timeline}>
            <Accordion
                id={"workflow-timeline-accordion-1"}
                multiple
                collapsible
            >
                {instance.steps.map(step => (
                    <WorkflowTimelineItem
                        key={step.id}
                        step={step}
                        isActivePending={
                            step.stepIndex === instance.currentStepIndex &&
                            step.status === "PENDING" &&
                            instance.status === "RUNNING"
                        }
                    />
                ))}
            </Accordion>
        </div>
    );
};

export default WorkflowTimeline;
