/**
 * Validation utilities for filter inputs
 */
import type {
    FilterCondition,
    DateRangeValue,
    AmountRangeValue,
} from '../types/filter.types';

export interface ValidationResult {
    valid: boolean;
    error?: string;
}

/**
 * Validate text input
 */
export const validateTextInput = (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
        return { valid: false, error: 'Please enter a value' };
    }
    return { valid: true };
};

/**
 * Validate number input
 */
export const validateNumberInput = (
    value: number | string,
): ValidationResult => {
    if (value === null || value === undefined || value === '') {
        return { valid: false, error: 'Please enter a number' };
    }

    const num = Number(value);
    if (isNaN(num)) {
        return { valid: false, error: 'Please enter a valid number' };
    }

    return { valid: true };
};

/**
 * Validate date range
 */
export const validateDateRange = (value: DateRangeValue): ValidationResult => {
    if (!value || !value.from || !value.to) {
        return {
            valid: false,
            error: 'Please select both start and end dates',
        };
    }

    const fromDate = new Date(value.from);
    const toDate = new Date(value.to);

    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
        return { valid: false, error: 'Please enter valid dates' };
    }

    if (fromDate > toDate) {
        return { valid: false, error: 'Start date must be before end date' };
    }

    return { valid: true };
};

/**
 * Validate amount range
 */
export const validateAmountRange = (
    value: AmountRangeValue,
): ValidationResult => {
    if (
        !value ||
        value.min === null ||
        value.max === null ||
        value.min === undefined ||
        value.max === undefined
    ) {
        return {
            valid: false,
            error: 'Please enter both minimum and maximum amounts',
        };
    }

    const min = Number(value.min);
    const max = Number(value.max);

    if (isNaN(min) || isNaN(max)) {
        return { valid: false, error: 'Please enter valid numbers' };
    }

    if (min < 0 || max < 0) {
        return { valid: false, error: 'Amounts must be positive' };
    }

    if (min > max) {
        return {
            valid: false,
            error: 'Minimum must be less than or equal to maximum',
        };
    }

    return { valid: true };
};

/**
 * Validate multi-select input
 */
export const validateMultiSelect = (value: string[]): ValidationResult => {
    if (!Array.isArray(value) || value.length === 0) {
        return { valid: false, error: 'Please select at least one option' };
    }
    return { valid: true };
};

/**
 * Validate complete filter condition
 */
export const validateFilterCondition = (
    condition: FilterCondition,
): ValidationResult => {
    if (!condition.field) {
        return { valid: false, error: 'Please select a field' };
    }

    if (!condition.operator) {
        return { valid: false, error: 'Please select an operator' };
    }

    // Validate based on field type
    switch (condition.fieldType) {
        case 'text':
            return validateTextInput(String(condition.value || ''));

        case 'number':
            return validateNumberInput(condition.value as number);

        case 'date':
            return validateDateRange(condition.value as DateRangeValue);

        case 'amount':
            return validateAmountRange(condition.value as AmountRangeValue);

        case 'multi_select':
            return validateMultiSelect(condition.value as string[]);

        case 'single_select':
        case 'boolean':
            if (condition.value === null || condition.value === undefined) {
                return { valid: false, error: 'Please select a value' };
            }
            return { valid: true };

        default:
            return { valid: true };
    }
};
