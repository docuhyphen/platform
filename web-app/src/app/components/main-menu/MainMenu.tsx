import React from "react";
import {Button, Text, Tooltip} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../../context/AuthContext.tsx";
import {useGlobalStyles} from "../../../GlobalStyles.tsx";
import ExchangeInitiation from "../../exchange-initiation/ExchangeInitiation.tsx";
import AppLogo from "../app-logo/AppLogo.tsx";
import {ExchangeIcon} from "../IconBundles.tsx";
import AccountMenu from "./account-menu/AccountMenu.tsx";
import AssignedWorkNavigation from "./assigned-work-navigation/AssignedWorkNavigation.tsx";
import NotificationsPanel from "./notifications-panel/NotificationsPanel.tsx";
import OperationsNavigation from "./operations-navigation/OperationsNavigation.tsx";
import PlatformNavigation from "./platform-navigation/PlatformNavigation.tsx";
import {useMainMenuStyles} from "./MainMenuStyles.tsx";

const LAST_EXCHANGES_QUERY_STORAGE_KEY = "exchanges.lastRoute.query";

const MainMenu: React.FC<{onToggleHelpSidebar: () => void}> = ({onToggleHelpSidebar}) =>
{
    const {currentSession} = useAuth();
    const navigate = useNavigate();
    const styles = useGlobalStyles();
    const menuStyles = useMainMenuStyles();

    const navigateToExchanges = () =>
    {
        if (window.location.pathname !== "/exchanges")
        {
            const savedQuery = window.localStorage.getItem(LAST_EXCHANGES_QUERY_STORAGE_KEY) || "";
            navigate(`/exchanges${savedQuery}`);
        }
    };

    return (
        <section
            id={"main-menu"}
            className={styles.mainAppHeader}>
            <span
                id={"main-menu-brand"}
                className={styles.mainHeaderAppLogo}>
                <AppLogo inHeader/>
                {currentSession && (
                        <Text
                            id={"main-menu-organization-name"}
                            className={styles.mainHeaderOrgTitle}>
                            {currentSession.availableOrganizations?.find(organization =>
                                organization.organizationId === currentSession.activeOrganizationId)?.name ?? 'Personal'}
                        </Text>
                    )}
            </span>

            <div
                id={"tour-start-exchanging"}
                className={menuStyles.tourAnchor}>
                <ExchangeInitiation/>
            </div>
            <div
                id={"tour-sessions-btn"}
                className={menuStyles.tourAnchor}>
                <Tooltip content={"Exchanges"}
                         relationship={"label"}>
                    <Button
                        id={"exchanges-nav-btn"}
                        icon={<ExchangeIcon/>}
                        shape={"circular"}
                        appearance={"subtle"}
                        onClick={navigateToExchanges}/>
                </Tooltip>
            </div>
            <div
                id={"tour-notifications"}
                className={menuStyles.tourAnchor}>
                <NotificationsPanel/>
            </div>
            <AssignedWorkNavigation/>
            <OperationsNavigation/>
            <PlatformNavigation/>
            <AccountMenu onToggleHelpSidebar={onToggleHelpSidebar}/>
        </section>
    );
};

export default MainMenu;
