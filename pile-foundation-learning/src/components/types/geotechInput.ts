export interface GeoTechSetupDraft {
    numberOfBoreholes: string;
    maxBoreholeDepth: string;
}

export interface SpringRowDraft {
    id: number;
    depth: string;
    staticSpring: string;
    dynamicSpring: string;
}

export interface BoreholeDraft {
    boreholeNumber: number;
    rows: SpringRowDraft[];
}

export interface GeoTechInputDraft {
    setup: GeoTechSetupDraft;
    boreholes: BoreholeDraft[];
}

export type GeoTechSetupChangeHandler = <K extends keyof GeoTechSetupDraft>(
    propertyName: K,
    value: GeoTechSetupDraft[K],
) => void;

// Exclude will exclude the field from the existing interface SrpingDraft
// The key of SpringDraft is "id" | "depth" | "staticSpring" | "dynamicSpring"
// The key of SpringRowField is "depth" | "staticSpring" | "dynamicSpring"
export type SpringRowField = Exclude<keyof SpringRowDraft, "id">;

export type SpringEditableField = Exclude<SpringRowField, "depth">;

export type SpringRowChangeHandler = <K extends SpringEditableField>(
    boreholeNumber: number,
    rowId: number,
    propertyName: K,
    value: SpringRowDraft[K],
) => void;

export interface GeoTechSetupValidationErrors {
    numberOfBoreholes: string;
    maxBoreholeDepth: string;
    totalRows: string;
}

export type SpringRowValidationErrors = Record<SpringRowField, string>;
