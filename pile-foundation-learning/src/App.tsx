import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

import type { GeneralInputData } from "./components/types/generalInput";
import { validatePierCount } from "./utils/validation";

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

    const [pierCountText, setPierCountText] = useState("1");

    function handleGeneralInputChange<K extends keyof GeneralInputData>(
        propertyName: K,
        value: GeneralInputData[K],
    ) {
        setGeneralInput((previous) => ({
            ...previous,
            [propertyName]: value,
        }));
    }

    function handlePierCountChange(value: string) {
        setPierCountText(value);

        const error = validatePierCount(value);

        if (error === "") {
            handleGeneralInputChange("numberOfPiers", Number(value));
        }
    }

    return (
        <div>
            <Header />
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent
                activeTab={activeTab}
                generalInput={generalInput}
                onGeneralInputChange={handleGeneralInputChange}
                pierCountText={pierCountText}
                onPierCountChange={handlePierCountChange}
            />
            <Footer />
        </div>
    );
}

export default App;
