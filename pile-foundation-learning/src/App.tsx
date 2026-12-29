// components
import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

// types
import type {
    GeneralInputData,
    GeneralInputEditableData,
} from "./components/types/generalInput";

import type {
    GeoTechInputDraft,
    GeoTechSetupDraft,
    SpringRowField,
    SpringRowDraft,
} from "./components/types/geotechInput";

// utilities
import { validatePositiveInteger } from "./utils/validation";
import { generateBoreholes } from "./utils/boreholeGeneration";

const initialGeneralInput: GeneralInputData = {
    projectName: "",

    baseUrl: "",
    mapiKey: "",

    filePath: "",
    fileName: "",
    iteration: 1,

    forceUnit: "kN",
    distanceUnit: "mm",
    designCode: "IRC(RC)",

    numberOfPiers: 1,
};

const initialGeoTechInput: GeoTechInputDraft = {
    setup: {
        numberOfBoreholes: "",
        maxBoreholeDepth: "",
    },
    boreholes: [],
};

function App() {
    const [activeTab, setActiveTab] = useState("General Input");
    const [generalInput, setGeneralInput] =
        useState<GeneralInputData>(initialGeneralInput);

    const [editableGeneralInput, setEditableGeneralInput] =
        useState<GeneralInputEditableData>({
            numberOfPiers: String(initialGeneralInput.numberOfPiers),
            iteration: String(initialGeneralInput.iteration),
        });

    const [geoTechInput, setGeoTechInput] =
        useState<GeoTechInputDraft>(initialGeoTechInput);

    function handleGeneralInputChange<K extends keyof GeneralInputData>(
        propertyName: K,
        value: GeneralInputData[K],
    ) {
        setGeneralInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));
    }

    function handleEditableGeneralInputChange<
        K extends keyof GeneralInputEditableData,
    >(propertyName: K, value: GeneralInputEditableData[K]) {
        setEditableGeneralInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));

        const error = validatePositiveInteger(value, propertyName);

        if (error === "") {
            handleGeneralInputChange(propertyName, Number(value));
        }
    }

    function handleGeoTechSetupChange<K extends keyof GeoTechSetupDraft>(
        propertyName: K,
        value: GeoTechSetupDraft[K],
    ) {
        setGeoTechInput((previous) => ({
            ...previous,
            setup: {
                ...previous.setup,
                [propertyName]: value,
            },
        }));
    }

    function handleSetupBoreholes() {
        const { numberOfBoreholes, maxBoreholeDepth } = geoTechInput.setup;

        const numberError = validatePositiveInteger(
            numberOfBoreholes,
            "Number of Boreholes",
        );

        const depthError = validatePositiveInteger(
            maxBoreholeDepth,
            "Maximum Borehole Depth",
        );

        if (numberError || depthError) {
            return;
        }

        const boreholes = generateBoreholes(
            Number(numberOfBoreholes),
            Number(maxBoreholeDepth),
        );

        setGeoTechInput((previous) => ({
            ...previous,
            boreholes,
        }));
    }

    function handleSpringRowChange<K extends SpringRowField>(
        boreholeNumber: number,
        rowId: number,
        propertyName: K,
        value: SpringRowDraft[K],
    ) {
        setGeoTechInput((previous) => ({
            ...previous,
            boreholes: previous.boreholes.map((borehole) =>
                borehole.boreholeNumber === boreholeNumber
                    ? {
                          ...borehole,
                          rows: borehole.rows.map((row) =>
                              row.id === rowId
                                  ? {
                                        ...row,
                                        [propertyName]: value,
                                    }
                                  : row,
                          ),
                      }
                    : borehole,
            ),
        }));
    }

    return (
        <div>
            <Header />
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent
                activeTab={activeTab}
                generalInput={generalInput}
                onGeneralInputChange={handleGeneralInputChange}
                editableGeneralInput={editableGeneralInput}
                onEditableGeneralInputChange={handleEditableGeneralInputChange}
                geoTechInput={geoTechInput}
                onGeoTechSetupChange={handleGeoTechSetupChange}
                onSetupBoreholes={handleSetupBoreholes}
                onSpringRowChange={handleSpringRowChange}
            />
            <Footer />
        </div>
    );
}

export default App;
