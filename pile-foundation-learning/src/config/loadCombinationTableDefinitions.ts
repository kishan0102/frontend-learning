import type {
    LoadCombinationTableDefinition,
    LoadCombinationRowDefinition,
} from "../components/types/loadcombination";

const combinationRows: readonly LoadCombinationRowDefinition[] = [
    { loadcase: "Dead Load", symbol: "DL" },
    { loadcase: "Super Imposed Dead Load", symbol: "SIDL" },
    { loadcase: "Earthquake Load", symbol: "EQ" },
    { loadcase: "Wind Load", symbol: "WL" },
    { loadcase: "Overall Temperature", symbol: "OT" },
    { loadcase: "Live Load", symbol: "LL" },
];

export const loadCombinationTableDefinitions: readonly LoadCombinationTableDefinition[] =
    [
        {
            combination: "SLS",
            rows: combinationRows,
        },
        {
            combination: "ULS",
            rows: combinationRows,
        },
    ];
