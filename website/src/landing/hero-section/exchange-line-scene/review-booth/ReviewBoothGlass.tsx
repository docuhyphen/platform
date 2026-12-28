import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import {BOOTH_CROSS, BOOTH_HEIGHT, BOOTH_TRACK} from "../sceneLayout.ts";
import {planeTransform} from "../sceneProjection.ts";
import {useReviewBoothStyles} from "./ReviewBoothStyles.tsx";

const [start, end] = BOOTH_TRACK;
const [, near] = BOOTH_CROSS;
const LEFT = start + 18;
const TOP = -BOOTH_HEIGHT + 14;
const WIDTH = end - start - 36;
const HEIGHT = BOOTH_HEIGHT - 26;

export function ReviewBoothGlass()
{
    const styles = useReviewBoothStyles();

    return (
        <g
            id="review-booth-glass"
            transform={planeTransform("wall", near - 12)}
        >
            <defs id="review-booth-glass-definitions">
                <clipPath id="review-booth-glass-clip">
                    <rect
                        id="review-booth-glass-clip-area"
                        x={LEFT}
                        y={TOP}
                        width={WIDTH}
                        height={HEIGHT}
                        rx={24}
                    />
                </clipPath>
            </defs>
            <g
                id="review-booth-glass-content"
                clipPath="url(#review-booth-glass-clip)"
            >
                <rect
                    id="review-booth-glass-pane"
                    x={LEFT}
                    y={TOP}
                    width={WIDTH}
                    height={HEIGHT}
                    fill={brandVariants[130]}
                    fillOpacity={0.2}
                />
                <path
                    id="review-booth-glass-sheen"
                    d={`M${LEFT + 18} ${TOP + HEIGHT}L${LEFT + 66} ${TOP}H${LEFT + 90}L${LEFT + 42} ${TOP + HEIGHT}Z`}
                    fill={tokens.colorNeutralBackground1}
                    fillOpacity={0.16}
                />
                <g
                    id="review-booth-scan"
                    className={styles.scan}
                >
                    <rect
                        id="review-booth-scan-trail"
                        x={LEFT}
                        y={TOP}
                        width={WIDTH}
                        height={26}
                        fill={brandVariants[120]}
                        fillOpacity={0.25}
                    />
                    <rect
                        id="review-booth-scan-line"
                        x={LEFT}
                        y={TOP + 24}
                        width={WIDTH}
                        height={4}
                        fill={brandVariants[130]}
                    />
                </g>
            </g>
            <rect
                id="review-booth-glass-rim"
                x={LEFT}
                y={TOP}
                width={WIDTH}
                height={HEIGHT}
                rx={24}
                fill="none"
                stroke={tokens.colorNeutralBackground1}
                strokeOpacity={0.85}
                strokeWidth={2}
            />
        </g>
    );
}
