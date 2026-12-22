import {Button, DialogActions, Spinner} from "@fluentui/react-components";
import {ArrowUploadRegular} from "@fluentui/react-icons";

interface ProfilePictureDialogActionsProps
{
    isBusy: boolean;
    hasSelection: boolean;
    onUpload: () => void;
    onCancel: () => void;
}

const ProfilePictureDialogActions = (
    {
        isBusy,
        hasSelection,
        onUpload,
        onCancel
    }: ProfilePictureDialogActionsProps
) =>
{
    return <DialogActions id={"profile-picture-dialog-dialog-actions-1"}>
        <Button
            id={"button-upload-profile-picture"}
            appearance={"primary"}
            shape={"circular"}
            icon={isBusy ? <Spinner id={"profile-picture-dialog-spinner-1"}
                                    size={"tiny"}/> : <ArrowUploadRegular/>}
            disabled={isBusy || !hasSelection}
            onClick={onUpload}
        >
            Upload
        </Button>
        <Button
            id={"button-cancel-profile-picture"}
            appearance={"secondary"}
            shape={"circular"}
            disabled={isBusy}
            onClick={onCancel}
        >
            Cancel
        </Button>
    </DialogActions>;
};

export default ProfilePictureDialogActions;
