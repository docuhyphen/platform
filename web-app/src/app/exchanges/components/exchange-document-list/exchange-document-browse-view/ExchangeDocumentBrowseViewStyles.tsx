import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useExchangeDocumentBrowseViewStyles = makeStyles({
    browseLayout: {
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        flex: 1,
    },
    browseCardGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 168px), 192px))",
        gridAutoRows: "max-content",
        alignItems: "start",
        alignContent: "start",
        justifyContent: "start",
        overflowY: "auto",
        overflowX: "hidden",
        gap: tokens.spacingHorizontalM,
        ...shorthands.padding(tokens.spacingVerticalXS, tokens.spacingHorizontalXS),
        "@media (max-width: 768px)": {
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 168px), 192px))",
            justifyContent: "center",
            gap: tokens.spacingHorizontalS,
        },
    },
});
