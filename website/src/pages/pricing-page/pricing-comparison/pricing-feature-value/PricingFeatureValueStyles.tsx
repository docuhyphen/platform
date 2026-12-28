import {makeStyles, tokens} from "@fluentui/react-components";

export const usePricingFeatureValueStyles = makeStyles({
    included: {
        display: "block",
        color: tokens.colorBrandForeground1,
    },

    quiet: {
        color: tokens.colorNeutralForeground3,
    },
});
