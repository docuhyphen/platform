import {DocumentDetailedDto} from "../../../../models/models.tsx";
import React from "react";
import {
    DialogContent,
    Field,
    Input,
    MessageBarBody,
    Text,
} from "@fluentui/react-components";
import {useExchangeDocumentDownloadDialogContentStyles} from "./ExchangeDocumentDownloadDialogContentStyles.tsx";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface ExchangeDocumentDownloadDialogContentProps
{
    exchangeDocument: DocumentDetailedDto;
    downloadName: string;
    dialogErrorMessage: string | null;
    onDownloadNameChange: (downloadName: string) => void;
    onDismissError: () => void;
}

const ExchangeDocumentDownloadDialogContent: React.FC<ExchangeDocumentDownloadDialogContentProps> = (
    {
        exchangeDocument,
        downloadName,
        dialogErrorMessage,
        onDownloadNameChange,
        onDismissError,
    }) =>
{
    const styles = useExchangeDocumentDownloadDialogContentStyles();

    return (
        <DialogContent id={"exchange-document-download-dialog-dialog-content-1"}>
            {dialogErrorMessage && (
                <DismissibleMessageBar id={"exchange-document-download-dialog-message-bar-1"}
                                       intent="error"
                                       onDismiss={onDismissError}>
                    <MessageBarBody id={"exchange-document-download-dialog-message-bar-body-1"}>
                        <Text id={"exchange-document-download-dialog-text-1"}
                              size={200}>{dialogErrorMessage}</Text>
                    </MessageBarBody>
                </DismissibleMessageBar>
            )}
            <Field id={"exchange-document-download-dialog-field-1"}
                   className={styles.downloadNameField}>
                <Input
                    id={"input-download-document-name"}
                    type="text"
                    value={downloadName}
                    required
                    onChange={(e) => onDownloadNameChange(e.target.value)}
                    placeholder="Document name"
                    contentAfter={
                        <Text id={"exchange-document-download-dialog-text-2"}
                              size={400}>
                            .{exchangeDocument && (exchangeDocument?.type?.toLowerCase())}
                        </Text>
                    }
                />
            </Field>
        </DialogContent>
    );
};

export default ExchangeDocumentDownloadDialogContent;
