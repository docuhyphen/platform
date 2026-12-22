import {makeStyles, tokens} from "@fluentui/react-components";

const useExchangeStyles = makeStyles({

    exchangesListContainer: {
        width: "400px",
        minWidth: "400px",
        maxWidth: "400px",
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        position: "relative",
        borderRadius: tokens.borderRadiusMedium,
        background: tokens.colorNeutralBackground1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxSizing: "border-box",
        transition: "width 220ms ease, min-width 220ms ease, max-width 220ms ease",
        "@media (max-width: 768px)": {
            width: "100%",
            minWidth: 0,
            maxWidth: "100%",
            flex: 1,
        },
    },

    exchangesListContainerCollapsed: {
        width: "2.8rem",
        minWidth: "2.8rem",
        maxWidth: "2.8rem",
        overflow: "hidden",
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        position: "relative",
        borderRadius: tokens.borderRadiusMedium,
        background: tokens.colorNeutralBackground1,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        transition: "width 220ms ease, min-width 220ms ease, max-width 220ms ease",
        "@media (max-width: 768px)": {
            width: "100%",
            minWidth: 0,
            maxWidth: "100%",
            flex: 1,
        },
    },
});

export {useExchangeStyles};
export default useExchangeStyles;
