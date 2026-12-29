import EditableTable from "../ui/EditableTable";

import type { TableColumn } from "../ui/EditableTable";

import type {
    BoreholeDraft,
    SpringRowField,
    SpringRowChangeHandler,
} from "../types/geotechInput";

interface BoreholeTableProps {
    borehole: BoreholeDraft;
    onSpringRowChange: SpringRowChangeHandler;
}

const boreholeColumns: readonly TableColumn<SpringRowField>[] = [
    {
        field: "depth",
        header: "Depth of Spring",
        inputType: "number",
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
    return (
        <EditableTable<SpringRowField, number>
            name={`Borehole ${borehole.boreholeNumber}`}
            columns={boreholeColumns}
            rows={borehole.rows}
            onCellChange={(rowId, field, value) =>
                onSpringRowChange(borehole.boreholeNumber, rowId, field, value)
            }
        />
    );
}

export default BoreholeTable;
