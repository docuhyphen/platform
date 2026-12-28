import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, TOUCH_TARGET, WIDTH_CONTENT} from "../shared.ts";

const sceneGlow = (position: string, reach: string) =>
    `radial-gradient(circle at ${position}, color-mix(in srgb, ${tokens.colorBrandBackground2} 55%, ${tokens.colorNeutralBackground1}) 0%, ${tokens.colorTransparentBackground} ${reach}), linear-gradient(135deg, ${tokens.colorNeutralBackground2} 0%, ${tokens.colorNeutralBackground1} 100%)`;

export const useHeroSectionStyles = makeStyles({
    wrapper: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        overflow: "hidden",
        backgroundColor: tokens.colorNeutralBackground2,
        backgroundImage: sceneGlow("60% 80%", "50%"),

        [BREAKPOINT_DESKTOP_UP]: {
            justifyContent: "center",
            minHeight: "42rem",
            backgroundImage: sceneGlow("72% 48%", "50%"),
        },
    },

    container: {
        position: "relative",
        zIndex: 2,
        boxSizing: "border-box",
        width: "100%",
        maxWidth: `calc(${WIDTH_CONTENT} + 2 * ${tokens.spacingHorizontalXXXL})`,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: `calc(${tokens.spacingVerticalXXXL} * 1.25)`,
        padding: `calc(${tokens.spacingVerticalXXXL} * 2) ${tokens.spacingHorizontalXXL} ${tokens.spacingVerticalXXXL}`,

        [BREAKPOINT_TABLET_UP]: {
            paddingRight: tokens.spacingHorizontalXXXL,
            paddingLeft: tokens.spacingHorizontalXXXL,
        },

        [BREAKPOINT_DESKTOP_UP]: {
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            alignItems: "center",
            gap: 0,
            paddingTop: tokens.spacingVerticalXXL,
            paddingBottom: tokens.spacingVerticalXXL,
        },
    },

    copy: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalXXXL,

        [BREAKPOINT_TABLET_UP]: {
            maxWidth: "38rem",
        },

        [BREAKPOINT_DESKTOP_UP]: {
            position: "relative",
            zIndex: 1,
            gap: `calc(${tokens.spacingVerticalXXXL} * 1.25)`,
            maxWidth: "none",
        },
    },

    title: {
        maxWidth: "10.3em",
        opacity: 1,
        margin: 0,
        backgroundImage: `linear-gradient(90deg, ${tokens.colorBrandForeground1} 0%, ${tokens.colorBrandForeground2} 100%)`,
        backgroundClip: "text",
        color: tokens.colorTransparentBackground,
        fontSize: "clamp(2rem, 7.5vw, 3.75rem)",
        lineHeight: 1.25,
        fontWeight: tokens.fontWeightSemibold,

        [BREAKPOINT_DESKTOP_UP]: {
            fontSize: "clamp(2.5rem, 4.15vw, 3.75rem)",
            lineHeight: 1.2,
        },

        "@media (forced-colors: active)": {
            backgroundImage: "none",
            color: "CanvasText",
        },
    },

    supportingText: {
        maxWidth: "38rem",
        margin: 0,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
    },

    actions: {
        display: "flex",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalM,
    },

    action: {
        minHeight: TOUCH_TARGET,
        fontSize: tokens.fontSizeBase300,

        [BREAKPOINT_TABLET_UP]: {
            fontSize: tokens.fontSizeBase400,
            minWidth: "11rem",
        },
    },
});
