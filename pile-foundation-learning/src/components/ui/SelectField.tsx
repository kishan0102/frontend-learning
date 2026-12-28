interface SelectFieldProp {
    id: string;
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

function SelectField({ id, label, value, options, onChange }: SelectFieldProp) {
    return (
        <div className="form-field">
            <label htmlFor={id}>{label}</label>

            <select
                id={id}
                value={value}
                onChange={(event) => onChange(event.target.value)}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default SelectField;
