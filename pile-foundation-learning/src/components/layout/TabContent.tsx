// Compoenents
import GeneralInput from "../pages/GeneralInput";
import GeoTechInput from "../pages/GeoTechInput";
import GeometricInput from "../pages/GeometricInput";
import LoadingInput from "../pages/LoadingInput";
import LoadCombination from "../pages/LoadCombination";
import StoredData from "../pages/StoredData";
import ForceExtraction from "../pages/ForceExtraction";

// Types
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
        return <GeometricInput />;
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
