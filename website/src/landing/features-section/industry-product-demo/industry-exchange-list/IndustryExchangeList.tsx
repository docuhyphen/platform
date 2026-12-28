import {mergeClasses, Text} from "@fluentui/react-components";
import type {WorkspaceExchange} from "../../../../model/workspaceDemoModels.ts";
import {IndustryExchangeListFilters} from "./industry-exchange-list-filters/IndustryExchangeListFilters.tsx";
import {useIndustryExchangeListStyles} from "./IndustryExchangeListStyles.tsx";

const SKELETON_ROWS = [1, 2, 3, 4];

export function IndustryExchangeList({exchanges}: {exchanges: readonly WorkspaceExchange[]})
{
    const styles = useIndustryExchangeListStyles();

    return (
        <aside
            id="industry-demo-exchange-list"
            className={styles.sidebar}
            aria-label="Example Exchanges"
        >
            <IndustryExchangeListFilters/>
            {exchanges.map((exchange, index) => (
                <article
                    id={`industry-demo-exchange-${index + 1}`}
                    key={exchange.code}
                    className={mergeClasses(styles.exchange, index === 0 && styles.selectedExchange)}
                >
                    <div
                        id={`industry-demo-exchange-${index + 1}-meta`}
                        className={styles.meta}
                    >
                        <Text id={`industry-demo-exchange-${index + 1}-code`}>{exchange.code}</Text>
                        <Text id={`industry-demo-exchange-${index + 1}-updated`}>{exchange.updated}</Text>
                    </div>
                    <Text
                        id={`industry-demo-exchange-${index + 1}-title`}
                        weight="semibold"
                        truncate
                        wrap={false}
                        block
                    >
                        {exchange.title}
                    </Text>
                    <Text
                        id={`industry-demo-exchange-${index + 1}-summary`}
                        className={styles.summary}
                        truncate
                        wrap={false}
                        block
                    >
                        {exchange.summary}
                    </Text>
                </article>
            ))}
            {SKELETON_ROWS.map((row) => (
                <div
                    id={`industry-demo-exchange-skeleton-${row}`}
                    key={row}
                    className={styles.skeleton}
                    aria-hidden="true"
                >
                    <span
                        id={`industry-demo-exchange-skeleton-${row}-title`}
                        className={styles.skeletonBar}
                    />
                    <span
                        id={`industry-demo-exchange-skeleton-${row}-summary`}
                        className={mergeClasses(styles.skeletonBar, styles.skeletonBarShort)}
                    />
                </div>
            ))}
        </aside>
    );
}
