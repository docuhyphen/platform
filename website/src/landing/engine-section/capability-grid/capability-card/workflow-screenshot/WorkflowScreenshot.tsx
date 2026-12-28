import {useWorkflowScreenshotStyles} from "./WorkflowScreenshotStyles.tsx";

export function WorkflowScreenshot()
{
    const styles = useWorkflowScreenshotStyles();

    return (
        <img
            id="workflow-screenshot"
            className={styles.image}
            src="/product/workflow-designer-compact.webp"
            alt=""
            loading="lazy"
            width={864}
            height={640}
        />
    );
}
