import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../shared.ts";

export const useSpeakToSalesDialogActionsStyles = makeStyles({
    actions: {
        display: "flex",
        justifyContent: "flex-end",
        flexDirection: "row",
        gap: tokens.spacingHorizontalM,

        "& > button": {
            width: "auto",
            minHeight: TOUCH_TARGET,
        },
    },
});
