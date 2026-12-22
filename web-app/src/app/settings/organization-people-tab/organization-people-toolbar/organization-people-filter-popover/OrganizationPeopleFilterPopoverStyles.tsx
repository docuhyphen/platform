import {makeStyles, tokens} from "@fluentui/react-components";

export const useOrganizationPeopleFilterPopoverStyles = makeStyles({
    filterPopover: {
        padding: tokens.spacingHorizontalS,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalS,
        minWidth: "220px",
        maxWidth: "300px"
    },
    filterSection: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS
    },
    filterSectionTitle: {
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground3,
        paddingLeft: tokens.spacingHorizontalXXS
    },
    filterSectionList: {
        maxHeight: "180px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column"
    },
    filterDivider: {
        border: "none",
        borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
        margin: 0
    },
});
