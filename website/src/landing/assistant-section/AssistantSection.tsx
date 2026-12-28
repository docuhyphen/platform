import {Text, Title2} from "@fluentui/react-components";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import {AssistantChat} from "./assistant-chat/AssistantChat.tsx";
import {AssistantTools} from "./assistant-tools/AssistantTools.tsx";
import {ASSISTANT_AVAILABILITY, ASSISTANT_HEADLINE, ASSISTANT_TEXT} from "./assistantCopy.ts";
import {useAssistantSectionStyles} from "./AssistantSectionStyles.tsx";

export function AssistantSection()
{
    const styles = useAssistantSectionStyles();
    const {activeProfile: {workspaceDemo}} = useStoryProfile();

    return (
        <section
            id="ai-tools"
            className={styles.wrapper}
            aria-labelledby="ai-tools-heading"
        >
            <div
                id="ai-tools-content"
                className={styles.container}
            >
                <div
                    id="ai-tools-copy"
                    className={styles.copy}
                >
                    <Text
                        id="ai-tools-availability"
                        className={styles.availability}
                    >
                        {ASSISTANT_AVAILABILITY}
                    </Text>
                    <Title2
                        id="ai-tools-heading"
                        as="h2"
                        className={styles.heading}
                    >
                        {ASSISTANT_HEADLINE}
                    </Title2>
                    <Text
                        id="ai-tools-text"
                        as="p"
                        className={styles.text}
                    >
                        {ASSISTANT_TEXT}
                    </Text>
                    <AssistantTools id="ai-tools-list"/>
                </div>
                <AssistantChat
                    id="assistant-chat"
                    demo={workspaceDemo}
                />
            </div>
        </section>
    );
}
