/**
 * Operator selector component for choosing filter operator
 */
import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import type { Operator } from '../../types/filter.types';
import { getOperatorLabel } from '../../utils/operators';

interface OperatorSelectorProps {
    value: Operator | '';
    onChange: (operator: Operator) => void;
    operators: Operator[];
    disabled?: boolean;
}

export const OperatorSelector: React.FC<OperatorSelectorProps> = ({
    value,
    onChange,
    operators,
    disabled = false,
}) => {
    return (
        <FormControl
            fullWidth
            size='small'
            disabled={disabled}
            sx={{ minWidth: 120 }}
        >
            <InputLabel>Operator</InputLabel>
            <Select
                value={value || ''}
                onChange={(e) => onChange(e.target.value as Operator)}
                label='Operator'
            >
                <MenuItem value=''>
                    <em>Select operator...</em>
                </MenuItem>
                {operators.map((operator) => (
                    <MenuItem key={operator} value={operator}>
                        {getOperatorLabel(operator)}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};
