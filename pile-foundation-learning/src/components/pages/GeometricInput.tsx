import type { GeneralInputEditableData } from "../types/generalInput";

import type {
    GeometricInputData,
    GeometricInputChangeHandler,
    GeometricInputEditableData,
    GeometricInputEditableChangeHandler,
} from "../types/geometricInput";

import NumberField from "../ui/NumberField";
import SelectField from "../ui/SelectField";
import FormSection from "../ui/FormSection";

interface GeometricInputProps {
    data: GeometricInputData;
    onFieldChange: GeometricInputChangeHandler;
    numberOfPiers: number;
    numberOfBoreholes: string;
    editableGeometricInput: GeometricInputEditableData;
    onEditableGeometricInputChange: GeometricInputEditableChangeHandler;
}

function GeometricInput({
    data,
    onFieldChange,
    numberOfPiers,
    numberOfBoreholes,
    editableGeometricInput,
    onEditableGeometricInputChange,
}: GeometricInputProps) {
    const listOfPiers = Array.from({ length: numberOfPiers }, (_, index) => ({
        value: String(index + 1),
        label: `${index + 1}`,
    }));

    const listOfBoreholes = Array.from(
        { length: Number(numberOfBoreholes) },
        (_, index) => ({
            value: String(index + 1),
            label: `${index + 1}`,
        }),
    );

    const listOfPiles = Array.from({ length: 9 }, (_, index) => ({
        value: String(index + 1),
        label: `${index + 1}`,
    }));

    const listOfConcreteGrade = Array.from({ length: 11 }, (_, index) => ({
        value: String(5 * (index + 3)),
        label: `${5 * (index + 3)}`,
    }));

    return (
        <main className="page-content">
            <div className="page-heading">
                <h2>Geometric Input</h2>

                <p>
                    Configure general input, pile input, pilecap input, pier
                    input, piercap input, superstructure input, and geotech
                    input.
                </p>
            </div>

            {/* General Input */}

            <FormSection
                title="General Input"
                description="Basic model identification and file settings"
            >
                <SelectField
                    id="pier-number"
                    label="Pier No."
                    value={data.pierNumber}
                    options={listOfPiers}
                    onChange={(value) => onFieldChange("pierNumber", value)}
                />

                <SelectField
                    id="borehole-number"
                    label="Borehole No."
                    value={data.boreholeNumber}
                    options={listOfBoreholes}
                    onChange={(value) => onFieldChange("boreholeNumber", value)}
                />

                <NumberField
                    id="pierDistance"
                    label="Pier c/c Distance"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pierDistance}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pierDistance", value)
                    }
                />
            </FormSection>

            {/* Pile Input */}

            <FormSection
                title="Pile Input"
                description="Basic model identification and file settings"
            >
                <NumberField
                    id="pileDiameter"
                    label="Pile Diameter"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileDiameter}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileDiameter", value)
                    }
                />

                <NumberField
                    id="pileLength"
                    label="Length of Pile"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileLength}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileLength", value)
                    }
                />

                <SelectField
                    id="number-of-pile"
                    label="Number of Piles"
                    value={data.numberOfPiles}
                    options={listOfPiles}
                    onChange={(value) => onFieldChange("numberOfPiles", value)}
                />

                <NumberField
                    id="pileSpacingX"
                    label="Pile c/c spacing x dir"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileSpacingX}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileSpacingX", value)
                    }
                />

                <NumberField
                    id="pileSpacingY"
                    label="Pile c/c spacing y dir"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileSpacingY}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileSpacingY", value)
                    }
                />

                <SelectField
                    id="concrete-grade-pile"
                    label="Pile Grade Of Concrete"
                    value={data.concreteGradePile}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePile", value)
                    }
                />
            </FormSection>

            {/* Pilecap Input */}

            <FormSection
                title="Pilecap Input"
                description="Basic model identification and file settings"
            >
                <SelectField
                    id="pilecap-orientation"
                    label="Pilecap Orientation"
                    value={data.pilecapOrientation}
                    options={[
                        { value: "LONGITUDINAL", label: "LONGITUDINAL" },
                        { value: "TRANSVERSE", label: "TRANSVERSE" },
                    ]}
                    onChange={(value) =>
                        onFieldChange("pilecapOrientation", value)
                    }
                />

                <NumberField
                    id="pilecapDepth"
                    label="Depth of Pilecap from GL"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pilecapDepth}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pilecapDepth", value)
                    }
                />

                <NumberField
                    id="pilecapThickness"
                    label="Thickness of Pilecap"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pilecapThickness}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "pilecapThickness",
                            value,
                        )
                    }
                />

                <NumberField
                    id="pilecapOffset"
                    label="Pilecap Offset"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pilecapOffset}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pilecapOffset", value)
                    }
                />

                <SelectField
                    id="concrete-grade-pilecap"
                    label="Pilecap Grade Of Concrete"
                    value={data.concreteGradePilecap}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePilecap", value)
                    }
                />
            </FormSection>

            {/* Pier Input */}

            <FormSection
                title="Pier Input"
                description="Basic model identification and file settings"
            >
                <NumberField
                    id="pierHeight"
                    label="Pier Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pierHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pierHeight", value)
                    }
                />

                <NumberField
                    id="pierDiameter"
                    label="Pier Diameter"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pierDiameter}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pierDiameter", value)
                    }
                />

                <SelectField
                    id="concrete-grade-pier"
                    label="Pier Grade Of Concrete"
                    value={data.concreteGradePier}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePier", value)
                    }
                />
            </FormSection>

            {/* Piercap Input */}

            <FormSection
                title="Piercap Input"
                description="Basic model identification and file settings"
            >
                <NumberField
                    id="piercapThicknessLarger"
                    label="Piercap Thickness Larger"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.piercapThicknessLarger}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "piercapThicknessLarger",
                            value,
                        )
                    }
                />

                <NumberField
                    id="piercapThicknessSmaller"
                    label="Piercap Thickness Smaller"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.piercapThicknessSmaller}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "piercapThicknessSmaller",
                            value,
                        )
                    }
                />

                <NumberField
                    id="piercapCG"
                    label="Piercap CG"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.piercapCG}
                    onChange={(value) =>
                        onEditableGeometricInputChange("piercapCG", value)
                    }
                />

                <NumberField
                    id="piercapWidthLongitudinal"
                    label="Piercap Width Longitudinal"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.piercapWidthLongitudinal}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "piercapWidthLongitudinal",
                            value,
                        )
                    }
                />

                <NumberField
                    id="piercapWidthTransverse"
                    label="Piercap Width Transverse"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.piercapWidthTransverse}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "piercapWidthTransverse",
                            value,
                        )
                    }
                />

                <NumberField
                    id="bearingOffsetLongitudinal"
                    label="Bearing Offset Longitudinal"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.bearingOffsetLongitudinal}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "bearingOffsetLongitudinal",
                            value,
                        )
                    }
                />

                <NumberField
                    id="bearingOffsetTransverse"
                    label="Bearing Offset Transverse"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.bearingOffsetTransverse}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "bearingOffsetTransverse",
                            value,
                        )
                    }
                />

                <NumberField
                    id="bearingHeight"
                    label="Bearing Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.bearingHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("bearingHeight", value)
                    }
                />

                <NumberField
                    id="bearingccTransverse"
                    label="Bearing C/C Trans"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.bearingccTransverse}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "bearingccTransverse",
                            value,
                        )
                    }
                />

                <SelectField
                    id="concrete-grade-piercap"
                    label="Piercap Grade Of Concrete"
                    value={data.concreteGradePiercap}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePiercap", value)
                    }
                />
            </FormSection>

            {/* Superstructure Input */}

            <FormSection
                title="Superstructure Input"
                description="Basic model identification and file settings"
            >
                <NumberField
                    id="seismicArresterHeight"
                    label="Seismic Arrester Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.seismicArresterHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "seismicArresterHeight",
                            value,
                        )
                    }
                />

                <NumberField
                    id="superstructureCGHeight"
                    label="Superstructure C.G. Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.superstructureCGHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "superstructureCGHeight",
                            value,
                        )
                    }
                />

                <NumberField
                    id="railHeight"
                    label="Rail Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.railHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("railHeight", value)
                    }
                />

                <NumberField
                    id="trainCGHeight"
                    label="Train C.G. Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.trainCGHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("trainCGHeight", value)
                    }
                />

                <NumberField
                    id="exposedtrainCGHeight"
                    label="Exposed Train C.G. Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.exposedtrainCGHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "exposedtrainCGHeight",
                            value,
                        )
                    }
                />
            </FormSection>

            {/* Geotech Input */}

            <FormSection
                title="Geotech Input"
                description="Basic model identification and file settings"
            >
                <NumberField
                    id="verticalSpringStatic"
                    label="Vertical Spring Static"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.verticalSpringStatic}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "verticalSpringStatic",
                            value,
                        )
                    }
                />

                <NumberField
                    id="verticalSpringDynamic"
                    label="Vertical Spring Dynamic"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.verticalSpringDynamic}
                    onChange={(value) =>
                        onEditableGeometricInputChange(
                            "verticalSpringDynamic",
                            value,
                        )
                    }
                />
            </FormSection>
        </main>
    );
}

export default GeometricInput;
