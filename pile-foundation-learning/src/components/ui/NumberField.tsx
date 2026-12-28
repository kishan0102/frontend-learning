interface NumberFieldProp {
    id: string;
    label: string;
    min?: number;
    step?: number | "any";
    value: string;
    error?: string;
    onChange: (value: string) => void;
}

function NumberField({
    id,
    label,
    min,
    step,
    value,
    error,
    onChange,
}: NumberFieldProp) {
    const errorId = `${id}-error`;

    return (
        <div className="form-field">
            <label htmlFor={id}>{label}</label>

            <input
                id={id}
                type="number"
                min={min}
                step={step}
                value={value}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                onChange={(event) => onChange(event.target.value)}
            />
            {error && (
                <p id={errorId} className="input-error">
                    {error}
                </p>
            )}
        </div>
    );
}

export default NumberField;
