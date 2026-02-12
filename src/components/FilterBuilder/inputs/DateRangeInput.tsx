/**
 * Date range input component for date-based filters
 */
import React from 'react';
import { Box, TextField, Typography } from '@mui/material';
import type { DateRangeValue } from '../../../types/filter.types';

interface DateRangeInputProps {
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
    error?: string;
}

export const DateRangeInput: React.FC<DateRangeInputProps> = ({
    value,
    onChange,
    error,
}) => {
    const handleFromChange = (from: string) => {
        onChange({ ...value, from });
    };

    const handleToChange = (to: string) => {
        onChange({ ...value, to });
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                    size='small'
                    type='date'
                    label='From'
                    value={value?.from || ''}
                    onChange={(e) => handleFromChange(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={{ flex: 1 }}
                />
                <Typography variant='body2' color='text.secondary'>
                    to
                </Typography>
                <TextField
                    size='small'
                    type='date'
                    label='To'
                    value={value?.to || ''}
                    onChange={(e) => handleToChange(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={{ flex: 1 }}
                />
            </Box>
            {error && (
                <Typography
                    variant='caption'
                    color='error'
                    sx={{ mt: 0.5, display: 'block' }}
                >
                    {error}
                </Typography>
            )}
        </Box>
    );
};
