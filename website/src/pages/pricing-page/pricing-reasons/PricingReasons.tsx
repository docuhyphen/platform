import {useStoryProfile} from "../../../context/useStoryProfile.ts";
import {AuditSnippet} from "../../../landing/snippets/AuditSnippet.tsx";
import {RequestsSnippet} from "../../../landing/snippets/RequestsSnippet.tsx";
import {WorkflowSnippet} from "../../../landing/snippets/WorkflowSnippet.tsx";
import {FeatureShowcase} from "../../../shared/feature-showcase/FeatureShowcase.tsx";

export function PricingReasons()
{
    const {activeProfile: {workspaceDemo}} = useStoryProfile();

    return (
        <FeatureShowcase
            id="pricing-reasons"
            title="What you are really paying for"
            layout="grid"
            features={[
                {
                    id: "requests",
                    label: "Personal and Business",
                    title: "Stop chasing documents",
                    text: "Ask once and see exactly what is still missing.",
                    snippet: (
                        <RequestsSnippet
                            id="pricing-snippet-requests"
                            demo={workspaceDemo}
                        />
                    ),
                },
                {
                    id: "workflow",
                    label: "Business",
                    title: "Let decisions move the work",
                    text: "Every outcome sends the Exchange where it needs to go.",
                    snippet: (
                        <WorkflowSnippet
                            id="pricing-snippet-workflow"
                            demo={workspaceDemo}
                        />
                    ),
                },
                {
                    id: "audit",
                    label: "Business",
                    title: "Have the answer ready",
                    text: "Who decided, and when, is already on record.",
                    snippet: (
                        <AuditSnippet
                            id="pricing-snippet-audit"
                            demo={workspaceDemo}
                        />
                    ),
                },
            ]}
        />
    );
}
