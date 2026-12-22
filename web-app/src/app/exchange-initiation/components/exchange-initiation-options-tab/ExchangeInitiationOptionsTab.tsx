import React, {ChangeEvent} from 'react';
import {Divider, Field, Switch} from "@fluentui/react-components";
import {useExchangeInitiationOptionsTabStyles} from "./ExchangeInitiationOptionsTabStyles.tsx";
import DownloadFormatRestriction from '../../../components/share-constraints/download-format-restriction/DownloadFormatRestriction.tsx';

interface SharingOptionsTabProps
{
    requireSignIn: boolean;
    allowDocumentAdditions: boolean;
    allowDocumentDeletions: boolean;
    allowDocumentDownload: boolean;
    allowDocumentUpdate: boolean;
    allowDocumentUpload: boolean;
    allowedDownloadFormats: string[] | undefined;
    onRequireSignInChange: (ev: ChangeEvent<HTMLInputElement>) => void;
    onAllowDocumentAdditionsChange: (ev: ChangeEvent<HTMLInputElement>) => void;
    onAllowDocumentDeletionsChange: (ev: ChangeEvent<HTMLInputElement>) => void;
    onAllowDocumentDownloadChange: (ev: ChangeEvent<HTMLInputElement>) => void;
    onAllowDocumentUpdateChange: (ev: ChangeEvent<HTMLInputElement>) => void;
    onAllowDocumentUploadChange: (ev: ChangeEvent<HTMLInputElement>) => void;
    onAllowedDownloadFormatsChange: (formats: string[] | undefined) => void;
    locked?: boolean;
}

const SharingOptionsTab: React.FC<SharingOptionsTabProps> = (
    {
        requireSignIn,
        allowDocumentAdditions,
        allowDocumentDeletions,
        allowDocumentDownload,
        allowDocumentUpdate,
        allowDocumentUpload,
        allowedDownloadFormats,
        onRequireSignInChange,
        onAllowDocumentAdditionsChange,
        onAllowDocumentDeletionsChange,
        onAllowDocumentDownloadChange,
        onAllowDocumentUpdateChange,
        onAllowDocumentUploadChange,
        onAllowedDownloadFormatsChange,
        locked,
    }) =>
{
    const styles = useExchangeInitiationOptionsTabStyles();

    return (
        <div id={"exchange-initiation-options-tab-div-1"}
             className={styles.sharingOptionsTapContent}>
            <Divider id={"exchange-initiation-options-tab-divider-1"}
                     alignContent="start">Exchange options</Divider>
            <Field id={"exchange-initiation-options-tab-field-1"}>
                <Switch
                    id={"exchange-require-sign-in-switch"}
                    label="Require recipient sign in"
                    checked={requireSignIn}
                    onChange={onRequireSignInChange}
                    disabled={locked}
                />
            </Field>
            <Divider id={"exchange-initiation-options-tab-divider-2"}
                     alignContent="start">Document options</Divider>
            <Field id={"exchange-initiation-options-tab-field-2"}>
                <Switch
                    id={"exchange-allow-additions-switch"}
                    label="Allow document additions"
                    checked={allowDocumentAdditions}
                    onChange={onAllowDocumentAdditionsChange}
                    disabled={locked}
                />
            </Field>
            <Field id={"exchange-initiation-options-tab-field-3"}>
                <Switch
                    id={"exchange-allow-deletions-switch"}
                    label="Allow document deletions"
                    checked={allowDocumentDeletions}
                    onChange={onAllowDocumentDeletionsChange}
                    disabled={locked}
                />
            </Field>
            <Field id={"exchange-initiation-options-tab-field-4"}>
                <Switch
                    id={"exchange-allow-download-switch"}
                    label="Allow document download"
                    checked={allowDocumentDownload}
                    onChange={onAllowDocumentDownloadChange}
                    disabled={locked}
                />
            </Field>
            {allowDocumentDownload && (
                <DownloadFormatRestriction
                    allowedDownloadFormats={allowedDownloadFormats}
                    onChange={onAllowedDownloadFormatsChange}
                    disabled={locked}
                />
            )}
            <Field id={"exchange-initiation-options-tab-field-5"}>
                <Switch
                    id={"exchange-allow-update-switch"}
                    label="Allow document update"
                    checked={allowDocumentUpdate}
                    onChange={onAllowDocumentUpdateChange}
                    disabled={locked}
                />
            </Field>
            <Field id={"exchange-initiation-options-tab-field-6"}>
                <Switch
                    id={"exchange-allow-upload-switch"}
                    label="Allow document upload"
                    checked={allowDocumentUpload}
                    onChange={onAllowDocumentUploadChange}
                    disabled={locked}
                />
            </Field>
        </div>
    );
};

export default SharingOptionsTab;