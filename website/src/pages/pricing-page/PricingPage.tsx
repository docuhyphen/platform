import {PageShell} from "../../shared/page-shell/PageShell.tsx";
import {QuestionList} from "../../shared/question-list/QuestionList.tsx";
import {PricingComparison} from "./pricing-comparison/PricingComparison.tsx";
import {PricingHero} from "./pricing-hero/PricingHero.tsx";
import {PricingPlans} from "./pricing-plans/PricingPlans.tsx";
import {PricingReasons} from "./pricing-reasons/PricingReasons.tsx";
import {pricingQuestions} from "./PricingPageData.ts";

export function PricingPage()
{
    return (
        <PageShell constrain={false}>
            <PricingHero/>
            <PricingPlans/>
            <PricingReasons/>
            <PricingComparison/>
            <QuestionList
                id="pricing-questions"
                title="Good to know"
                questions={pricingQuestions}
            />
        </PageShell>
    );
}
