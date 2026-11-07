import {makeStyles, tokens} from "@fluentui/react-components";

export const useOnboardingStyles = makeStyles({
    container: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: tokens.colorNeutralBackground2,
        "@media (max-width: 768px)": {
            alignItems: "flex-start",
            overflowY: "auto",
            padding: `${tokens.spacingVerticalXL} ${tokens.spacingHorizontalS}`,
            boxSizing: "border-box",
        },
    },

    onboardingSection: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        flexDirection: "row",
        maxWidth: "100%",
        width: "800px",
        margin: `calc(${tokens.spacingHorizontalXXXL} + ${tokens.spacingHorizontalXXXL} + ${tokens.spacingHorizontalL})`,
        maxHeight: "650px",
        borderRadius: tokens.borderRadiusXLarge,
        boxShadow: tokens.shadow16,
        background: tokens.colorNeutralBackground1,
        "@media (max-width: 768px)": {
            flexDirection: "column",
            alignItems: "stretch",
            width: "100%",
            height: "auto",
            maxHeight: "none",
            margin: 0,
        },
    },
    onboardingSection1: {
        borderRadius: `${tokens.borderRadiusXLarge} 0 0 ${tokens.borderRadiusXLarge}`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        boxSizing: "border-box",
        flex: 1,
        padding: tokens.spacingHorizontalXXXL,
        maxWidth: "50%",
        "@media (max-width: 768px)": {
            borderRadius: `${tokens.borderRadiusXLarge} ${tokens.borderRadiusXLarge} 0 0`,
            maxWidth: "100%",
            height: "auto",
            gap: tokens.spacingVerticalXL,
            padding: tokens.spacingHorizontalXL,
        },
    },
    onboardingSection2: {
        borderRadius: `0 ${tokens.borderRadiusXLarge} ${tokens.borderRadiusXLarge} 0`,
        background: tokens.colorBrandBackground,
        color: tokens.colorNeutralForegroundOnBrand,
        height: "100%",
        boxSizing: "border-box",
        flex: 1,
        padding: tokens.spacingHorizontalXXXL,
        maxWidth: "50%",
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        "@media (max-width: 768px)": {
            borderRadius: `0 0 ${tokens.borderRadiusXLarge} ${tokens.borderRadiusXLarge}`,
            maxWidth: "100%",
            height: "auto",
            alignItems: "stretch",
            padding: tokens.spacingHorizontalXL,
        },
    },

    onboardingSection2_1: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
    },

    orgOnboardingContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalL,
        justifyContent: "space-between",
    }
});