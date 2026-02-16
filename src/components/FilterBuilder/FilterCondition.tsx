/**
 * Filter condition component representing a single filter row
 */
import React, { useMemo } from 'react';
import { Paper, IconButton, Box } from '@mui/material';
import { Trash2 } from 'lucide-react';
import type {
    FilterCondition as FilterConditionType,
    FieldConfig,
    Operator,
    FieldType,
    DateRangeValue,
    AmountRangeValue,
} from '../../types/filter.types';
import { FieldSelector } from './FieldSelector';
import { OperatorSelector } from './OperatorSelector';
import { TextInput } from './inputs/TextInput';
import { NumberInput } from './inputs/NumberInput';
import { DateRangeInput } from './inputs/DateRangeInput';
import { AmountRangeInput } from './inputs/AmountRangeInput';
import { SingleSelectInput } from './inputs/SingleSelectInput';
import { MultiSelectInput } from './inputs/MultiSelectInput';
import { BooleanInput } from './inputs/BooleanInput';

interface FilterConditionProps {
    condition: FilterConditionType;
    fields: FieldConfig[];
    onChange: (condition: FilterConditionType) => void;
    onRemove: () => void;
}

export const FilterCondition: React.FC<FilterConditionProps> = ({
    condition,
    fields,
    onChange,
    onRemove,
}) => {
    // Derive selectedFieldConfig from condition.field instead of storing in state
    const selectedFieldConfig = useMemo(
        () => fields.find((f) => f.name === condition.field) || null,
        [condition.field, fields],
    );

    const handleFieldChange = (field: string, fieldConfig: FieldConfig) => {
        onChange({
            ...condition,
            field,
            fieldType: fieldConfig.type,
            operator: fieldConfig.operators[0], // Set first operator as default
            value: getDefaultValue(fieldConfig.type),
        });
    };

    const handleOperatorChange = (operator: Operator) => {
        onChange({
            ...condition,
            operator,
        });
    };

    const handleValueChange = (
        value:
            | string
            | number
            | boolean
            | string[]
            | DateRangeValue
            | AmountRangeValue
            | null,
    ) => {
        onChange({
            ...condition,
            value,
        });
    };

    const getDefaultValue = (
        fieldType: FieldType,
    ):
        | string
        | number
        | boolean
        | string[]
        | DateRangeValue
        | AmountRangeValue => {
        switch (fieldType) {
            case 'text':
                return '';
            case 'number':
                return 0;
            case 'date':
                return { from: '', to: '' };
            case 'amount':
                return { min: 0, max: 0 };
            case 'multi_select':
                return [];
            case 'boolean':
                return true;
            default:
                return '';
        }
    };

    const renderValueInput = () => {
        if (!selectedFieldConfig) return null;

        switch (condition.fieldType) {
            case 'text':
                return (
                    <TextInput
                        value={condition.value as string}
                        onChange={handleValueChange}
                    />
                );

            case 'number':
                return (
                    <NumberInput
                        value={condition.value as number}
                        onChange={handleValueChange}
                    />
                );

            case 'date':
                return (
                    <DateRangeInput
                        value={
                            (condition.value as DateRangeValue) || {
                                from: '',
                                to: '',
                            }
                        }
                        onChange={handleValueChange}
                    />
                );

            case 'amount':
                return (
                    <AmountRangeInput
                        value={
                            (condition.value as AmountRangeValue) || {
                                min: 0,
                                max: 0,
                            }
                        }
                        onChange={handleValueChange}
                    />
                );

            case 'single_select':
                return (
                    <SingleSelectInput
                        value={condition.value as string | number | boolean}
                        onChange={handleValueChange}
                        options={selectedFieldConfig.options || []}
                    />
                );

            case 'multi_select':
                return (
                    <MultiSelectInput
                        value={(condition.value as string[]) || []}
                        onChange={handleValueChange}
                        options={selectedFieldConfig.options || []}
                    />
                );

            case 'boolean':
                return (
                    <BooleanInput
                        value={condition.value as boolean}
                        onChange={handleValueChange}
                        options={selectedFieldConfig.options}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                mb: 2,
                border: '1px solid #e2e8f0',
                borderRadius: 2,
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                    boxShadow:
                        '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                    borderColor: '#cbd5e1',
                },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: 2,
                    alignItems: { xs: 'stretch', md: 'flex-start' },
                    width: '100%',
                }}
            >
                <Box sx={{ width: { xs: '100%', md: '220px' }, flexShrink: 0 }}>
                    <FieldSelector
                        value={condition.field}
                        onChange={handleFieldChange}
                        fields={fields}
                    />
                </Box>

                <Box sx={{ width: { xs: '100%', md: '180px' }, flexShrink: 0 }}>
                    <OperatorSelector
                        value={condition.operator as Operator}
                        onChange={handleOperatorChange}
                        operators={selectedFieldConfig?.operators || []}
                        disabled={!condition.field}
                    />
                </Box>

                <Box sx={{ flex: 1, minWidth: { xs: '100%', md: '200px' } }}>
                    {renderValueInput()}
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        alignSelf: { xs: 'flex-end', md: 'flex-start' },
                        mt: { xs: 1, md: 0.5 },
                        width: { xs: 'auto', md: '40px' },
                    }}
                >
                    <IconButton
                        onClick={onRemove}
                        size='small'
                        sx={{
                            color: '#ef4444',
                            '&:hover': {
                                background: '#fef2f2',
                                transform: 'scale(1.1)',
                            },
                            transition: 'all 0.2s ease-in-out',
                        }}
                        aria-label='Remove filter'
                    >
                        <Trash2 size={18} />
                    </IconButton>
                </Box>
            </Box>
        </Paper>
    );
};
