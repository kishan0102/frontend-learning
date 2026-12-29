import FormSection from "../ui/FormSection";
import NumberField from "../ui/NumberField";
import BoreholeTable from "../geotech/BoreholeTable";

import type {
    GeoTechInputDraft,
    GeoTechSetupChangeHandler,
    SpringRowChangeHandler,
} from "../types/geotechInput";

import { validateGeoTechSetup } from "../../utils/validation";

interface GeoTechInputProps {
    data: GeoTechInputDraft;
    onSetupChange: GeoTechSetupChangeHandler;
    onSetupBoreholes: () => void;
    onSpringRowChange: SpringRowChangeHandler;
}

function GeoTechInput({
    data,
    onSetupChange,
    onSetupBoreholes,
    onSpringRowChange,
}: GeoTechInputProps) {
    const errors = validateGeoTechSetup(data.setup);

    const isSetupValid = Object.values(errors).every((error) => error === "");

    return (
        <main className="page-content">
            <div className="page-heading">
                <h2>GeoTech Input</h2>
                <p>Configure boreholes and spring stiffness data.</p>
            </div>

            <FormSection
                title="Borehole Configuration"
                description="Define the number and maximum depth of boreholes."
            >
                <NumberField
                    id="number-of-boreholes"
                    label="Number of Boreholes"
                    min={1}
                    step={1}
                    value={data.setup.numberOfBoreholes}
                    error={errors.numberOfBoreholes}
                    onChange={(value) =>
                        onSetupChange("numberOfBoreholes", value)
                    }
                />

                <NumberField
                    id="max-borehole-depth"
                    label="Maximum Borehole Depth"
                    min={1}
                    step={1}
                    value={data.setup.maxBoreholeDepth}
                    error={errors.maxBoreholeDepth}
                    onChange={(value) =>
                        onSetupChange("maxBoreholeDepth", value)
                    }
                />
                <button
                    type="button"
                    disabled={!isSetupValid}
                    onClick={onSetupBoreholes}
                >
                    Setup Borehole Data
                </button>
                {errors.totalRows && (
                    <p className="input-error" role="alert">
                        {errors.totalRows}
                    </p>
                )}
            </FormSection>
            {data.boreholes.map((borehole) => (
                <FormSection
                    key={borehole.boreholeNumber}
                    title={`Borehole ${borehole.boreholeNumber}`}
                >
                    <BoreholeTable
                        borehole={borehole}
                        onSpringRowChange={onSpringRowChange}
                    />
                </FormSection>
            ))}
        </main>
    );
}

export default GeoTechInput;
