import {Button, LargeTitle, Text} from "@fluentui/react-components";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import {LinkButton} from "../../shared/link-button/LinkButton.tsx";
import {SIGN_UP_URL} from "../shared.ts";
import {ExchangeLineScene} from "./exchange-line-scene/ExchangeLineScene.tsx";
import {HeroHeadline} from "./hero-headline/HeroHeadline.tsx";
import {useHeroSectionStyles} from "./HeroSectionStyles.tsx";

export function HeroSection()
{
    const styles = useHeroSectionStyles();
    const {activeProfile: {hero}} = useStoryProfile();

    return (
        <section
            id="home-hero"
            className={styles.wrapper}
            aria-labelledby="home-hero-title"
        >
            <div
                id="home-hero-content"
                className={styles.container}
            >
                <div
                    id="home-hero-copy"
                    className={styles.copy}
                >
                    <LargeTitle
                        id="home-hero-title"
                        as="h1"
                        className={styles.title}
                    >
                        <HeroHeadline
                            headline={hero.headline}
                            unbrokenTerm={hero.unbrokenTerm}
                        />
                    </LargeTitle>
                    <Text
                        id="home-hero-supporting-text"
                        as="p"
                        className={styles.supportingText}
                    >
                        {hero.supportingText}
                    </Text>
                    <div
                        id="home-hero-actions"
                        className={styles.actions}
                    >
                        <Button
                            id="home-hero-start-free"
                            appearance="primary"
                            as="a"
                            className={styles.action}
                            shape="circular"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={SIGN_UP_URL}
                        >
                            Start Free
                        </Button>
                        <LinkButton
                            id="home-hero-how-it-works"
                            to="/#live-workspace"
                            appearance="secondary"
                            className={styles.action}
                        >
                            See how it works
                        </LinkButton>
                    </div>
                </div>
                <ExchangeLineScene/>
            </div>
        </section>
    );
}
