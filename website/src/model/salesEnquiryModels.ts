import type {ChangeEvent} from "react";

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
