export interface LoadCombinationRow {
    id: number;
    loadcase: string;
    symbol: string;
    g_i: string;
    g_ii_a: string;
    g_ii_b: string;
    g_ii_c: string;
    g_ii_d: string;
    g_iii: string;
    g_v: string;
}

export interface LoadCombinationTable {
    combination: string;
    rows: LoadCombinationRow[];
}

export interface LoadCombinationInputData {
    loadCombinationTables: LoadCombinationTable[];
}

export type LoadCombinationTableRowField = Exclude<
    keyof LoadCombinationRow,
    "id"
>;

export type LoadCombinationTableEditableField = Exclude<
    LoadCombinationTableRowField,
    "loadcase" | "symbol"
>;

export type LoadCombinationChangeHandler = <
    K extends LoadCombinationTableEditableField,
>(
    combination: string,
    rowId: number,
    propertyName: K,
    value: LoadCombinationRow[K],
) => void;

export interface LoadCombinationRowDefinition {
    loadcase: string;
    symbol: string;
}

export interface LoadCombinationTableDefinition {
    combination: string;
    rows: readonly LoadCombinationRowDefinition[];
}
