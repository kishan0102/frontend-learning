import EditableTable from "../ui/EditableTable";

import type { TableColumn } from "../ui/EditableTable";

import type {
    BoreholeDraft,
    SpringRowField,
    SpringRowChangeHandler,
    SpringRowValidationErrors,
} from "../types/geotechInput";

import { validateSpringRow } from "../../utils/validation";

interface BoreholeTableProps {
    borehole: BoreholeDraft;
    onSpringRowChange: SpringRowChangeHandler;
}

const boreholeColumns: readonly TableColumn<SpringRowField>[] = [
    {
        field: "depth",
        header: "Depth of Spring",
        inputType: "number",
        readOnly: true,
    },
    {
        field: "staticSpring",
        header: "Static",
        inputType: "number",
    },
    {
        field: "dynamicSpring",
        header: "Dynamic",
        inputType: "number",
    },
];

function BoreholeTable({ borehole, onSpringRowChange }: BoreholeTableProps) {
    const errorsByRow = new Map<number, SpringRowValidationErrors>(
        borehole.rows.map((row) => [row.id, validateSpringRow(row)]),
    );
    return (
        <EditableTable<SpringRowField, number>
            name={`Borehole ${borehole.boreholeNumber}`}
            columns={boreholeColumns}
            rows={borehole.rows}
            getCellError={(rowId, field) =>
                errorsByRow.get(rowId)?.[field] ?? ""
            }
            onCellChange={(rowId, field, value) => {
                if (field !== "depth") {
                    onSpringRowChange(
                        borehole.boreholeNumber,
                        rowId,
                        field,
                        value,
                    );
                }
            }}
        />
    );
}

export default BoreholeTable;
