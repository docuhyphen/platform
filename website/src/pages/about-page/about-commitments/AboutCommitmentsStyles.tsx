import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../../landing/shared.ts";

export const useAboutCommitmentsStyles = makeStyles({
    statement: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.2fr) minmax(18rem, 0.8fr)",
        gap: tokens.spacingHorizontalXXL,
        alignItems: "center",
        padding: tokens.spacingVerticalXXXL,
        borderRadius: tokens.borderRadiusXLarge,
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundImage: `linear-gradient(135deg, ${tokens.colorBrandBackground} 0%, ${tokens.colorCompoundBrandBackgroundHover} 100%)`,

        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "minmax(0, 1fr)",
            padding: tokens.spacingHorizontalXXL,
        },
    },

    statementTitle: {
        color: tokens.colorNeutralForegroundOnBrand,
        fontWeight: tokens.fontWeightSemibold,
    },

    commitments: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },

    commitment: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        fontWeight: tokens.fontWeightSemibold,
    },
});
