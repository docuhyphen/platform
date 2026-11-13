import React, {useMemo} from 'react';
import {Navigate} from 'react-router-dom';
import {useAuth} from '../../../context/AuthContext';
import MainMenu from "../main-menu/MainMenu.tsx";
import AuthBootstrapSplash from "../auth-bootstrap-splash/AuthBootstrapSplash.tsx";
import HelpDocumentationSidebar from "../help-docs/HelpDocumentationSidebar.tsx";
import {useHelpHost} from "../help-docs/help-host/useHelpHost.ts";
import type {HelpViewer} from "../help-docs/model/helpDocModels.ts";
import {HelpSidebarContext} from "../../../context/HelpSidebarContext.tsx";
import {Capability} from "../../models/models.tsx";
import {useProtectedRoutesStyles} from "./ProtectedRoutesStyles.tsx";

type ProtectedRouteProps = {
    element: React.ReactElement;
    path: string;
    helpTopic?: string;
};

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({element, path, helpTopic}) =>
{
    const styles = useProtectedRoutesStyles();
    const {token, isBootstrapping, hasCapability} = useAuth();
    const help = useHelpHost(!!token && !isBootstrapping, helpTopic);
    const canSeePlatformAdministration = hasCapability(Capability.APP_ADMIN) || hasCapability(Capability.APP_AUDIT_READ);
    const viewer = useMemo<HelpViewer>(
        () => ({isPublic: false, canSeePlatformAdministration}),
        [canSeePlatformAdministration],
    );

    if (isBootstrapping)
    {
        return <AuthBootstrapSplash/>;
    }

    return token ? (
        <HelpSidebarContext.Provider value={help.contextValue}>
            <div id={"protected-routes-div-1"}
                 className={styles.appLayout}>
                <div id={"protected-routes-div-2"}
                     className={styles.appPane}>
                    <MainMenu onToggleHelpSidebar={help.toggleHelp}/>
                    <div id={"protected-routes-div-3"}
                         className={styles.pageContent}>{element}</div>
                </div>
                <HelpDocumentationSidebar isOpen={help.isOpen}
                                          onOpenChange={help.setIsOpen}
                                          viewer={viewer}
                                          request={help.request}/>
            </div>
        </HelpSidebarContext.Provider>
    ) : (
        <Navigate to={path}/>
    );
};

export default ProtectedRoute;
