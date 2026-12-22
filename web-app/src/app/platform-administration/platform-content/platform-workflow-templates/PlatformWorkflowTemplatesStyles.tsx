import {makeStyles} from "@fluentui/react-components";
import {platformContentSharedStyles} from "../PlatformContentSharedStyles.tsx";

export const usePlatformWorkflowTemplatesStyles = makeStyles({
    tabPanel: platformContentSharedStyles.tabPanel,
    actionToolbar: platformContentSharedStyles.actionToolbar,
    scrollableContent: platformContentSharedStyles.scrollableContent,
    loading: platformContentSharedStyles.loading,
    grid: platformContentSharedStyles.grid,
});
