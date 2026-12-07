import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

function App() {
    const [activeTab, setActiveTab] = useState("General Input");
    // const [projectName, setProjectName] = useState("");
    // const [lengthUnit, setLengthUnit] = useState("mm");
    const [generalInput, setGeneralInput] = useState({
        projectName: "",
        lengthUnit: "mm",
    });

    function handleProjectNameChange(projectName: string) {
        setGeneralInput((previous) => ({
            ...previous,
            projectName: projectName,
        }));
    }

    function handlelengthUnitChange(lengthUnit: string) {
        setGeneralInput((previous) => ({
            ...previous,
            lengthUnit: lengthUnit,
        }));
    }

    return (
        <div>
            <Header />
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent
                activeTab={activeTab}
                projectName={generalInput.projectName}
                onProjectNameChange={handleProjectNameChange}
                lengthUnit={generalInput.lengthUnit}
                onLengthUnitChange={handlelengthUnitChange}
            />
            <Footer />
        </div>
    );
}

export default App;
