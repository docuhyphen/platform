import React from "react";
import {Button, Tooltip} from "@fluentui/react-components";

type HelpHeaderButtonProps = {
    id: string;
    label: string;
    icon: React.ReactElement;
    disabled?: boolean;
    onClick: () => void;
};

const HelpHeaderButton: React.FC<HelpHeaderButtonProps> = ({id, label, icon, disabled, onClick}) => (
    <Tooltip content={label}
             relationship="label"
             withArrow>
        <Button id={id}
                appearance="subtle"
                shape="circular"
                icon={icon}
                disabled={disabled}
                onClick={onClick}/>
    </Tooltip>
);

export default HelpHeaderButton;
