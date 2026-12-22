import {makeStyles, tokens} from "@fluentui/react-components";

export const useHelpDocumentationNavStyles = makeStyles({
    nav: {
        flex: 1,
        minWidth: 0,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
    },
    navWide: {
        flex: "0 0 auto",
        width: "300px",
        borderRight: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
    searchContainer: {
        padding: `${tokens.spacingVerticalMNudge} ${tokens.spacingHorizontalL}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        flexShrink: 0,
    },
    searchInput: {
        width: "100%",
        maxWidth: "none",
    },
});
