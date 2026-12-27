// components
import "./App.css";
import { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import { Footer } from "./components/layout/Footer";
import TabContent from "./components/layout/TabContent";

// types
import type {
    GeneralInputData,
    GeneralInputEditableData,
} from "./components/types/generalInput";
import { validatePositiveInteger } from "./utils/validation";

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

function App() {
    const [activeTab, setActiveTab] = useState("General Input");
    const [generalInput, setGeneralInput] =
        useState<GeneralInputData>(initialGeneralInput);

    const [editableGeneralInput, setEditableGeneralInput] =
        useState<GeneralInputEditableData>({
            numberOfPiers: String(initialGeneralInput.numberOfPiers),
            iteration: String(initialGeneralInput.iteration),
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

    return (
        <div>
            <Header />
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent
                activeTab={activeTab}
                generalInput={generalInput}
                onGeneralInputChange={handleGeneralInputChange}
                editableGeneralInput={editableGeneralInput}
                onEditableGeneralInputChange={handleEditableGeneralInputChange}
            />
            <Footer />
        </div>
    );
}

export default App;
