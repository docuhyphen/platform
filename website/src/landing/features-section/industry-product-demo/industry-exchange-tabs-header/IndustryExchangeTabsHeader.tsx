import {
    Tab,
    TabList,
} from "@fluentui/react-components";
import {
    BranchRegular,
    DocumentBulletListClockFilled,
    DocumentBulletListClockRegular,
    DocumentBulletListMultipleFilled,
    DocumentBulletListMultipleRegular,
    DocumentOnePageFilled,
    DocumentOnePageRegular,
} from "@fluentui/react-icons";
import {BundledIcon} from "../../../../shared/bundled-icon/BundledIcon.tsx";
import {useIndustryExchangeTabsHeaderStyles} from "./IndustryExchangeTabsHeaderStyles.tsx";

export function IndustryExchangeTabsHeader()
{
    const styles = useIndustryExchangeTabsHeaderStyles();

    return (
        <div
            id="industry-demo-exchange-tabs-header"
            className={styles.container}
        >
            <div
                id="industry-demo-exchange-tabs-viewport"
                className={styles.tabsViewport}
            >
                <TabList
                    id="industry-demo-exchange-tabs"
                    selectedValue="documents"
                    size="small"
                >
                    <Tab
                        id="industry-demo-documents-tab"
                        value="documents"
                        icon={<BundledIcon id="industry-demo-documents-tab-icon"
                                           filledIcon={DocumentBulletListMultipleFilled}
                                           regularIcon={DocumentBulletListMultipleRegular}/>}
                    >
                        Documents
                    </Tab>
                    <Tab
                        id="industry-demo-details-tab"
                        value="details"
                        icon={<BundledIcon id="industry-demo-details-tab-icon"
                                           filledIcon={DocumentOnePageFilled}
                                           regularIcon={DocumentOnePageRegular}/>}
                    >
                        Details
                    </Tab>
                    <Tab
                        id="industry-demo-workflow-tab"
                        value="workflow"
                        icon={<BundledIcon id="industry-demo-workflow-tab-icon"
                                           filledIcon={BranchRegular}
                                           regularIcon={BranchRegular}/>}
                    >
                        Workflow
                    </Tab>
                    <Tab
                        id="industry-demo-audit-tab"
                        value="audit"
                        icon={<BundledIcon id="industry-demo-audit-tab-icon"
                                           filledIcon={DocumentBulletListClockFilled}
                                           regularIcon={DocumentBulletListClockRegular}/>}
                    >
                        Audit
                    </Tab>
                </TabList>
            </div>
        </div>
    );
}
