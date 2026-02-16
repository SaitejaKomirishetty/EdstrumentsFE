/**
 * Field selector component for choosing which field to filter
 */
import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import type { FieldConfig } from '../../types/filter.types';

interface FieldSelectorProps {
    value: string;
    onChange: (field: string, fieldType: FieldConfig) => void;
    fields: FieldConfig[];
}

export const FieldSelector: React.FC<FieldSelectorProps> = ({
    value,
    onChange,
    fields,
}) => {
    const handleChange = (fieldName: string) => {
        const selectedField = fields.find((f) => f.name === fieldName);
        if (selectedField) {
            onChange(fieldName, selectedField);
        }
    };

    return (
        <FormControl fullWidth size='small' sx={{ minWidth: 120 }}>
            <InputLabel>Field</InputLabel>
            <Select
                value={value || ''}
                onChange={(e) => handleChange(e.target.value)}
                label='Field'
            >
                <MenuItem value=''>
                    <em>Select a field...</em>
                </MenuItem>
                {fields.map((field) => (
                    <MenuItem key={field.name} value={field.name}>
                        {field.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};
