/**
 * Boolean input component for true/false filters
 */
import React from 'react';
import {
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    FormHelperText,
} from '@mui/material';
import type { FieldOption } from '../../../types/filter.types';

interface BooleanInputProps {
    value: boolean;
    onChange: (value: boolean) => void;
    options?: FieldOption[];
    error?: string;
}

export const BooleanInput: React.FC<BooleanInputProps> = ({
    value,
    onChange,
    options,
    error,
}) => {
    // Default options if not provided
    const defaultOptions: FieldOption[] = [
        { label: 'True', value: true },
        { label: 'False', value: false },
    ];

    const displayOptions = options || defaultOptions;

    return (
        <FormControl component='fieldset' error={!!error} fullWidth>
            <FormLabel component='legend' sx={{ fontSize: '0.875rem' }}>
                Value
            </FormLabel>
            <RadioGroup
                row
                value={value === null || value === undefined ? '' : value}
                onChange={(e) => onChange(e.target.value === 'true')}
            >
                {displayOptions.map((option) => (
                    <FormControlLabel
                        key={String(option.value)}
                        value={option.value}
                        control={<Radio size='small' />}
                        label={option.label}
                    />
                ))}
            </RadioGroup>
            {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
    );
};
