import {Text} from "@fluentui/react-components";
import {
    Chat20Regular,
    CheckmarkCircle20Filled,
    FolderOpen20Regular,
    Globe20Regular,
    Mail20Regular,
    Table20Regular,
} from "@fluentui/react-icons";
import type {FeatureBackdropProps, ScatteredTool} from "../../../model/storySectionModels.ts";
import {ToolPaths} from "./ToolPaths.tsx";
import {useScatteredToolsStyles} from "./ScatteredToolsStyles.tsx";

const TOOLS: readonly ScatteredTool[] = [
    {id: "email", label: "Email", icon: Mail20Regular},
    {id: "drive", label: "Shared drive", icon: FolderOpen20Regular},
    {id: "sheet", label: "Spreadsheet", icon: Table20Regular},
    {id: "chat", label: "Chat", icon: Chat20Regular},
    {id: "portal", label: "Portal", icon: Globe20Regular},
];

const EXCHANGE_PARTS = ["Documents", "Requests", "Decisions", "History"] as const;

export function ScatteredTools({demo}: FeatureBackdropProps)
{
    const styles = useScatteredToolsStyles();

    return (
        <div
            id="scattered-tools"
            className={styles.well}
            aria-hidden="true"
        >
            <div
                id="scattered-tools-list"
                className={styles.tools}
            >
                {TOOLS.map(({id, label, icon: ToolIcon}) => (
                    <span
                        id={`scattered-tool-${id}`}
                        key={id}
                        className={styles.tool}
                    >
                        <ToolIcon
                            id={`scattered-tool-${id}-icon`}
                            className={styles.toolIcon}
                        />
                        {label}
                    </span>
                ))}
            </div>
            <ToolPaths/>
            <div
                id="gathered-exchange"
                className={styles.exchange}
            >
                <Text
                    id="gathered-exchange-code"
                    className={styles.code}
                >
                    {demo.exchanges[0].code}
                </Text>
                {EXCHANGE_PARTS.map((part) => (
                    <span
                        id={`gathered-exchange-${part.toLowerCase()}`}
                        key={part}
                        className={styles.part}
                    >
                        <CheckmarkCircle20Filled
                            id={`gathered-exchange-${part.toLowerCase()}-icon`}
                            className={styles.partIcon}
                        />
                        {part}
                    </span>
                ))}
            </div>
        </div>
    );
}
