/**
 * Core filtering engine that applies filter conditions to employee data
 */
import type { Employee } from '../types/data.types';
import type {
    FilterCondition,
    DateRangeValue,
    AmountRangeValue,
    TextOperator,
    NumberOperator,
} from '../types/filter.types';

/**
 * Get nested value from object using dot notation path
 * Example: getNestedValue(employee, 'address.city') returns employee.address.city
 */
export const getNestedValue = (obj: any, path: string): any => {
    return path.split('.').reduce((current, key) => current?.[key], obj);
};

/**
 * Evaluate text filter conditions
 */
const evaluateTextFilter = (
    value: string,
    operator: TextOperator,
    filterValue: string,
): boolean => {
    if (!value || !filterValue) return false;

    const lowerValue = value.toLowerCase();
    const lowerFilter = filterValue.toLowerCase();

    switch (operator) {
        case 'equals':
            return lowerValue === lowerFilter;
        case 'contains':
            return lowerValue.includes(lowerFilter);
        case 'startsWith':
            return lowerValue.startsWith(lowerFilter);
        case 'endsWith':
            return lowerValue.endsWith(lowerFilter);
        case 'notContains':
            return !lowerValue.includes(lowerFilter);
        default:
            return false;
    }
};

/**
 * Evaluate number filter conditions
 */
const evaluateNumberFilter = (
    value: number,
    operator: NumberOperator,
    filterValue: number,
): boolean => {
    if (
        value === null ||
        value === undefined ||
        filterValue === null ||
        filterValue === undefined
    ) {
        return false;
    }

    switch (operator) {
        case 'equals':
            return value === filterValue;
        case 'greaterThan':
            return value > filterValue;
        case 'lessThan':
            return value < filterValue;
        case 'greaterThanOrEqual':
            return value >= filterValue;
        case 'lessThanOrEqual':
            return value <= filterValue;
        default:
            return false;
    }
};

/**
 * Evaluate date range filter
 */
const evaluateDateRangeFilter = (
    value: string,
    filterValue: DateRangeValue,
): boolean => {
    if (!value || !filterValue?.from || !filterValue?.to) return false;

    const date = new Date(value);
    const fromDate = new Date(filterValue.from);
    const toDate = new Date(filterValue.to);

    return date >= fromDate && date <= toDate;
};

/**
 * Evaluate amount range filter
 */
const evaluateAmountRangeFilter = (
    value: number,
    filterValue: AmountRangeValue,
): boolean => {
    if (value === null || value === undefined) return false;
    if (!filterValue || filterValue.min === null || filterValue.max === null)
        return false;

    return value >= filterValue.min && value <= filterValue.max;
};

/**
 * Evaluate single select filter
 */
const evaluateSingleSelectFilter = (
    value: string | number | boolean,
    operator: 'is' | 'isNot',
    filterValue: string | number | boolean,
): boolean => {
    if (
        value === null ||
        value === undefined ||
        filterValue === null ||
        filterValue === undefined
    ) {
        return false;
    }

    if (operator === 'is') {
        return value === filterValue;
    } else {
        return value !== filterValue;
    }
};

/**
 * Evaluate multi-select filter (for array fields)
 */
const evaluateMultiSelectFilter = (
    value: string[],
    operator: 'in' | 'notIn',
    filterValue: string[],
): boolean => {
    if (
        !Array.isArray(value) ||
        !Array.isArray(filterValue) ||
        filterValue.length === 0
    ) {
        return false;
    }

    const hasMatch = value.some((item) => filterValue.includes(item));

    return operator === 'in' ? hasMatch : !hasMatch;
};

/**
 * Evaluate boolean filter
 */
const evaluateBooleanFilter = (
    value: boolean,
    filterValue: boolean,
): boolean => {
    return value === filterValue;
};

/**
 * Evaluate a single filter condition against an employee record
 */
const evaluateCondition = (
    employee: Employee,
    condition: FilterCondition,
): boolean => {
    // Get the value from the employee object (supports nested paths)
    const fieldValue = condition.field.includes('.')
        ? getNestedValue(employee, condition.field)
        : employee[condition.field as keyof Employee];

    // Skip if no value to compare
    if (
        condition.value === null ||
        condition.value === undefined ||
        condition.value === ''
    ) {
        return true; // Don't filter out if no filter value is set
    }

    // Evaluate based on field type
    switch (condition.fieldType) {
        case 'text':
            return evaluateTextFilter(
                String(fieldValue),
                condition.operator as TextOperator,
                String(condition.value),
            );

        case 'number':
            return evaluateNumberFilter(
                Number(fieldValue),
                condition.operator as NumberOperator,
                Number(condition.value),
            );

        case 'date':
            return evaluateDateRangeFilter(
                String(fieldValue),
                condition.value as DateRangeValue,
            );

        case 'amount':
            return evaluateAmountRangeFilter(
                Number(fieldValue),
                condition.value as AmountRangeValue,
            );

        case 'single_select':
            return evaluateSingleSelectFilter(
                fieldValue as string | number | boolean,
                condition.operator as 'is' | 'isNot',
                condition.value as string | number | boolean,
            );

        case 'multi_select':
            return evaluateMultiSelectFilter(
                fieldValue as string[],
                condition.operator as 'in' | 'notIn',
                condition.value as string[],
            );

        case 'boolean':
            return evaluateBooleanFilter(
                fieldValue as boolean,
                condition.value as boolean,
            );

        default:
            return true;
    }
};

/**
 * Apply all filter conditions to employee data
 * Uses AND logic between filters (all conditions must match)
 */
export const applyFilters = (
    data: Employee[],
    filters: FilterCondition[],
): Employee[] => {
    // If no filters, return all data
    if (filters.length === 0) {
        return data;
    }

    // Filter data where all conditions are met
    return data.filter((employee) => {
        return filters.every((condition) =>
            evaluateCondition(employee, condition),
        );
    });
};
