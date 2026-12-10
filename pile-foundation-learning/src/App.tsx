import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

import type { GeneralInputData } from "./components/types/generalInput";

function App() {
    const [activeTab, setActiveTab] = useState("General Input");
    const [generalInput, setGeneralInput] = useState<GeneralInputData>({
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
                generalInput={generalInput}
                onGeneralInputChange={handleGeneralInputChange}
            />
            <Footer />
        </div>
    );
}

export default App;
