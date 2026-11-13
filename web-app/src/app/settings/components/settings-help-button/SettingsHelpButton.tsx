import React from "react";
import {Button, Tooltip} from "@fluentui/react-components";
import {QuestionCircleRegular} from "@fluentui/react-icons";
import {useHelpSidebar} from "../../../../context/HelpSidebarContext.tsx";
import {useSettingsHelpButtonStyles} from "./SettingsHelpButtonStyles.tsx";

type SettingsHelpButtonProps = {
    articleId?: string;
    compact?: boolean;
};

const HELP_FOR_THIS_PAGE = "Help for this page";

const SettingsHelpButton: React.FC<SettingsHelpButtonProps> = ({articleId, compact = false}) =>
{
    const styles = useSettingsHelpButtonStyles();
    const {openHelpArticle} = useHelpSidebar();

    if (!articleId) return null;

    if (compact)
    {
        return (
            <Tooltip content={HELP_FOR_THIS_PAGE}
                     relationship="label">
                <Button id="settings-help-icon-btn"
                        appearance="subtle"
                        shape="circular"
                        icon={<QuestionCircleRegular/>}
                        onClick={() => openHelpArticle(articleId)}/>
            </Tooltip>
        );
    }

    return (
        <Button id="settings-help-btn"
                appearance="subtle"
                shape="circular"
                icon={<QuestionCircleRegular/>}
                className={styles.button}
                onClick={() => openHelpArticle(articleId)}>
            {HELP_FOR_THIS_PAGE}
        </Button>
    );
};

export default SettingsHelpButton;
