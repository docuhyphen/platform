import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../landing/shared.ts";

export const useSegmentedControlStyles = makeStyles({
    track: {
        display: "flex",
        gap: tokens.spacingHorizontalXS,
        maxWidth: "100%",
        boxSizing: "border-box",
        padding: tokens.spacingHorizontalXS,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    option: {
        flexGrow: 1,
        minWidth: 0,
        minHeight: TOUCH_TARGET,
        paddingLeft: tokens.spacingHorizontalL,
        paddingRight: tokens.spacingHorizontalL,
        whiteSpace: "nowrap",
    },
});
