import {mergeClasses, tokens} from "@fluentui/react-components";
import {useScatteredToolsStyles} from "./ScatteredToolsStyles.tsx";
import {TOOL_ROWS, toolPath, useToolDotStyles} from "./ToolDotStyles.tsx";

export function ToolPaths()
{
    const styles = useScatteredToolsStyles();
    const dotStyles = useToolDotStyles();

    return (
        <svg
            id="scattered-tools-paths"
            className={styles.paths}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
        >
            {TOOL_ROWS.map((row) => (
                <path
                    id={`scattered-tools-path-${row}`}
                    key={row}
                    d={toolPath(row)}
                    fill="none"
                    stroke={tokens.colorBrandStroke2}
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                />
            ))}
            {TOOL_ROWS.map((row) => (
                <path
                    id={`scattered-tools-dot-${row}`}
                    key={`dot-${row}`}
                    className={mergeClasses(dotStyles.dot, dotStyles[row])}
                    d="M0 0h0.01"
                    fill="none"
                    strokeWidth={8}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                />
            ))}
        </svg>
    );
}
