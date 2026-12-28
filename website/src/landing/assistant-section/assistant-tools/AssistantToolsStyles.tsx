import {makeStyles, tokens} from "@fluentui/react-components";

export const useAssistantToolsStyles = makeStyles({
    tools: {
        display: "flex",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalS,
        margin: 0,
        padding: 0,
        listStyleType: "none",
    },

    tool: {
        padding: `${tokens.spacingVerticalSNudge} ${tokens.spacingHorizontalL}`,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow2,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },
});
