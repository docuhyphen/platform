import {makeStyles, shorthands, tokens} from "@fluentui/react-components";
import {fieldsCardStyles} from "../../../settings/fields-tab/FieldsSharedStyles.tsx";
import {platformContentSharedStyles} from "../PlatformContentSharedStyles.tsx";

export const usePlatformFieldsStyles = makeStyles({
    cardGrid: fieldsCardStyles.cardGrid,
    tabPanel: platformContentSharedStyles.tabPanel,
    splitToolbar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        flexShrink: 0,
        paddingBottom: tokens.spacingVerticalS,
        ...shorthands.gap(tokens.spacingHorizontalM),
    },
    scrollableContent: platformContentSharedStyles.scrollableContent,
    loading: platformContentSharedStyles.loading,
});
