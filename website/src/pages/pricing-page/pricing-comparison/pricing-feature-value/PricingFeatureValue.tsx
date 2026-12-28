import {Checkmark20Filled, Subtract20Regular} from "@fluentui/react-icons";
import type {PricingFeatureValueProps} from "../../../../model/pricingModels.ts";
import {usePricingFeatureValueStyles} from "./PricingFeatureValueStyles.tsx";

export function PricingFeatureValue({id, value}: PricingFeatureValueProps)
{
    const styles = usePricingFeatureValueStyles();

    if (value === "Included")
    {
        return (
            <Checkmark20Filled
                id={id}
                className={styles.included}
                role="img"
                aria-label={value}
            />
        );
    }

    if (value === "Not included")
    {
        return (
            <Subtract20Regular
                id={id}
                className={styles.quiet}
                role="img"
                aria-label={value}
            />
        );
    }

    return (
        <span
            id={id}
            className={value === "Coming soon" ? styles.quiet : undefined}
        >
            {value}
        </span>
    );
}
