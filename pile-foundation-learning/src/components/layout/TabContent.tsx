import GeneralInput from "../pages/GeneralInput";
import GeoTechInput from "../pages/GeoTechInput";
import GeometricInput from "../pages/GeometricInput";
import LoadingInput from "../pages/LoadingInput";
import LoadCombination from "../pages/LoadCombination";
import StoredData from "../pages/StoredData";
import ForceExtraction from "../pages/ForceExtraction";

interface TabContentProp {
    activeTab: string;
    projectName: string;
    onProjectNameChange: (projectName: string) => void;
    lengthUnit: string;
    onLengthUnitChange: (lengthUnit: string) => void;
}

function TabContent({
    activeTab,
    projectName,
    onProjectNameChange,
    lengthUnit,
    onLengthUnitChange,
}: TabContentProp) {
    if (activeTab === "General Input") {
        return (
            <GeneralInput
                projectName={projectName}
                onProjectNameChange={onProjectNameChange}
                lengthUnit={lengthUnit}
                onLengthUnitChange={onLengthUnitChange}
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
