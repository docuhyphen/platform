import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useMfaEnrollmentStepStyles = makeStyles({
    enrollment: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacingVerticalM,
        textAlign: "center",
    },
    qrCode: {
        width: "220px",
        maxWidth: "100%",
        aspectRatio: "1",
    },
    secret: {
        boxSizing: "border-box",
        width: "100%",
        overflowWrap: "anywhere",
        textAlign: "center",
        fontFamily: "monospace",
        ...shorthands.padding(tokens.spacingVerticalS, tokens.spacingHorizontalM),
        ...shorthands.border(tokens.strokeWidthThin, "solid", tokens.colorNeutralStroke2),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        backgroundColor: tokens.colorNeutralBackground2,
    },
    enrollmentSwitch: {
        textAlign: "start",
    },
});
