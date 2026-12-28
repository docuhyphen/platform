import {
    Button,
    Dialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    Text,
} from "@fluentui/react-components";
import {Dismiss24Regular} from "@fluentui/react-icons";
import {useStoryProfile} from "../../../context/useStoryProfile.ts";
import {AssistantChat} from "../assistant-chat/AssistantChat.tsx";
import {AssistantTools} from "../assistant-tools/AssistantTools.tsx";
import {ASSISTANT_AVAILABILITY, ASSISTANT_HEADLINE, ASSISTANT_TEXT} from "../assistantCopy.ts";
import {AssistantInvitation} from "./assistant-invitation/AssistantInvitation.tsx";
import {useAssistantAnnouncementStyles} from "./AssistantAnnouncementStyles.tsx";
import {useAnnouncement} from "./useAnnouncement.ts";

export function AssistantAnnouncement()
{
    const styles = useAssistantAnnouncementStyles();
    const {activeProfile: {workspaceDemo}} = useStoryProfile();
    const {stage, open, close} = useAnnouncement("ai-tools");

    if (stage === "invitation")
    {
        return (
            <AssistantInvitation
                onOpen={open}
                onDismiss={close}
            />
        );
    }

    return (
        <Dialog
            open={stage === "dialog"}
            onOpenChange={(_, data) =>
            {
                if (!data.open) close();
            }}
        >
            <DialogSurface
                id="ai-tools-announcement"
                className={styles.surface}
            >
                <DialogBody id="ai-tools-announcement-body">
                    <DialogTitle
                        id="ai-tools-announcement-title"
                        className={styles.title}
                        action={(
                            <Button
                                id="ai-tools-announcement-close"
                                appearance="subtle"
                                shape="circular"
                                className={styles.closeButton}
                                aria-label="Close"
                                icon={<Dismiss24Regular id="ai-tools-announcement-close-icon"/>}
                                onClick={close}
                            />
                        )}
                    >
                        <Text
                            id="ai-tools-announcement-availability"
                            className={styles.availability}
                        >
                            {ASSISTANT_AVAILABILITY}
                        </Text>
                        {ASSISTANT_HEADLINE}
                    </DialogTitle>
                    <DialogContent
                        id="ai-tools-announcement-content"
                        className={styles.content}
                    >
                        <Text
                            id="ai-tools-announcement-text"
                            as="p"
                            className={styles.text}
                        >
                            {ASSISTANT_TEXT}
                        </Text>
                        <div
                            id="ai-tools-announcement-preview"
                            className={styles.preview}
                        >
                            <AssistantTools id="ai-tools-announcement-tools"/>
                            <div
                                id="ai-tools-announcement-example"
                                className={styles.chat}
                            >
                                <AssistantChat
                                    id="ai-tools-announcement-chat"
                                    demo={workspaceDemo}
                                />
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions id="ai-tools-announcement-actions">
                        <Button
                            id="ai-tools-announcement-confirm"
                            appearance="primary"
                            shape="circular"
                            className={styles.confirmButton}
                            onClick={close}
                        >
                            Got it
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
}
