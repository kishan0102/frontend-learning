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

export type GeneralInputChangeHandler = <K extends keyof GeneralInputData>(
    propertyName: K,
    value: GeneralInputData[K],
) => void;
