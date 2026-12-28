import {makeStyles} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../shared.ts";

export const useSpeakToSalesDialogStyles = makeStyles({
    surface: {
        maxWidth: "40rem",
        width: "100%",
    },

    closeButton: {
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,
    },
});
