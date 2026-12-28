import {mergeClasses, tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import {CertificateArtwork} from "../travelling-pages/CertificateArtwork.tsx";
import {SummaryArtwork} from "../travelling-pages/SummaryArtwork.tsx";
import {useIncomingSourcesStyles} from "./IncomingSourcesStyles.tsx";

const LOOSE_PAGES = [
    {id: "loose-summary", artwork: SummaryArtwork, transform: "translate(1030 58) rotate(17) scale(0.5)"},
    {id: "loose-certificate", artwork: CertificateArtwork, transform: "translate(955 22) rotate(-13) scale(0.45)"},
] as const;

export function IncomingSources()
{
    const styles = useIncomingSourcesStyles();

    return (
        <g id="incoming-sources">
            {LOOSE_PAGES.map(({id, artwork: Artwork, transform}, index) => (
                <g
                    id={`${id}-float`}
                    key={id}
                    className={mergeClasses(styles.float, index === 1 && styles.offbeat)}
                >
                    <g
                        id={`${id}-placement`}
                        transform={transform}
                    >
                        <rect
                            id={`${id}-shadow`}
                            x={6}
                            y={12}
                            width={130}
                            height={164}
                            rx={14}
                            fill={brandVariants[90]}
                            fillOpacity={0.2}
                        />
                        <rect
                            id={`${id}-sheet`}
                            width={130}
                            height={164}
                            rx={14}
                            fill={tokens.colorNeutralBackground1}
                            stroke={brandVariants[150]}
                            strokeWidth={1.5}
                        />
                        <rect
                            id={`${id}-heading`}
                            x={12}
                            y={20}
                            width={72}
                            height={10}
                            rx={5}
                            fill={brandVariants[60]}
                        />
                        <Artwork id={id}/>
                    </g>
                </g>
            ))}
            <g
                id="incoming-envelope-float"
                className={mergeClasses(styles.float, styles.late)}
            >
                <g
                    id="incoming-envelope"
                    transform="translate(1035 6) rotate(9) scale(0.8)"
                >
                    <rect
                        id="incoming-envelope-body"
                        width={84}
                        height={56}
                        rx={14}
                        fill={brandVariants[120]}
                    />
                    <path
                        id="incoming-envelope-flap"
                        d="M4 7L42 35L80 7"
                        fill="none"
                        stroke={tokens.colorNeutralBackground1}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
            </g>
        </g>
    );
}
