import {DocumentDetailedDto, ExchangeDetailedDto} from "../../../models/models.tsx";
import React, {useEffect, useState} from "react";
import {useGlobalStyles} from "../../../../GlobalStyles.tsx";
import {downloadExchangeDocument} from "../../../../services/exchangeApi.ts";
import {
    Button,
    Dialog,
    DialogActions,
    DialogBody,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Spinner,
} from "@fluentui/react-components";
import ExchangeDocumentDownloadDialogContent
    from "./exchange-document-download-dialog-content/ExchangeDocumentDownloadDialogContent.tsx";

interface DownloadDocumentDialogProps
{
    isOpen: boolean;
    onDismiss: () => void;
    exchangeDocument: DocumentDetailedDto;
    exchange: ExchangeDetailedDto;
}

const ExchangeDocumentDownloadDialog: React.FC<DownloadDocumentDialogProps> = (
    {
        isOpen,
        onDismiss,
        exchangeDocument,
        exchange,
    }) =>
{
    const [downloadName, setDownloadName] = React.useState('');
    const [downloadingDocument, setDownloadingDocument] = React.useState(false);
    const globalStyles = useGlobalStyles()
    const [dialogErrorMessage, setDialogErrorMessage] = useState<string | null>(null);

    useEffect(() =>
    {
        setDownloadName(`${exchange?.name?.replace(/\s+/g, '-')}-${exchangeDocument?.title?.replace(/\s+/g, '-')}`);
    }, []);

    const onDownload = async () =>
    {
        setDownloadingDocument(true)

        try
        {
            const data = await downloadExchangeDocument(exchange.id, exchangeDocument.id);
            const url = window.URL.createObjectURL(new Blob([data], {type: 'application/octet-stream'}));
            const link = window.document.createElement('a');

            link.id = 'f-download-link';
            link.href = url;
            link.setAttribute('download', `${downloadName}.${exchangeDocument.type}`);

            window.document.body.appendChild(link);

            link.click();

            window.document.getElementById('f-download-link')?.remove();
        }
        catch (error)
        {
            setDialogErrorMessage("Download failed");
            console.error("Error downloading document:", error);
        }
        finally
        {
            setDownloadingDocument(false);
        }
    }

    const onClose = () =>
    {
        setDownloadName('');
        onDismiss();
    }

    return <>
        {<Dialog open={isOpen}
                 onOpenChange={(_, data) => {
                     if (!data.open && data.type !== "triggerClick" && !downloadingDocument) onClose();
                 }}>
            <DialogSurface id={"exchange-document-download-dialog-dialog-surface-1"}
                           aria-labelledby={"exchange-document-download-dialog-dialog-title-1"}>
                <DialogBody id={"exchange-document-download-dialog-dialog-body-1"}>
                    <DialogTitle id={"exchange-document-download-dialog-dialog-title-1"}>Downloading {exchangeDocument && exchangeDocument.title}</DialogTitle>
                    <ExchangeDocumentDownloadDialogContent exchangeDocument={exchangeDocument}
                                                           downloadName={downloadName}
                                                           dialogErrorMessage={dialogErrorMessage}
                                                           onDownloadNameChange={setDownloadName}
                                                           onDismissError={() => setDialogErrorMessage(null)}/>
                    <DialogActions id={"exchange-document-download-dialog-dialog-actions-1"}>
                        <Button id={"download-document-submit-btn"}
                                appearance="primary"
                                className={globalStyles.buttonWithLoading}
                                shape={"circular"}
                                disabled={(downloadingDocument || !downloadName || !downloadName.trim())}
                                onClick={onDownload}>
                            {downloadingDocument && <Spinner id={"exchange-document-download-dialog-spinner-1"}
                                                             size={"tiny"}/>}
                            Download
                        </Button>
                        <DialogTrigger disableButtonEnhancement>
                            <Button id={"download-document-close-btn"}
                                    appearance="secondary"
                                    shape={"circular"}
                                    disabled={downloadingDocument}
                                    onClick={onClose}>
                                Close
                            </Button>
                        </DialogTrigger>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
        }
    </>
}

export default ExchangeDocumentDownloadDialog;