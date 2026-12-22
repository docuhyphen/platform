import type {IndustrySlug} from "../../model/industryModels.ts";
import {AudienceSection} from "../../landing/audience-section/AudienceSection.tsx";
import {ContactInfoSection} from "../../landing/contact-info-section/ContactInfoSection.tsx";
import {FeaturesSection} from "../../landing/features-section/FeaturesSection.tsx";
import {HeroSection} from "../../landing/hero-section/HeroSection.tsx";
import {HowItWorksSection} from "../../landing/how-it-works-section/HowItWorksSection.tsx";
import {LandingHeader} from "../../landing/landing-header/LandingHeader.tsx";
import {RisksSection} from "../../landing/risks-section/RisksSection.tsx";
import {SiteFooter} from "../../shared/site-footer/SiteFooter.tsx";
import {useLandingPageStyles} from "./LandingPageStyles.tsx";

interface LandingPageProps
{
    industrySlug: IndustrySlug | null;
}

export function LandingPage({industrySlug}: LandingPageProps)
{
    const styles = useLandingPageStyles();

    return (
        <div id={"landing-page"}
             className={styles.page}>
            <LandingHeader fixed/>
            <main
                id="home-main-content"
                className={styles.mainContent}
            >
                <HeroSection/>
                <div
                    id="home-features-surface"
                    className={styles.featuresSurface}
                >
                    <FeaturesSection initialIndustrySlug={industrySlug ?? undefined}/>
                </div>
                <div
                    id="home-how-it-works-surface"
                    className={styles.mobileSectionGap}
                >
                    <HowItWorksSection/>
                </div>
                <div
                    id="home-risks-surface"
                    className={`${styles.risksSurface} ${styles.mobileSectionGap}`}
                >
                    <RisksSection/>
                </div>
                <div
                    id="home-audience-surface"
                    className={`${styles.audienceSurface} ${styles.mobileSectionGap}`}
                >
                    <AudienceSection/>
                </div>
            </main>
            <div
                id="home-contact-info-surface"
                className={styles.mobileSectionGap}
            >
                <ContactInfoSection/>
            </div>
            <SiteFooter/>
        </div>
    );
}
