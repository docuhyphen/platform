import {tokens} from "@fluentui/react-components";
import {BOOTH_CROSS, BOOTH_HEIGHT, BOOTH_TRACK} from "../sceneLayout.ts";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";
import {ReviewBoothGlass} from "./ReviewBoothGlass.tsx";
import {useReviewBoothStyles} from "./ReviewBoothStyles.tsx";

const [start, end] = BOOTH_TRACK;
const [far, near] = BOOTH_CROSS;

export function ReviewBoothFront()
{
    const styles = useReviewBoothStyles();

    return (
        <g id="review-booth-front">
            <ReviewBoothGlass/>
            {[start + 6, end - 15].map((track) => (
                <SoftSolid
                    id={`review-booth-near-post-${track}`}
                    key={track}
                    plane="floor"
                    origin={[track, near - 18]}
                    size={[9, 9]}
                    depth={[0, BOOTH_HEIGHT + 2]}
                    radius={4.5}
                    tone="azure"
                />
            ))}
            <SoftSolid
                id="review-booth-roof"
                plane="floor"
                origin={[start - 6, far - 6]}
                size={[end - start + 12, near - far + 12]}
                depth={[BOOTH_HEIGHT, BOOTH_HEIGHT + 11]}
                radius={38}
                tone="porcelain"
            />
            <SoftSolid
                id="review-booth-emblem-base"
                plane="floor"
                origin={[315, 76]}
                size={[50, 28]}
                depth={[BOOTH_HEIGHT + 11, BOOTH_HEIGHT + 16]}
                radius={14}
                tone="ocean"
            />
            <g
                id="review-booth-emblem-motion"
                className={styles.emblem}
            >
                <SoftSolid
                    id="review-booth-emblem"
                    plane="wall"
                    origin={[312, -(BOOTH_HEIGHT + 70)]}
                    size={[56, 56]}
                    depth={[86, 93]}
                    radius={28}
                    tone="brand"
                >
                    <path
                        id="review-booth-emblem-paths"
                        d="M28 45V33L15 18M28 33L41 18M14 28V17H25M31 17H42V28"
                        fill="none"
                        stroke={tokens.colorNeutralBackground1}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </SoftSolid>
            </g>
        </g>
    );
}
