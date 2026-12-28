import {useStoryProfile} from "../../../context/useStoryProfile.ts";
import {AccessSnippet} from "../../../landing/snippets/AccessSnippet.tsx";
import {FeatureShowcase} from "../../../shared/feature-showcase/FeatureShowcase.tsx";
import {AccessCodeSnippet} from "../security-snippets/AccessCodeSnippet.tsx";
import {IntegritySnippet} from "../security-snippets/IntegritySnippet.tsx";
import {SessionsSnippet} from "../security-snippets/SessionsSnippet.tsx";

export function SecurityControls()
{
    const {activeProfile: {workspaceDemo}} = useStoryProfile();

    return (
        <FeatureShowcase
            id="security-controls"
            title="Control that stays with you"
            layout="rows"
            features={[
                {
                    id: "access",
                    title: "Everyone sees only their part",
                    text: "Give each person a role, and change it at any time.",
                    snippet: (
                        <AccessSnippet
                            id="security-snippet-access"
                            demo={workspaceDemo}
                        />
                    ),
                },
                {
                    id: "guests",
                    title: "A link alone is not enough",
                    text: "Clients without an account confirm a one-time code, and their access expires.",
                    snippet: <AccessCodeSnippet id="security-snippet-code"/>,
                },
                {
                    id: "sessions",
                    title: "End a session from anywhere",
                    text: "See where you are signed in, and close what you do not recognize.",
                    snippet: <SessionsSnippet id="security-snippet-sessions"/>,
                },
                {
                    id: "integrity",
                    title: "A record you can check",
                    text: "Business teams can confirm that no audit event was changed or removed.",
                    snippet: <IntegritySnippet id="security-snippet-integrity"/>,
                },
            ]}
        />
    );
}
