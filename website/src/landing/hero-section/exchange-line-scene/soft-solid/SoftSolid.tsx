import type {ScenePlane, SceneRange, SoftSolidProps} from "../../../../model/exchangeLineModels.ts";
import {bevelLayers, faceTransform, solidSilhouette} from "../sceneProjection.ts";
import {SOLID_TONES} from "../sceneTones.ts";

const LARGEST_BEVEL = 7;

function edgePosition(plane: ScenePlane, [width, height]: SceneRange, thickness: number): number
{
    return plane === "floor" ? height / (width + height) : thickness / (width + thickness);
}

export function SoftSolid({id, plane, origin, size, depth, radius, tone, children}: SoftSolidProps)
{
    const colors = SOLID_TONES[tone];
    const thickness = depth[1] - depth[0];
    const bevel = Math.min(thickness / 2, radius, LARGEST_BEVEL);
    const layers = bevelLayers(depth, bevel);
    const edge = edgePosition(plane, size, thickness);
    const spread = Math.min(0.2, radius / (size[0] + size[1]));
    const stops = [
        {id: "start", offset: 0, color: colors.right},
        {id: "before-edge", offset: Math.max(0, edge - spread), color: colors.right},
        {id: "edge", offset: edge, color: colors.edge},
        {id: "after-edge", offset: Math.min(1, edge + spread), color: colors.left},
        {id: "end", offset: 1, color: colors.left},
    ];

    return (
        <g id={id}>
            <defs id={`${id}-definitions`}>
                <linearGradient id={`${id}-body-gradient`}>
                    {stops.map((stop) => (
                        <stop
                            id={`${id}-body-${stop.id}`}
                            key={stop.id}
                            offset={stop.offset}
                            stopColor={stop.color}
                        />
                    ))}
                </linearGradient>
            </defs>
            <path
                id={`${id}-body`}
                d={solidSilhouette(plane, origin, size, [
                    {depth: depth[0], inset: bevel * 0.7},
                    {depth: depth[0] + bevel, inset: 0},
                    ...layers,
                ], radius)}
                fill={`url(#${id}-body-gradient)`}
            />
            {layers.map(({depth: level, inset, progress}) => (
                <rect
                    id={`${id}-bevel-${progress}`}
                    key={progress}
                    x={inset}
                    y={inset}
                    width={size[0] - 2 * inset}
                    height={size[1] - 2 * inset}
                    rx={Math.max(0, radius - inset)}
                    fill={progress === 1 ? colors.face : `color-mix(in srgb, ${colors.face} ${progress * 60}%, ${colors.rim})`}
                    fillOpacity={progress === 1 ? 1 : progress}
                    transform={faceTransform(plane, level, origin, size)}
                />
            ))}
            <g
                id={`${id}-face`}
                transform={faceTransform(plane, depth[1], origin, size)}
            >
                {children}
            </g>
        </g>
    );
}
