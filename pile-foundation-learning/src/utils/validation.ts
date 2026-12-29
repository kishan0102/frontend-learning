import type {
    GeneralInputData,
    GeneralInputEditableData,
    GeneralInputValidationErrors,
} from "../components/types/generalInput";

import type {
    GeoTechSetupDraft,
    GeoTechSetupValidationErrors,
    SpringRowDraft,
    SpringRowValidationErrors,
} from "../components/types/geotechInput";

export function validatePositiveInteger(
    value: string,
    fieldName: string,
): string {
    if (value.trim() === "") {
        return `${fieldName} is required`;
    }

    const number = Number(value);

    if (!Number.isInteger(number)) {
        return `${fieldName} must be an integer`;
    }

    if (number < 1) {
        return `${fieldName} must be greater than zero`;
    }

    return "";
}

export function validateGeneralInput(
    acceptedData: GeneralInputData,
    editableData: GeneralInputEditableData,
): GeneralInputValidationErrors {
    const errors: GeneralInputValidationErrors = {
        projectName: "",
        fileName: "",
        numberOfPiers: "",
        iteration: "",
    };

    if (acceptedData.projectName.trim() === "") {
        errors.projectName = "Project Name is required";
    }

    if (acceptedData.fileName.trim() === "") {
        errors.fileName = "Model File Name is required";
    }

    errors.numberOfPiers = validatePositiveInteger(
        editableData.numberOfPiers,
        "Number of Piers",
    );

    errors.iteration = validatePositiveInteger(
        editableData.iteration,
        "Iteration",
    );

    return errors;
}

const MAX_GENERATED_SPRING_ROWS = 2000;

export function validateGeoTechSetup(
    setup: GeoTechSetupDraft,
): GeoTechSetupValidationErrors {
    const errors: GeoTechSetupValidationErrors = {
        numberOfBoreholes: validatePositiveInteger(
            setup.numberOfBoreholes,
            "Number of Boreholes",
        ),

        maxBoreholeDepth: validatePositiveInteger(
            setup.maxBoreholeDepth,
            "Maximum Borehole Depth",
        ),

        totalRows: "",
    };

    if (!errors.numberOfBoreholes && !errors.maxBoreholeDepth) {
        const totalRows =
            Number(setup.numberOfBoreholes) * Number(setup.maxBoreholeDepth);

        if (totalRows > MAX_GENERATED_SPRING_ROWS) {
            errors.totalRows = `Maximum ${MAX_GENERATED_SPRING_ROWS} spring rows are allowed`;
        }
    }

    return errors;
}

export function validateFiniteNumber(
    value: string,
    fieldName: string,
    allowEmpty: boolean = false,
): string {
    if (value.trim() === "") {
        return allowEmpty ? "" : `${fieldName} is required`;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return `${fieldName} must be a valid finite number`;
    }

    return "";
}

export function validateSpringRow(
    row: SpringRowDraft,
): SpringRowValidationErrors {
    return {
        depth: validateFiniteNumber(row.depth, "Depth"),

        staticSpring: validateFiniteNumber(
            row.staticSpring,
            "Static Spring",
            true,
        ),

        dynamicSpring: validateFiniteNumber(
            row.dynamicSpring,
            "Dynamic Spring",
            true,
        ),
    };
}
