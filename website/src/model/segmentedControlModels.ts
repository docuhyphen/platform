export interface SegmentedOption<Value extends string>
{
    value: Value;
    label: string;
}

export interface SegmentedControlProps<Value extends string>
{
    id: string;
    label: string;
    options: readonly SegmentedOption<Value>[];
    value: Value;
    className?: string;
    onChange: (value: Value) => void;
}
