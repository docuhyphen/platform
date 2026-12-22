import {makeStyles, tokens} from '@fluentui/react-components';

export const useExchangeAcceptanceDialogStyles = makeStyles({

    overlay: {
        position: "absolute",
        inset: 0,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: tokens.colorBackgroundOverlay,
        backdropFilter: "blur(4px)",
        borderRadius: tokens.borderRadiusXLarge,
    },

    overlayCard: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
        padding: `${tokens.spacingVerticalXL} ${tokens.spacingHorizontalXXL}`,
        maxWidth: "580px",
        width: "100%",
        boxShadow: tokens.shadow28,
        borderRadius: tokens.borderRadiusXLarge,
    },
});
