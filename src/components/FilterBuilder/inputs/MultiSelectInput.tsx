/**
 * Multi-select input component for array filters
 */
import React from 'react';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Checkbox,
    ListItemText,
    FormHelperText,
    Chip,
    Box,
} from '@mui/material';
import type { FieldOption } from '../../../types/filter.types';

interface MultiSelectInputProps {
    value: string[];
    onChange: (value: string[]) => void;
    options: FieldOption[];
    error?: string;
    label?: string;
}

export const MultiSelectInput: React.FC<MultiSelectInputProps> = ({
    value,
    onChange,
    options,
    error,
    label = 'Values',
}) => {
    return (
        <FormControl fullWidth size='small' error={!!error}>
            <InputLabel>{label}</InputLabel>
            <Select
                multiple
                value={value || []}
                onChange={(e) => onChange(e.target.value as string[])}
                label={label}
                renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {(selected as string[]).map((val) => {
                            const option = options.find(
                                (opt) => String(opt.value) === val,
                            );
                            return (
                                <Chip
                                    key={val}
                                    label={option?.label || val}
                                    size='small'
                                />
                            );
                        })}
                    </Box>
                )}
            >
                {options.map((option) => (
                    <MenuItem
                        key={String(option.value)}
                        value={option.value as any}
                    >
                        <Checkbox
                            checked={
                                value?.includes(String(option.value)) || false
                            }
                        />
                        <ListItemText primary={option.label} />
                    </MenuItem>
                ))}
            </Select>
            {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
    );
};
