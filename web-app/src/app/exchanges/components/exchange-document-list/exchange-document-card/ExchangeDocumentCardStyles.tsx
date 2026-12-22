import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useExchangeDocumentCardStyles = makeStyles({
    documentsCard: {
        width: "300px",
        minWidth: "300px",
        maxWidth: "300px",
        flex: "0 0 300px",
        scrollSnapAlign: "start",
        cursor: "pointer",
        gap: tokens.spacingVerticalXS,
        boxSizing: "border-box",
        ...shorthands.padding(tokens.spacingVerticalM, tokens.spacingHorizontalM),
        ...shorthands.borderLeft("5px", "solid", tokens.colorTransparentStroke),
        ":hover": {
            backgroundColor: tokens.colorNeutralBackground1Hover,
        },
        ":focus-visible": {
            ...shorthands.outline(tokens.strokeWidthThick, "solid", tokens.colorStrokeFocus2),
            outlineOffset: `calc(-1 * ${tokens.strokeWidthThick})`,
        },
    },
    documentsCardBrowse: {
        width: "100%",
        minWidth: 0,
        maxWidth: "none",
        flex: "none",
        height: "auto",
    },
    documentsCardSelected: {
        borderLeftColor: tokens.colorBrandForeground1,
        backgroundColor: tokens.colorNeutralBackground1Selected,
        boxShadow: tokens.shadow4,
    },
    cardFooter: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
        minWidth: 0,
        flexShrink: 0,
    },
    statusGroup: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        minWidth: 0,
        color: tokens.colorNeutralForeground2,
    },
    uploadedIcon: {
        color: tokens.colorPaletteGreenForeground1,
        flexShrink: 0,
    },
    uploadDate: {
        color: tokens.colorNeutralForeground3,
        whiteSpace: "nowrap",
    },
    cardActions: {
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        gap: tokens.spacingHorizontalXXS,
    },
});
