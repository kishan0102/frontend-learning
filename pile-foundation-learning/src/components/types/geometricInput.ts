export interface GeometricInputData {
    pierNumber: string;
    boreholeNumber: string;
    pierDistance: number;

    pileDiameter: number;
    pileLength: number;
    numberOfPiles: string;
    pileSpacingX: number;
    pileSpacingY: number;
    concreteGradePile: string;

    pilecapOrientation: string;
    pilecapDepth: number;
    pilecapThickness: number;
    pilecapOffset: number;
    concreteGradePilecap: string;

    pierHeight: number;
    pierDiameter: number;
    concreteGradePier: string;

    piercapThicknessLarger: number;
    piercapThicknessSmaller: number;
    piercapCG: number;
    piercapWidthLongitudinal: number;
    piercapWidthTransverse: number;
    bearingOffsetLongitudinal: number;
    bearingOffsetTransverse: number;
    bearingHeight: number;
    bearingccTransverse: number;
    concreteGradePiercap: string;

    seismicArresterHeight: number;
    superstructureCGHeight: number;
    railHeight: number;
    trainCGHeight: number;
    exposedtrainCGHeight: number;

    verticalSpringStatic: number;
    verticalSpringDynamic: number;
}

export interface GeometricInputEditableData {
    pierNumber: string;
    boreholeNumber: string;
    pierDistance: string;

    pileDiameter: string;
    pileLength: string;
    numberOfPiles: string;
    pileSpacingX: string;
    pileSpacingY: string;
    concreteGradePile: string;

    pilecapOrientation: string;
    pilecapDepth: string;
    pilecapThickness: string;
    pilecapOffset: string;
    concreteGradePilecap: string;

    pierHeight: string;
    pierDiameter: string;
    concreteGradePier: string;

    piercapThicknessLarger: string;
    piercapThicknessSmaller: string;
    piercapCG: string;
    piercapWidthLongitudinal: string;
    piercapWidthTransverse: string;
    bearingOffsetLongitudinal: string;
    bearingOffsetTransverse: string;
    bearingHeight: string;
    bearingccTransverse: string;
    concreteGradePiercap: string;

    seismicArresterHeight: string;
    superstructureCGHeight: string;
    railHeight: string;
    trainCGHeight: string;
    exposedtrainCGHeight: string;

    verticalSpringStatic: string;
    verticalSpringDynamic: string;
}

export type GeometricInputChangeHandler = <K extends keyof GeometricInputData>(
    propertyName: K,
    value: GeometricInputData[K],
) => void;

export type GeometricInputEditableChangeHandler = <
    K extends keyof GeometricInputEditableData,
>(
    propertyName: K,
    value: GeometricInputEditableData[K],
) => void;

export interface GeometricInputValidationErrors {
    pierDistance: string;

    pileDiameter: string;
    pileLength: string;
    pileSpacingX: string;
    pileSpacingY: string;

    pilecapDepth: string;
    pilecapThickness: string;
    pilecapOffset: string;

    pierHeight: string;
    pierDiameter: string;

    piercapThicknessLarger: string;
    piercapThicknessSmaller: string;
    piercapCG: string;
    piercapWidthLongitudinal: string;
    piercapWidthTransverse: string;
    bearingOffsetLongitudinal: string;
    bearingOffsetTransverse: string;
    bearingHeight: string;
    bearingccTransverse: string;

    seismicArresterHeight: string;
    superstructureCGHeight: string;
    railHeight: string;
    trainCGHeight: string;
    exposedtrainCGHeight: string;

    verticalSpringStatic: string;
    verticalSpringDynamic: string;
}
