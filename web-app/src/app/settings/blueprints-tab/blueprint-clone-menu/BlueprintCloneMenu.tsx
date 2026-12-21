import {Button, Menu, MenuItem, MenuList, MenuPopover, MenuTrigger, Tooltip} from '@fluentui/react-components';
import {MoreVerticalRegular} from '@fluentui/react-icons';
import {BlueprintDefinitionSummaryDto} from '../../../models/models.tsx';
import {CopyIcon} from '../../../components/IconBundles.tsx';
import {BlueprintListItemContext, BlueprintMenuVariant} from '../blueprintListTypes.ts';
import {blueprintCloneMenuIds} from './blueprintCloneMenuIds.ts';

interface BlueprintCloneMenuProps
{
    blueprint: BlueprintDefinitionSummaryDto;
    variant: BlueprintMenuVariant;
    context: BlueprintListItemContext;
}

const BlueprintCloneMenu = ({blueprint: bp, variant, context}: BlueprintCloneMenuProps) =>
{
    const ids = blueprintCloneMenuIds[variant];
    const {canManageOrganization, actions} = context;

    return (
        <Menu>
            <MenuTrigger disableButtonEnhancement>
                <Tooltip content="More actions"
                         relationship={"label"}>
                    <Button
                        id={`${ids.buttonPrefix}${bp.id}`}
                        size="small"
                        appearance="subtle"
                        shape="circular"
                        icon={<MoreVerticalRegular/>}
                    />
                </Tooltip>
            </MenuTrigger>
            <MenuPopover id={ids.popover}>
                <MenuList id={ids.list}>
                    <MenuItem id={ids.cloneToPersonal}
                              icon={<CopyIcon/>}
                              onClick={() => actions.onCloneToPersonal(bp)}>
                        Clone to my collection
                    </MenuItem>
                    {canManageOrganization && (
                        <MenuItem id={ids.cloneToOrg}
                                  icon={<CopyIcon/>}
                                  onClick={() => actions.onCloneToOrg(bp)}>
                            Clone to organization
                        </MenuItem>
                    )}
                </MenuList>
            </MenuPopover>
        </Menu>
    );
};

export default BlueprintCloneMenu;
