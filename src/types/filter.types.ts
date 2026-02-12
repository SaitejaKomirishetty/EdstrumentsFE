/**
 * Core type definitions for the dynamic filter system
 */

// Field type enumeration
export enum FieldType {
    TEXT = 'text',
    NUMBER = 'number',
    DATE = 'date',
    AMOUNT = 'amount',
    SINGLE_SELECT = 'single_select',
    MULTI_SELECT = 'multi_select',
    BOOLEAN = 'boolean',
}

// Operator types for each field type
export type TextOperator =
    | 'equals'
    | 'contains'
    | 'startsWith'
    | 'endsWith'
    | 'notContains';
export type NumberOperator =
    | 'equals'
    | 'greaterThan'
    | 'lessThan'
    | 'greaterThanOrEqual'
    | 'lessThanOrEqual';
export type DateOperator = 'between';
export type AmountOperator = 'between';
export type SingleSelectOperator = 'is' | 'isNot';
export type MultiSelectOperator = 'in' | 'notIn';
export type BooleanOperator = 'is';

// Union of all operator types
export type Operator =
    | TextOperator
    | NumberOperator
    | DateOperator
    | AmountOperator
    | SingleSelectOperator
    | MultiSelectOperator
    | BooleanOperator;

// Value types for different operators
export interface DateRangeValue {
    from: string;
    to: string;
}

export interface AmountRangeValue {
    min: number;
    max: number;
}

// Filter condition interface
export interface FilterCondition {
    id: string;
    field: string;
    fieldType: FieldType;
    operator: Operator;
    value:
        | string
        | number
        | boolean
        | string[]
        | DateRangeValue
        | AmountRangeValue
        | null;
}

// Field configuration with options
export interface FieldOption {
    label: string;
    value: string | number | boolean;
}

export interface FieldConfig {
    name: string;
    label: string;
    type: FieldType;
    operators: Operator[];
    options?: FieldOption[]; // For select fields
    path?: string; // For nested objects (e.g., 'address.city')
}

// Operator display configuration
export interface OperatorConfig {
    value: Operator;
    label: string;
}
