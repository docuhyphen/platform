import {makeStyles, tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";

export const useRecordFolderStyles = makeStyles({
    label: {
        fill: brandVariants[50],
        fontFamily: tokens.fontFamilyBase,
        fontSize: "13px",
        fontWeight: tokens.fontWeightSemibold,
    },

    code: {
        fill: brandVariants[40],
        fontFamily: tokens.fontFamilyBase,
        fontSize: "22px",
        fontWeight: tokens.fontWeightBold,
    },
});
