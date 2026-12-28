import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_DESKTOP_UP,
    BREAKPOINT_TABLET_UP,
    HEADER_HEIGHT_DESKTOP,
    HEADER_HEIGHT_MOBILE,
    SECTION_PADDING_DESKTOP,
    SECTION_PADDING_MOBILE,
    WIDTH_CONTENT,
} from "../../landing/shared.ts";

export const usePageShellStyles = makeStyles({
    page: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        width: "100%",
        overflowX: "clip",
        backgroundColor: tokens.colorNeutralBackground2,
    },

    main: {
        flex: 1,
        width: "100%",
        paddingTop: HEADER_HEIGHT_MOBILE,
        boxSizing: "border-box",

        [BREAKPOINT_DESKTOP_UP]: {
            paddingTop: HEADER_HEIGHT_DESKTOP,
        },
    },

    content: {
        maxWidth: `calc(${WIDTH_CONTENT} + 2 * ${tokens.spacingHorizontalXXXL})`,
        margin: "0 auto",
        padding: SECTION_PADDING_MOBILE,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXL,

        [BREAKPOINT_TABLET_UP]: {
            padding: SECTION_PADDING_DESKTOP,
        },
    },
});
