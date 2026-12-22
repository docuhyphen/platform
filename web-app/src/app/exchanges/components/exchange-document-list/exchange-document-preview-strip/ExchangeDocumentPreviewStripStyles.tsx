import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useExchangeDocumentPreviewStripStyles = makeStyles({
    stripLayout: {
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr) auto",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        minWidth: 0,
        width: "100%",
    },
    leftControls: {
        alignSelf: "stretch",
        display: "grid",
        gridTemplateRows: "minmax(0, 1fr) auto minmax(0, 1fr)",
        alignItems: "start",
        justifyItems: "center",
    },
    leftNavigationButton: {
        gridRow: "2",
    },
    gridViewButton: {
        gridRow: "3",
        marginTop: tokens.spacingVerticalXS,
    },
    cardListSection: {
        display: "flex",
        overflowX: "auto",
        overflowY: "hidden",
        scrollBehavior: "smooth",
        scrollSnapType: "x proximity",
        WebkitOverflowScrolling: "touch",
        ...shorthands.padding(tokens.spacingVerticalXS, tokens.spacingHorizontalXXS),
        gap: tokens.spacingHorizontalM,
        scrollbarWidth: "thin",
        scrollbarColor: `${tokens.colorNeutralStroke1} ${tokens.colorTransparentBackground}`,
        "&::-webkit-scrollbar": {
            height: "6px",
        },
        "&::-webkit-scrollbar-thumb": {
            backgroundColor: tokens.colorNeutralStroke1,
            borderRadius: tokens.borderRadiusCircular,
        },
        "&::-webkit-scrollbar-track": {
            backgroundColor: tokens.colorTransparentBackground,
        },
    },
    scrollButton: {
        flexShrink: 0,
    },
});
