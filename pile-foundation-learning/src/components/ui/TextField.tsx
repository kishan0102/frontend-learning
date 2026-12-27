interface TextFieldProps {
    id: string;
    label: string;
    value: string;
    placeholder?: string;
    error?: string;
    onChange: (value: string) => void;
}

function TextField({
    id,
    label,
    value,
    placeholder,
    error,
    onChange,
}: TextFieldProps) {
    const errorId = `${id}-error`;

    return (
        <div className="form-field">
            <label htmlFor={id}>{label}</label>

            <input
                id={id}
                type="text"
                value={value}
                placeholder={placeholder}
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

export default TextField;
