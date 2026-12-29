import type { BoreholeDraft } from "../components/types/geotechInput";

export function generateBoreholes(
    numberOfBoreholes: number,
    maxBoreholeDepth: number,
): BoreholeDraft[] {
    return Array.from({ length: numberOfBoreholes }, (_, boreholeIndex) => ({
        boreholeNumber: boreholeIndex + 1,
        rows: Array.from({ length: maxBoreholeDepth }, (_, rowIndex) => ({
            id: rowIndex + 1,
            depth: String(rowIndex),
            staticSpring: "",
            dynamicSpring: "",
        })),
    }));
}

export function hasEditedBoreholes(
    boreholes: readonly BoreholeDraft[],
): boolean {
    return boreholes.some((borehole) =>
        borehole.rows.some(
            (row, rowIndex) =>
                row.depth !== String(rowIndex) ||
                row.staticSpring !== "" ||
                row.dynamicSpring !== "",
        ),
    );
}
