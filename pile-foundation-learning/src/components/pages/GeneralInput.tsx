import type {
    GeneralInputData,
    GeneralInputChangeHandler,
    GeneralInputEditableData,
    GeneralInputEditableChangeHandler,
} from "../types/generalInput";

import TextField from "../ui/TextField";
import NumberField from "../ui/NumberField";
import SelectField from "../ui/SelectField";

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

            <section className="form-card">
                <div className="form-card-header">
                    <h3>Project Information</h3>
                    <p>Basic model identification and file settings.</p>
                </div>

                <div className="form-grid">
                    <TextField
                        id="project-name"
                        label="Project Name"
                        value={data.projectName}
                        placeholder="Enter project name"
                        error={errors.projectName}
                        onChange={(value) =>
                            onFieldChange("projectName", value)
                        }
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
                </div>
            </section>

            {/* MIDAS Connection Settings */}

            <section className="form-card">
                <div className="form-card-header">
                    <h3>MIDAS Connection</h3>
                    <p>Connection parameters for MIDAS Civil NX.</p>
                </div>

                <div className="form-grid">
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
                </div>
            </section>

            {/* Engineering Configuration */}

            <section className="form-card">
                <div className="form-card-header">
                    <h3>Engineering Configuration</h3>
                    <p>Model units, design standards and pier settings.</p>
                </div>

                <div className="form-grid">
                    <SelectField
                        id="force-unit"
                        label="Force Unit"
                        value={data.forceUnit}
                        options={["kgf", "tonf", "N", "kN", "lbf", "kips"]}
                        onChange={(value) => onFieldChange("forceUnit", value)}
                    />

                    <SelectField
                        id="distance-unit"
                        label="Distance Unit"
                        value={data.distanceUnit}
                        options={["mm", "cm", "m", "in", "ft"]}
                        onChange={(value) =>
                            onFieldChange("distanceUnit", value)
                        }
                    />

                    <SelectField
                        id="design-code"
                        label="Design Code"
                        value={data.designCode}
                        options={["IS(RC)", "IRS(RC)", "IRC(RC)"]}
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
                </div>
            </section>
            <div className="form-status">
                {isGeneralInputValid
                    ? "General Input: All checked fields are valid"
                    : "General Input: Please correct the highlighted fields"}
            </div>
        </main>
    );
}

export default GeneralInput;
