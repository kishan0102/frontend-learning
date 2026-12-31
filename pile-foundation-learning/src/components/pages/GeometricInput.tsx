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
    numberOfBoreholes: number;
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
        label: `P${index + 1}`,
    }));

    const listOfBoreholes = Array.from(
        { length: numberOfBoreholes },
        (_, index) => ({
            value: String(index + 1),
            label: `BH${index + 1}`,
        }),
    );

    const listOfPiles = Array.from({ length: 9 }, (_, index) => ({
        value: String(index + 1),
        label: `${index + 1}`,
    }));

    const listOfConcreteGrade = Array.from({ length: 11 }, (_, index) => ({
        value: String(5 * (index + 3)),
        label: `M${5 * (index + 3)}`,
    }));

    return (
        <main className="page-content">
            <div className="page-heading">
                <h2>Geometry</h2>

                <p>
                    Configure pier-wise geometry, foundation parameters, and
                    superstructure properties.
                </p>
            </div>

            {/* General */}

            <FormSection
                title="General"
                description="	Select the pier, assign a borehole, and define pier spacing"
            >
                <SelectField
                    id="pier-number"
                    label="Pier Number"
                    value={data.pierNumber}
                    options={listOfPiers}
                    onChange={(value) => onFieldChange("pierNumber", value)}
                />

                <SelectField
                    id="borehole-number"
                    label="Borehole Number"
                    value={data.boreholeNumber}
                    options={listOfBoreholes}
                    onChange={(value) => onFieldChange("boreholeNumber", value)}
                />

                <NumberField
                    id="pier-distance"
                    label="Pier C/C Distance"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pierDistance}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pierDistance", value)
                    }
                />
            </FormSection>

            {/* Pile */}

            <FormSection
                title="Pile"
                description="Define pile dimensions, arrangement, spacing, and material properties"
            >
                <NumberField
                    id="pile-diameter"
                    label="Pile Diameter"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileDiameter}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileDiameter", value)
                    }
                />

                <NumberField
                    id="pile-length"
                    label="Pile Length"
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
                    id="pile-spacing-x"
                    label="Pile C/C spacing (X) dir"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileSpacingX}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileSpacingX", value)
                    }
                />

                <NumberField
                    id="pile-spacing-y"
                    label="Pile C/C spacing (Y) dir"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pileSpacingY}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pileSpacingY", value)
                    }
                />

                <SelectField
                    id="concrete-grade-pile"
                    label="Pile Concrete Grade"
                    value={data.concreteGradePile}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePile", value)
                    }
                />
            </FormSection>

            {/* Pilecap */}

            <FormSection
                title="Pilecap"
                description="Configure pilecap orientation, dimensions, depth, and concrete grade"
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
                    id="pilecap-depth"
                    label="Depth of Pilecap from GL"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pilecapDepth}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pilecapDepth", value)
                    }
                />

                <NumberField
                    id="pilecap-thickness"
                    label="Pilecap Thickness"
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
                    id="pilecap-offset"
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
                    label="Pilecap Concrete Grade"
                    value={data.concreteGradePilecap}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePilecap", value)
                    }
                />
            </FormSection>

            {/* Pier */}

            <FormSection
                title="Pier"
                description="Define pier dimensions and material properties"
            >
                <NumberField
                    id="pier-height"
                    label="Pier Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.pierHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("pierHeight", value)
                    }
                />

                <NumberField
                    id="pier-diameter"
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
                    label="Pier Concrete Grade"
                    value={data.concreteGradePier}
                    options={listOfConcreteGrade}
                    onChange={(value) =>
                        onFieldChange("concreteGradePier", value)
                    }
                />
            </FormSection>

            {/* Piercap */}

            <FormSection
                title="Piercap"
                description="Configure piercap geometry and bearing arrangement"
            >
                <NumberField
                    id="piercap-thickness-larger"
                    label="Piercap Thickness (Larger)"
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
                    id="piercap-thickness-smaller"
                    label="Piercap Thickness (Smaller)"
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
                    id="piercap-cg"
                    label="Piercap CG"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.piercapCG}
                    onChange={(value) =>
                        onEditableGeometricInputChange("piercapCG", value)
                    }
                />

                <NumberField
                    id="piercap-width-longitudinal"
                    label="Piercap Width (Longitudinal)"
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
                    id="piercap-width-transverse"
                    label="Piercap Width (Transverse)"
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
                    id="bearing-offset-longitudinal"
                    label="Bearing Offset (Longitudinal)"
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
                    id="bearing-offset-transverse"
                    label="Bearing Offset (Transverse)"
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
                    id="bearing-height"
                    label="Bearing Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.bearingHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("bearingHeight", value)
                    }
                />

                <NumberField
                    id="bearing-cc-transverse"
                    label="Bearing C/C (Transverse)"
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

            {/* Superstructure */}

            <FormSection
                title="Superstructure"
                description="Define the elevations of relevant superstructure components"
            >
                <NumberField
                    id="seismic-arrester-height"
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
                    id="superstructure-cg-height"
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
                    id="rail-height"
                    label="Rail Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.railHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("railHeight", value)
                    }
                />

                <NumberField
                    id="train-cg-height"
                    label="Train C.G. Height"
                    min={1}
                    step={"any"}
                    value={editableGeometricInput.trainCGHeight}
                    onChange={(value) =>
                        onEditableGeometricInputChange("trainCGHeight", value)
                    }
                />

                <NumberField
                    id="exposed-train-cg-height"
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

            {/* Geotech */}

            <FormSection
                title="Geotech"
                description="Specify static and dynamic vertical spring stiffness"
            >
                <NumberField
                    id="vertical-spring-static"
                    label="Static Vertical Spring Stiffness"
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
                    id="vertical-spring-dynamic"
                    label="Dynamic Vertical Spring Stiffness"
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
