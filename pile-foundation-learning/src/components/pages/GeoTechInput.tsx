import FormSection from "../ui/FormSection";
import NumberField from "../ui/NumberField";
import BoreholeTable from "../geotech/BoreholeTable";

import type {
    GeoTechInputDraft,
    GeoTechSetupChangeHandler,
    SpringRowChangeHandler,
} from "../types/geotechInput";

import { validatePositiveInteger } from "../../utils/validation";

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
                    error={validatePositiveInteger(
                        data.setup.numberOfBoreholes,
                        "Number of Boreholes",
                    )}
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
                    error={validatePositiveInteger(
                        data.setup.maxBoreholeDepth,
                        "Maximum Borehole Depth",
                    )}
                    onChange={(value) =>
                        onSetupChange("maxBoreholeDepth", value)
                    }
                />
                <button type="button" onClick={onSetupBoreholes}>
                    Setup Borehole Data
                </button>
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
