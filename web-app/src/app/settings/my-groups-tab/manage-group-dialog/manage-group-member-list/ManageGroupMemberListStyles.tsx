import {makeStyles, tokens} from "@fluentui/react-components";

export const useManageGroupMemberListStyles = makeStyles({
    memberList: {
        marginTop: tokens.spacingVerticalS,
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalXXS,
    },
    memberRow: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalS,
        paddingTop: tokens.spacingVerticalXS,
        paddingBottom: tokens.spacingVerticalXS,
    },
    memberName: {
        flex: 1,
    },
});
