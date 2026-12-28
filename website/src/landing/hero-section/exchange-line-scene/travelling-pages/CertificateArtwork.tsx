import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import type {ArtworkProps} from "../../../../model/exchangeLineModels.ts";
import {TextLines} from "./TextLines.tsx";

export function CertificateArtwork({id}: ArtworkProps)
{
    return (
        <g id={`${id}-certificate`}>
            <TextLines
                id={`${id}-certificate-lines`}
                x={12}
                y={60}
                widths={[106, 98, 104, 62]}
            />
            <path
                id={`${id}-certificate-ribbon`}
                d="M24 118L20 142L30 136L40 142L36 118Z"
                fill={tokens.colorPaletteMarigoldBorderActive}
            />
            <circle
                id={`${id}-certificate-medal`}
                cx={30}
                cy={114}
                r={13}
                fill={tokens.colorPaletteYellowBackground3}
            />
            <circle
                id={`${id}-certificate-medal-center`}
                cx={30}
                cy={114}
                r={7.5}
                fill={tokens.colorPaletteYellowBackground2}
            />
            <path
                id={`${id}-certificate-signature`}
                d="M58 128c6-16 12-20 12-11s-6 14-2 13 8-14 11-12-3 11 1 11 7-9 10-8 0 7 5 6 8-5 14-7"
                fill="none"
                stroke={brandVariants[80]}
                strokeWidth={2.4}
                strokeLinecap="round"
            />
            <path
                id={`${id}-certificate-signature-line`}
                d="M56 138H116"
                stroke={tokens.colorNeutralStroke1}
                strokeWidth={1.5}
            />
        </g>
    );
}
