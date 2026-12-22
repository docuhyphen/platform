import {Button, DialogActions, DialogTrigger, Spinner} from "@fluentui/react-components";
import {Send24Regular} from "@fluentui/react-icons";
import type {SubmitStatus} from "../../../model/salesEnquiryModels.ts";
import {useSpeakToSalesDialogActionsStyles} from "./SpeakToSalesDialogActionsStyles.tsx";

interface SpeakToSalesDialogActionsProps
{
    submitStatus: SubmitStatus;
    isValid: boolean;
    onSubmit: () => void;
    onRetry: () => void;
}

export function SpeakToSalesDialogActions({submitStatus, isValid, onSubmit, onRetry}: SpeakToSalesDialogActionsProps)
{
    const styles = useSpeakToSalesDialogActionsStyles();
    const isSubmitting = submitStatus === "submitting";

    return (
        <DialogActions id={"speak-to-sales-dialog-actions"}
                       className={styles.actions}>
            {submitStatus === "success" ? (
                <DialogTrigger action="close">
                    <Button id={"speak-to-sales-close-btn"}
                            appearance="primary"
                            shape="circular">
                        Close
                    </Button>
                </DialogTrigger>
            ) : (
                <>
                    {submitStatus === "error" ? (
                        <Button id={"speak-to-sales-retry-btn"}
                                appearance="primary"
                                shape="circular"
                                onClick={onRetry}>
                            Try again
                        </Button>
                    ) : (
                        <Button id={"speak-to-sales-submit-btn"}
                                appearance="primary"
                                shape="circular"
                                icon={isSubmitting
                                    ? <Spinner id={"speak-to-sales-submit-spinner"}
                                               size="tiny"/>
                                    : <Send24Regular id={"speak-to-sales-submit-icon"}/>}
                                iconPosition="after"
                                disabled={!isValid || isSubmitting}
                                onClick={onSubmit}>
                            {isSubmitting ? "Sending..." : "Send enquiry"}
                        </Button>
                    )}
                    <DialogTrigger action="close">
                        <Button id={"speak-to-sales-cancel-btn"}
                                appearance="secondary"
                                shape="circular"
                                disabled={isSubmitting}>
                            Cancel
                        </Button>
                    </DialogTrigger>
                </>
            )}
        </DialogActions>
    );
}
