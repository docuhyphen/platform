import {makeStyles, tokens} from "@fluentui/react-components";
import {sectionStyles} from "../../landing/sectionStyles.ts";
import {BREAKPOINT_DESKTOP_UP, SNIPPET_WASH} from "../../landing/shared.ts";

export const usePageHeroStyles = makeStyles({
    wrapper: {
        ...sectionStyles.wrapper,
        borderTopWidth: 0,
        backgroundColor: tokens.colorNeutralBackground1,
        backgroundRepeat: "no-repeat",
        backgroundImage: `linear-gradient(180deg, ${tokens.colorTransparentBackground} 40%, ${tokens.colorNeutralBackground1} 94%), ${SNIPPET_WASH}`,
    },

    container: {
        ...sectionStyles.container,

        [BREAKPOINT_DESKTOP_UP]: {
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1fr)",
            alignItems: "center",
            gap: `calc(${tokens.spacingHorizontalXXXL} * 2)`,
        },
    },

    copy: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
    },

    heading: {
        ...sectionStyles.heading,
        fontSize: "clamp(2rem, 4.6vw, 3.25rem)",
        lineHeight: 1.12,
    },

    description: {
        margin: 0,
        maxWidth: "32rem",
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase500,
        lineHeight: 1.5,
        textWrap: "pretty",
    },
});
