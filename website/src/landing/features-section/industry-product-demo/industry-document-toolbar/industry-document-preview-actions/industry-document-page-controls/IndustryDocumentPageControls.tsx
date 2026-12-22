import {
    Button,
    Input,
    Text,
} from "@fluentui/react-components";
import {
    ArrowNextFilled,
    ArrowNextRegular,
    ArrowPreviousFilled,
    ArrowPreviousRegular,
    ChevronLeftFilled,
    ChevronLeftRegular,
    ChevronRightFilled,
    ChevronRightRegular,
} from "@fluentui/react-icons";
import {BundledIcon} from "../../../../../../shared/bundled-icon/BundledIcon.tsx";
import {useIndustryDocumentPageControlsStyles} from "./IndustryDocumentPageControlsStyles.tsx";

export function IndustryDocumentPageControls()
{
    const styles = useIndustryDocumentPageControlsStyles();

    return (
        <div
            id="industry-demo-document-preview-pages"
            className={styles.pagesInputContainer}
        >
            <Button
                id="industry-demo-document-preview-page-first"
                appearance="transparent"
                shape="circular"
                aria-label="First page"
                icon={<BundledIcon id="industry-demo-document-preview-page-first-icon"
                                   filledIcon={ArrowPreviousFilled}
                                   regularIcon={ArrowPreviousRegular}/>}
            />

            <Button
                id="industry-demo-document-preview-page-previous"
                appearance="transparent"
                shape="circular"
                disabled={true}
                aria-label="Previous page"
                icon={<BundledIcon id="industry-demo-document-preview-page-previous-icon"
                                   filledIcon={ChevronLeftFilled}
                                   regularIcon={ChevronLeftRegular}/>}
            />

            <Input
                id="industry-demo-document-preview-page-input"
                className={styles.pagesInput}
                type="text"
                value="1"
                readOnly
                aria-label="Current page"
                contentAfter={(
                    <Text
                        id="industry-demo-document-preview-page-total"
                        className={styles.pagesInputAfter}
                    >
                        / 1
                    </Text>
                )}
            />

            <Button
                id="industry-demo-document-preview-page-next"
                appearance="transparent"
                shape="circular"
                disabled={true}
                aria-label="Next page"
                icon={<BundledIcon id="industry-demo-document-preview-page-next-icon"
                                   filledIcon={ChevronRightFilled}
                                   regularIcon={ChevronRightRegular}/>}
            />

            <Button
                id="industry-demo-document-preview-page-last"
                appearance="transparent"
                shape="circular"
                aria-label="Last page"
                icon={<BundledIcon id="industry-demo-document-preview-page-last-icon"
                                   filledIcon={ArrowNextFilled}
                                   regularIcon={ArrowNextRegular}/>}
            />
        </div>
    );
}
