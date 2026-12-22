import {makeStyles, tokens} from "@fluentui/react-components";
import {profileTabSharedStyles} from "../ProfileTabSharedStyles.tsx";

export const useProfileNotificationsCardStyles = makeStyles({
    notificationCardContent: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
    },
    helperText: profileTabSharedStyles.helperText,
});
