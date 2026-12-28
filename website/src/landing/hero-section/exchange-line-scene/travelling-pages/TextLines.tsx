import {tokens} from "@fluentui/react-components";
import type {TextLinesProps} from "../../../../model/exchangeLineModels.ts";

export function TextLines({id, x, y, widths, spacing = 9}: TextLinesProps)
{
    return (
        <g
            id={id}
            fill={tokens.colorNeutralStroke1}
        >
            {widths.map((width, index) => (
                <rect
                    id={`${id}-${index}`}
                    key={`${index}-${width}`}
                    x={x}
                    y={y + index * spacing}
                    width={width}
                    height={4}
                    rx={2}
                />
            ))}
        </g>
    );
}
