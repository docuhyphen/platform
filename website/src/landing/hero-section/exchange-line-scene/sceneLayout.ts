import type {SceneRange} from "../../../model/exchangeLineModels.ts";

export const PAGE_SCALE = 0.78;
export const PAGE_WIDTH = 130 * PAGE_SCALE;
export const PAGE_HEIGHT = 164 * PAGE_SCALE;
export const PAGE_BASE = 17;
export const PAGE_LEFT = 100 - PAGE_WIDTH / 2;

export const BOOTH_TRACK: SceneRange = [262, 418];
export const BOOTH_CROSS: SceneRange = [32, 150];
export const BOOTH_HEIGHT = 156;

export const FOLDER_TRACK: SceneRange = [746, 894];
export const SYSTEM_TRACKS = [650, 768, 886] as const;
