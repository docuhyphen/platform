import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_MOBILE,
    HEADER_HEIGHT,
    SECTION_PADDING_DESKTOP,
    SECTION_PADDING_MOBILE,
} from "../shared.ts";

export const useFeaturesSectionStyles = makeStyles({
    section: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXXL,
        padding: SECTION_PADDING_DESKTOP,
        scrollMarginTop: `calc(${HEADER_HEIGHT} + ${tokens.spacingVerticalS})`,

        [BREAKPOINT_MOBILE]: {
            gap: tokens.spacingVerticalXXL,
            padding: SECTION_PADDING_MOBILE,
        },
    },

});
