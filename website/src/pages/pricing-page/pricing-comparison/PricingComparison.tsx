import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    Text,
    Title2,
} from "@fluentui/react-components";
import {useState} from "react";
import type {PlanId} from "../../../model/pricingModels.ts";
import {SegmentedControl} from "../../../shared/segmented-control/SegmentedControl.tsx";
import {pricingFeatureGroups, pricingPlans} from "../PricingPageData.ts";
import {PricingFeatureTable} from "./PricingFeatureTable.tsx";
import {usePricingComparisonStyles} from "./PricingComparisonStyles.tsx";

const PLAN_OPTIONS = pricingPlans.map(({id, name}) => ({value: id, label: name}));

export function PricingComparison()
{
    const styles = usePricingComparisonStyles();
    const [selectedPlanId, setSelectedPlanId] = useState<PlanId>("business");

    return (
        <section
            id="pricing-comparison"
            className={styles.wrapper}
            aria-labelledby="pricing-comparison-heading"
        >
            <div
                id="pricing-comparison-content"
                className={styles.container}
            >
                <Title2
                    id="pricing-comparison-heading"
                    as="h2"
                    className={styles.heading}
                >
                    Compare the details
                </Title2>
                <SegmentedControl
                    id="pricing-comparison-plan"
                    label="Plan to show"
                    options={PLAN_OPTIONS}
                    value={selectedPlanId}
                    className={styles.planPicker}
                    onChange={setSelectedPlanId}
                />
                <Accordion
                    id="pricing-comparison-groups"
                    className={styles.groups}
                    multiple
                    collapsible
                    defaultOpenItems={[pricingFeatureGroups[0].id]}
                >
                    {pricingFeatureGroups.map((group) => (
                        <AccordionItem
                            id={`pricing-group-${group.id}`}
                            key={group.id}
                            value={group.id}
                            className={styles.group}
                        >
                            <AccordionHeader
                                id={`pricing-group-${group.id}-header`}
                                as="h3"
                                size="large"
                                expandIconPosition="end"
                                button={{id: `pricing-group-${group.id}-button`, className: styles.groupButton}}
                            >
                                {group.title}
                            </AccordionHeader>
                            <AccordionPanel
                                id={`pricing-group-${group.id}-panel`}
                                className={styles.panel}
                            >
                                <PricingFeatureTable
                                    group={group}
                                    selectedPlanId={selectedPlanId}
                                />
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </Accordion>
                <Text
                    id="pricing-comparison-note"
                    className={styles.note}
                >
                    * Unlimited under reasonable use.
                </Text>
            </div>
        </section>
    );
}
