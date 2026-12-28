import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import type {PageArtworkProps} from "../../../../model/exchangeLineModels.ts";
import {CertificateArtwork} from "./CertificateArtwork.tsx";
import {IdentityArtwork} from "./IdentityArtwork.tsx";
import {SummaryArtwork} from "./SummaryArtwork.tsx";

const ARTWORK = {
    summary: SummaryArtwork,
    certificate: CertificateArtwork,
    identity: IdentityArtwork,
};

function titleLines(title: string): readonly [string, string]
{
    const words = title.split(" ");
    const split = words.length > 2 && words[0].length < 7 ? 2 : 1;
    return [words.slice(0, split).join(" "), words.slice(split).join(" ")];
}

export function PageArtwork({id, kind, title}: PageArtworkProps)
{
    const Artwork = ARTWORK[kind];

    return (
        <g id={`${id}-artwork`}>
            <rect
                id={`${id}-accent`}
                x={12}
                y={12}
                width={22}
                height={5}
                rx={2.5}
                fill={brandVariants[110]}
            />
            <text
                id={`${id}-title`}
                fontFamily={tokens.fontFamilyBase}
                fontSize={12}
                fontWeight={700}
                fill={brandVariants[40]}
            >
                {titleLines(title).map((line, index) => (
                    <tspan
                        id={`${id}-title-line-${index}`}
                        key={line}
                        x={12}
                        y={33 + index * 15}
                    >
                        {line}
                    </tspan>
                ))}
            </text>
            <Artwork id={id}/>
        </g>
    );
}
