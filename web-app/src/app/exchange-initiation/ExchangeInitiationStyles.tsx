import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeInitiationStyles = makeStyles({
    sharingDetails: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalL,
    },

    dialog: {
      width: "46vw",
      maxWidth: "100%"
    },
});
