import {mergeClasses} from "@fluentui/react-components";
import {iconFilledClassName, iconRegularClassName} from "@fluentui/react-icons";
import type {FluentIcon, FluentIconsProps} from "@fluentui/react-icons";
import {useBundledIconStyles} from "./BundledIconStyles.tsx";

type BundledIconProps = FluentIconsProps & {
    id: string;
    filledIcon: FluentIcon;
    regularIcon: FluentIcon;
};

export function BundledIcon({id, filledIcon: FilledIcon, regularIcon: RegularIcon, filled = false, className, ...iconProps}: BundledIconProps)
{
    const styles = useBundledIconStyles();

    return (
        <>
            <FilledIcon {...iconProps}
                        id={`${id}-filled`}
                        className={mergeClasses(styles.hidden, filled && styles.visible, iconFilledClassName, className)}/>
            <RegularIcon {...iconProps}
                         id={`${id}-regular`}
                         className={mergeClasses(styles.hidden, !filled && styles.visible, iconRegularClassName, className)}/>
        </>
    );
}
