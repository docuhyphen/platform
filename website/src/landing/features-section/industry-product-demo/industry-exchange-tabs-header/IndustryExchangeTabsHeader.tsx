import {Tab, TabList} from "@fluentui/react-components";
import {
    BranchRegular,
    ClipboardTaskListLtrRegular,
    DocumentBulletListClockRegular,
    DocumentBulletListMultipleRegular,
    DocumentOnePageRegular,
} from "@fluentui/react-icons";
import {useEffect, useRef} from "react";
import type {WorkspaceTabsProps} from "../../../../model/workspaceDemoModels.ts";
import {useIndustryExchangeTabsHeaderStyles} from "./IndustryExchangeTabsHeaderStyles.tsx";
import {isWorkspaceTab, WORKSPACE_TABS} from "./workspaceTabs.ts";

const TAB_ICONS = {
    documents: DocumentBulletListMultipleRegular,
    details: DocumentOnePageRegular,
    "information-requests": ClipboardTaskListLtrRegular,
    workflow: BranchRegular,
    audit: DocumentBulletListClockRegular,
};

export function IndustryExchangeTabsHeader({activeTab, onSelect}: WorkspaceTabsProps)
{
    const styles = useIndustryExchangeTabsHeaderStyles();
    const viewportRef = useRef<HTMLDivElement>(null);

    useEffect(() =>
    {
        const viewport = viewportRef.current;
        const tab = viewport?.querySelector<HTMLElement>(`#workspace-tab-${activeTab}`);
        if (!viewport || !tab) return;

        viewport.scrollLeft = tab.offsetLeft - (viewport.clientWidth - tab.clientWidth) / 2;
    }, [activeTab]);

    return (
        <div
            id="industry-demo-exchange-tabs-viewport"
            ref={viewportRef}
            className={styles.viewport}
        >
            <TabList
                id="industry-demo-exchange-tabs"
                selectedValue={activeTab}
                aria-label="Exchange sections"
                onTabSelect={(_, data) =>
                {
                    if (isWorkspaceTab(data.value)) onSelect(data.value);
                }}
            >
                {WORKSPACE_TABS.map(({id, label}) =>
                {
                    const TabIcon = TAB_ICONS[id];
                    return (
                        <Tab
                            id={`workspace-tab-${id}`}
                            key={id}
                            value={id}
                            className={styles.tab}
                            aria-controls="workspace-panel"
                            icon={<TabIcon id={`workspace-tab-${id}-icon`}/>}
                        >
                            {label}
                        </Tab>
                    );
                })}
            </TabList>
        </div>
    );
}
