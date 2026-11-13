import React from 'react';
import {Link, Text} from "@fluentui/react-components";
import {useHelpSidebar} from "../../../../../context/HelpSidebarContext.tsx";
import {ExchangeListTab} from "../exchange-list-tabs/ExchangeListTabs.tsx";
import {InboxRole} from "../exchangeListTypes.ts";
import {useExchangeListEmptyStateStyles} from "./ExchangeListEmptyStateStyles.tsx";

interface ExchangeListEmptyStateProps
{
    activeTab: ExchangeListTab;
    inboxRole: InboxRole;
}

const getEmptyStateMessage = (activeTab: ExchangeListTab, inboxRole: InboxRole): string =>
{
    if (activeTab !== 'inbox') return 'No Exchanges match your search. Try adjusting your filters!';

    return inboxRole === 'incoming'
        ? 'No incoming requests are waiting for your decision.'
        : 'No outgoing requests are awaiting recipient response.';
};

const ExchangeListEmptyState: React.FC<ExchangeListEmptyStateProps> = ({activeTab, inboxRole}) =>
{
    const styles = useExchangeListEmptyStateStyles();
    const {openHelpArticle} = useHelpSidebar();

    return (
        <div id={"exchange-list-empty-state"}
             className={styles.emptyState}>
            <Text id={"exchange-list-filters-text"}
                  align={"center"}>
                {getEmptyStateMessage(activeTab, inboxRole)}
            </Text>
            <Link id={"exchange-list-empty-state-help-link"}
                  as="button"
                  onClick={() => openHelpArticle("finding-exchanges")}>
                Learn how your Exchanges are organized
            </Link>
        </div>
    );
};

export default ExchangeListEmptyState;
