import {
    Button,
    Dialog,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
} from "@fluentui/react-components";
import {Dismiss24Regular} from "@fluentui/react-icons";
import {useState} from "react";
import type {SpeakToSalesDialogProps} from "../../model/salesEnquiryModels.ts";
import {SpeakToSalesDialogActions} from "./speak-to-sales-dialog-actions/SpeakToSalesDialogActions.tsx";
import {SpeakToSalesFeedback} from "./speak-to-sales-feedback/SpeakToSalesFeedback.tsx";
import {SpeakToSalesForm} from "./speak-to-sales-form/SpeakToSalesForm.tsx";
import {useSpeakToSalesDialogStyles} from "./SpeakToSalesDialogStyles.tsx";
import {useSpeakToSalesForm} from "./useSpeakToSalesForm.ts";

export function SpeakToSalesDialog({trigger}: SpeakToSalesDialogProps)
{
    const styles = useSpeakToSalesDialogStyles();
    const [open, setOpen] = useState(false);
    const {
        form,
        errors,
        submitStatus,
        errorMessage,
        isValid,
        update,
        handleSubmit,
        markOpened,
        reset,
        retry,
    } = useSpeakToSalesForm();

    const handleOpenChange = (_: unknown, data: {open: boolean}) => {
        setOpen(data.open);
        if (data.open)
        {
            markOpened();
        }
        else
        {
            setTimeout(reset, 300);
        }
    };

    const isSubmitting = submitStatus === "submitting";
    const isEditing = submitStatus === "idle" || isSubmitting;

    return (
        <Dialog open={open}
                onOpenChange={handleOpenChange}>
            <DialogTrigger disableButtonEnhancement>
                {trigger}
            </DialogTrigger>

            <DialogSurface id={"speak-to-sales-dialog-surface"}
                           className={styles.surface}>
                <DialogBody id={"speak-to-sales-dialog-body"}>
                    <DialogTitle id={"speak-to-sales-dialog-title"}
                                 action={
                                     <DialogTrigger action="close">
                                         <Button id={"speak-to-sales-header-close-btn"}
                                                 appearance="subtle"
                                                 shape="circular"
                                                 className={styles.closeButton}
                                                 aria-label="Close"
                                                 icon={<Dismiss24Regular id={"speak-to-sales-header-close-icon"}/>}/>
                                     </DialogTrigger>
                                 }>
                        Speak to Sales
                    </DialogTitle>

                    <DialogContent id={"speak-to-sales-dialog-content"}>
                        {submitStatus === "success" && <SpeakToSalesFeedback status="success"/>}
                        {submitStatus === "error" && (
                            <SpeakToSalesFeedback status="error"
                                                  errorMessage={errorMessage}/>
                        )}
                        {isEditing && (
                            <SpeakToSalesForm form={form}
                                              errors={errors}
                                              update={update}
                                              isSubmitting={isSubmitting}/>
                        )}
                    </DialogContent>

                    <SpeakToSalesDialogActions submitStatus={submitStatus}
                                               isValid={isValid}
                                               onSubmit={handleSubmit}
                                               onRetry={retry}/>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
}
