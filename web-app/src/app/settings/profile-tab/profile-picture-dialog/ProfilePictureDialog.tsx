import {ChangeEvent, useRef} from "react";
import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    Text
} from "@fluentui/react-components";
import {useProfilePicture} from "./useProfilePicture.ts";
import ProfilePictureActions from "./profile-picture-actions/ProfilePictureActions.tsx";
import ProfilePicturePreview from "./profile-picture-preview/ProfilePicturePreview.tsx";
import ProfilePictureDialogActions from "./profile-picture-dialog-actions/ProfilePictureDialogActions.tsx";
import {useProfilePictureDialogStyles} from "./ProfilePictureDialogStyles.tsx";

interface ProfilePictureDialogProps
{
    isOpen: boolean;
    onDismiss: () => void;
}

const ProfilePictureDialog = (
    {
        isOpen,
        onDismiss
    }: ProfilePictureDialogProps
) =>
{
    const styles = useProfilePictureDialogStyles();
    const picture = useProfilePicture();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const previewSrc = picture.selectedPreviewUrl ?? picture.currentAvatarUrl;

    const onSelectFile = () => fileInputRef.current?.click();

    const onFileChange = (event: ChangeEvent<HTMLInputElement>) =>
    {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file)
        {
            picture.selectFile(file);
        }
    };

    const handleClose = () =>
    {
        picture.reset();
        onDismiss();
    };

    const onUpload = async () =>
    {
        const uploaded = await picture.confirmUpload();
        if (uploaded)
        {
            onDismiss();
        }
    };

    return <Dialog
        modalType={"modal"}
        open={isOpen}
        onOpenChange={(_, data) =>
        {
            if (!data.open)
            {
                handleClose();
            }
        }}
    >
        <DialogSurface id={"profile-picture-dialog-surface"}
                       aria-labelledby={"profile-picture-dialog-title"}>
            <DialogBody id={"profile-picture-dialog-dialog-body-1"}>
                <DialogTitle id={"profile-picture-dialog-title"}>Profile picture</DialogTitle>
                <DialogContent id={"profile-picture-dialog-dialog-content-1"}
                               className={styles.content}>
                    <ProfilePicturePreview avatarName={picture.avatarName}
                                           previewSrc={previewSrc}
                                           hasSelection={picture.hasSelection}/>

                    <ProfilePictureActions hasSelection={picture.hasSelection}
                                           hasExistingAvatar={picture.hasExistingAvatar}
                                           isBusy={picture.isBusy}
                                           onSelectFile={onSelectFile}
                                           onClearSelection={picture.clearSelection}
                                           onRemoveAvatar={picture.removeAvatar}/>

                    {picture.error && <Text
                        id={"profile-picture-dialog-error"}
                        size={200}
                        className={styles.errorText}
                    >
                        {picture.error}
                    </Text>}

                    <input
                        id={"profile-picture-dialog-file-input"}
                        ref={fileInputRef}
                        className={styles.hiddenInput}
                        type={"file"}
                        accept={"image/png,image/jpeg,image/webp,image/gif"}
                        onChange={onFileChange}
                    />
                </DialogContent>
                <ProfilePictureDialogActions isBusy={picture.isBusy}
                                             hasSelection={picture.hasSelection}
                                             onUpload={onUpload}
                                             onCancel={handleClose}/>
            </DialogBody>
        </DialogSurface>
    </Dialog>;
};

export default ProfilePictureDialog;
