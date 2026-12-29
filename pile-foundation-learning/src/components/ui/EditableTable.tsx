export interface TableColumn<Field extends string> {
    field: Field;
    header: string;
    inputType?: "text" | "number";
    readOnly?: boolean;
}

interface EditableTableProps<
    Field extends string,
    RowId extends string | number,
> {
    name: string;
    columns: readonly TableColumn<Field>[];
    rows: readonly ({ id: RowId } & Record<Field, string>)[];
    onCellChange: (rowId: RowId, field: Field, value: string) => void;
    getCellError?: (rowId: RowId, field: Field) => string;
}

function EditableTable<Field extends string, RowId extends string | number>({
    name,
    columns,
    rows,
    onCellChange,
    getCellError,
}: EditableTableProps<Field, RowId>) {
    return (
        <div className="editable-table-wrapper">
            <table className="editable-table" aria-label={name}>
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.field} scope="col">
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {rows.map((row) => (
                        <tr key={row.id}>
                            {columns.map((column) => {
                                const error =
                                    getCellError?.(row.id, column.field) ?? "";
                                return (
                                    <td key={column.field}>
                                        {column.readOnly ? (
                                            row[column.field]
                                        ) : (
                                            <input
                                                type={
                                                    column.inputType ?? "text"
                                                }
                                                step={
                                                    column.inputType ===
                                                    "number"
                                                        ? "any"
                                                        : undefined
                                                }
                                                aria-label={`${name}, row ${row.id}, ${column.header}`}
                                                value={row[column.field]}
                                                onChange={(event) =>
                                                    onCellChange(
                                                        row.id,
                                                        column.field,
                                                        event.target.value,
                                                    )
                                                }
                                            />
                                        )}

                                        {error && (
                                            <p className="input-error">
                                                {error}
                                            </p>
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EditableTable;
