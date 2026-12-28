import {mergeClasses} from "@fluentui/react-components";
import type {SkeletonBarProps} from "../../../model/storySectionModels.ts";
import {useSkeletonBarStyles} from "./SkeletonBarStyles.tsx";

export function SkeletonBar({id, size, className}: SkeletonBarProps)
{
    const styles = useSkeletonBarStyles();

    return (
        <span
            id={id}
            className={mergeClasses(styles.bar, styles[size], className)}
        />
    );
}
