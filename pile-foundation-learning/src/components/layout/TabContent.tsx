//------------------------------
// components
//------------------------------
import GeneralInput from "../pages/GeneralInput";
import GeoTechInput from "../pages/GeoTechInput";
import GeometricInput from "../pages/GeometricInput";
import LoadingInput from "../pages/LoadingInput";
import LoadCombination from "../pages/LoadCombination";
import StoredData from "../pages/StoredData";
import ForceExtraction from "../pages/ForceExtraction";

//------------------------------
// types
//------------------------------
import type {
    GeneralInputData,
    GeneralInputChangeHandler,
    GeneralInputEditableData,
    GeneralInputEditableChangeHandler,
} from "../types/generalInput";

import type {
    GeoTechInputDraft,
    GeoTechSetupChangeHandler,
    SpringRowChangeHandler,
} from "../types/geotechInput";

import type {
    GeometricInputData,
    GeometricInputEditableData,
    GeometricInputChangeHandler,
    GeometricInputEditableChangeHandler,
} from "../types/geometricInput";

// Props
interface TabContentProp {
    activeTab: string;

    generalInput: GeneralInputData;
    onGeneralInputChange: GeneralInputChangeHandler;

    editableGeneralInput: GeneralInputEditableData;
    onEditableGeneralInputChange: GeneralInputEditableChangeHandler;

    geoTechInput: GeoTechInputDraft;
    onGeoTechSetupChange: GeoTechSetupChangeHandler;
    onSetupBoreholes: () => void;
    onSpringRowChange: SpringRowChangeHandler;

    geometricInput: GeometricInputData;
    onGeometricInputChange: GeometricInputChangeHandler;

    editableGeometricInput: GeometricInputEditableData;
    onEditableGeometricInputChange: GeometricInputEditableChangeHandler;
}

function TabContent({
    activeTab,
    generalInput,
    onGeneralInputChange,
    editableGeneralInput,
    onEditableGeneralInputChange,
    geoTechInput,
    onGeoTechSetupChange,
    onSetupBoreholes,
    onSpringRowChange,
    geometricInput,
    onGeometricInputChange,
    editableGeometricInput,
    onEditableGeometricInputChange,
}: TabContentProp) {
    if (activeTab === "General Input") {
        return (
            <GeneralInput
                data={generalInput}
                onFieldChange={onGeneralInputChange}
                editableGeneralInput={editableGeneralInput}
                onEditableGeneralInputChange={onEditableGeneralInputChange}
            />
        );
    }

    if (activeTab === "GeoTech Input") {
        return (
            <GeoTechInput
                data={geoTechInput}
                onSetupChange={onGeoTechSetupChange}
                onSetupBoreholes={onSetupBoreholes}
                onSpringRowChange={onSpringRowChange}
            />
        );
    }

    if (activeTab === "Geometric Input") {
        return (
            <GeometricInput
                data={geometricInput}
                onFieldChange={onGeometricInputChange}
                numberOfPiers={generalInput.numberOfPiers}
                numberOfBoreholes={geoTechInput.setup.numberOfBoreholes}
                editableGeometricInput={editableGeometricInput}
                onEditableGeometricInputChange={onEditableGeometricInputChange}
            />
        );
    }

    if (activeTab === "Loading Input") {
        return <LoadingInput />;
    }

    if (activeTab === "Load Combination") {
        return <LoadCombination />;
    }

    if (activeTab === "Force Extraction") {
        return <ForceExtraction />;
    }

    if (activeTab === "Stored Data") {
        return <StoredData />;
    }

    return <h2>Other Input Page </h2>;
}

export default TabContent;
