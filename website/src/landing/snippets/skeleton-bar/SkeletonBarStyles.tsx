import {makeStyles, tokens} from "@fluentui/react-components";

export const useSkeletonBarStyles = makeStyles({
    bar: {
        display: "block",
        flexShrink: 0,
        height: "0.5rem",
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground5,
    },

    short: {
        width: "22%",
    },

    medium: {
        width: "42%",
    },

    long: {
        width: "64%",
    },
});
