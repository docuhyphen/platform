import {makeStyles, tokens} from "@fluentui/react-components";
import {CARD_RADIUS} from "../../../landing/shared.ts";

export const useSeatPictureStyles = makeStyles({
    picture: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXL,
        boxSizing: "border-box",
        width: "100%",
        padding: tokens.spacingHorizontalXXL,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
    },

    group: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },

    people: {
        display: "flex",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalS,
    },

    guests: {
        display: "grid",
        gridTemplateColumns: "repeat(6, minmax(0, 2.5rem))",
        gap: tokens.spacingHorizontalS,
    },

    guest: {
        aspectRatio: "1",
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground5,
    },

    caption: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },

    label: {
        opacity: 0.9,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase400,
        fontWeight: tokens.fontWeightSemibold,
    },

    price: {
        padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalM}`,
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorPaletteGreenForeground1,
        backgroundColor: tokens.colorPaletteGreenBackground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },
});
