import {tokens} from "@fluentui/react-components";
import type {GriffelStyle} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, TOUCH_TARGET} from "../../shared.ts";

export const speakToSalesFormSharedStyles = {
    fieldRow: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingHorizontalL,

        "& .fui-Input, & .fui-Select__select": {
            minHeight: TOUCH_TARGET,
        },

        [BREAKPOINT_TABLET_UP]: {
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        },
    },
} satisfies Record<string, GriffelStyle>;
