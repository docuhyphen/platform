import React from "react";
import {Badge} from "@fluentui/react-components";
import type {HelpArticle, HelpAudience} from "../../model/helpDocModels";
import {useHelpArticleBadgesStyles} from "./HelpArticleBadgesStyles.tsx";

const AUDIENCE_LABELS: Record<HelpAudience, string | undefined> = {
    "everyone": undefined,
    "respondent": "Respondents",
    "organization-admin": "Organization admins",
    "app-admin": "App Admins",
};

const ALL_PLAN_COUNT = 3;

type HelpArticleBadgesProps = {
    article: HelpArticle;
    isPublic: boolean;
};

const HelpArticleBadges: React.FC<HelpArticleBadgesProps> = ({article, isPublic}) =>
{
    const styles = useHelpArticleBadgesStyles();
    const audienceLabels = article.audiences.flatMap((audience): string[] =>
    {
        const label = AUDIENCE_LABELS[audience];
        return label ? [label] : [];
    });
    const planLabels = article.plans && article.plans.length < ALL_PLAN_COUNT
        ? article.plans.map((plan) => `${plan} plan`)
        : [];

    if (isPublic || audienceLabels.length + planLabels.length === 0) return null;

    return (
        <div id="help-article-badges"
             role="group"
             aria-label="Who this article is for"
             className={styles.badges}>
            {audienceLabels.map((label) => (
                <Badge id={`help-article-audience-badge-${label.toLowerCase().replace(/\s+/g, "-")}`}
                       key={label}
                       appearance="tint"
                       color="brand"
                       shape="circular">
                    {label}
                </Badge>
            ))}
            {planLabels.map((label) => (
                <Badge id={`help-article-plan-badge-${label.toLowerCase().replace(/\s+/g, "-")}`}
                       key={label}
                       appearance="outline"
                       color="informative"
                       shape="circular">
                    {label}
                </Badge>
            ))}
        </div>
    );
};

export default HelpArticleBadges;
