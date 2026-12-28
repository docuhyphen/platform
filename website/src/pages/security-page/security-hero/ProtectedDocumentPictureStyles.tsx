import {makeStyles, tokens} from "@fluentui/react-components";
import {CARD_RADIUS} from "../../../landing/shared.ts";

export const useProtectedDocumentPictureStyles = makeStyles({
    picture: {
        position: "relative",
        width: "100%",
        maxWidth: "19rem",
        margin: "0 auto",
        padding: `${tokens.spacingVerticalXL} 0`,
    },

    document: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXL,
        width: "14rem",
        height: "17rem",
        boxSizing: "border-box",
        overflow: "hidden",
        margin: "0 auto",
        padding: tokens.spacingHorizontalXXL,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
    },

    watermark: {
        position: "absolute",
        top: "50%",
        left: "50%",
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeHero700,
        fontWeight: tokens.fontWeightSemibold,
        opacity: 0.22,
        transform: "translate(-50%, -50%) rotate(-32deg)",
        whiteSpace: "nowrap",
    },

    lock: {
        position: "absolute",
        top: 0,
        left: 0,
        display: "grid",
        placeItems: "center",
        width: "4.5rem",
        height: "4.5rem",
        borderRadius: CARD_RADIUS,
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundColor: tokens.colorBrandBackground,
        boxShadow: tokens.shadow16,
        fontSize: "2rem",
    },

    access: {
        position: "absolute",
        right: 0,
        bottom: "3.5rem",
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorBrandForeground2,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow16,
        fontSize: tokens.fontSizeBase400,
        fontWeight: tokens.fontWeightSemibold,
    },
});
