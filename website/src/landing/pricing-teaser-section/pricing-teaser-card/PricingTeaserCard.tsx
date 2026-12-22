import {Badge, Text, mergeClasses} from "@fluentui/react-components";
import {LinkButton} from "../../../shared/LinkButton.tsx";
import {toElementId} from "../../../shared/toElementId.ts";
import type {PricingTier} from "../../../model/pricingModels.ts";
import {usePricingTeaserCardStyles} from "./PricingTeaserCardStyles.tsx";

interface PricingTeaserCardProps
{
    tier: PricingTier;
}

export function PricingTeaserCard({tier}: PricingTeaserCardProps)
{
    const styles = usePricingTeaserCardStyles();
    const tierKey = toElementId(tier.name);

    return (
        <article id={`pricing-teaser-card-${tierKey}`}
                 className={mergeClasses(styles.card, tier.featured && styles.cardFeatured)}>
            {tier.featured && (
                <span id={`pricing-teaser-featured-badge-${tierKey}`}
                      className={styles.featuredBadge}>Most popular</span>
            )}
            <Text id={`pricing-teaser-tier-name-${tierKey}`}
                  className={styles.tierName}>{tier.name}</Text>
            <div id={`pricing-teaser-meta-row-${tierKey}`}
                 className={styles.metaRow}>
                <span id={`pricing-teaser-meta-icon-${tierKey}`}
                      className={styles.metaIcon}
                      aria-hidden="true">B</span>
                <Text id={`pricing-teaser-best-for-${tierKey}`}
                      className={styles.bestFor}>{tier.bestFor}</Text>
            </div>
            <div id={`pricing-teaser-price-row-${tierKey}`}
                 className={styles.priceRow}>
                <Text id={`pricing-teaser-price-${tierKey}`}
                      className={styles.price}>{tier.price}</Text>
                <Text id={`pricing-teaser-cadence-${tierKey}`}
                      className={styles.cadence}>{tier.cadence}</Text>
            </div>
            <Text id={`pricing-teaser-blurb-${tierKey}`}
                  className={styles.blurb}>{tier.blurb}</Text>
            <ul id={`pricing-teaser-bullets-${tierKey}`}
                className={styles.bullets}>
                {tier.bullets.map((bullet) => (
                    <li id={`pricing-teaser-bullet-${tierKey}-${toElementId(bullet)}`}
                        key={bullet}
                        className={styles.bullet}>
                        <Badge id={`pricing-teaser-bullet-badge-${tierKey}-${toElementId(bullet)}`}
                               size="small"
                               appearance="filled"
                               className={styles.bulletBadge}/>
                        {bullet}
                    </li>
                ))}
            </ul>
            <LinkButton id={`pricing-teaser-cta-${tierKey}`}
                        to="/pricing"
                        appearance={tier.featured ? "primary" : "secondary"}
                        className={styles.cta}>
                {tier.cta}
            </LinkButton>
        </article>
    );
}
