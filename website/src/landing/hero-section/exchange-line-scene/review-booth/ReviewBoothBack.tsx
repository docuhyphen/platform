import {brandVariants} from "../../../../theme.ts";
import {BOOTH_CROSS, BOOTH_HEIGHT, BOOTH_TRACK} from "../sceneLayout.ts";
import {planeTransform} from "../sceneProjection.ts";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";

const [start, end] = BOOTH_TRACK;
const [far] = BOOTH_CROSS;

export function ReviewBoothBack()
{
    return (
        <g id="review-booth-back">
            <rect
                id="review-booth-far-glass"
                x={start + 20}
                y={-BOOTH_HEIGHT + 14}
                width={end - start - 40}
                height={BOOTH_HEIGHT - 34}
                rx={22}
                fill={brandVariants[140]}
                fillOpacity={0.4}
                transform={planeTransform("wall", far + 12)}
            />
            {[start + 6, end - 15].map((track) => (
                <SoftSolid
                    id={`review-booth-far-post-${track}`}
                    key={track}
                    plane="floor"
                    origin={[track, far + 6]}
                    size={[9, 9]}
                    depth={[12, BOOTH_HEIGHT + 2]}
                    radius={4.5}
                    tone="azure"
                />
            ))}
        </g>
    );
}
