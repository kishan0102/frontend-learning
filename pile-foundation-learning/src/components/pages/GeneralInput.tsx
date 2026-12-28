import type {
    GeneralInputData,
    GeneralInputChangeHandler,
    GeneralInputEditableData,
    GeneralInputEditableChangeHandler,
} from "../types/generalInput";

import TextField from "../ui/TextField";
import NumberField from "../ui/NumberField";
import SelectField from "../ui/SelectField";
import FormSection from "../ui/FormSection";

import { validateGeneralInput } from "../../utils/validation";

interface GeneralInputProps {
    data: GeneralInputData;
    onFieldChange: GeneralInputChangeHandler;

    editableGeneralInput: GeneralInputEditableData;
    onEditableGeneralInputChange: GeneralInputEditableChangeHandler;
}

function GeneralInput({
    data,
    onFieldChange,
    editableGeneralInput,
    onEditableGeneralInputChange,
}: GeneralInputProps) {
    const errors = validateGeneralInput(data, editableGeneralInput);

    const isGeneralInputValid = Object.values(errors).every(
        (error) => error === "",
    );

    return (
        <main className="page-content">
            <div className="page-heading">
                <h2>General Input</h2>

                <p>
                    Configure project information, MIDAS connection settings,
                    and engineering parameters.
                </p>
            </div>

            {/* Project Information */}

            <FormSection
                title="Project Information"
                description="Basic model identification and file settings"
            >
                <TextField
                    id="project-name"
                    label="Project Name"
                    value={data.projectName}
                    placeholder="Enter project name"
                    error={errors.projectName}
                    onChange={(value) => onFieldChange("projectName", value)}
                />

                <TextField
                    id="file-name"
                    label="Model File Name"
                    value={data.fileName}
                    placeholder="Enter model file name"
                    error={errors.fileName}
                    onChange={(value) => onFieldChange("fileName", value)}
                />

                <TextField
                    id="file-path"
                    label="File Path"
                    value={data.filePath}
                    placeholder="Enter model file directory"
                    onChange={(value) => onFieldChange("filePath", value)}
                />

                <NumberField
                    id="iteration"
                    label="Iteration"
                    min={1}
                    step={1}
                    value={editableGeneralInput.iteration}
                    error={errors.iteration}
                    onChange={(value) =>
                        onEditableGeneralInputChange("iteration", value)
                    }
                />
            </FormSection>

            {/* MIDAS Connection Settings */}

            <FormSection
                title="MIDAS Connection"
                description="Connection parameters for MIDAS Civil NX"
            >
                <TextField
                    id="base-url"
                    label="Base URL"
                    value={data.baseUrl}
                    placeholder="Enter MIDAS API base URL"
                    onChange={(value) => onFieldChange("baseUrl", value)}
                />

                <div className="form-field">
                    <label htmlFor="mapi-key">MAPI Key</label>

                    <input
                        id="mapi-key"
                        type="password"
                        value={data.mapiKey}
                        onChange={(event) =>
                            onFieldChange("mapiKey", event.target.value)
                        }
                        placeholder="Enter API key"
                        autoComplete="off"
                    />
                </div>
            </FormSection>

            {/* Engineering Configuration */}

            <FormSection
                title="Engineering Configuration"
                description="Model units, design standards and pier settings"
            >
                <SelectField
                    id="force-unit"
                    label="Force Unit"
                    value={data.forceUnit}
                    options={[
                        { value: "kgf", label: "Kilogram-force (kgf)" },
                        { value: "tonf", label: "Tonne-force (tonf)" },
                        { value: "N", label: "Newton (N)" },
                        { value: "kN", label: "Kilonewton (kN)" },
                        { value: "lbf", label: "Pound-force (lbf)" },
                        { value: "kips", label: "Kip (kips)" },
                    ]}
                    onChange={(value) => onFieldChange("forceUnit", value)}
                />

                <SelectField
                    id="distance-unit"
                    label="Distance Unit"
                    value={data.distanceUnit}
                    options={[
                        { value: "mm", label: "Millimeter (mm)" },
                        { value: "cm", label: "Centimeter (cm)" },
                        { value: "m", label: "Meter (m)" },
                        { value: "in", label: "Inch (in)" },
                        { value: "ft", label: "Feet (ft)" },
                    ]}
                    onChange={(value) => onFieldChange("distanceUnit", value)}
                />

                <SelectField
                    id="design-code"
                    label="Design Code"
                    value={data.designCode}
                    options={[
                        { value: "IS(RC)", label: "IS(RC)" },
                        { value: "IRS(RC)", label: "IRS(RC)" },
                        { value: "IRC(RC)", label: "IRC(RC)" },
                    ]}
                    onChange={(value) => onFieldChange("designCode", value)}
                />

                <NumberField
                    id="number-of-piers"
                    label="Number of Piers"
                    min={1}
                    step={1}
                    value={editableGeneralInput.numberOfPiers}
                    error={errors.numberOfPiers}
                    onChange={(value) =>
                        onEditableGeneralInputChange("numberOfPiers", value)
                    }
                />
            </FormSection>

            <div className="form-status">
                {isGeneralInputValid
                    ? "General Input: All checked fields are valid"
                    : "General Input: Please correct the highlighted fields"}
            </div>
        </main>
    );
}

export default GeneralInput;
