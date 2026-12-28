import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../../shared.ts";

export const useMobileNavigationIndustriesStyles = makeStyles({
    header: {
        "& button": {
            minHeight: "3.25rem",
            paddingRight: 0,
            paddingLeft: 0,
        },
    },

    panel: {
        display: "flex",
        flexDirection: "column",
        margin: `0 0 ${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    },

    link: {
        display: "flex",
        alignItems: "center",
        minHeight: TOUCH_TARGET,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase400,
        textDecorationLine: "none",

        "&[aria-current=page]": {
            color: tokens.colorBrandForeground1,
            fontWeight: tokens.fontWeightSemibold,
        },
    },
});
