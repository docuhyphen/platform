import React from 'react';
import {
    Button,
    TabValue,
    Text,
} from "@fluentui/react-components";
import {useExchangeInitiationDialogTitleSectionStyles} from "./ExchangeInitiationDialogTitleSectionStyles.tsx";
import {BlueprintAddIcon} from "../../../components/IconBundles.tsx";
import ExchangeInitiationDialogTabs from "./exchange-initiation-dialog-tabs/ExchangeInitiationDialogTabs.tsx";

interface DialogTitleSectionProps
{
    exchangeInitiatedSuccessfully: boolean;
    choosingBlueprint: boolean;
    requestingDocuments: boolean;
    selectedBlueprintName?: string | null;
    selectedTab: TabValue;
    showFieldsTab?: boolean;
    onTabSelect: (value: TabValue) => void;
    onSaveAsBlueprint?: () => void;
}

const ExchangeInitiationDialogTitleSection: React.FC<DialogTitleSectionProps> = (
    {
        exchangeInitiatedSuccessfully,
        choosingBlueprint,
        requestingDocuments,
        selectedBlueprintName,
        selectedTab,
        showFieldsTab,
        onTabSelect,
        onSaveAsBlueprint,
    }) =>
{
    const styles = useExchangeInitiationDialogTitleSectionStyles();

    return (
        <>
            <div id={"exchange-initiation-dialog-title-section-div-1"}
                 className={styles.dialogTitle1}>
                {!exchangeInitiatedSuccessfully &&
                    <Text id={"exchange-initiation-dialog-title-section-text-1"}
                          size={500}>
                        {choosingBlueprint
                            ? 'Choose a blueprint'
                            : selectedBlueprintName
                                ? selectedBlueprintName
                                : (requestingDocuments ? 'Request documents' : 'Send documents')
                        }
                    </Text>
                }
                {(!choosingBlueprint && !exchangeInitiatedSuccessfully && onSaveAsBlueprint) &&
                    <Button id={"exchange-initiation-save-blueprint-btn"}
                            appearance={"subtle"}
                            shape={"circular"}
                            size={"small"}
                            icon={<BlueprintAddIcon/>}
                            onClick={onSaveAsBlueprint}>
                        Save as blueprint
                    </Button>
                }
            </div>
            {choosingBlueprint && (
                <Text id={"exchange-initiation-dialog-title-section-text-2"}
                      size={300}
                      className={styles.choosingBlueprintSubtext}>
                    Select a blueprint to pre-fill the Exchange form
                </Text>
            )}
            {(!choosingBlueprint && !exchangeInitiatedSuccessfully) &&
                <ExchangeInitiationDialogTabs selectedTab={selectedTab}
                                              showFieldsTab={showFieldsTab}
                                              onTabSelect={onTabSelect}/>
            }
        </>
    );
};

export default ExchangeInitiationDialogTitleSection;
