import {makeStyles} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../landing/shared.ts";

export const FULL_LOGO_MEDIA = "(min-width: 375px)";

export const useAppLogoStyles = makeStyles({
    appLogo: {
        display: "block",
        width: "auto",
        height: "1.75rem",

        [BREAKPOINT_DESKTOP_UP]: {
            height: "2rem",
        },
    },

    headerLogo: {
        height: "1.4rem",

        [BREAKPOINT_DESKTOP_UP]: {
            height: "1.4rem",
        },

        "@media (max-width: 374.98px)": {
            height: "1.875rem",
        },
    },
});
