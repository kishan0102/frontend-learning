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
} from "../types/generalInput";

// Props
interface TabContentProp {
    activeTab: string;
    generalInput: GeneralInputData;
    onGeneralInputChange: GeneralInputChangeHandler;
    pierCountText: string;
    onPierCountChange: (value: string) => void;
}

function TabContent({
    activeTab,
    generalInput,
    onGeneralInputChange,
    pierCountText,
    onPierCountChange,
}: TabContentProp) {
    if (activeTab === "General Input") {
        return (
            <GeneralInput
                data={generalInput}
                onFieldChange={onGeneralInputChange}
                pierCountText={pierCountText}
                onPierCountChange={onPierCountChange}
            />
        );
    }

    if (activeTab === "GeoTech Input") {
        return <GeoTechInput />;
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
