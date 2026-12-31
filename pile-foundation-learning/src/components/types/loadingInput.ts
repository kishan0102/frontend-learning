export interface LoadingRow {
    id: number;
    loadLocation: string;
    fx: string;
    fy: string;
    fz: string;
    mx: string;
    my: string;
    mz: string;
}

export interface LoadingTable {
    loadcase: string;
    rows: LoadingRow[];
}

export interface LoadingInputData {
    loadTables: LoadingTable[];
}

export type LoadTableRowField = Exclude<keyof LoadingRow, "id">;

export type LoadTableEditableField = Exclude<LoadTableRowField, "loadLocation">;

export type LoadingInputChangeHandler = <K extends LoadTableEditableField>(
    loadcase: string,
    rowId: number,
    propertyName: K,
    value: LoadingRow[K],
) => void;

export interface LoadTableDefinition {
    loadcase: string;
    locations: readonly string[];
}
