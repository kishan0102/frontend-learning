import EditableTable from "../ui/EditableTable";

import type { TableColumn } from "../ui/EditableTable";

import type {
    LoadCombinationTable,
    LoadCombinationChangeHandler,
    LoadCombinationTableRowField,
} from "../types/loadcombination";

interface LoadCombinationTableProps {
    loadCombinationTable: LoadCombinationTable;
    onLoadCombinationRowChange: LoadCombinationChangeHandler;
}

const loadCombinationColumns: readonly TableColumn<LoadCombinationTableRowField>[] =
    [
        {
            field: "loadcase",
            header: "Loadcase",
            inputType: "text",
            readOnly: true,
        },
        {
            field: "symbol",
            header: "Symbol",
            inputType: "text",
            readOnly: true,
        },
        {
            field: "g_i",
            header: "G I",
            inputType: "number",
        },
        {
            field: "g_ii_a",
            header: "G II a",
            inputType: "number",
        },
        {
            field: "g_ii_b",
            header: "G II b",
            inputType: "number",
        },
        {
            field: "g_ii_c",
            header: "G II c",
            inputType: "number",
        },
        {
            field: "g_ii_d",
            header: "G II d",
            inputType: "number",
        },
        {
            field: "g_iii",
            header: "G III",
            inputType: "number",
        },
        {
            field: "g_v",
            header: "G V",
            inputType: "number",
        },
    ];

function LoadCombinationTableComponent({
    loadCombinationTable,
    onLoadCombinationRowChange,
}: LoadCombinationTableProps) {
    return (
        <EditableTable<LoadCombinationTableRowField, number>
            name={`${loadCombinationTable.combination}`}
            columns={loadCombinationColumns}
            rows={loadCombinationTable.rows}
            onCellChange={(rowId, field, value) => {
                if (field !== "loadcase" && field !== "symbol") {
                    onLoadCombinationRowChange(
                        loadCombinationTable.combination,
                        rowId,
                        field,
                        value,
                    );
                }
            }}
        />
    );
}

export default LoadCombinationTableComponent;
