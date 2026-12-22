import {makeStyles, tokens} from "@fluentui/react-components";

export const useActionRequiredCardStyles = makeStyles({
    actionCard: {
        padding: tokens.spacingHorizontalM,
        borderLeft: `${tokens.strokeWidthThicker} solid ${tokens.colorBrandBackground}`,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXS,
        backgroundColor: tokens.colorNeutralBackground2,
        borderRadius: tokens.borderRadiusMedium,
    },
    actionButtons: {
        display: "flex",
        gap: tokens.spacingHorizontalS,
        marginTop: tokens.spacingVerticalS,
        flexWrap: "wrap",
    },
    rejectForm: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
        marginTop: tokens.spacingVerticalXS,
    },
    rejectActions: {
        display: "flex",
        gap: tokens.spacingHorizontalS,
    },
});
