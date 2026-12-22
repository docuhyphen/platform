import {Text} from "@fluentui/react-components";
import type {SalesFormErrors, SalesFormState, SalesFormUpdate} from "../../../model/salesEnquiryModels.ts";
import {SpeakToSalesContactFields} from "./speak-to-sales-contact-fields/SpeakToSalesContactFields.tsx";
import {SpeakToSalesMessageFields} from "./speak-to-sales-message-fields/SpeakToSalesMessageFields.tsx";
import {SpeakToSalesOrganizationFields} from "./speak-to-sales-organization-fields/SpeakToSalesOrganizationFields.tsx";
import {useSpeakToSalesFormStyles} from "./SpeakToSalesFormStyles.tsx";

export type SalesFormFieldsProps = {
    form: SalesFormState;
    errors: SalesFormErrors;
    update: SalesFormUpdate;
    isSubmitting: boolean;
};

export function SpeakToSalesForm(props: SalesFormFieldsProps)
{
    const styles = useSpeakToSalesFormStyles();

    return (
        <div id={"speak-to-sales-form"}
             className={styles.form}>
            <Text id={"speak-to-sales-contact-label"}
                  className={styles.sectionLabel}>Your details</Text>
            <SpeakToSalesContactFields {...props}/>

            <div id={"speak-to-sales-contact-divider"}
                 className={styles.divider}/>
            <Text id={"speak-to-sales-organization-label"}
                  className={styles.sectionLabel}>Organization details</Text>
            <SpeakToSalesOrganizationFields {...props}/>

            <div id={"speak-to-sales-organization-divider"}
                 className={styles.divider}/>
            <Text id={"speak-to-sales-message-label"}
                  className={styles.sectionLabel}>How can we help?</Text>
            <SpeakToSalesMessageFields {...props}/>
        </div>
    );
}
