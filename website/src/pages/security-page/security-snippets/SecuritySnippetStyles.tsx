import {makeStyles, tokens} from "@fluentui/react-components";

export const useSecuritySnippetStyles = makeStyles({
    digits: {
        display: "grid",
        gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
        gap: tokens.spacingHorizontalS,
    },

    digit: {
        display: "grid",
        placeItems: "center",
        height: "2.75rem",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusLarge,
        fontSize: tokens.fontSizeBase500,
        fontWeight: tokens.fontWeightSemibold,
    },

    caption: {
        paddingTop: tokens.spacingVerticalM,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
    },

    revoked: {
        color: tokens.colorPaletteRedForeground1,
        backgroundColor: tokens.colorPaletteRedBackground1,
    },
});
