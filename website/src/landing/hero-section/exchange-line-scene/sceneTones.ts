import {tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../theme.ts";
import type {SolidTone, SolidToneColors} from "../../../model/exchangeLineModels.ts";

export const SOLID_TONES: Readonly<Record<SolidTone, SolidToneColors>> = {
    porcelain: {
        face: tokens.colorNeutralBackground1,
        left: brandVariants[160],
        edge: tokens.colorNeutralBackground1,
        right: brandVariants[140],
        rim: tokens.colorNeutralBackground1,
    },
    brand: {
        face: brandVariants[80],
        left: brandVariants[70],
        edge: brandVariants[100],
        right: brandVariants[60],
        rim: brandVariants[110],
    },
    belt: {
        face: brandVariants[160],
        left: brandVariants[150],
        edge: brandVariants[160],
        right: brandVariants[130],
        rim: brandVariants[160],
    },
    azure: {
        face: brandVariants[140],
        left: brandVariants[130],
        edge: brandVariants[160],
        right: brandVariants[120],
        rim: brandVariants[160],
    },
    ocean: {
        face: brandVariants[120],
        left: brandVariants[110],
        edge: brandVariants[140],
        right: brandVariants[100],
        rim: brandVariants[150],
    },
    paper: {
        face: tokens.colorNeutralBackground1,
        left: tokens.colorNeutralBackground1,
        edge: tokens.colorNeutralBackground3,
        right: brandVariants[150],
        rim: tokens.colorNeutralStroke2,
    },
};
