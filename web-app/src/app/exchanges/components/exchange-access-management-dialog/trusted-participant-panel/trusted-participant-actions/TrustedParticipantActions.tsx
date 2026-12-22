import {Button, Spinner} from '@fluentui/react-components';
import {useTrustedParticipantActionsStyles} from './TrustedParticipantActionsStyles.tsx';

interface TrustedParticipantActionsProps
{
    canSubmit: boolean;
    submitting: boolean;
    onInvite: () => void;
    onCancel: () => void;
}

const TrustedParticipantActions = ({canSubmit, submitting, onInvite, onCancel}: TrustedParticipantActionsProps) =>
{
    const styles = useTrustedParticipantActionsStyles();
    return (
        <div
            id={"trusted-participant-actions"}
            className={styles.actions}
        >
            <Button
                id={"trusted-participant-invite-btn"}
                appearance="primary"
                shape="circular"
                disabled={!canSubmit || submitting}
                onClick={onInvite}
            >
                {submitting ? (
                    <>
                        <Spinner
                            id={"trusted-participant-invite-spinner"}
                            size="tiny"
                        />
                        Inviting
                    </>
                ) : 'Invite participant'}
            </Button>
            <Button
                id={"trusted-participant-cancel-btn"}
                appearance="secondary"
                shape="circular"
                disabled={submitting}
                onClick={onCancel}
            >
                Cancel
            </Button>
        </div>
    );
};

export default TrustedParticipantActions;
