import React from 'react';
import {
    DialogActions,
    DialogBody,
    DialogContent,
    DialogTitle,
    Toaster,
} from "@fluentui/react-components";
import ExchangeInitiationDialogActions
    from "../exchange-initiation-dialog-actions/ExchangeInitiationDialogActions.tsx";
import ExchangeInitiationDialogHeader
    from "../exchange-initiation-dialog-header/ExchangeInitiationDialogHeader.tsx";
import ExchangeInitiationDialogContent
    from "../exchange-initiation-dialog-content/ExchangeInitiationDialogContent.tsx";
import {BlueprintDefinitionSummaryDto} from "../../../models/models.tsx";
import {ExchangeInitiationFormState} from "../../exchangeInitiationTypes.ts";
import {ExchangeInitiationDialogState} from "../../hooks/useExchangeInitiationDialog.ts";
import {ExchangeInitiationBlueprintState} from "../../hooks/useExchangeInitiationBlueprint.ts";
import {ExchangeInitiationSubmitState} from "../../hooks/useExchangeInitiationSubmit.ts";
import {ExchangeInitiationFeatures} from "../../hooks/useExchangeInitiationFeatures.ts";
import {ExchangeInitiationCatalog} from "../../hooks/useExchangeInitiationCatalog.ts";
import {useExchangeInitiationDialogBodyStyles} from "./ExchangeInitiationDialogBodyStyles.tsx";

interface ExchangeInitiationDialogBodyProps
{
    form: ExchangeInitiationFormState;
    dialog: ExchangeInitiationDialogState;
    blueprint: ExchangeInitiationBlueprintState;
    submit: ExchangeInitiationSubmitState;
    features: ExchangeInitiationFeatures;
    catalog: ExchangeInitiationCatalog;
    toasterId: string;
    onBlueprintSelect: (blueprint: BlueprintDefinitionSummaryDto) => void;
    onViewExchange: () => void;
    onManageInformationRequest: (requestId: string) => void;
}

const ExchangeInitiationDialogBody: React.FC<ExchangeInitiationDialogBodyProps> = (
    {
        form,
        dialog,
        blueprint,
        submit,
        features,
        catalog,
        toasterId,
        onBlueprintSelect,
        onViewExchange,
        onManageInformationRequest,
    }) =>
{
    const styles = useExchangeInitiationDialogBodyStyles();

    return (
        <DialogBody id={"exchange-initiation-dialog-actions-dialog-body"}>
            <DialogTitle id={"exchange-initiation-dialog-title"}
                         className={styles.dialogTitle}>
                <ExchangeInitiationDialogHeader form={form}
                                                dialog={dialog}
                                                blueprint={blueprint}
                                                features={features}
                                                showFieldsTab={features.canUseBusinessFields
                                                    && catalog.eligibleSchemas.length > 0}/>
            </DialogTitle>
            <DialogContent id={"exchange-initiation-dialog-content"}
                           className={styles.dialogContent}>
                <ExchangeInitiationDialogContent form={form}
                                                 dialog={dialog}
                                                 blueprint={blueprint}
                                                 submit={submit}
                                                 features={features}
                                                 catalog={catalog}
                                                 onBlueprintSelect={onBlueprintSelect}
                                                 onViewExchange={onViewExchange}
                                                 onManageInformationRequest={onManageInformationRequest}/>
            </DialogContent>
            {!dialog.saveBlueprintDialogOpen && (
                <DialogActions id={"exchange-initiation-dialog-actions"}>
                    <ExchangeInitiationDialogActions requestingDocuments={form.requestingDocuments}
                                                     initiatingExchange={form.initiatingExchange}
                                                     exchangeInitiatedSuccessfully={form.exchangeInitiatedSuccessfully}
                                                     choosingBlueprint={form.choosingBlueprint}
                                                     onResetInitiation={dialog.resetInitiationForm}
                                                     onCloseDialog={dialog.closeDialog}
                                                     onInitiateExchange={() => submit.onInitiateExchange()}/>
                </DialogActions>
            )}
            <Toaster id={"exchange-initiation-dialog-toaster"}
                     inline
                     toasterId={toasterId}
                     position="bottom"/>
        </DialogBody>
    );
};

export default ExchangeInitiationDialogBody;
