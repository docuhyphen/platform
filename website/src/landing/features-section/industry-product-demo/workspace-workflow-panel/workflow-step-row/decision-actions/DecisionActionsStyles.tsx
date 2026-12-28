import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../../../../shared.ts";

export const useDecisionActionsStyles = makeStyles({
    actions: {
        display: "flex",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalS,
        marginTop: tokens.spacingVerticalS,
    },

    action: {
        minHeight: TOUCH_TARGET,
    },
});
