import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

function App() {
    interface GeneralInputData {
        projectName: string;
        lengthUnit: string;
    }

    const [activeTab, setActiveTab] = useState("General Input");
    const [generalInput, setGeneralInput] = useState<GeneralInputData>({
        projectName: "",
        lengthUnit: "mm",
    });

    function handleGeneralInputChange<K extends keyof GeneralInputData>(
        propertyName: K,
        value: GeneralInputData[K],
    ) {
        setGeneralInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));
    }

    return (
        <div>
            <Header />
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent
                activeTab={activeTab}
                projectName={generalInput.projectName}
                onProjectNameChange={(value) =>
                    handleGeneralInputChange("projectName", value)
                }
                lengthUnit={generalInput.lengthUnit}
                onLengthUnitChange={(value) =>
                    handleGeneralInputChange("lengthUnit", value)
                }
            />
            <Footer />
        </div>
    );
}

export default App;
