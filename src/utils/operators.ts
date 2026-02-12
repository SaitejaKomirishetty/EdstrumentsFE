/**
 * Operator configuration for displaying human-readable labels
 */
import type { OperatorConfig } from '../types/filter.types';

export const operatorLabels: Record<string, string> = {
    // Text operators
    equals: 'Equals',
    contains: 'Contains',
    startsWith: 'Starts With',
    endsWith: 'Ends With',
    notContains: 'Does Not Contain',

    // Number operators
    greaterThan: 'Greater Than',
    lessThan: 'Less Than',
    greaterThanOrEqual: 'Greater Than or Equal',
    lessThanOrEqual: 'Less Than or Equal',

    // Range operators
    between: 'Between',

    // Select operators
    is: 'Is',
    isNot: 'Is Not',
    in: 'In',
    notIn: 'Not In',
};

export const getOperatorLabel = (operator: string): string => {
    return operatorLabels[operator] || operator;
};

export const getOperatorConfigs = (operators: string[]): OperatorConfig[] => {
    return operators.map((op) => ({
        value: op as any,
        label: getOperatorLabel(op),
    }));
};
