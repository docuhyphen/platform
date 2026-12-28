import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useIndustryDocumentPreviewStyles = makeStyles({
    canvas: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "flex",
            flex: 1,
            alignItems: "flex-start",
            justifyContent: "center",
            minHeight: 0,
            margin: `0 calc(-1 * ${tokens.spacingHorizontalXL}) calc(-1 * ${tokens.spacingVerticalXL})`,
            padding: `${tokens.spacingVerticalXL} ${tokens.spacingHorizontalXL} 0`,
            overflow: "hidden",
            borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
            backgroundColor: tokens.colorNeutralBackground3,
        },
    },

    preview: {
        display: "block",
        width: "min(38rem, 100%)",
        height: "auto",
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
    },
});
