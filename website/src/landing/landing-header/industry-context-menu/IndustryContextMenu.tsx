import {
    Button,
    Menu,
    MenuDivider,
    MenuGroup,
    MenuGroupHeader,
    MenuItem,
    MenuItemRadio,
    MenuList,
    MenuPopover,
    MenuTrigger,
} from "@fluentui/react-components";
import {ChevronDown16Regular} from "@fluentui/react-icons";
import {useNavigate} from "react-router-dom";
import {useStoryProfile} from "../../../context/useStoryProfile.ts";
import {INDUSTRY_OPTIONS, INDUSTRY_PAGE_LINKS, INDUSTRY_PAGES_ENABLED} from "../../industryOptions.ts";
import {useIndustryContextMenuStyles} from "./IndustryContextMenuStyles.tsx";

export function IndustryContextMenu()
{
    const styles = useIndustryContextMenuStyles();
    const navigate = useNavigate();
    const {activeProfile, activeProfileSlug, selectProfile} = useStoryProfile();

    return (
        <Menu
            positioning={{align: "start", autoSize: true, position: "below"}}
            checkedValues={{industry: [activeProfileSlug]}}
        >
            <MenuTrigger disableButtonEnhancement>
                <Button
                    id="industry-context-trigger"
                    appearance="outline"
                    shape="circular"
                    className={styles.trigger}
                    aria-label={`${activeProfile.headerContextLabel}, change industry`}
                    icon={<ChevronDown16Regular id="industry-context-trigger-icon"/>}
                    iconPosition="after"
                >
                    {activeProfile.headerContextLabel}
                </Button>
            </MenuTrigger>
            <MenuPopover
                id="industry-context-popover"
                className={styles.popover}
            >
                <MenuList id="industry-context-list">
                    {INDUSTRY_OPTIONS.map((option) => (
                        <MenuItemRadio
                            id={`industry-context-option-${option.slug}`}
                            key={option.slug}
                            name="industry"
                            value={option.slug}
                            className={styles.item}
                            onClick={() => selectProfile(option.slug)}
                        >
                            {option.label}
                        </MenuItemRadio>
                    ))}
                    {INDUSTRY_PAGES_ENABLED && (
                        <MenuGroup
                            id="industry-context-pages"
                            className={styles.pagesGroup}
                        >
                            <MenuDivider id="industry-context-divider"/>
                            <MenuGroupHeader
                                id="industry-context-pages-heading"
                                className={styles.groupHeader}
                            >
                                Explore industry pages
                            </MenuGroupHeader>
                            {INDUSTRY_PAGE_LINKS.map((page) => (
                                <MenuItem
                                    id={`industry-context-page-${page.slug}`}
                                    key={page.slug}
                                    className={styles.item}
                                    onClick={() => navigate(page.to)}
                                >
                                    {page.label}
                                </MenuItem>
                            ))}
                        </MenuGroup>
                    )}
                </MenuList>
            </MenuPopover>
        </Menu>
    );
}
