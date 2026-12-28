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
