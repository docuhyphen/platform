import {AppUserPublicDto} from "../../app/models/models";
import {PrincipalGroupRoleName} from "./roles";

export interface OrganizationGroupBasicDto
{
    id: string;
    name: string;
    description?: string;
    organizationId?: string;
    members: Array<{
        user?: AppUserPublicDto;
        groupRole?: PrincipalGroupRoleName;
    }>;
}
