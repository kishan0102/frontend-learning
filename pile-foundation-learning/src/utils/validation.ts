import type {
    GeneralInputData,
    GeneralInputEditableData,
    GeneralInputValidationErrors,
} from "../components/types/generalInput";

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
