import {Avatar, mergeClasses, Text} from "@fluentui/react-components";
import type {WorkspaceMobileBarProps} from "../../../../model/workspaceDemoModels.ts";
import {useWorkspaceMobileBarStyles} from "./WorkspaceMobileBarStyles.tsx";

export function WorkspaceMobileBar({persona, activeExchange, isInteractive}: WorkspaceMobileBarProps)
{
    const styles = useWorkspaceMobileBarStyles();

    return (
        <header
            id="workspace-mobile-bar"
            className={mergeClasses(styles.bar, isInteractive && styles.narrowOnly)}
        >
            <Avatar
                id="workspace-mobile-avatar"
                name={persona.name}
                color="brand"
                size={36}
            />
            <div
                id="workspace-mobile-exchange"
                className={styles.exchange}
            >
                <Text
                    id="workspace-mobile-exchange-title"
                    className={styles.title}
                    truncate
                    wrap={false}
                >
                    {activeExchange.title}
                </Text>
                <Text
                    id="workspace-mobile-exchange-meta"
                    className={styles.meta}
                >
                    {activeExchange.code}, +1 active
                </Text>
            </div>
        </header>
    );
}
