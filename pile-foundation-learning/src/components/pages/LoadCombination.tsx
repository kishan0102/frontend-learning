import FormSection from "../ui/FormSection";
import LoadCombinationTable from "../loadCombination/LoadCombinationTable";

import type {
    LoadCombinationInputData,
    LoadCombinationChangeHandler,
} from "../types/loadcombination";

interface LoadCombinationInputProps {
    data: LoadCombinationInputData;
    onLoadCombinationRowChange: LoadCombinationChangeHandler;
}

function LoadCombination({
    data,
    onLoadCombinationRowChange,
}: LoadCombinationInputProps) {
    return (
        <main className="page-content">
            <div className="page-heading">
                <h2>Load Combination</h2>
                <p>Define load comination for design and sercice checks</p>
            </div>

            {data.loadCombinationTables.map((loadCombinationTable) => (
                <FormSection
                    key={loadCombinationTable.combination}
                    title={loadCombinationTable.combination}
                >
                    <LoadCombinationTable
                        loadCombinationTable={loadCombinationTable}
                        onLoadCombinationRowChange={onLoadCombinationRowChange}
                    />
                </FormSection>
            ))}
        </main>
    );
}

export default LoadCombination;
