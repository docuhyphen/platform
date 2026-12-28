import {Button} from "@fluentui/react-components";
import {Dismiss20Regular, PlugConnected20Regular} from "@fluentui/react-icons";
import {useEffect, useState} from "react";
import type {AssistantInvitationProps} from "../../../../model/assistantModels.ts";
import {ASSISTANT_INVITATION} from "../../assistantCopy.ts";
import {useAssistantInvitationStyles} from "./AssistantInvitationStyles.tsx";

const VISIBLE_TIME = 12000;

export function AssistantInvitation({onOpen, onDismiss}: AssistantInvitationProps)
{
    const styles = useAssistantInvitationStyles();
    const [isHeld, setIsHeld] = useState(false);

    useEffect(() =>
    {
        if (isHeld) return;
        const timer = window.setTimeout(onDismiss, VISIBLE_TIME);
        return () => window.clearTimeout(timer);
    }, [isHeld, onDismiss]);

    return (
        <aside
            id="ai-tools-invitation"
            className={styles.invitation}
            aria-label="Announcement"
            onPointerEnter={() => setIsHeld(true)}
            onPointerLeave={() => setIsHeld(false)}
            onFocus={() => setIsHeld(true)}
            onBlur={() => setIsHeld(false)}
        >
            <Button
                id="ai-tools-invitation-open"
                appearance="transparent"
                shape="circular"
                className={styles.openButton}
                aria-haspopup="dialog"
                icon={<PlugConnected20Regular id="ai-tools-invitation-icon"/>}
                onClick={onOpen}
            >
                {ASSISTANT_INVITATION}
            </Button>
            <Button
                id="ai-tools-invitation-dismiss"
                appearance="subtle"
                shape="circular"
                className={styles.dismissButton}
                aria-label="Dismiss"
                icon={<Dismiss20Regular id="ai-tools-invitation-dismiss-icon"/>}
                onClick={onDismiss}
            />
        </aside>
    );
}
