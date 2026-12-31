import EditableTable from "../ui/EditableTable";

import type { TableColumn } from "../ui/EditableTable";

import type {
    LoadingTable,
    LoadTableRowField,
    LoadingInputChangeHandler,
} from "../types/loadingInput";

interface LoadTableProps {
    loadTable: LoadingTable;
    onLoadingRowChange: LoadingInputChangeHandler;
}

const loadColumns: readonly TableColumn<LoadTableRowField>[] = [
    {
        field: "loadLocation",
        header: "Location Of Load",
        inputType: "text",
        readOnly: true,
    },
    {
        field: "fx",
        header: "FX",
        inputType: "number",
    },
    {
        field: "fy",
        header: "FY",
        inputType: "number",
    },
    {
        field: "fz",
        header: "FZ",
        inputType: "number",
    },
    {
        field: "mx",
        header: "MX",
        inputType: "number",
    },
    {
        field: "my",
        header: "MY",
        inputType: "number",
    },
    {
        field: "mz",
        header: "MZ",
        inputType: "number",
    },
];

function LoadTable({ loadTable, onLoadingRowChange }: LoadTableProps) {
    // const loadcases =

    return (
        <EditableTable<LoadTableRowField, number>
            name={`${loadTable.loadcase}`}
            columns={loadColumns}
            rows={loadTable.rows}
            onCellChange={(rowId, field, value) => {
                if (field !== "loadLocation") {
                    onLoadingRowChange(loadTable.loadcase, rowId, field, value);
                }
            }}
        />
    );
}

export default LoadTable;
