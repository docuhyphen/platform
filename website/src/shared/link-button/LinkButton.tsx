import {Button, mergeClasses} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import type {LinkButtonProps} from "../../model/linkButtonModels.ts";
import {useLinkButtonStyles} from "./LinkButtonStyles.tsx";

export function LinkButton({to, children, className, ...buttonProps}: LinkButtonProps)
{
    const styles = useLinkButtonStyles();
    const navigate = useNavigate();

    return (
        <Button
            {...buttonProps}
            shape="circular"
            className={mergeClasses(styles.button, className)}
            onClick={() => navigate(to)}
        >
            {children}
        </Button>
    );
}
