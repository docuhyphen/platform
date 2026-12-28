import {tokens} from "@fluentui/react-components";
import type {DecisionMark, DecisionOutcome, DecisionSealProps} from "../../../../model/exchangeLineModels.ts";

const DECISION_MARKS: Readonly<Record<DecisionOutcome, DecisionMark>> = {
    accepted: {
        fill: tokens.colorPaletteGreenBackground3,
        path: "M96 141l7 7.5L117 133",
    },
    returned: {
        fill: tokens.colorPaletteMarigoldBackground3,
        path: "M103 130l-7 7l7 7M96 137h13a6 6 0 0 1 0 12h-6",
    },
    declined: {
        fill: tokens.colorPaletteRedBackground3,
        path: "M98 132l16 16M114 132l-16 16",
    },
};

export function DecisionSeal({id, outcome}: DecisionSealProps)
{
    const {fill, path} = DECISION_MARKS[outcome];

    return (
        <>
            <circle
                id={`${id}-disc`}
                cx={106}
                cy={140}
                r={23}
                fill={fill}
                stroke={tokens.colorNeutralBackground1}
                strokeWidth={4}
            />
            <path
                id={`${id}-mark`}
                d={path}
                fill="none"
                stroke={tokens.colorNeutralBackground1}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </>
    );
}
