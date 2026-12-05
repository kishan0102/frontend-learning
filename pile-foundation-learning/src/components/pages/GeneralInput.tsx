interface GeneralInputProp {
    projectName: string;
    onProjectNameChange: (projectName: string) => void;
    lengthUnit: string;
    onLengthUnitChange: (lengthUnit: string) => void;
}

function GeneralInput({
    projectName,
    onProjectNameChange,
    lengthUnit,
    onLengthUnitChange,
}: GeneralInputProp) {
    return (
        <section>
            <h2>General Input </h2>
            <input
                type="text"
                value={projectName}
                onChange={(event) => onProjectNameChange(event.target.value)}
            />
            <label htmlFor="length">Model Lnegth Unit:</label>

            <select
                id="length-unit"
                value={lengthUnit}
                onChange={(event) => onLengthUnitChange(event.target.value)}
            >
                <option value="mm">Millimeters (mm)</option>
                <option value="m">Meters (mm)</option>
                <option value="cm">Centimeters (mm)</option>
            </select>
            <p> Project Name: {projectName} </p>
        </section>
    );
}

export default GeneralInput;
