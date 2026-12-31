//------------------------------
// components
//------------------------------
import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

//------------------------------
// types
//------------------------------

// General Input
import type {
    GeneralInputData,
    GeneralInputEditableData,
} from "./components/types/generalInput";

// GeoTech Input
import type {
    GeoTechInputDraft,
    GeoTechSetupDraft,
    SpringEditableField,
    SpringRowDraft,
} from "./components/types/geotechInput";

// Geometric Input
import type {
    GeometricInputData,
    GeometricInputEditableData,
} from "./components/types/geometricInput";

// Loading Input
import type {
    LoadingRow,
    LoadingInputData,
    LoadTableEditableField,
} from "./components/types/loadingInput";

// Load Combination
import type {
    LoadCombinationRow,
    LoadCombinationInputData,
    LoadCombinationTableEditableField,
} from "./components/types/loadcombination";

//------------------------------
// utilities
//------------------------------
import {
    validatePositiveInteger,
    validateGeoTechSetup,
} from "./utils/validation";

import {
    generateBoreholes,
    hasEditedBoreholes,
} from "./utils/boreholeGeneration";

import { generateLoadTables } from "./utils/loadTableGeneration";
import { generateLoadCombinationTable } from "./utils/loadCombinationGeneration";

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

const initialGeometricInput: GeometricInputData = {
    pierNumber: "",
    boreholeNumber: "",
    pierDistance: 0,

    pileDiameter: 0,
    pileLength: 0,
    numberOfPiles: "",
    pileSpacingX: 0,
    pileSpacingY: 0,
    concreteGradePile: "",

    pilecapOrientation: "",
    pilecapDepth: 0,
    pilecapThickness: 0,
    pilecapOffset: 0,
    concreteGradePilecap: "",

    pierHeight: 0,
    pierDiameter: 0,
    concreteGradePier: "",

    piercapThicknessLarger: 0,
    piercapThicknessSmaller: 0,
    piercapCG: 0,
    piercapWidthLongitudinal: 0,
    piercapWidthTransverse: 0,
    bearingOffsetLongitudinal: 0,
    bearingOffsetTransverse: 0,
    bearingHeight: 0,
    bearingccTransverse: 0,
    concreteGradePiercap: "",

    seismicArresterHeight: 0,
    superstructureCGHeight: 0,
    railHeight: 0,
    trainCGHeight: 0,
    exposedtrainCGHeight: 0,

    verticalSpringStatic: 0,
    verticalSpringDynamic: 0,
};

const initialEditableGeometricInput: GeometricInputEditableData = {
    pierNumber: "",
    boreholeNumber: "",
    pierDistance: "",

    pileDiameter: "",
    pileLength: "",
    numberOfPiles: "",
    pileSpacingX: "",
    pileSpacingY: "",
    concreteGradePile: "",

    pilecapOrientation: "",
    pilecapDepth: "",
    pilecapThickness: "",
    pilecapOffset: "",
    concreteGradePilecap: "",

    pierHeight: "",
    pierDiameter: "",
    concreteGradePier: "",

    piercapThicknessLarger: "",
    piercapThicknessSmaller: "",
    piercapCG: "",
    piercapWidthLongitudinal: "",
    piercapWidthTransverse: "",
    bearingOffsetLongitudinal: "",
    bearingOffsetTransverse: "",
    bearingHeight: "",
    bearingccTransverse: "",
    concreteGradePiercap: "",

    seismicArresterHeight: "",
    superstructureCGHeight: "",
    railHeight: "",
    trainCGHeight: "",
    exposedtrainCGHeight: "",

    verticalSpringStatic: "",
    verticalSpringDynamic: "",
};

function App() {
    //------------------------------
    // State Management
    //------------------------------

    // ActiveTab State
    const [activeTab, setActiveTab] = useState("General");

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

    // Geometric Input Tab State
    const [geometricInput, setGeometricInput] = useState<GeometricInputData>(
        initialGeometricInput,
    );

    const [editableGeometricInput, setEditableGeometricInput] =
        useState<GeometricInputEditableData>(initialEditableGeometricInput);

    // Loading Input Tab State
    const [loadingInput, setLoadingInput] = useState<LoadingInputData>(() => ({
        loadTables: generateLoadTables(),
    }));

    // Load Combination Input Tab State
    const [loadCombinationInput, setLoadCombinationInput] =
        useState<LoadCombinationInputData>(() => ({
            loadCombinationTables: generateLoadCombinationTable(),
        }));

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

    // Geometric Input Setup
    function handleGeometricInputChange<K extends keyof GeometricInputData>(
        propertyName: K,
        value: GeometricInputData[K],
    ) {
        setGeometricInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));
    }

    // Geometric Editable Input Setup
    function handleEditableGeometricInputChange<
        K extends keyof GeometricInputEditableData,
    >(propertyName: K, value: GeometricInputEditableData[K]) {
        setEditableGeometricInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));
    }

    // Load Table row field
    function handleLoadingRowChange<K extends LoadTableEditableField>(
        loadcase: string,
        rowId: number,
        propertyName: K,
        value: LoadingRow[K],
    ) {
        setLoadingInput((previous) => ({
            ...previous,
            loadTables: previous.loadTables.map((loadTable) =>
                loadTable.loadcase === loadcase
                    ? {
                          ...loadTable,
                          rows: loadTable.rows.map((row) =>
                              row.id === rowId
                                  ? {
                                        ...row,
                                        [propertyName]: value,
                                    }
                                  : row,
                          ),
                      }
                    : loadTable,
            ),
        }));
    }

    // Load Combination Table row field
    function handleLoadCombinationRowChange<
        K extends LoadCombinationTableEditableField,
    >(
        combination: string,
        rowId: number,
        propertyName: K,
        value: LoadCombinationRow[K],
    ) {
        setLoadCombinationInput((previous) => ({
            ...previous,
            loadCombinationTables: previous.loadCombinationTables.map(
                (loadCombinationTable) =>
                    loadCombinationTable.combination === combination
                        ? {
                              ...loadCombinationTable,
                              rows: loadCombinationTable.rows.map((row) =>
                                  row.id === rowId
                                      ? {
                                            ...row,
                                            [propertyName]: value,
                                        }
                                      : row,
                              ),
                          }
                        : loadCombinationTable,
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
                // Geometric Input
                geometricInput={geometricInput}
                onGeometricInputChange={handleGeometricInputChange}
                editableGeometricInput={editableGeometricInput}
                onEditableGeometricInputChange={
                    handleEditableGeometricInputChange
                }
                // Loading Input
                loadingInput={loadingInput}
                onLoadingRowChange={handleLoadingRowChange}
                // Load Combination Input
                loadCombinationInput={loadCombinationInput}
                onLoadCombinationRowChange={handleLoadCombinationRowChange}
            />
            <Footer />
        </div>
    );
}

export default App;
