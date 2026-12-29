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
    SpringEditableField,
    SpringRowDraft,
} from "./components/types/geotechInput";

// utilities
import {
    validatePositiveInteger,
    validateGeoTechSetup,
} from "./utils/validation";

import {
    generateBoreholes,
    hasEditedBoreholes,
} from "./utils/boreholeGeneration";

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
    //------------------------------
    // State Management
    //------------------------------

    // ActiveTab State
    const [activeTab, setActiveTab] = useState("General Input");

    // General Input Tab State
    const [generalInput, setGeneralInput] =
        useState<GeneralInputData>(initialGeneralInput);

    const [editableGeneralInput, setEditableGeneralInput] =
        useState<GeneralInputEditableData>({
            numberOfPiers: String(initialGeneralInput.numberOfPiers),
            iteration: String(initialGeneralInput.iteration),
        });

    // GeoTech Input Tab State
    const [geoTechInput, setGeoTechInput] =
        useState<GeoTechInputDraft>(initialGeoTechInput);

    //-----------------------------------------------
    // Setter Function & handler functions
    //-----------------------------------------------

    // General Input
    function handleGeneralInputChange<K extends keyof GeneralInputData>(
        propertyName: K,
        value: GeneralInputData[K],
    ) {
        setGeneralInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));
    }

    // General (Editable)Input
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

    // Geotech Input Setup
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

    // Geotech borehole array
    function handleSetupBoreholes() {
        const { numberOfBoreholes, maxBoreholeDepth } = geoTechInput.setup;
        const errors = validateGeoTechSetup(geoTechInput.setup);

        if (Object.values(errors).some((error) => error !== "")) {
            return;
        }

        if (hasEditedBoreholes(geoTechInput.boreholes)) {
            const shouldRegenerate = window.confirm(
                "Regenerating boreholes will delete the existing spring data. Do you want to continue?",
            );

            if (!shouldRegenerate) {
                return;
            }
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

    // Geotech Table row field
    function handleSpringRowChange<K extends SpringEditableField>(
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
                //Tab
                activeTab={activeTab}
                // General Input
                generalInput={generalInput}
                onGeneralInputChange={handleGeneralInputChange}
                editableGeneralInput={editableGeneralInput}
                onEditableGeneralInputChange={handleEditableGeneralInputChange}
                // GeoTech Input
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
