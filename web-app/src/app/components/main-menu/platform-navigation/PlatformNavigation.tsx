import {Button, Tooltip} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../../../context/AuthContext.tsx";
import {Capability} from "../../../models/models.tsx";
import {AuditIcon, SettingsAppAdminsIcon} from "../../IconBundles.tsx";

const PlatformNavigation = () =>
{
    const {hasCapability} = useAuth();
    const navigate = useNavigate();

    return (
        <>
            {hasCapability(Capability.APP_ADMIN) && (
                <Tooltip content={"Platform Administration"}
                         relationship={"label"}>
                    <Button
                        id={"platform-administration-nav-btn"}
                        icon={<SettingsAppAdminsIcon/>}
                        shape={"circular"}
                        appearance={"subtle"}
                        onClick={() => navigate("/platform/administration")}/>
                </Tooltip>
            )}
            {hasCapability(Capability.APP_AUDIT_READ) && (
                <Tooltip content={"Platform Audit"}
                         relationship={"label"}>
                    <Button
                        id={"platform-audit-nav-btn"}
                        icon={<AuditIcon/>}
                        shape={"circular"}
                        appearance={"subtle"}
                        onClick={() => navigate("/platform/audit")}/>
                </Tooltip>
            )}
        </>
    );
};

export default PlatformNavigation;
