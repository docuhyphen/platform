import {Button} from "@fluentui/react-components";
import {useState} from "react";
import {SIGN_UP_URL} from "../../../landing/shared.ts";
import {SpeakToSalesDialog} from "../../../landing/speak-to-sales-dialog/SpeakToSalesDialog.tsx";
import type {BillingFrequency} from "../../../model/pricingModels.ts";
import type {SegmentedOption} from "../../../model/segmentedControlModels.ts";
import {SegmentedControl} from "../../../shared/segmented-control/SegmentedControl.tsx";
import {pricingPlans} from "../PricingPageData.ts";
import {PricingPlanCard} from "./pricing-plan-card/PricingPlanCard.tsx";
import {usePricingPlansStyles} from "./PricingPlansStyles.tsx";

const BILLING_OPTIONS: readonly SegmentedOption<BillingFrequency>[] = [
    {value: "annual", label: "Yearly, 2 months free"},
    {value: "monthly", label: "Monthly"},
];

export function PricingPlans()
{
    const styles = usePricingPlansStyles();
    const [billingFrequency, setBillingFrequency] = useState<BillingFrequency>("annual");

    return (
        <section
            id="pricing-plans"
            className={styles.wrapper}
            aria-label="Plans"
        >
            <div
                id="pricing-plans-content"
                className={styles.container}
            >
                <SegmentedControl
                    id="pricing-billing"
                    label="Billing frequency"
                    options={BILLING_OPTIONS}
                    value={billingFrequency}
                    className={styles.billing}
                    onChange={setBillingFrequency}
                />
                <ul
                    id="pricing-plan-list"
                    className={styles.grid}
                >
                    {pricingPlans.map((plan) => (
                        <PricingPlanCard
                            key={plan.id}
                            plan={plan}
                            billingFrequency={billingFrequency}
                            action={plan.id === "business" ? (
                                <SpeakToSalesDialog
                                    trigger={(
                                        <Button
                                            id="pricing-plan-business-action"
                                            appearance="primary"
                                            shape="circular"
                                            className={styles.action}
                                        >
                                            Speak to sales
                                        </Button>
                                    )}
                                />
                            ) : (
                                <Button
                                    id={`pricing-plan-${plan.id}-action`}
                                    as="a"
                                    appearance={plan.id === "personal" ? "primary" : "secondary"}
                                    shape="circular"
                                    className={styles.action}
                                    href={SIGN_UP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {plan.id === "personal" ? "Sign up for Personal" : "Start Free"}
                                </Button>
                            )}
                        />
                    ))}
                </ul>
            </div>
        </section>
    );
}
