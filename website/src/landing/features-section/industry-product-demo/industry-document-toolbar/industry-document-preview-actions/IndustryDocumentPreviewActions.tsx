import {
    Button,
    Divider,
    Tooltip,
} from "@fluentui/react-components";
import {
    ArrowExpandFilled,
    ArrowExpandRegular,
    FullScreenMaximizeFilled,
    FullScreenMaximizeRegular,
    ZoomFitFilled,
    ZoomFitRegular,
    ZoomInFilled,
    ZoomInRegular,
    ZoomOutFilled,
    ZoomOutRegular,
} from "@fluentui/react-icons";
import {BundledIcon} from "../../../../../shared/bundled-icon/BundledIcon.tsx";
import {IndustryDocumentPageControls} from "./industry-document-page-controls/IndustryDocumentPageControls.tsx";
import {useIndustryDocumentPreviewActionsStyles} from "./IndustryDocumentPreviewActionsStyles.tsx";

export function IndustryDocumentPreviewActions()
{
    const styles = useIndustryDocumentPreviewActionsStyles();

    return (
        <div
            id="industry-demo-preview-header-actions"
            className={styles.previewHeaderActions}
        >
            <Tooltip
                content="Enlarge"
                relationship="description"
            >
                <Button
                    id="industry-demo-document-preview-expand"
                    appearance="transparent"
                    shape="circular"
                    aria-label="Enlarge"
                    icon={<BundledIcon id="industry-demo-document-preview-expand-icon"
                                       filledIcon={ArrowExpandFilled}
                                       regularIcon={ArrowExpandRegular}/>}
                />
            </Tooltip>

            <Tooltip
                content="Fullscreen"
                relationship="description"
            >
                <Button
                    id="industry-demo-document-preview-fullscreen-inline"
                    appearance="transparent"
                    shape="circular"
                    aria-label="Fullscreen"
                    icon={<BundledIcon id="industry-demo-document-preview-fullscreen-icon"
                                       filledIcon={FullScreenMaximizeFilled}
                                       regularIcon={FullScreenMaximizeRegular}/>}
                />
            </Tooltip>

            <Divider
                id="industry-demo-document-preview-zoom-divider-after"
                vertical
                className={styles.dividerFullHeight}
            />

            <Button
                id="industry-demo-document-preview-zoom-in-inline"
                appearance="transparent"
                shape="circular"
                aria-label="Zoom in"
                icon={<BundledIcon id="industry-demo-document-preview-zoom-in-icon"
                                   filledIcon={ZoomInFilled}
                                   regularIcon={ZoomInRegular}/>}
            />

            <Tooltip
                content="Click to reset"
                relationship="description"
            >
                <Button
                    id="industry-demo-document-preview-zoom-reset-inline"
                    appearance="secondary"
                    shape="circular"
                    icon={<BundledIcon id="industry-demo-document-preview-zoom-reset-icon"
                                       filledIcon={ZoomFitFilled}
                                       regularIcon={ZoomFitRegular}/>}
                >
                    180%
                </Button>
            </Tooltip>

            <Button
                id="industry-demo-document-preview-zoom-out-inline"
                appearance="transparent"
                shape="circular"
                aria-label="Zoom out"
                icon={<BundledIcon id="industry-demo-document-preview-zoom-out-icon"
                                   filledIcon={ZoomOutFilled}
                                   regularIcon={ZoomOutRegular}/>}
            />

            <Divider
                id="industry-demo-document-preview-page-divider"
                vertical
                className={styles.dividerFullHeight}
            />

            <IndustryDocumentPageControls/>
        </div>
    );
}
