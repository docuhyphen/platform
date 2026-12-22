import {
    Button,
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableHeaderCell,
    TableRow,
    Text,
} from "@fluentui/react-components";
import {useState} from "react";
import {PageShell} from "../../shared/page-shell/PageShell.tsx";
import {toElementId} from "../../shared/toElementId.ts";
import {SIGN_UP_URL} from "../../landing/shared.ts";
import {featureRows, pricingPlans} from "./PricingPageData.ts";
import type {BillingFrequency} from "../../model/pricingModels.ts";
import {PricingFeatureValue} from "./pricing-feature-value/PricingFeatureValue.tsx";
import {PricingIntroduction} from "./pricing-introduction/PricingIntroduction.tsx";
import {PricingNotes} from "./pricing-notes/PricingNotes.tsx";
import {PricingPlanHeaderCell} from "./pricing-plan-header-cell/PricingPlanHeaderCell.tsx";
import {usePricingPageStyles} from "./PricingPageStyles.tsx";

export function PricingPage()
{
    const styles = usePricingPageStyles();
    const [billingFrequency, setBillingFrequency] = useState<BillingFrequency>("annual");

    return (
        <PageShell>
            <div id={"pricing-page"}
                 className={styles.page}>
                <PricingIntroduction billingFrequency={billingFrequency}
                                     onBillingFrequencyChange={setBillingFrequency}/>

                <section id={"pricing-comparison"}
                         className={styles.comparison}
                         aria-label="Subscription comparison">
                    <div id={"pricing-table-viewport"}
                         className={styles.tableViewport}
                         role="region"
                         aria-label="Scrollable subscription comparison"
                         tabIndex={0}>
                        <Table id={"pricing-table"}
                               className={styles.table}
                               aria-label="DocuHyphen subscription plans">
                            <TableHeader id={"pricing-table-header"}>
                                <TableRow id={"pricing-table-header-row"}>
                                    <TableHeaderCell id={"pricing-feature-header"}
                                                     className={styles.featureHeader}>
                                        <div id={"pricing-feature-header-content"}
                                             className={styles.featureHeaderContent}>
                                            <Text id={"pricing-feature-header-label"}>Plans and features</Text>
                                            <Button id={"pricing-sign-up-action"}
                                                    as="a"
                                                    href={SIGN_UP_URL}
                                                    appearance="primary"
                                                    shape="circular"
                                                    className={styles.featureAction}>
                                                Sign up
                                            </Button>
                                        </div>
                                    </TableHeaderCell>
                                    {pricingPlans.map((plan) => (
                                        <PricingPlanHeaderCell key={plan.name}
                                                               plan={plan}
                                                               billingFrequency={billingFrequency}/>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody id={"pricing-table-body"}>
                                {featureRows.map(([feature, ...planValues]) => {
                                    const featureKey = toElementId(feature);
                                    return (
                                        <TableRow id={`pricing-feature-row-${featureKey}`}
                                                  key={feature}>
                                            <TableHeaderCell id={`pricing-feature-cell-${featureKey}`}
                                                             className={styles.featureCell}>{feature}</TableHeaderCell>
                                            {pricingPlans.map((plan, planIndex) => (
                                                <TableCell id={`pricing-value-cell-${featureKey}-${toElementId(plan.name)}`}
                                                           key={plan.name}>
                                                    <PricingFeatureValue id={`pricing-value-${featureKey}-${toElementId(plan.name)}`}
                                                                         value={planValues[planIndex]}/>
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                    <PricingNotes/>
                </section>
            </div>
        </PageShell>
    );
}
