import {makeStyles, tokens} from "@fluentui/react-components";

export const useFieldCardStyles = makeStyles({
    fieldCardItem: {
        minWidth: 0,
        width: '100%',
    },
    fieldCard: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalM,
        height: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
        padding: tokens.spacingHorizontalL,
        borderRadius: tokens.borderRadiusLarge,
        backgroundColor: tokens.colorNeutralBackground1,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
    fieldCardHeader: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: tokens.spacingHorizontalM,
        flexWrap: 'wrap',
    },
    fieldCardTitleBlock: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalSNudge,
        minWidth: 0,
        flex: 1,
    },
    fieldLabelRow: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalXS,
        minWidth: 0,
    },
    fieldLabel: {
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
    },
    fieldCardMeta: {
        display: 'flex',
        gap: tokens.spacingHorizontalS,
        flexWrap: 'wrap',
        alignItems: 'center',
    },
    fieldValueArea: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalMNudge,
        minWidth: 0,
    },
});
