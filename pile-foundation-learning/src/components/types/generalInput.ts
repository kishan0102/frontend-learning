export interface GeneralInputData {
    projectName: string;

    baseUrl: string;
    mapiKey: string;

    filePath: string;
    fileName: string;
    iteration: number;

    forceUnit: string;
    distanceUnit: string;
    designCode: string;

    numberOfPiers: number;
}

export interface GeneralInputEditableData {
    iteration: string;
    numberOfPiers: string;
}

export type GeneralInputChangeHandler = <K extends keyof GeneralInputData>(
    propertyName: K,
    value: GeneralInputData[K],
) => void;

export type GeneralInputEditableChangeHandler = <
    K extends keyof GeneralInputEditableData,
>(
    propertyName: K,
    value: GeneralInputEditableData[K],
) => void;

export interface GeneralInputValidationErrors {
    projectName: string;
    fileName: string;
    iteration: string;
    numberOfPiers: string;
}
