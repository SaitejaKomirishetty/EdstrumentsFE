/**
 * Text input component for text-based filters
 */
import React from 'react';
import { TextField } from '@mui/material';

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    label?: string;
}

export const TextInput: React.FC<TextInputProps> = ({
    value,
    onChange,
    error,
    label = 'Value',
}) => {
    return (
        <TextField
            fullWidth
            size='small'
            label={label}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            error={!!error}
            helperText={error}
            placeholder='Enter value...'
        />
    );
};
