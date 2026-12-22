import {makeStyles, tokens} from "@fluentui/react-components";

export const usePlatformContentStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        minHeight: 0,
    },
    stickyBlock: {
        flexShrink: 0,
        backgroundColor: tokens.colorNeutralBackground1,
        paddingBottom: tokens.spacingVerticalS,
    },
    tabContent: {
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
    },
});
