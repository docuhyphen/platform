import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpDocumentationSidebarStyles = makeStyles({
    spacer: {
        flexShrink: 0,
        height: "100%",
        width: "var(--help-doc-panel-width, 400px)",
        "@media (max-width: 768px)": {
            display: "none",
        },
    },
    panel: {
        position: "fixed",
        top: "0",
        right: "0",
        width: "var(--help-doc-panel-width, 400px)",
        height: ["100vh", "100dvh"],
        zIndex: 1000010,
        backgroundColor: tokens.colorNeutralBackground1,
        borderLeft: `1px solid ${tokens.colorNeutralStroke2}`,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        "@media (max-width: 768px)": {
            width: "100%",
            borderLeft: "none",
        },
    },
    resizeHandle: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: "16px",
        cursor: "col-resize",
        zIndex: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ":hover > span": {
            color: tokens.colorBrandForeground1,
            backgroundColor: tokens.colorNeutralBackground1Hover,
        },
        ":focus-visible": {
            outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
            outlineOffset: `-${tokens.strokeWidthThick}`,
        },
        "@media (max-width: 768px)": {
            display: "none",
        },
    },
    resizeGrip: {
        position: "absolute",
        top: "50%",
        left: "calc(50% - 9px)",
        transform: "translate(-50%, -50%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "16px",
        height: "32px",
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: tokens.colorNeutralBackground3,
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        color: tokens.colorNeutralForeground3,
        cursor: "col-resize",
        pointerEvents: "none",
        transition: "color 0.15s, background-color 0.15s",
        boxShadow: tokens.shadow2,
    },
    content: {
        flex: 1,
        overflowY: "auto",
        padding: tokens.spacingHorizontalXXXL,
        color: tokens.colorNeutralForeground2,
        lineHeight: tokens.lineHeightBase300,
        fontSize: tokens.fontSizeBase300,
        "& p": {
            margin: `0 0 ${tokens.spacingVerticalM}`,
        },
        "& ul, & ol": {
            margin: `0 0 ${tokens.spacingVerticalM}`,
            paddingLeft: tokens.spacingHorizontalL,
        },
        "& li": {
            marginBottom: tokens.spacingVerticalSNudge,
        },
        "& a[data-help-article]": {
            color: tokens.colorBrandForeground1,
            textDecorationLine: "underline",
            cursor: "pointer",
        },
    },
});
