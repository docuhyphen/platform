import {makeStyles, tokens} from "@fluentui/react-components";
import {profileTabSharedStyles} from "../ProfileTabSharedStyles.tsx";

export const useProfileSecurityCardStyles = makeStyles({
    securityStack: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
    },
    securityPanel: {
        display: "flex",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
        alignItems: "center",
        flexWrap: "wrap",
    },
    contentBlock: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalSNudge,
        minWidth: 0,
        flex: 1
    },
    helperText: profileTabSharedStyles.helperText,
});
