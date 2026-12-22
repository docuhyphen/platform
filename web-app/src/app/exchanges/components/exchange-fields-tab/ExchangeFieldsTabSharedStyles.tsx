import {GriffelStyle, tokens} from "@fluentui/react-components";

export const exchangeFieldsTabSharedStyles = {
    scrollableFieldSections: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalXL,
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        scrollbarGutter: 'stable',
        paddingRight: tokens.spacingHorizontalXS,
        paddingBottom: tokens.spacingVerticalL,
    },
    sectionBlock: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalM,
    },
    fieldLane: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
        gap: tokens.spacingHorizontalL,
    },
    errorText: {
        color: tokens.colorPaletteRedForeground1,
    },
    subText: {
        color: tokens.colorNeutralForeground3,
    },
} satisfies Record<string, GriffelStyle>;
