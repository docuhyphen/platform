import {makeStyles, tokens} from "@fluentui/react-components";
import {mainBrand} from "../../../context/theme.ts";

const DARK_THEME = ':global([data-theme="dark"])';

export const useAppLogoStyles = makeStyles({
    appLogoWrapper: {
        display: "inline-flex",
        flexShrink: 0,
        alignItems: "center",
        lineHeight: 0,
    },
    appLogo: {
        display: "block",
        width: "auto",
        height: "2rem",
        aspectRatio: "313 / 52",
    },
    headerLogo: {
        height: "1.4rem",
        "@media (max-width: 768px)": {
            aspectRatio: "50 / 52",
        },
    },
    leftHalf: {
        fill: mainBrand[80],
    },
    rightHalf: {
        fill: mainBrand[120],
    },
    wordmark: {
        fill: mainBrand[60],
    },
    whiteInDarkTheme: {
        [DARK_THEME]: {
            fill: tokens.colorNeutralForegroundOnBrand,
        },
    },
    paleInDarkTheme: {
        [DARK_THEME]: {
            fill: mainBrand[140],
        },
    },
});
