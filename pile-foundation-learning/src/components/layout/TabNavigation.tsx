// The react stores present value in active Tab - current State
// Then when there is a click setActiveTab - setter function is executed as per click
// This makes the react actually react and que an update of stored value
// Then the value of activeTab is updated by react and rendered

import { useState } from "react";


function TabNavigation() {
    const [activeTab, setActiveTab] = useState("General Input");

    function handleTabClick(tabName: string) {
        setActiveTab(tabName);
    }

    return (
        <>
            <nav>
                <button
                    className={activeTab === "General Input" ? "active" : ""}
                    onClick={() => handleTabClick("General Input")}>
                    General Input
                </button>

                <button
                    className={activeTab === "GeoTech Input" ? "active" : ""}
                    onClick={() => handleTabClick("GeoTech Input")}>
                    GeoTech Input
                </button>

                <button
                    className={activeTab === "Geometric Input" ? "active" : ""}
                    onClick={() => handleTabClick("Geometric Input")}>
                    Geometric Input
                </button>

                <button
                    className={activeTab === "Loading Input" ? "active" : ""}
                    onClick={() => handleTabClick("Loading Input")}>
                    Loading Input
                </button>

                <button
                    className={activeTab === "Load Combination" ? "active" : ""}
                    onClick={() => handleTabClick("Load Combination")}>
                    Load Combination
                </button>

                <button
                    className={activeTab === "Force Extraction" ? "active" : ""}
                    onClick={() => handleTabClick("Force Extraction")}>
                    Force Extraction
                </button>

                <button
                    className={activeTab === "Stored Data" ? "active" : ""}
                    onClick={() => handleTabClick("Stored Data")}>
                    Stored Data
                </button>
            </nav>
            <p>Currently Selected Tab: {activeTab}</p>
        </>
    );
}

export default TabNavigation;