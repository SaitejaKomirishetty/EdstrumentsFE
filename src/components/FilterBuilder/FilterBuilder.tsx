/**
 * Main filter builder component managing multiple filter conditions
 */
import React, { useState } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import { Plus, Filter, Trash } from 'lucide-react';
import type {
    FilterCondition as FilterConditionType,
    FieldConfig,
} from '../../types/filter.types';
import { FilterCondition } from './FilterCondition';

interface FilterBuilderProps {
    fields: FieldConfig[];
    onFiltersApply: (filters: FilterConditionType[]) => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({
    fields,
    onFiltersApply,
}) => {
    const [conditions, setConditions] = useState<FilterConditionType[]>([]);

    const createNewCondition = (): FilterConditionType => ({
        id: `filter-${Date.now()}-${Math.random()}`,
        field: '',
        fieldType: 'text' as any,
        operator: '' as any,
        value: null,
    });

    const handleAddFilter = () => {
        setConditions([...conditions, createNewCondition()]);
    };

    const handleRemoveFilter = (id: string) => {
        setConditions(conditions.filter((c) => c.id !== id));
    };

    const handleConditionChange = (
        id: string,
        updatedCondition: FilterConditionType,
    ) => {
        setConditions(
            conditions.map((c) => (c.id === id ? updatedCondition : c)),
        );
    };

    const handleClearAll = () => {
        setConditions([]);
        onFiltersApply([]);
    };

    const handleApplyFilters = () => {
        // Only apply filters that have all required fields filled
        const validFilters = conditions.filter(
            (c) =>
                c.field &&
                c.operator &&
                c.value !== null &&
                c.value !== undefined &&
                c.value !== '',
        );
        onFiltersApply(validFilters);
    };

    return (
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 3,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Filter size={24} />
                    <Typography variant='h6'>Filters</Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant='outlined'
                        startIcon={<Plus size={18} />}
                        onClick={handleAddFilter}
                        size='small'
                    >
                        Add Filter
                    </Button>

                    {conditions.length > 0 && (
                        <>
                            <Button
                                variant='outlined'
                                color='error'
                                startIcon={<Trash size={18} />}
                                onClick={handleClearAll}
                                size='small'
                            >
                                Clear All
                            </Button>

                            <Button
                                variant='contained'
                                onClick={handleApplyFilters}
                                size='small'
                            >
                                Apply Filters
                            </Button>
                        </>
                    )}
                </Box>
            </Box>

            {conditions.length === 0 ? (
                <Box
                    sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}
                >
                    <Typography variant='body1'>
                        No filters applied. Click "Add Filter" to get started.
                    </Typography>
                </Box>
            ) : (
                <Box>
                    {conditions.map((condition) => (
                        <FilterCondition
                            key={condition.id}
                            condition={condition}
                            fields={fields}
                            onChange={(updated) =>
                                handleConditionChange(condition.id, updated)
                            }
                            onRemove={() => handleRemoveFilter(condition.id)}
                        />
                    ))}
                </Box>
            )}
        </Paper>
    );
};
