export interface AssistantElementProps
{
    id: string;
}

export type AnnouncementStage = "hidden" | "invitation" | "dialog";

export interface AssistantInvitationProps
{
    onOpen: () => void;
    onDismiss: () => void;
}
