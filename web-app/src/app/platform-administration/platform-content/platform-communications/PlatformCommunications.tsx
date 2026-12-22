import {useCallback, useEffect, useState} from "react";
import {Button} from "@fluentui/react-components";
import {CommunicationDto, CommunicationSummaryDto} from "../../../models/models.tsx";
import CommunicationEditorDialog from "../../../settings/communications-tab/communication-editor-dialog/CommunicationEditorDialog.tsx";
import {deletePlatformCommunication, getPlatformCommunication, listPlatformCommunications, setPlatformCommunicationActive, setPlatformCommunicationPublished} from "../../../../services/platformCommunicationService.ts";
import {AddIcon} from "../../../components/IconBundles.tsx";
import PlatformCommunicationDeleteDialog from "../PlatformCommunicationDeleteDialog.tsx";
import PlatformCommunicationsList from "./platform-communications-list/PlatformCommunicationsList.tsx";
import {usePlatformCommunicationsStyles} from "./PlatformCommunicationsStyles.tsx";
const PlatformCommunications = () => {
    const styles = usePlatformCommunicationsStyles();
    const [communications, setCommunications] = useState<CommunicationSummaryDto[]>([]);
    const [editing, setEditing] = useState<CommunicationDto | "new" | null>(null);
    const [deleting, setDeleting] = useState<CommunicationSummaryDto | null>(null);
    const [deletePending, setDeletePending] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const load = useCallback(async () =>
    {
        setLoading(true);
        setError(null);
        try
        {
            setCommunications(await listPlatformCommunications());
        }
        catch (reason: unknown)
        {
            setError(reason instanceof Error ? reason.message : "Failed to load platform communications.");
        }
        finally
        {
            setLoading(false);
        }
    }, []);
    useEffect(() =>
    {
        void load();
    }, [load]);
    const mutate = async (action: () => Promise<unknown>) =>
    {
        try
        {
            await action();
            await load();
        }
        catch
        {
            setError("The platform communication could not be updated.");
        }
    };
    const edit = async (communication: CommunicationSummaryDto) =>
    {
        setError(null);
        try
        {
            setEditing(await getPlatformCommunication(communication));
        }
        catch
        {
            setError("The platform communication could not be opened.");
        }
    };
    const confirmDelete = async () =>
    {
        if (!deleting) return;
        setDeletePending(true);
        await mutate(() => deletePlatformCommunication(deleting));
        setDeletePending(false);
        setDeleting(null);
    };
    return (
        <div
            id={"platform-communications"}
            className={styles.tabPanel}>
            <div
                id={"platform-communications-toolbar"}
                className={styles.actionToolbar}>
                <Button
                    id={"platform-communication-create"}
                    appearance={"subtle"}
                    shape={"circular"}
                    icon={<AddIcon/>}
                    onClick={() => setEditing("new")}>
                    Create platform communication
                </Button>
            </div>
            <PlatformCommunicationsList
                communications={communications}
                loading={loading}
                error={error}
                onDismissError={() => setError(null)}
                onEdit={communication => void edit(communication)}
                onTogglePublished={communication => void mutate(
                    () => setPlatformCommunicationPublished(communication),
                )}
                onToggleActive={communication => void mutate(
                    () => setPlatformCommunicationActive(communication),
                )}
                onDelete={communication => setDeleting(communication)}/>
            <CommunicationEditorDialog
                open={editing !== null}
                communication={editing && editing !== "new" ? editing : undefined}
                scope={"PLATFORM"}
                enforcedScope={"PLATFORM"}
                createAsTemplate={true}
                onClose={() => setEditing(null)}
                onSaved={() =>
                {
                    setEditing(null);
                    void load();
                }}/>
            {deleting && (
                <PlatformCommunicationDeleteDialog
                    communication={deleting}
                    deleting={deletePending}
                    onConfirm={() => void confirmDelete()}
                    onDismiss={() => setDeleting(null)}/>
            )}
        </div>
    );
};
export default PlatformCommunications;
