import {Button, Text} from "@fluentui/react-components";
import {DocumentAddRegular, MoreVerticalRegular, PeopleLockRegular} from "@fluentui/react-icons";
import type {WorkspaceExchange} from "../../../../model/workspaceDemoModels.ts";
import {useIndustryExchangeDetailHeaderStyles} from "./IndustryExchangeDetailHeaderStyles.tsx";

export function IndustryExchangeDetailHeader({exchange}: {exchange: WorkspaceExchange})
{
    const styles = useIndustryExchangeDetailHeaderStyles();

    return (
        <header
            id="industry-demo-exchange-header"
            className={styles.header}
        >
            <Text
                id="industry-demo-exchange-heading"
                className={styles.title}
                truncate
                wrap={false}
            >
                {exchange.title}
            </Text>
            <div
                id="industry-demo-exchange-actions"
                className={styles.actions}
                inert
            >
                <Button
                    id="industry-demo-add-document"
                    appearance="subtle"
                    shape="circular"
                    aria-label="Add document"
                    icon={<DocumentAddRegular id="industry-demo-add-document-icon"/>}
                />
                <Button
                    id="industry-demo-manage-access"
                    appearance="subtle"
                    shape="circular"
                    aria-label="Manage access"
                    icon={<PeopleLockRegular id="industry-demo-manage-access-icon"/>}
                />
                <Button
                    id="industry-demo-more-actions"
                    appearance="subtle"
                    shape="circular"
                    aria-label="More Exchange actions"
                    icon={<MoreVerticalRegular id="industry-demo-more-actions-icon"/>}
                />
            </div>
        </header>
    );
}
