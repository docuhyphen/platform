import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, TOUCH_TARGET, WIDTH_CONTENT} from "../../landing/shared.ts";

export const useSiteFooterStyles = makeStyles({
    footer: {
        width: "100%",
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    inner: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        columnGap: tokens.spacingHorizontalXXL,
        rowGap: tokens.spacingVerticalXXL,
        boxSizing: "border-box",
        maxWidth: `calc(${WIDTH_CONTENT} + 2 * ${tokens.spacingHorizontalXXXL})`,
        margin: "0 auto",
        padding: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXL}`,

        [BREAKPOINT_TABLET_UP]: {
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            padding: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXXL}`,
        },

        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "2fr",
            gridAutoColumns: "1fr",
            gridAutoFlow: "column",
            paddingTop: `calc(${tokens.spacingVerticalXXXL} * 1.5)`,
            paddingBottom: `calc(${tokens.spacingVerticalXXXL} * 1.5)`,
        },
    },

    brand: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalM,
        gridColumnStart: 1,
        gridColumnEnd: -1,

        [BREAKPOINT_DESKTOP_UP]: {
            gridColumnEnd: "auto",
        },
    },

    copyright: {
        color: tokens.colorNeutralForeground2,
    },

    group: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        minWidth: 0,
    },

    groupTitle: {
        margin: `0 0 ${tokens.spacingVerticalXS}`,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },

    link: {
        display: "flex",
        alignItems: "center",
        width: "100%",
        minHeight: TOUCH_TARGET,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        textDecorationLine: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            minHeight: "2.25rem",
        },

        ":hover": {
            color: tokens.colorBrandForeground1,
            textDecorationLine: "underline",
        },

        ":focus-visible": {
            outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
            borderRadius: tokens.borderRadiusMedium,
        },
    },
});
