import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useUserSubscriptionsTableStyles = makeStyles({
    tableScroll: {overflowX: "auto"},
    table: {minWidth: "720px"},
    actions: {textAlign: "right"},
    actionButtons: {display: "flex", justifyContent: "flex-end", ...shorthands.gap(tokens.spacingHorizontalXS)},
});
