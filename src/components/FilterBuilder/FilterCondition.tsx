/**
 * Filter condition component representing a single filter row
 */
import React, { useEffect, useState } from 'react';
import { Paper, Box, IconButton, Grid } from '@mui/material';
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
    const [selectedFieldConfig, setSelectedFieldConfig] =
        useState<FieldConfig | null>(null);

    // Update field config when condition field changes
    useEffect(() => {
        if (condition.field) {
            const config = fields.find((f) => f.name === condition.field);
            setSelectedFieldConfig(config || null);
        }
    }, [condition.field, fields]);

    const handleFieldChange = (field: string, fieldConfig: FieldConfig) => {
        setSelectedFieldConfig(fieldConfig);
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

    const handleValueChange = (value: any) => {
        onChange({
            ...condition,
            value,
        });
    };

    const getDefaultValue = (fieldType: FieldType): any => {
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
        <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
            <Grid container spacing={2} alignItems='flex-start'>
                <Grid item xs={12} sm={3}>
                    <FieldSelector
                        value={condition.field}
                        onChange={handleFieldChange}
                        fields={fields}
                    />
                </Grid>

                <Grid item xs={12} sm={3}>
                    <OperatorSelector
                        value={condition.operator as Operator}
                        onChange={handleOperatorChange}
                        operators={selectedFieldConfig?.operators || []}
                        disabled={!condition.field}
                    />
                </Grid>

                <Grid item xs={12} sm={5}>
                    {renderValueInput()}
                </Grid>

                <Grid
                    item
                    xs={12}
                    sm={1}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <IconButton
                        onClick={onRemove}
                        size='small'
                        color='error'
                        aria-label='Remove filter'
                    >
                        <Trash2 size={18} />
                    </IconButton>
                </Grid>
            </Grid>
        </Paper>
    );
};
