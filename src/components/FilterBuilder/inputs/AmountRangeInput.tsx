/**
 * Amount range input component for currency/amount filters
 */
import React from 'react';
import { Box, TextField, Typography } from '@mui/material';
import type { AmountRangeValue } from '../../../types/filter.types';

interface AmountRangeInputProps {
    value: AmountRangeValue;
    onChange: (value: AmountRangeValue) => void;
    error?: string;
}

export const AmountRangeInput: React.FC<AmountRangeInputProps> = ({
    value,
    onChange,
    error,
}) => {
    const handleMinChange = (min: number) => {
        onChange({ ...value, min });
    };

    const handleMaxChange = (max: number) => {
        onChange({ ...value, max });
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                    size='small'
                    type='number'
                    label='Min'
                    value={value?.min ?? ''}
                    onChange={(e) => handleMinChange(Number(e.target.value))}
                    InputProps={{
                        startAdornment: (
                            <Typography sx={{ mr: 0.5 }}>$</Typography>
                        ),
                    }}
                    sx={{ flex: 1 }}
                />
                <Typography variant='body2' color='text.secondary'>
                    to
                </Typography>
                <TextField
                    size='small'
                    type='number'
                    label='Max'
                    value={value?.max ?? ''}
                    onChange={(e) => handleMaxChange(Number(e.target.value))}
                    InputProps={{
                        startAdornment: (
                            <Typography sx={{ mr: 0.5 }}>$</Typography>
                        ),
                    }}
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
