import {Caption1, Checkbox, Field, MessageBarBody, Spinner, Textarea} from "@fluentui/react-components";
import FeatureOverrideRow from "../../../feature-override-row/FeatureOverrideRow.tsx";
import FeatureOverrideSelector from "../../../feature-override-selector/FeatureOverrideSelector.tsx";
import OrganizationSubscriptionFields from "../organization-subscription-fields/OrganizationSubscriptionFields.tsx";
import OrganizationTrialActions from "../organization-trial-actions/OrganizationTrialActions.tsx";
import {useOrganizationEditorFormStyles} from "./OrganizationEditorFormStyles.tsx";
import {useOrganizationEditor} from "../useOrganizationEditor.ts";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface OrganizationEditorFormProps
{
    editor: ReturnType<typeof useOrganizationEditor>;
    onManageTrial: () => void;
    onEndTrial: () => void;
    onConvertTrial: () => void;
}

const OrganizationEditorForm = ({
    editor,
    onManageTrial,
    onEndTrial,
    onConvertTrial,
}: OrganizationEditorFormProps) =>
{
    const styles = useOrganizationEditorFormStyles();
    return (
        <>
            {editor.error && (
                <DismissibleMessageBar
                    id={"platform-organization-editor-error"}
                    intent={"error"}
                    resetKey={editor.error}>
                    <MessageBarBody id={"platform-organization-editor-error-body"}>
                        {editor.error}
                    </MessageBarBody>
                </DismissibleMessageBar>
            )}
            <OrganizationTrialActions
                subscriptionStatus={editor.subscriptionStatus}
                billingFrequency={editor.billingFrequency}
                currentPeriodEnd={editor.currentPeriodEnd}
                disabled={editor.saving}
                onManageTrial={onManageTrial}
                onEndTrial={onEndTrial}
                onConvertTrial={onConvertTrial}/>
            <OrganizationSubscriptionFields editor={editor}/>
            <div
                id={"platform-organization-seat-usage"}
                className={styles.seatUsage}>
                <Caption1 id={"platform-organization-purchased-seats"}>
                    Purchased seats: {editor.maxUsers || "Unassigned"}
                </Caption1>
                <Caption1 id={"platform-organization-active-seats"}>
                    Active seats: {editor.activeSeats}
                </Caption1>
                <Caption1 id={"platform-organization-remaining-seats"}>
                    Remaining seats: {editor.remainingSeats ?? "Uncapped"}
                </Caption1>
            </div>
            <div
                id={"platform-organization-status-fields"}
                className={styles.statusOptions}>
                <Checkbox
                    id={"platform-organization-active-checkbox"}
                    label={"Active"}
                    checked={editor.active}
                    disabled={editor.saving}
                    onChange={(_, data) => editor.setActive(data.checked === true)}/>
                <Checkbox
                    id={"platform-organization-verified-checkbox"}
                    label={"Verified"}
                    checked={editor.verificationComplete}
                    disabled={editor.saving}
                    onChange={(_, data) => editor.setVerificationComplete(data.checked === true)}/>
            </div>
            <Field
                id={"platform-organization-change-reason-field"}
                label={"Change reason"}
                required>
                <Textarea
                    id={"platform-organization-change-reason-input"}
                    value={editor.changeReason}
                    disabled={editor.saving}
                    maxLength={1024}
                    resize={"vertical"}
                    onChange={(_, data) => editor.setChangeReason(data.value)}/>
            </Field>
            <div
                id={"platform-organization-entitlements"}
                className={styles.entitlements}>
                <FeatureOverrideSelector
                    idPrefix={"platform-organization"}
                    ownerDescription={"this organization"}
                    selectedFeatures={editor.entitlements.map((entitlement) => entitlement.featureCode)}
                    disabled={editor.saving}
                    onChange={editor.setEntitlementFeatureCodes}/>
                {editor.entitlements.map((entitlement, index) => (
                    <FeatureOverrideRow
                        key={entitlement.featureCode}
                        idPrefix={"platform-organization"}
                        index={index}
                        entitlement={entitlement}
                        disabled={editor.saving}
                        onChange={editor.updateEntitlement}
                        onRemove={editor.removeEntitlement}/>
                ))}
            </div>
        </>
    );
};

export const OrganizationEditorSaveContent = ({saving}: {saving: boolean}) =>
    saving ? <Spinner id={"organization-editor-spinner"}
                      size={"tiny"}/> : <>Save</>;

export default OrganizationEditorForm;
