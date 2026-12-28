import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import type {ArtworkProps} from "../../../../model/exchangeLineModels.ts";
import {TextLines} from "./TextLines.tsx";

const FIELD_ROWS = [108, 128];

export function IdentityArtwork({id}: ArtworkProps)
{
    return (
        <g id={`${id}-identity`}>
            <rect
                id={`${id}-identity-photo`}
                x={12}
                y={56}
                width={38}
                height={42}
                rx={6}
                fill={brandVariants[150]}
            />
            <circle
                id={`${id}-identity-head`}
                cx={31}
                cy={71}
                r={8}
                fill={brandVariants[80]}
            />
            <path
                id={`${id}-identity-shoulders`}
                d="M17 98c0-20 28-20 28 0Z"
                fill={brandVariants[80]}
            />
            <TextLines
                id={`${id}-identity-lines`}
                x={58}
                y={62}
                widths={[56, 44, 52]}
                spacing={11}
            />
            {FIELD_ROWS.map((y) => (
                <g
                    id={`${id}-identity-field-${y}`}
                    key={y}
                >
                    <rect
                        id={`${id}-identity-field-box-${y}`}
                        x={12}
                        y={y}
                        width={13}
                        height={13}
                        rx={3.5}
                        fill={brandVariants[110]}
                    />
                    <path
                        id={`${id}-identity-field-check-${y}`}
                        d={`M15 ${y + 6.5}l2.6 2.8l4.6-5`}
                        fill="none"
                        stroke={tokens.colorNeutralForegroundOnBrand}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <TextLines
                        id={`${id}-identity-field-line-${y}`}
                        x={32}
                        y={y + 4.5}
                        widths={[78]}
                    />
                </g>
            ))}
        </g>
    );
}
