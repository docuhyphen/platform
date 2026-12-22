import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../../landing/shared.ts";

export const usePricingNotesStyles = makeStyles({
    notes: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(16rem, 1fr))",
        gap: tokens.spacingHorizontalXXL,
        padding: tokens.spacingHorizontalXXL,
        color: tokens.colorNeutralForeground2,
        backgroundColor: tokens.colorNeutralBackground2,

        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: tokens.spacingHorizontalL,
        },
    },
});
