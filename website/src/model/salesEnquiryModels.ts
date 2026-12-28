import type {ChangeEvent, ReactElement} from "react";

export type SalesFormState = {
    firstName: string;
    lastName: string;
    workEmail: string;
    phone: string;
    organizationName: string;
    organizationType: string;
    companySize: string;
    country: string;
    message: string;
    website: string;
};

export type SalesFormErrors = Partial<Record<keyof SalesFormState, string>>;

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

export type SalesFieldChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

export type SalesFormUpdate = (field: keyof SalesFormState) => (event: SalesFieldChangeEvent) => void;

export interface SpeakToSalesDialogActionsProps
{
    submitStatus: SubmitStatus;
    isValid: boolean;
    onSubmit: () => void;
    onRetry: () => void;
}

export interface SpeakToSalesFeedbackProps
{
    status: "success" | "error";
    errorMessage?: string;
}

export type SalesFormFieldsProps = {
    form: SalesFormState;
    errors: SalesFormErrors;
    update: SalesFormUpdate;
    isSubmitting: boolean;
};

export type SpeakToSalesDialogProps = {
    trigger: ReactElement;
};
