import {Badge, Button, Text, Tooltip} from "@fluentui/react-components";
import {AppUserDetailedDto} from "../../../models/models.tsx";
import {useProfileOverviewCardStyles} from "./ProfileOverviewCardStyles.tsx";
import {MailEditIcon, PersonEditIcon} from "../../../components/IconBundles.tsx";
import ProfileOverviewAvatar from "./profile-overview-avatar/ProfileOverviewAvatar.tsx";
import ProfileOverviewPhoneRow from "./profile-overview-phone-row/ProfileOverviewPhoneRow.tsx";

interface ProfileOverviewCardProps
{
    appUser: AppUserDetailedDto | null;
    memberSince: string;
    onEditProfile: () => void;
    onEditPhone: () => void;
    onEditEmail: () => void;
    onEditAvatar: () => void;
}

const getDisplayName = (appUser: AppUserDetailedDto | null) =>
{
    const firstName = appUser?.person?.firstName || "";
    const lastName = appUser?.person?.lastName || "";
    return `${firstName} ${lastName}`.trim() || "Your profile";
};

const getAvatarName = (appUser: AppUserDetailedDto | null) =>
{
    return getDisplayName(appUser) === "Your profile" ? "Profile" : getDisplayName(appUser);
};

const ProfileOverviewCard = (
    {
        appUser,
        memberSince,
        onEditProfile,
        onEditPhone,
        onEditEmail,
        onEditAvatar,
    }: ProfileOverviewCardProps
) =>
{
    const styles = useProfileOverviewCardStyles();

    return <section id={"profile-overview-card"}
                    className={styles.card}>
        <div id={"profile-overview-content"}
             className={styles.content}>
            <div id={"profile-overview-identity"}
                 className={styles.identityBlock}>
                <ProfileOverviewAvatar name={getAvatarName(appUser)}
                                       avatarUrl={appUser?.avatarUrl}
                                       onEditAvatar={onEditAvatar}/>

                <div id={"profile-overview-copy"}
                     className={styles.copyBlock}>
                    <div id={"profile-overview-title-row"}
                         className={styles.inlineDetailRow}>
                        <Tooltip content="Edit profile"
                                 relationship={"label"}>
                            <Button
                                id={"button-profile-overview-edit"}
                                appearance={"subtle"}
                                shape={"circular"}
                                size={"small"}
                                icon={<PersonEditIcon/>}
                                onClick={onEditProfile}
                            />
                        </Tooltip>
                        <Text id={"profile-overview-title"}
                              size={700}
                              weight={"semibold"}>{getDisplayName(appUser)}</Text>
                    </div>
                    <div id={"profile-overview-email-row"}
                         className={styles.inlineDetailRow}>
                        <Tooltip content="Edit email"
                                 relationship={"label"}>
                            <Button
                                id={"button-edit-email"}
                                appearance={"subtle"}
                                shape={"circular"}
                                size={"small"}
                                icon={<MailEditIcon/>}
                                onClick={onEditEmail}
                            />
                        </Tooltip>
                        <Text id={"profile-overview-email"}
                              size={300}
                              className={styles.subtleText}>
                            {appUser?.email || "No email added"}
                        </Text>
                    </div>
                    <ProfileOverviewPhoneRow phoneNumber={appUser?.person?.contactDetails?.phoneNumber}
                                             onEditPhone={onEditPhone}/>
                    <div id={"profile-overview-badges"}
                         className={styles.badgeRow}>
                        <Badge id={"profile-overview-status-badge"}
                               appearance={"filled"}
                               color={appUser?.isActive ? "success" : "warning"}>
                            {appUser?.isActive ? "Account active" : "Account pending"}
                        </Badge>
                        <Badge id={"profile-overview-meta-member"}
                               appearance={"filled"}>
                            Member since {memberSince}
                        </Badge>
                    </div>
                </div>
            </div>
        </div>
    </section>;
};

export default ProfileOverviewCard;
