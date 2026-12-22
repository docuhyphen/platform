import {tokens} from "@fluentui/react-components";
import type {GriffelStyle} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../shared.ts";

export const speakToSalesFormSharedStyles = {
    fieldRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: tokens.spacingHorizontalL,

        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "1fr",
        },
    },
} satisfies Record<string, GriffelStyle>;
