import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, HEADER_HEIGHT_DESKTOP, HEADER_HEIGHT_MOBILE} from "../../landing/shared.ts";

export const useLandingPageStyles = makeStyles({
    page: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        overflowX: "clip",
        backgroundColor: tokens.colorNeutralBackground1,
    },

    mainContent: {
        display: "flex",
        flexDirection: "column",
        paddingTop: HEADER_HEIGHT_MOBILE,

        [BREAKPOINT_DESKTOP_UP]: {
            paddingTop: HEADER_HEIGHT_DESKTOP,
        },
    },
});
