import {makeStyles, tokens} from "@fluentui/react-components";

export const useIndustryExchangeListFiltersStyles = makeStyles({
    filters: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
        height: "3rem",
        padding: `0 ${tokens.spacingHorizontalL}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    icons: {
        display: "inline-flex",
        gap: tokens.spacingHorizontalM,
        color: tokens.colorNeutralForeground2,
    },
});
