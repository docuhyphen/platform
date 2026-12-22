import {Button, ProgressBar, Text} from "@fluentui/react-components";
import {
    FolderZipFilled,
    FolderZipRegular,
    Search16Regular,
} from "@fluentui/react-icons";
import {BundledIcon} from "../../../../shared/bundled-icon/BundledIcon.tsx";
import type {IndustryExperience} from "../../../../model/industryModels.ts";
import {IndustryDocumentCards} from "../industry-document-cards/IndustryDocumentCards.tsx";
import {IndustryDocumentPreview} from "../industry-document-preview/IndustryDocumentPreview.tsx";
import {IndustryDocumentToolbar} from "../industry-document-toolbar/IndustryDocumentToolbar.tsx";
import {IndustryExchangeDetailHeader} from "../industry-exchange-detail-header/IndustryExchangeDetailHeader.tsx";
import {IndustryExchangeTabsHeader} from "../industry-exchange-tabs-header/IndustryExchangeTabsHeader.tsx";
import {useIndustryDocumentViewStyles} from "./IndustryDocumentViewStyles.tsx";

interface IndustryDocumentViewProps
{
    industry: IndustryExperience;
}

export function IndustryDocumentView({industry}: IndustryDocumentViewProps)
{
    const styles = useIndustryDocumentViewStyles();
    const documentCount = industry.documentLabels.length;
    const progress = documentCount === 0 ? 0 : 1 / documentCount;

    return (
        <section id={"industry-demo-exchange-detail"}
                 className={styles.detail}
                 aria-label={`${industry.exchanges[0].title} document preview`}>
            <IndustryExchangeDetailHeader title={industry.exchanges[0].title}/>
            <IndustryExchangeTabsHeader/>

            <div id={"industry-demo-document-search-row"}
                 className={styles.searchRow}>
                <div id={"industry-demo-document-search"}
                     className={styles.search}>
                    <Search16Regular id={"industry-demo-document-search-icon"}
                                     aria-hidden="true"/>
                    <span id={"industry-demo-document-search-label"}>
                        Search documents
                    </span>
                </div>
                <div id={"industry-demo-document-search-actions"}
                     className={styles.searchActions}>
                    <Button id={"industry-demo-download-documents-zip"}
                            appearance="subtle"
                            shape="circular"
                            size="small"
                            aria-label="Download all uploaded documents"
                            icon={<BundledIcon id={"industry-demo-download-documents-zip-icon"}
                                               filledIcon={FolderZipFilled}
                                               regularIcon={FolderZipRegular}/>}/>
                    <div id={"industry-demo-document-progress"}
                         className={styles.progressSummary}
                         aria-label={`1 of ${documentCount} documents uploaded`}>
                        <Text id={"industry-demo-document-progress-text"}
                              className={styles.progressText}
                              size={200}>
                            1 of {documentCount} uploaded
                        </Text>
                        <ProgressBar id={"industry-demo-document-progress-bar"}
                                     className={styles.progressBar}
                                     value={progress}
                                     thickness="medium"/>
                    </div>
                </div>
            </div>

            <IndustryDocumentCards labels={industry.documentLabels}/>

            <IndustryDocumentToolbar/>
            <IndustryDocumentPreview document={industry.document}/>
        </section>
    );
}
