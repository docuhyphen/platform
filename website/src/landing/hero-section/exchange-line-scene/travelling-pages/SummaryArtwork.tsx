import {brandVariants} from "../../../../theme.ts";
import type {ArtworkProps} from "../../../../model/exchangeLineModels.ts";
import {TextLines} from "./TextLines.tsx";

const BARS = [18, 30, 24, 40, 34];
const BAR_COLORS = [150, 130, 140, 100, 120] as const;

export function SummaryArtwork({id}: ArtworkProps)
{
    return (
        <g id={`${id}-summary`}>
            <TextLines
                id={`${id}-summary-lines`}
                x={12}
                y={58}
                widths={[104, 86]}
            />
            <rect
                id={`${id}-summary-chart`}
                x={12}
                y={80}
                width={106}
                height={56}
                rx={6}
                fill={brandVariants[160]}
                fillOpacity={0.45}
            />
            {BARS.map((height, index) => (
                <rect
                    id={`${id}-summary-bar-${index}`}
                    key={height}
                    x={21 + index * 19}
                    y={130 - height}
                    width={12}
                    height={height}
                    rx={3}
                    fill={brandVariants[BAR_COLORS[index]]}
                />
            ))}
            <TextLines
                id={`${id}-summary-footer`}
                x={12}
                y={146}
                widths={[70, 48]}
            />
        </g>
    );
}
