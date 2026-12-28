import {Text} from "@fluentui/react-components";
import {Checkmark20Regular} from "@fluentui/react-icons";
import type {PricingPlanCardProps} from "../../../../model/pricingModels.ts";
import {toElementId} from "../../../../shared/toElementId.ts";
import {usePricingPlanCardStyles} from "./PricingPlanCardStyles.tsx";

export function PricingPlanCard({plan, billingFrequency, action}: PricingPlanCardProps)
{
    const styles = usePricingPlanCardStyles();
    const isAnnual = billingFrequency === "annual";
    const id = `pricing-plan-${plan.id}`;

    return (
        <li
            id={id}
            className={styles.card}
        >
            <div
                id={`${id}-introduction`}
                className={styles.introduction}
            >
                <Text
                    id={`${id}-name`}
                    as="h2"
                    className={styles.name}
                >
                    {plan.name}
                </Text>
                <Text
                    id={`${id}-description`}
                    className={styles.quiet}
                >
                    {plan.description}
                </Text>
            </div>
            <div
                id={`${id}-pricing`}
                className={styles.introduction}
            >
                <div
                    id={`${id}-price-row`}
                    className={styles.priceRow}
                >
                    <Text
                        id={`${id}-price`}
                        className={styles.price}
                    >
                        {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </Text>
                    <Text
                        id={`${id}-cadence`}
                        className={styles.quiet}
                    >
                        {plan.cadence}
                    </Text>
                </div>
                <Text
                    id={`${id}-billing-detail`}
                    className={styles.quiet}
                >
                    {isAnnual ? plan.annualDetail : plan.monthlyDetail}
                </Text>
            </div>
            {action}
            <div
                id={`${id}-includes`}
                className={styles.includes}
            >
                <Text
                    id={`${id}-highlights-title`}
                    className={styles.highlightsTitle}
                    weight="semibold"
                >
                    {plan.highlightsTitle}
                </Text>
                <ul
                    id={`${id}-highlights`}
                    className={styles.highlights}
                    aria-labelledby={`${id}-highlights-title`}
                >
                    {plan.highlights.map((highlight) => (
                        <li
                            id={`${id}-${toElementId(highlight)}`}
                            key={highlight}
                            className={styles.highlight}
                        >
                            <Checkmark20Regular
                                id={`${id}-${toElementId(highlight)}-icon`}
                                className={styles.check}
                                aria-hidden="true"
                            />
                            {highlight}
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    );
}
