import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, TOUCH_TARGET} from "../../../landing/shared.ts";

export const useReadingPanelNavigationStyles = makeStyles({
    navigation: {
        display: "flex",
        gap: tokens.spacingHorizontalM,
        width: "100%",

        [BREAKPOINT_TABLET_UP]: {
            justifyContent: "flex-end",
        },
    },

    button: {
        flex: 1,
        minHeight: TOUCH_TARGET,

        [BREAKPOINT_TABLET_UP]: {
            flex: "0 0 auto",
        },
    },
});
