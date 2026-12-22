import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE, WIDTH_SUBTITLE} from "../../../landing/shared.ts";

export const usePricingIntroductionStyles = makeStyles({
    introduction: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalM,
        width: "100%",
        textAlign: "left",
    },

    heading: {
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeHero800,
        lineHeight: tokens.lineHeightHero800,
        fontWeight: tokens.fontWeightSemibold,

        [BREAKPOINT_MOBILE]: {
            fontSize: tokens.fontSizeHero700,
            lineHeight: tokens.lineHeightHero700,
        },
    },

    description: {
        maxWidth: WIDTH_SUBTITLE,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
    },

    billingOptions: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: tokens.spacingHorizontalM,
        marginTop: tokens.spacingVerticalL,
    },
});
