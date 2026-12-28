import {brandVariants} from "../../../../theme.ts";
import {planeTransform, solidSilhouette} from "../sceneProjection.ts";
import {SoftShadow} from "../soft-solid/SoftShadow.tsx";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";
import {useLineDeckStyles} from "./LineDeckStyles.tsx";

const CHEVRONS = Array.from({length: 21}, (_, index) => index * 48 - 264);
const STAGE_LABELS = [
    {id: "collect", label: "Collect", position: [855, 209]},
    {id: "decide", label: "Decide", position: [596, 209]},
    {id: "trigger", label: "Trigger", position: [406, 209]},
] as const;

export function LineDeck()
{
    const styles = useLineDeckStyles();

    return (
        <g id="line-deck">
            <defs id="line-deck-definitions">
                <filter
                    id="line-deck-blur"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="150%"
                >
                    <feGaussianBlur
                        id="line-deck-blur-radius"
                        stdDeviation="16"
                    />
                </filter>
                <filter
                    id="line-contact-blur"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="160%"
                >
                    <feGaussianBlur
                        id="line-contact-blur-radius"
                        stdDeviation="6"
                    />
                </filter>
                <clipPath id="line-belt-clip">
                    <rect
                        id="line-belt-clip-area"
                        x={-20}
                        y={54}
                        width={666}
                        height={72}
                        rx={34}
                    />
                </clipPath>
            </defs>
            <g
                id="line-deck-shadow"
                fill={brandVariants[70]}
                fillOpacity={0.18}
                filter="url(#line-deck-blur)"
            >
                <path
                    id="line-deck-shadow-main"
                    d={solidSilhouette("floor", [0, -8], [990, 250], [{depth: -48, inset: 0}], 60)}
                />
                <path
                    id="line-deck-shadow-terrace"
                    d={solidSilhouette("floor", [607, 288], [378, 110], [{depth: -66, inset: 0}], 50)}
                />
            </g>
            <SoftSolid
                id="line-terrace"
                plane="floor"
                origin={[592, 258]}
                size={[398, 120]}
                depth={[-34, -22]}
                radius={52}
                tone="porcelain"
            />
            <SoftSolid
                id="line-main-deck"
                plane="floor"
                origin={[-30, -24]}
                size={[1020, 244]}
                depth={[-13, 0]}
                radius={70}
                tone="porcelain"
            >
                {STAGE_LABELS.map(({id, label, position: [x, y]}) => (
                    <text
                        id={`line-stage-${id}`}
                        key={id}
                        className={styles.stageLabel}
                        x={x}
                        y={y}
                    >
                        {label}
                    </text>
                ))}
            </SoftSolid>
            <SoftShadow
                id="line-belt-shadow"
                origin={[-16, 54]}
                size={[688, 88]}
                depth={0}
                radius={50}
            />
            <SoftSolid
                id="line-belt"
                plane="floor"
                origin={[-20, 47]}
                size={[686, 86]}
                depth={[2, 13]}
                radius={42}
                tone="belt"
            />
            <g
                id="line-belt-surface"
                clipPath="url(#line-belt-clip)"
                transform={planeTransform("floor", 13)}
            >
                <g
                    id="line-belt-chevrons"
                    className={styles.chevrons}
                >
                    {CHEVRONS.map((position) => (
                        <path
                            id={`line-belt-chevron-${position}`}
                            key={position}
                            d={`M${position} 66L${position + 14} 90L${position} 114`}
                        />
                    ))}
                </g>
            </g>
        </g>
    );
}
