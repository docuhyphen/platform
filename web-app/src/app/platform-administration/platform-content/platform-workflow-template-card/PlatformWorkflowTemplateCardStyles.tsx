import {makeStyles} from "@fluentui/react-components";
import {platformContentSharedStyles} from "../PlatformContentSharedStyles.tsx";

export const usePlatformWorkflowTemplateCardStyles = makeStyles({
    card: platformContentSharedStyles.card,
    cardBody: platformContentSharedStyles.cardBody,
    badges: platformContentSharedStyles.badges,
    actions: platformContentSharedStyles.actions,
});
