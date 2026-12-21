import {useState} from "react";
import {
    Button,
    Dialog,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    Menu,
    MenuDivider,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
    Persona,
    Spinner,
} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../../../context/AuthContext.tsx";
import {InfoIcon, SettingsIcon, SignOutButtonIcon} from "../../IconBundles.tsx";
import SignOutClickSurface from "../../SignOutClickSurface.tsx";
import {useAccountMenuStyles} from "./AccountMenuStyles.tsx";

const MAX_DISPLAY_EMAIL_LENGTH = 36;

const formatEmailForDisplay = (email?: string): string | undefined =>
{
    if (!email || email.length <= MAX_DISPLAY_EMAIL_LENGTH)
    {
        return email;
    }

    const atIndex = email.indexOf("@");
    if (atIndex === -1)
    {
        return `${email.slice(0, MAX_DISPLAY_EMAIL_LENGTH - 3)}...`;
    }

    const domainPart = email.slice(atIndex + 1);
    const allowedLocalLength = MAX_DISPLAY_EMAIL_LENGTH - domainPart.length - 4;
    return allowedLocalLength < 6
        ? `${email.slice(0, MAX_DISPLAY_EMAIL_LENGTH - 3)}...`
        : `${email.slice(0, allowedLocalLength)}...@${domainPart}`;
};

interface AccountMenuProps
{
    onToggleHelpSidebar: () => void;
}

const AccountMenu = ({onToggleHelpSidebar}: AccountMenuProps) =>
{
    const {appUser, currentSession, switchOrganization} = useAuth();
    const navigate = useNavigate();
    const styles = useAccountMenuStyles();
    const [isSignOutDialogOpen, setIsSignOutDialogOpen] = useState(false);
    const selectWorkspace = async (organizationId: string | null) =>
    {
        await switchOrganization(organizationId);
        navigate('/exchanges?tab=inbox');
    };

    return (
        <div
            id={"tour-account-btn"}
            className={styles.tourAnchor}>
            <Menu>
                <MenuTrigger disableButtonEnhancement>
                    <Button
                        id={"account-menu-btn"}
                        appearance={"subtle"}
                        shape={"circular"}
                        className={styles.persona}
                        aria-label={appUser?.email ? `Account menu for ${appUser.email}` : "Account menu"}
                        title={appUser?.email}>
                        <Persona
                            id={"account-menu-persona"}
                            name={`${appUser?.person?.firstName} ${appUser?.person?.lastName}`}
                            secondaryText={formatEmailForDisplay(appUser?.email)}
                            avatar={appUser?.avatarUrl ? {image: {src: appUser.avatarUrl}} : undefined}/>
                    </Button>
                </MenuTrigger>
                <MenuPopover id={"account-menu-menu-popover-1"}>
                    <MenuList id={"account-menu-list"}>
                        <MenuItem id={"account-menu-personal-workspace"}
                                  disabled={!currentSession || currentSession.activeOrganizationId === null}
                                  onClick={() => void selectWorkspace(null)}>
                            Personal workspace
                        </MenuItem>
                        {currentSession?.availableOrganizations?.map(organization => (
                            <MenuItem id={`account-menu-organization-${organization.organizationId}`}
                                      key={organization.organizationId}
                                      disabled={currentSession.activeOrganizationId === organization.organizationId}
                                      onClick={() => void selectWorkspace(organization.organizationId)}>
                                {organization.name}
                            </MenuItem>
                        ))}
                        <MenuDivider id={"account-menu-menu-divider-1"}/>
                        <MenuItem
                            id={"account-menu-settings"}
                            onClick={() => navigate("/settings")}
                            icon={<SettingsIcon/>}>
                            Settings
                        </MenuItem>
                        <MenuItem
                            id={"account-menu-help"}
                            onClick={onToggleHelpSidebar}
                            icon={<InfoIcon/>}>
                            Help
                        </MenuItem>
                        <MenuItem
                            id={"account-menu-sign-out"}
                            icon={<SignOutButtonIcon/>}>
                            <SignOutClickSurface onSignOut={() => setIsSignOutDialogOpen(true)}/>
                        </MenuItem>
                    </MenuList>
                </MenuPopover>
            </Menu>

            <Dialog open={isSignOutDialogOpen}>
                <DialogSurface id={"sign-out-dialog-surface"}
                               aria-labelledby={"sign-out-dialog-title"}>
                    <DialogBody id={"sign-out-dialog-body"}>
                        <DialogTitle id={"sign-out-dialog-title"}>Signing out</DialogTitle>
                        <DialogContent id={"sign-out-dialog-content"}>
                            <Spinner
                                id={"sign-out-dialog-spinner"}
                                aria-label={"Signing out"}
                                size={"small"}/>
                        </DialogContent>
                    </DialogBody>
                </DialogSurface>
            </Dialog>
        </div>
    );
};

export default AccountMenu;
