import {AssistantAnnouncement} from "../../landing/assistant-section/assistant-announcement/AssistantAnnouncement.tsx";
import {AssistantSection} from "../../landing/assistant-section/AssistantSection.tsx";
import {ContactInfoSection} from "../../landing/contact-info-section/ContactInfoSection.tsx";
import {EngineSection} from "../../landing/engine-section/EngineSection.tsx";
import {FeaturesSection} from "../../landing/features-section/FeaturesSection.tsx";
import {HeroSection} from "../../landing/hero-section/HeroSection.tsx";
import {LandingHeader} from "../../landing/landing-header/LandingHeader.tsx";
import {ProcessCatalogSection} from "../../landing/process-catalog-section/ProcessCatalogSection.tsx";
import {RealitySection} from "../../landing/reality-section/RealitySection.tsx";
import {SiteFooter} from "../../shared/site-footer/SiteFooter.tsx";
import {useLandingPageStyles} from "./LandingPageStyles.tsx";

export function LandingPage()
{
    const styles = useLandingPageStyles();

    return (
        <div
            id="landing-page"
            className={styles.page}
        >
            <LandingHeader/>
            <main
                id="home-main-content"
                className={styles.mainContent}
            >
                <HeroSection/>
                <RealitySection/>
                <EngineSection/>
                <FeaturesSection/>
                <ProcessCatalogSection/>
                <AssistantSection/>
                <ContactInfoSection/>
            </main>
            <SiteFooter/>
            <AssistantAnnouncement/>
        </div>
    );
}
