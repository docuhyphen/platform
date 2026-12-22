import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const usePlatformCommunicationsListStyles = makeStyles({
    scrollableContent: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        overscrollBehavior: "contain",
        boxSizing: "border-box",
        paddingInline: tokens.spacingHorizontalS,
        ...shorthands.gap(tokens.spacingVerticalM),
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))",
        ...shorthands.gap(tokens.spacingHorizontalM),
    },
    loading: {
        display: "flex",
        justifyContent: "center",
        ...shorthands.padding(tokens.spacingVerticalXL),
    },
});
