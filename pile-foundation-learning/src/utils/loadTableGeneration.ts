import type { LoadingTable } from "../components/types/loadingInput";
import { loadTableDefinitions } from "../config/loadTableDefinitions";

export function generateLoadTables(): LoadingTable[] {
    return loadTableDefinitions.map((definition) => ({
        loadcase: definition.loadcase,
        title: definition.title,

        rows: definition.locations.map((location, index) => ({
            id: index + 1,
            loadLocation: location,
            fx: "",
            fy: "",
            fz: "",
            mx: "",
            my: "",
            mz: "",
        })),
    }));
}
