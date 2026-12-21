import React, {useState} from "react";
import {
    Button,
    MessageBar,
    MessageBarActions,
    MessageBarActionsProps,
    MessageBarProps,
    useId,
} from "@fluentui/react-components";
import {DismissRegular} from "@fluentui/react-icons";

const NOT_DISMISSED = Symbol("not-dismissed");

export interface DismissibleMessageBarProps extends MessageBarProps
{
    onDismiss?: () => void;
    resetKey?: unknown;
}

const isMessageBarActions = (child: React.ReactNode): child is React.ReactElement<MessageBarActionsProps> =>
    React.isValidElement(child) && child.type === MessageBarActions;

const DismissibleMessageBar = ({id, onDismiss, resetKey, children, ...props}: DismissibleMessageBarProps) =>
{
    const baseId = useId("message-bar", id);
    const [dismissedFor, setDismissedFor] = useState<unknown>(NOT_DISMISSED);

    if (dismissedFor !== NOT_DISMISSED && Object.is(dismissedFor, resetKey))
    {
        return null;
    }

    const dismiss = () =>
    {
        setDismissedFor(resetKey);
        onDismiss?.();
    };

    const dismissButton = (
        <Button id={`${baseId}-dismiss-btn`}
                aria-label={"Dismiss"}
                appearance={"transparent"}
                shape={"circular"}
                icon={<DismissRegular/>}
                onClick={dismiss}/>
    );

    let hasActions = false;
    const content = React.Children.map(children, child =>
    {
        if (!isMessageBarActions(child))
        {
            return child;
        }
        hasActions = true;
        return child.props.containerAction
            ? child
            : React.cloneElement(child, {containerAction: dismissButton});
    });

    return (
        <MessageBar id={baseId}
                    {...props}>
            {content}
            {!hasActions && (
                <MessageBarActions id={`${baseId}-actions`}
                                   containerAction={dismissButton}/>
            )}
        </MessageBar>
    );
};

export default DismissibleMessageBar;
