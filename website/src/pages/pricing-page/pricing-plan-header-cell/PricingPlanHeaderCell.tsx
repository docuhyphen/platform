import {TableHeaderCell, Text} from "@fluentui/react-components";
import type {BillingFrequency, PricingPlan} from "../../../model/pricingModels.ts";
import {toElementId} from "../../../shared/toElementId.ts";
import {usePricingPlanHeaderCellStyles} from "./PricingPlanHeaderCellStyles.tsx";

interface PricingPlanHeaderCellProps
{
    plan: PricingPlan;
    billingFrequency: BillingFrequency;
}

export function PricingPlanHeaderCell({plan, billingFrequency}: PricingPlanHeaderCellProps)
{
    const styles = usePricingPlanHeaderCellStyles();
    const isAnnual = billingFrequency === "annual";
    const planKey = toElementId(plan.name);

    return (
        <TableHeaderCell id={`pricing-plan-header-${planKey}`}
                         className={styles.planHeader}>
            <div id={`pricing-plan-heading-${planKey}`}
                 className={styles.planHeading}>
                <div id={`pricing-plan-name-row-${planKey}`}
                     className={styles.planNameRow}>
                    <Text id={`pricing-plan-name-${planKey}`}
                          className={styles.planName}>{plan.name}</Text>
                </div>
                <Text id={`pricing-plan-description-${planKey}`}
                      className={styles.planDescription}
                      align="center">
                    {plan.description}
                </Text>
                <div id={`pricing-plan-price-row-${planKey}`}
                     className={styles.priceRow}>
                    <Text id={`pricing-plan-price-${planKey}`}
                          className={styles.price}>
                        {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </Text>
                    <Text id={`pricing-plan-cadence-${planKey}`}
                          className={styles.cadence}>{plan.cadence}</Text>
                </div>
                <Text id={`pricing-plan-billing-detail-${planKey}`}
                      className={styles.billingDetail}
                      align={"center"}>
                    {isAnnual ? plan.annualDetail : plan.monthlyDetail}
                </Text>
            </div>
        </TableHeaderCell>
    );
}
