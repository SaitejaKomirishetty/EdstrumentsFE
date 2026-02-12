/**
 * Number input component for numeric filters
 */
import React from 'react';
import { TextField } from '@mui/material';

interface NumberInputProps {
    value: number | string;
    onChange: (value: number) => void;
    error?: string;
    label?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
    value,
    onChange,
    error,
    label = 'Value',
}) => {
    return (
        <TextField
            fullWidth
            size='small'
            type='number'
            label={label}
            value={value ?? ''}
            onChange={(e) => onChange(Number(e.target.value))}
            error={!!error}
            helperText={error}
            placeholder='Enter number...'
        />
    );
};
