import {GriffelStyle, tokens} from "@fluentui/react-components";

export const signUpSharedStyles = {
    signUpCompletionForm: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXS,
    },
    authHasAccount: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },
    signUpSuccessfulSection: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalXL,
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
    },
} satisfies Record<string, GriffelStyle>;
