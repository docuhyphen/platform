import React from "react";
import {MessageBarBody} from "@fluentui/react-components";
import {useInformationRequestDocumentsNoteStyles} from "./InformationRequestDocumentsNoteStyles.tsx";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

const InformationRequestDocumentsNote: React.FC = () => {
    const styles = useInformationRequestDocumentsNoteStyles();

    return (
        <DismissibleMessageBar id={"exchange-information-request-documents-note"}
                               className={styles.note}
                               intent={"info"}
                               resetKey={"This Blueprint's Information Request collects the documents, so Exchange documents are optional."}>
            <MessageBarBody id={"exchange-information-request-documents-note-text"}>
                {"This Blueprint's Information Request collects the documents, so Exchange documents are optional."}
            </MessageBarBody>
        </DismissibleMessageBar>
    );
};

export default InformationRequestDocumentsNote;
