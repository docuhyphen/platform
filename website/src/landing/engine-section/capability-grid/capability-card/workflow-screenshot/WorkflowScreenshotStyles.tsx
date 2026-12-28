import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkflowScreenshotStyles = makeStyles({
    image: {
        display: "block",
        width: "100%",
        height: "auto",
        borderRadius: tokens.borderRadiusXLarge,
        boxShadow: tokens.shadow8,
    },
});
