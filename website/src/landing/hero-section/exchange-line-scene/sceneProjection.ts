import type {ScenePlane, ScenePoint, SceneRange, ScreenPoint, SolidLayer} from "../../../model/exchangeLineModels.ts";

const VIEW_ANGLE = (25 * Math.PI) / 180;
const HORIZONTAL = Math.cos(VIEW_ANGLE);
const VERTICAL = Math.sin(VIEW_ANGLE);
const CORNER_STEPS = 10;
const BEVEL_STEPS = 5;

export const SCENE_WIDTH = 1119;
export const SCENE_HEIGHT = 765;
const ORIGIN: ScreenPoint = {x: 909, y: 112};

const round = (value: number): number => Math.round(value * 1000) / 1000;

export function project({x, y, z}: ScenePoint): ScreenPoint
{
    return {
        x: round(ORIGIN.x + (y - x) * HORIZONTAL),
        y: round(ORIGIN.y + (x + y) * VERTICAL - z),
    };
}

function planePoint(plane: ScenePlane, u: number, v: number, depth: number): ScenePoint
{
    if (plane === "floor") return {x: u, y: v, z: depth};
    return {x: u, y: depth, z: -v};
}

const RIGHTWARD = round(HORIZONTAL);
const DOWNWARD = round(VERTICAL);

const PLANE_AXES: Readonly<Record<ScenePlane, string>> = {
    floor: `${-RIGHTWARD} ${DOWNWARD} ${RIGHTWARD} ${DOWNWARD}`,
    wall: `${-RIGHTWARD} ${DOWNWARD} 0 1`,
};

const FACE_AXES: Readonly<Record<ScenePlane, string>> = {
    floor: `${RIGHTWARD} ${-DOWNWARD} ${RIGHTWARD} ${DOWNWARD}`,
    wall: `${RIGHTWARD} ${-DOWNWARD} 0 1`,
};

export function planeTransform(plane: ScenePlane, depth: number): string
{
    const origin = project(planePoint(plane, 0, 0, depth));
    return `matrix(${PLANE_AXES[plane]} ${origin.x} ${origin.y})`;
}

export function faceTransform(plane: ScenePlane, depth: number, [u, v]: SceneRange, [width]: SceneRange): string
{
    const origin = project(planePoint(plane, u + width, v, depth));
    return `matrix(${FACE_AXES[plane]} ${origin.x} ${origin.y})`;
}

export function travelOffset(distance: number): ScreenPoint
{
    return {x: round(-distance * HORIZONTAL), y: round(distance * VERTICAL)};
}

function pointToward(from: ScreenPoint, to: ScreenPoint, distance: number): ScreenPoint
{
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const share = Math.min(0.5, distance / length);
    return {x: round(from.x + (to.x - from.x) * share), y: round(from.y + (to.y - from.y) * share)};
}

export function smoothPath(points: readonly ScenePoint[], cornerRadius: number): string
{
    const corners = points.map(project);
    const curves = corners.slice(1, -1).map((corner, index) =>
    {
        const entry = pointToward(corner, corners[index], cornerRadius);
        const exit = pointToward(corner, corners[index + 2], cornerRadius);
        return `L${entry.x} ${entry.y}Q${corner.x} ${corner.y} ${exit.x} ${exit.y}`;
    });
    const start = corners[0];
    const end = corners[corners.length - 1];
    return `M${start.x} ${start.y}${curves.join("")}L${end.x} ${end.y}`;
}

function roundedOutline([u, v]: SceneRange, [width, height]: SceneRange, radius: number): readonly SceneRange[]
{
    const corners: readonly SceneRange[] = [
        [u + width - radius, v + height - radius],
        [u + radius, v + height - radius],
        [u + radius, v + radius],
        [u + width - radius, v + radius],
    ];
    return corners.flatMap(([centerU, centerV], corner) =>
        Array.from({length: CORNER_STEPS + 1}, (_, step): SceneRange =>
        {
            const angle = (corner + step / CORNER_STEPS) * (Math.PI / 2);
            return [centerU + Math.cos(angle) * radius, centerV + Math.sin(angle) * radius];
        }));
}

const turn = (a: ScreenPoint, b: ScreenPoint, c: ScreenPoint): number =>
    (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);

function halfHull(points: readonly ScreenPoint[]): readonly ScreenPoint[]
{
    const chain: ScreenPoint[] = [];
    points.forEach((point) =>
    {
        while (chain.length > 1 && turn(chain[chain.length - 2], chain[chain.length - 1], point) <= 0) chain.pop();
        chain.push(point);
    });
    return chain.slice(0, -1);
}

export function bevelLayers([base, top]: SceneRange, bevel: number): readonly SolidLayer[]
{
    return Array.from({length: BEVEL_STEPS}, (_, index) =>
    {
        const progress = (index + 1) / BEVEL_STEPS;
        const angle = progress * (Math.PI / 2);
        return {
            depth: round(Math.max(base, top - bevel + Math.sin(angle) * bevel)),
            inset: round((1 - Math.cos(angle)) * bevel),
            progress,
        };
    });
}

export function solidSilhouette(
    plane: ScenePlane,
    [u, v]: SceneRange,
    [width, height]: SceneRange,
    layers: readonly Pick<SolidLayer, "depth" | "inset">[],
    radius: number,
): string
{
    const points = layers
        .flatMap(({depth, inset}) => roundedOutline(
            [u + inset, v + inset],
            [width - 2 * inset, height - 2 * inset],
            Math.max(0, radius - inset),
        ).map(([pointU, pointV]) => project(planePoint(plane, pointU, pointV, depth))))
        .sort((a, b) => a.x - b.x || a.y - b.y);
    const hull = [...halfHull(points), ...halfHull([...points].reverse())];
    return `M${hull.map(({x, y}) => `${x} ${y}`).join("L")}Z`;
}
