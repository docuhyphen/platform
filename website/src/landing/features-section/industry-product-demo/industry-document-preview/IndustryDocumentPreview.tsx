import type {WorkspaceDocumentPreviewProps} from "../../../../model/workspaceDemoModels.ts";
import {useIndustryDocumentPreviewStyles} from "./IndustryDocumentPreviewStyles.tsx";

export function IndustryDocumentPreview({title, previewSrc}: WorkspaceDocumentPreviewProps)
{
    const styles = useIndustryDocumentPreviewStyles();

    return (
        <div
            id="industry-demo-document-canvas"
            className={styles.canvas}
        >
            <img
                id="industry-demo-document-preview"
                className={styles.preview}
                src={previewSrc}
                alt={`${title} preview`}
                loading="lazy"
                width={595}
                height={842}
            />
        </div>
    );
}
