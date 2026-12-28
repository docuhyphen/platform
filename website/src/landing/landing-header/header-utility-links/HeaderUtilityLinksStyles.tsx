import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, MENU_PADDING_DESKTOP, WIDTH_CONTENT} from "../../shared.ts";

export const useHeaderUtilityLinksStyles = makeStyles({
    strip: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "block",
            height: "2rem",
            boxSizing: "border-box",
            borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
            backgroundColor: tokens.colorNeutralBackground2,
        },
    },

    links: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: tokens.spacingHorizontalXXL,
        height: "100%",
        maxWidth: `calc(${WIDTH_CONTENT} + 2 * ${tokens.spacingHorizontalXXXL})`,
        margin: "0 auto",
        padding: MENU_PADDING_DESKTOP,
        boxSizing: "border-box",
    },

    link: {
        display: "inline-flex",
        alignItems: "center",
        height: "100%",
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        textDecorationLine: "none",

        ":hover": {
            color: tokens.colorBrandForeground1,
        },

        "&[aria-current=page]": {
            color: tokens.colorBrandForeground1,
        },

        ":focus-visible": {
            outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
            borderRadius: tokens.borderRadiusSmall,
        },
    },
});
