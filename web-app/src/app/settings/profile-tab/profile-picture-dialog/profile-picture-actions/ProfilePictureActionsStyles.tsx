import {makeStyles, tokens} from "@fluentui/react-components";

export const useProfilePictureActionsStyles = makeStyles({
    buttonRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.spacingHorizontalS,
        flexWrap: "wrap",
    },
});
