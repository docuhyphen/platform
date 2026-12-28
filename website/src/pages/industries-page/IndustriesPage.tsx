import {Navigate, useParams} from "react-router-dom";
import {isIndustryPageSlug} from "../../landing/industryOptions.ts";
import {storyProfileCatalog} from "../../landing/story-catalog/storyProfileCatalog.ts";
import {PageShell} from "../../shared/page-shell/PageShell.tsx";
import {IndustriesPageDetails} from "./industries-page-details/IndustriesPageDetails.tsx";
import {IndustriesPageFinalCta} from "./industries-page-final-cta/IndustriesPageFinalCta.tsx";
import {IndustriesPageHero} from "./industries-page-hero/IndustriesPageHero.tsx";
import {industries} from "./IndustriesPageContent.ts";

export function IndustriesPage()
{
    const {industry} = useParams<{industry: string}>();

    if (!isIndustryPageSlug(industry))
    {
        return (
            <Navigate
                to="/"
                replace
            />
        );
    }

    const data = industries[industry];

    return (
        <PageShell>
            <IndustriesPageHero
                key={industry}
                data={data}
                workspaceDemo={storyProfileCatalog[industry].workspaceDemo}
            />
            <IndustriesPageDetails data={data}/>
            <IndustriesPageFinalCta/>
        </PageShell>
    );
}
