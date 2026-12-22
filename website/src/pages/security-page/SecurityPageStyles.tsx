import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_MOBILE,
    CARD_RADIUS,
} from "../../landing/shared.ts";

export const useSecurityPageStyles = makeStyles({
    hero: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
        textAlign: "center",
        alignItems: "center",
    },
    heroTitle: {
        color: tokens.colorBrandForeground1,
        fontWeight: tokens.fontWeightSemibold,
    },
    heroBlurb: {
        maxWidth: "42rem",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: tokens.spacingHorizontalXXL,
        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "1fr",
            gap: tokens.spacingHorizontalL,
        },
    },
    pillar: {
        backgroundColor: tokens.colorNeutralBackground1,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: CARD_RADIUS,
        padding: tokens.spacingHorizontalXXL,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },
    pillarIcon: {
        width: "3rem",
        height: "3rem",
        borderRadius: tokens.borderRadiusXLarge,
        backgroundColor: tokens.colorBrandBackground2,
        color: tokens.colorBrandForeground1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    band: {
        marginTop: tokens.spacingVerticalXXL,
        backgroundColor: tokens.colorNeutralBackground1,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: CARD_RADIUS,
        padding: tokens.spacingHorizontalXXL,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
    },
    list: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: tokens.spacingHorizontalM,
        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "1fr",
        },
    },
    listItem: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
        padding: tokens.spacingHorizontalM,
        borderLeft: `${tokens.strokeWidthThicker} solid ${tokens.colorBrandStroke1}`,
        backgroundColor: tokens.colorNeutralBackground2,
        borderRadius: tokens.borderRadiusLarge,
    },
    cta: {
        marginTop: tokens.spacingVerticalXXL,
        display: "flex",
        gap: tokens.spacingHorizontalL,
        flexWrap: "wrap",
    },
});

