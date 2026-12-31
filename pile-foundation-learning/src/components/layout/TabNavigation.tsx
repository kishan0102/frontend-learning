// React maintains activeTab state internally for the App component.
//
// During rendering, useState returns the current state value
// and a setter function.
//
// When a user clicks a tab, TabNavigation calls onTabChange,
// which references App's setActiveTab function.
//
// React queues the state update and schedules a new render.
//
// During the next render, App receives the updated activeTab value
// and passes it to TabNavigation through props.
interface TabNavigationProps {
    activeTab: string;
    onTabChange: (tabName: string) => void;
}

// This is type script so we need to define the input type
function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
    function handleTabClick(tabName: string) {
        onTabChange(tabName);
    }

    return (
        <nav>
            <button
                className={activeTab === "General" ? "active" : ""}
                onClick={() => handleTabClick("General")}
            >
                General
            </button>

            <button
                className={activeTab === "GeoTech" ? "active" : ""}
                onClick={() => handleTabClick("GeoTech")}
            >
                GeoTech
            </button>

            <button
                className={activeTab === "Geometry" ? "active" : ""}
                onClick={() => handleTabClick("Geometry")}
            >
                Geometry
            </button>

            <button
                className={activeTab === "Load" ? "active" : ""}
                onClick={() => handleTabClick("Load")}
            >
                Load
            </button>

            <button
                className={activeTab === "Load Combination" ? "active" : ""}
                onClick={() => handleTabClick("Load Combination")}
            >
                Load Combination
            </button>

            <button
                className={activeTab === "Force Extraction" ? "active" : ""}
                onClick={() => handleTabClick("Force Extraction")}
            >
                Force Extraction
            </button>

            <button
                className={activeTab === "Stored Data" ? "active" : ""}
                onClick={() => handleTabClick("Stored Data")}
            >
                Stored Data
            </button>
        </nav>
    );
}

export default TabNavigation;
