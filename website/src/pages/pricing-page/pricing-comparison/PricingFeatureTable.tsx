import {mergeClasses} from "@fluentui/react-components";
import type {PricingFeatureTableProps} from "../../../model/pricingModels.ts";
import {toElementId} from "../../../shared/toElementId.ts";
import {pricingPlans} from "../PricingPageData.ts";
import {PricingFeatureValue} from "./pricing-feature-value/PricingFeatureValue.tsx";
import {usePricingFeatureTableStyles} from "./PricingFeatureTableStyles.tsx";

export function PricingFeatureTable({group, selectedPlanId}: PricingFeatureTableProps)
{
    const styles = usePricingFeatureTableStyles();
    const tableId = `pricing-table-${group.id}`;

    return (
        <table
            id={tableId}
            className={styles.table}
            aria-label={group.title}
        >
            <thead id={`${tableId}-header`}>
                <tr id={`${tableId}-header-row`}>
                    <th
                        id={`${tableId}-feature-header`}
                        scope="col"
                        className={styles.header}
                    >
                        Feature
                    </th>
                    {pricingPlans.map(({id, name}) => (
                        <th
                            id={`${tableId}-${id}-header`}
                            key={id}
                            scope="col"
                            className={mergeClasses(styles.header, id !== selectedPlanId && styles.unselected)}
                        >
                            {name}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody id={`${tableId}-body`}>
                {group.features.map(({label, values}) =>
                {
                    const rowId = `${tableId}-${toElementId(label)}`;
                    return (
                        <tr
                            id={rowId}
                            key={label}
                        >
                            <th
                                id={`${rowId}-label`}
                                scope="row"
                                className={mergeClasses(styles.cell, styles.label)}
                            >
                                {label}
                            </th>
                            {pricingPlans.map(({id}) => (
                                <td
                                    id={`${rowId}-${id}`}
                                    key={id}
                                    className={mergeClasses(styles.cell, id !== selectedPlanId && styles.unselected)}
                                >
                                    <PricingFeatureValue
                                        id={`${rowId}-${id}-value`}
                                        value={values[id]}
                                    />
                                </td>
                            ))}
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}
