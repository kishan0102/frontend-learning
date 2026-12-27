import { useState } from "react";
import type {
    GeneralInputData,
    GeneralInputChangeHandler,
} from "../types/generalInput";

import { validatePierCount } from "../../utils/validation";

interface GeneralInputProps {
    data: GeneralInputData;
    onFieldChange: GeneralInputChangeHandler;
}

function GeneralInput({ data, onFieldChange }: GeneralInputProps) {
    const [pierCountText, setPierCountText] = useState(
        String(data.numberOfPiers),
    );

    const pierCountError = validatePierCount(pierCountText);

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
                    <div className="form-field">
                        <label htmlFor="project-name">Project Name</label>

                        <input
                            id="project-name"
                            type="text"
                            value={data.projectName}
                            onChange={(event) =>
                                onFieldChange("projectName", event.target.value)
                            }
                            placeholder="Enter project name"
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="file-name">Model File Name</label>

                        <input
                            id="file-name"
                            type="text"
                            value={data.fileName}
                            onChange={(event) =>
                                onFieldChange("fileName", event.target.value)
                            }
                            placeholder="Enter model file name"
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="file-path">File Path</label>

                        <input
                            id="file-path"
                            type="text"
                            value={data.filePath}
                            onChange={(event) =>
                                onFieldChange("filePath", event.target.value)
                            }
                            placeholder="Enter model file directory"
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="iteration">Iteration</label>

                        <input
                            id="iteration"
                            type="number"
                            min="1"
                            step="1"
                            value={data.iteration}
                            onChange={(event) =>
                                onFieldChange(
                                    "iteration",
                                    Number(event.target.value),
                                )
                            }
                        />
                    </div>
                </div>
            </section>

            {/* MIDAS Connection Settings */}

            <section className="form-card">
                <div className="form-card-header">
                    <h3>MIDAS Connection</h3>
                    <p>Connection parameters for MIDAS Civil NX.</p>
                </div>

                <div className="form-grid">
                    <div className="form-field">
                        <label htmlFor="base-url">Base URL</label>

                        <input
                            id="base-url"
                            type="text"
                            value={data.baseUrl}
                            onChange={(event) =>
                                onFieldChange("baseUrl", event.target.value)
                            }
                            placeholder="Enter MIDAS API base URL"
                        />
                    </div>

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
                    <div className="form-field">
                        <label htmlFor="force-unit">Force Unit</label>

                        <select
                            id="force-unit"
                            value={data.forceUnit}
                            onChange={(event) =>
                                onFieldChange("forceUnit", event.target.value)
                            }
                        >
                            <option value="kgf">kgf</option>
                            <option value="tonf">tonf</option>
                            <option value="N">N</option>
                            <option value="kN">kN</option>
                            <option value="lbf">lbf</option>
                            <option value="kips">kips</option>
                        </select>
                    </div>

                    <div className="form-field">
                        <label htmlFor="distance-unit">Distance Unit</label>

                        <select
                            id="distance-unit"
                            value={data.distanceUnit}
                            onChange={(event) =>
                                onFieldChange(
                                    "distanceUnit",
                                    event.target.value,
                                )
                            }
                        >
                            <option value="mm">mm</option>
                            <option value="cm">cm</option>
                            <option value="m">m</option>
                            <option value="in">in</option>
                            <option value="ft">ft</option>
                        </select>
                    </div>

                    <div className="form-field">
                        <label htmlFor="design-code">Design Code</label>

                        <select
                            id="design-code"
                            value={data.designCode}
                            onChange={(event) =>
                                onFieldChange("designCode", event.target.value)
                            }
                        >
                            <option value="IS(RC)">IS(RC)</option>
                            <option value="IRS(RC)">IRS(RC)</option>
                            <option value="IRC(RC)">IRC(RC)</option>
                        </select>
                    </div>

                    <div className="form-field">
                        <label htmlFor="number-of-piers">Number of Piers</label>

                        <input
                            id="number-of-piers"
                            type="number"
                            min="1"
                            step="1"
                            value={pierCountText}
                            aria-invalid={pierCountError !== ""}
                            onChange={(event) => {
                                const value = event.target.value;

                                setPierCountText(value);

                                if (validatePierCount(value) === "") {
                                    onFieldChange(
                                        "numberOfPiers",
                                        Number(event.target.value),
                                    );
                                }
                            }}
                        />

                        {pierCountError && (
                            <p className="input-error">{pierCountError}</p>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default GeneralInput;
