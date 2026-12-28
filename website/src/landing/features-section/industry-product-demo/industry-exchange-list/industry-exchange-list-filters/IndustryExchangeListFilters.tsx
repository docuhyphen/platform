import {Text} from "@fluentui/react-components";
import {Filter20Regular, Search20Regular} from "@fluentui/react-icons";
import {useIndustryExchangeListFiltersStyles} from "./IndustryExchangeListFiltersStyles.tsx";

export function IndustryExchangeListFilters()
{
    const styles = useIndustryExchangeListFiltersStyles();

    return (
        <div
            id="industry-demo-exchange-filters"
            className={styles.filters}
        >
            <Text
                id="industry-demo-exchange-filters-title"
                weight="semibold"
            >
                Active Exchanges
            </Text>
            <span
                id="industry-demo-exchange-filter-icons"
                className={styles.icons}
                aria-hidden="true"
            >
                <Search20Regular id="industry-demo-exchange-search-icon"/>
                <Filter20Regular id="industry-demo-exchange-filter-icon"/>
            </span>
        </div>
    );
}
