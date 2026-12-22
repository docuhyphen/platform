import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useExchangeDocumentThumbnailStyles = makeStyles({
    thumbnailFrame: {
        width: "100%",
        aspectRatio: "210 / 297",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        boxSizing: "border-box",
        backgroundColor: tokens.colorNeutralBackground3,
        ...shorthands.border(tokens.strokeWidthThin, "solid", tokens.colorNeutralStroke2),
        borderRadius: tokens.borderRadiusMedium,
        flexShrink: 0,
    },
    thumbnailSkeleton: {
        width: "100%",
        height: "100%",
    },
    thumbnailPlaceholderIcon: {
        fontSize: tokens.fontSizeHero900,
        color: tokens.colorNeutralForeground4,
    },
    thumbnailImage: {
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "contain",
        boxShadow: tokens.shadow2,
    },
});
