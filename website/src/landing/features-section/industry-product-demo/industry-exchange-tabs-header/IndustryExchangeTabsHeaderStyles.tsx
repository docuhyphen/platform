import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../../shared.ts";

export const useIndustryExchangeTabsHeaderStyles = makeStyles({
    viewport: {
        position: "relative",
        flexShrink: 0,
        minWidth: 0,
        overflowX: "auto",
        overflowY: "hidden",
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        scrollbarWidth: "none",
    },

    tab: {
        flexShrink: 0,
        minHeight: TOUCH_TARGET,
        whiteSpace: "nowrap",
    },
});
