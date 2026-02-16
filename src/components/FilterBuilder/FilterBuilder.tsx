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
        <Paper
            elevation={0}
            sx={{
                p: 3,
                mb: 3,
                background: 'white',
                borderRadius: 3,
                boxShadow:
                    '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: { xs: 'wrap', sm: 'nowrap' },
                    gap: 2,
                    mb: 3,
                    pb: 2,
                    borderBottom: '2px solid',
                    borderImage: 'linear-gradient(90deg, #6366f1, #ec4899) 1',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                        sx={{
                            background: '#6366f1',
                            borderRadius: 2,
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Filter size={24} color='white' />
                    </Box>
                    <Typography
                        variant='h6'
                        sx={{ fontWeight: 700, color: '#1e293b' }}
                    >
                        Filters
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                    <Button
                        variant='outlined'
                        startIcon={<Plus size={18} />}
                        onClick={handleAddFilter}
                        size='small'
                        sx={{
                            borderWidth: 2,
                            '&:hover': {
                                borderWidth: 2,
                                transform: 'translateY(-1px)',
                            },
                        }}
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
                                sx={{
                                    borderWidth: 2,
                                    '&:hover': {
                                        borderWidth: 2,
                                        transform: 'translateY(-1px)',
                                    },
                                }}
                            >
                                Clear All
                            </Button>

                            <Button
                                variant='contained'
                                onClick={handleApplyFilters}
                                size='small'
                                sx={{
                                    background: '#6366f1',
                                    '&:hover': {
                                        background: '#4f46e5',
                                    },
                                }}
                            >
                                Apply Filters
                            </Button>
                        </>
                    )}
                </Box>
            </Box>

            {conditions.length === 0 ? (
                <Box
                    sx={{
                        textAlign: 'center',
                        py: 6,
                        px: 3,
                        background: '#f1f5f9',
                        borderRadius: 2,
                        border: '2px dashed #cbd5e1',
                    }}
                >
                    <Typography
                        variant='body1'
                        color='text.secondary'
                        sx={{ fontWeight: 500 }}
                    >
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
