import {makeStyles, tokens} from "@fluentui/react-components";
import type {GriffelStyle} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP} from "../../shared.ts";

const place = (column: number, row: number, span: number): GriffelStyle => ({
    gridColumnStart: column,
    gridRowStart: row,
    gridRowEnd: `span ${span}`,
});

export const useCapabilityGridStyles = makeStyles({
    grid: {
        position: "relative",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingHorizontalL,
        margin: 0,
        padding: 0,
        listStyleType: "none",

        [BREAKPOINT_TABLET_UP]: {
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gridAutoRows: "minmax(3rem, auto)",

            "& > li:nth-child(1)": place(1, 1, 6),
            "& > li:nth-child(2)": place(2, 2, 7),
            "& > li:nth-child(3)": place(1, 7, 6),
            "& > li:nth-child(4)": place(2, 9, 6),
            "& > li:nth-child(5)": place(1, 13, 6),
            "& > li:nth-child(6)": place(2, 15, 6),
        },

        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",

            "& > li:nth-child(1)": place(1, 1, 6),
            "& > li:nth-child(2)": place(2, 3, 7),
            "& > li:nth-child(3)": place(3, 2, 6),
            "& > li:nth-child(4)": place(1, 7, 6),
            "& > li:nth-child(5)": place(2, 10, 5),
            "& > li:nth-child(6)": place(3, 8, 6),
        },
    },
});
