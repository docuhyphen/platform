import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeInitiationSharedStyles} from "../../ExchangeInitiationSharedStyles.tsx";

export const useExchangeInitiationDialogTitleSectionStyles = makeStyles({
    dialogTitle1: exchangeInitiationSharedStyles.dialogTitle1,
    choosingBlueprintSubtext: {
        color: tokens.colorNeutralForeground3,
    },
});
