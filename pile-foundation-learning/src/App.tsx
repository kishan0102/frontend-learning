import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

function App() {
    const [activeTab, setActiveTab] = useState("General Input");
    const [projectName, setProjectName] = useState("");
    const [lengthUnit, setLengthUnit] = useState("mm");
    return (
        <div>
            <Header />
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent
                activeTab={activeTab}
                projectName={projectName}
                onProjectNameChange={setProjectName}
                lengthUnit={lengthUnit}
                onLengthUnitChange={setLengthUnit}
            />
            <Footer />
        </div>
    );
}

export default App;
