import {makeStyles, tokens} from "@fluentui/react-components";

export const useSpeakToSalesFormStyles = makeStyles({
    form: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        marginTop: tokens.spacingVerticalM,
    },

    sectionLabel: {
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase400,
        fontWeight: tokens.fontWeightSemibold,
    },

    divider: {
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
});
