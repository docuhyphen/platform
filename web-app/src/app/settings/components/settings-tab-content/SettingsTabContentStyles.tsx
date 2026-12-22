import {makeStyles, tokens} from "@fluentui/react-components";

export const useSettingsTabContentStyles = makeStyles({
    managedTabPanel: {
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
    },
    tabPanelScroller: {
        height: "100%",
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        overscrollBehavior: "contain",
        paddingInline: tokens.spacingHorizontalS,
        boxSizing: "border-box",
    },
});
