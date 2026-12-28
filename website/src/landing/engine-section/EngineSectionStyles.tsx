import {makeStyles, tokens} from "@fluentui/react-components";
import {sectionStyles} from "../sectionStyles.ts";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, WIDTH_CONTENT} from "../shared.ts";

export const useEngineSectionStyles = makeStyles({
    wrapper: {
        position: "relative",
        width: "100%",
        overflow: "hidden",
        paddingBottom: `calc(${tokens.spacingVerticalXXXL} * 2)`,
        backgroundColor: tokens.colorNeutralBackground1,
        backgroundImage: `linear-gradient(180deg, ${tokens.colorTransparentBackground} 0%, ${tokens.colorNeutralBackground1} 60%), linear-gradient(100deg, color-mix(in srgb, ${tokens.colorPaletteLavenderBackground2} 60%, ${tokens.colorNeutralBackground1}) 0%, color-mix(in srgb, ${tokens.colorBrandBackground2} 40%, ${tokens.colorNeutralBackground1}) 45%, ${tokens.colorBrandBackground2} 100%)`,
    },

    container: {
        ...sectionStyles.container,
        position: "relative",
        gap: `calc(${tokens.spacingVerticalXXXL} * 1.75)`,
        boxSizing: "border-box",
        maxWidth: `calc(${WIDTH_CONTENT} + 2 * ${tokens.spacingHorizontalXXXL})`,
        padding: `0 ${tokens.spacingHorizontalXXL}`,

        [BREAKPOINT_TABLET_UP]: {
            padding: `0 ${tokens.spacingHorizontalXXXL}`,
        },

        [BREAKPOINT_DESKTOP_UP]: {
            gap: `calc(${tokens.spacingVerticalXXXL} * 2)`,
        },
    },

    introduction: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacingVerticalL,
        textAlign: "center",

        [BREAKPOINT_DESKTOP_UP]: {
            justifyContent: "center",
            width: "30rem",
            height: "29rem",
            margin: "0 auto",
        },
    },

    heading: {
        ...sectionStyles.heading,
        textAlign: "center",
    },

    summary: {
        margin: 0,
        maxWidth: "28rem",
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase500,
        lineHeight: 1.5,
        textWrap: "balance",
        textAlign: "center",
    },
});
