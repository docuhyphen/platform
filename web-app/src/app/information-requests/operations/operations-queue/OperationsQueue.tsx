import {useState} from "react";
import {Button, MessageBarBody, Spinner, Text} from "@fluentui/react-components";
import InformationRequestLoadError from "../../shared/load-error/InformationRequestLoadError.tsx";
import OperationsQueueFilters from "../operations-queue-filters/OperationsQueueFilters.tsx";
import OperationsQueueRow from "../operations-queue-row/OperationsQueueRow.tsx";
import OperationsQueueToolbar from "../operations-queue-toolbar/OperationsQueueToolbar.tsx";
import SendRemindersDialog from "../send-reminders-dialog/SendRemindersDialog.tsx";
import {useOperationsQueue} from "./useOperationsQueue.ts";
import {OPERATIONS_PAGE_SIZE} from "./useOperationsQueueFilter.ts";
import {isRemindable} from "./useReminderSelection.ts";
import {useOperationsQueueStyles} from "./OperationsQueueStyles.tsx";
import {formatInformationRequestCount} from "../../shared/informationRequestFormatting.ts";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface OperationsQueueProps
{
    canSendReminders: boolean;
    canPlaceHolds: boolean;
}

const OperationsQueue = ({canSendReminders, canPlaceHolds}: OperationsQueueProps) =>
{
    const styles = useOperationsQueueStyles();
    const queue = useOperationsQueue();
    const [confirming, setConfirming] = useState(false);
    const {page, filter} = queue;
    const offset = filter.offset;

    return (
        <div id={"information-request-operations-queue"}
             className={styles.queue}>
            <OperationsQueueFilters queue={queue}/>
            <OperationsQueueToolbar selectedCount={queue.selected.size}
                                    selectionFull={queue.selectionFull}
                                    canSendReminders={canSendReminders}
                                    busy={queue.busy}
                                    onSendReminders={() => setConfirming(true)}
                                    onExport={() => void queue.exportCsv()}/>
            {queue.error && (
                <DismissibleMessageBar id={"information-request-operations-error"}
                                       intent={"error"}
                                       role={"alert"}
                                       resetKey={queue.error}>
                    <MessageBarBody id={"information-request-operations-error-body"}>
                        {queue.error}
                    </MessageBarBody>
                </DismissibleMessageBar>
            )}
            {page.error && (
                <InformationRequestLoadError id={"information-request-operations-load-error"}
                                             message={page.error}
                                             onRetry={page.reload}/>
            )}
            <Text id={"information-request-operations-status"}
                  role={"status"}
                  aria-live={"polite"}>
                {queue.notice ?? ""}
            </Text>
            {!page.error && !page.value && (
                <Spinner id={"information-request-operations-loading"}
                         size={"medium"}
                         label={"Loading the operations queue"}/>
            )}
            {page.value && page.value.items.length === 0 && (
                <Text id={"information-request-operations-empty"}>No Information Requests match these filters.</Text>
            )}
            {page.value && page.value.items.length > 0 && (
                <ul id={"information-request-operations-list"}
                    aria-label={"Information Requests"}
                    className={styles.list}>
                    {page.value.items.map(row => (
                        <OperationsQueueRow key={row.requestId}
                                            row={row}
                                            selectable={canSendReminders && isRemindable(row)}
                                            selected={queue.selected.has(row.requestId)}
                                            selectionFull={queue.selectionFull}
                                            canPlaceHold={canPlaceHolds}
                                            onToggle={() => queue.toggle(row)}/>
                    ))}
                </ul>
            )}
            {page.value && page.value.total > OPERATIONS_PAGE_SIZE && (
                <div id={"information-request-operations-pager"}
                     className={styles.pager}>
                    <Button id={"information-request-operations-previous-btn"}
                            appearance={"secondary"}
                            shape={"circular"}
                            disabled={offset === 0}
                            onClick={() => queue.setOffset(Math.max(0, offset - OPERATIONS_PAGE_SIZE))}>
                        Previous
                    </Button>
                    <Text id={"information-request-operations-range"}>
                        {`${formatInformationRequestCount(offset + 1)} to ${formatInformationRequestCount(Math.min(offset + OPERATIONS_PAGE_SIZE, page.value.total))} of ${formatInformationRequestCount(page.value.total)}`}
                    </Text>
                    <Button id={"information-request-operations-next-btn"}
                            appearance={"secondary"}
                            shape={"circular"}
                            disabled={offset + OPERATIONS_PAGE_SIZE >= page.value.total}
                            onClick={() => queue.setOffset(offset + OPERATIONS_PAGE_SIZE)}>
                        Next
                    </Button>
                </div>
            )}
            {confirming && (
                <SendRemindersDialog requestCount={queue.selected.size}
                                     busy={queue.busy}
                                     onConfirm={() =>
                                     {
                                         setConfirming(false);
                                         void queue.sendReminders();
                                     }}
                                     onDismiss={() => setConfirming(false)}/>
            )}
        </div>
    );
};

export default OperationsQueue;
