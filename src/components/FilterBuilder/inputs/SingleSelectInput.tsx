/**
 * Single select input component for dropdown filters
 */
import React from 'react';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormHelperText,
} from '@mui/material';
import type { FieldOption } from '../../../types/filter.types';

interface SingleSelectInputProps {
    value: string | number | boolean;
    onChange: (value: string | number | boolean) => void;
    options: FieldOption[];
    error?: string;
    label?: string;
}

export const SingleSelectInput: React.FC<SingleSelectInputProps> = ({
    value,
    onChange,
    options,
    error,
    label = 'Value',
}) => {
    return (
        <FormControl fullWidth size='small' error={!!error}>
            <InputLabel>{label}</InputLabel>
            <Select
                value={value ?? ''}
                onChange={(e) =>
                    onChange(e.target.value as string | number | boolean)
                }
                label={label}
            >
                {options.map((option) => (
                    <MenuItem
                        key={String(option.value)}
                        value={option.value as any}
                    >
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
            {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
    );
};
