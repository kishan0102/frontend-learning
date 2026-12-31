import FormSection from "../ui/FormSection";
import LoadTable from "../loading/LoadTable";

import type {
    LoadingInputData,
    LoadingInputChangeHandler,
} from "../types/loadingInput";

interface LoadingInputProps {
    data: LoadingInputData;
    onLoadingRowChange: LoadingInputChangeHandler;
}

function LoadingInput({ data, onLoadingRowChange }: LoadingInputProps) {
    return (
        <main className="page-content">
            <div className="page-heading">
                <h2>Loading Input</h2>
                <p>Define forces and moments for each load case.</p>
            </div>

            {data.loadTables.map((loadTable) => (
                <FormSection
                    key={loadTable.loadcase}
                    title={loadTable.loadcase}
                >
                    <LoadTable
                        loadTable={loadTable}
                        onLoadingRowChange={onLoadingRowChange}
                    />
                </FormSection>
            ))}
        </main>
    );
}

export default LoadingInput;
