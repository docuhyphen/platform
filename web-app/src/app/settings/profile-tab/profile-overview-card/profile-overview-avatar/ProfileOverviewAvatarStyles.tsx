import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useProfileOverviewAvatarStyles = makeStyles({
    avatarWrapper: {
        position: "relative",
        display: "inline-flex",
        flexShrink: 0,
    },

    avatarEditButton: {
        position: "absolute",
        bottom: `calc(-1 * ${tokens.spacingVerticalXXS})`,
        right: `calc(-1 * ${tokens.spacingHorizontalXXS})`,
        minWidth: "unset",
        ...shorthands.padding(tokens.spacingVerticalXXS),
        ...shorthands.border(tokens.strokeWidthThick, "solid", tokens.colorNeutralBackground1),
    },
});
