import type {HeroHeadlineProps} from "../../../model/storyProfileModels.ts";
import {useHeroHeadlineStyles} from "./HeroHeadlineStyles.tsx";

export function HeroHeadline({headline, unbrokenTerm}: HeroHeadlineProps)
{
    const styles = useHeroHeadlineStyles();
    if (!unbrokenTerm) return headline;

    const [start, end] = headline.split(unbrokenTerm);

    return (
        <>
            {start}
            <span
                id="home-hero-title-term"
                className={styles.unbroken}
            >
                {unbrokenTerm}
            </span>
            {end}
        </>
    );
}
