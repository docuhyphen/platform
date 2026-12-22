import {Avatar, Button, Tooltip} from "@fluentui/react-components";
import {CameraRegular, PersonCircleRegular} from "@fluentui/react-icons";
import {useProfileOverviewAvatarStyles} from "./ProfileOverviewAvatarStyles.tsx";

interface ProfileOverviewAvatarProps
{
    name: string;
    avatarUrl: string | null | undefined;
    onEditAvatar: () => void;
}

const ProfileOverviewAvatar = (
    {
        name,
        avatarUrl,
        onEditAvatar,
    }: ProfileOverviewAvatarProps
) =>
{
    const styles = useProfileOverviewAvatarStyles();
    const avatarSrc = avatarUrl && avatarUrl.startsWith("blob:")
        ? avatarUrl
        : undefined;

    return <div id={"profile-overview-avatar-wrapper"}
                className={styles.avatarWrapper}>
        <Avatar
            id={"profile-overview-avatar"}
            name={name}
            size={72}
            icon={<PersonCircleRegular/>}
            image={{src: avatarSrc}}
        />
        <Tooltip content={"Edit profile picture"}
                 relationship={"label"}>
            <Button
                id={"button-edit-profile-picture"}
                appearance={"primary"}
                shape={"circular"}
                size={"small"}
                icon={<CameraRegular/>}
                className={styles.avatarEditButton}
                onClick={onEditAvatar}
            />
        </Tooltip>
    </div>;
};

export default ProfileOverviewAvatar;
