export function validatePierCount(value: string): string {
    if (value.trim() === "") {
        return "Number of piers is required";
    }

    const number = Number(value);

    if (!Number.isInteger(number)) {
        return "Number of piers must be an integer";
    }

    if (number < 1) {
        return "Number of piers must be greater then zero";
    }

    return "";
}
