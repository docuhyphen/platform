import {Avatar, Text} from "@fluentui/react-components";
import {PersonCircleRegular} from "@fluentui/react-icons";
import {useProfilePicturePreviewStyles} from "./ProfilePicturePreviewStyles.tsx";

interface ProfilePicturePreviewProps
{
    avatarName: string;
    previewSrc: string | undefined;
    hasSelection: boolean;
}

const ProfilePicturePreview = (
    {
        avatarName,
        previewSrc,
        hasSelection
    }: ProfilePicturePreviewProps
) =>
{
    const styles = useProfilePicturePreviewStyles();

    return <>
        <Avatar
            id={"profile-picture-dialog-preview"}
            name={avatarName}
            size={128}
            icon={<PersonCircleRegular/>}
            image={{src: previewSrc}}
        />

        <Text
            id={"profile-picture-dialog-helper"}
            size={200}
            className={styles.helperText}
        >
            {hasSelection
                ? "Preview how your new picture will look, then upload to save it."
                : "Choose a PNG, JPG, WEBP or GIF image up to 5 MB."}
        </Text>
    </>;
};

export default ProfilePicturePreview;
