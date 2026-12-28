import {mergeClasses, ToggleButton} from "@fluentui/react-components";
import type {SegmentedControlProps} from "../../model/segmentedControlModels.ts";
import {useSegmentedControlStyles} from "./SegmentedControlStyles.tsx";

export function SegmentedControl<Value extends string>(
    {id, label, options, value, className, onChange}: SegmentedControlProps<Value>,
)
{
    const styles = useSegmentedControlStyles();

    return (
        <div
            id={id}
            role="group"
            aria-label={label}
            className={mergeClasses(styles.track, className)}
        >
            {options.map((option) => (
                <ToggleButton
                    id={`${id}-${option.value}`}
                    key={option.value}
                    appearance={option.value === value ? "primary" : "subtle"}
                    shape="circular"
                    className={styles.option}
                    checked={option.value === value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </ToggleButton>
            ))}
        </div>
    );
}
