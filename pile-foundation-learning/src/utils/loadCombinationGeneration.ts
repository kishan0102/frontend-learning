import type { LoadCombinationTable } from "../components/types/loadcombination";
import { loadCombinationTableDefinitions } from "../config/loadCombinationTableDefinitions";

export function generateLoadCombinationTable(): LoadCombinationTable[] {
    return loadCombinationTableDefinitions.map((definition) => ({
        combination: definition.combination,

        rows: definition.loadcases.map((loadcase, index) => ({
            id: index + 1,
            loadcase: loadcase,
            symbol: definition.symbols[index],
            g_i: "",
            g_ii_a: "",
            g_ii_b: "",
            g_ii_c: "",
            g_ii_d: "",
            g_iii: "",
            g_v: "",
        })),
    }));
}
