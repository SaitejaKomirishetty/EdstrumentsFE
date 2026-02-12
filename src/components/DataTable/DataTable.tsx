/**
 * Data table component displaying employee records
 */
import React, { useState, useMemo } from 'react';
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableSortLabel,
    Chip,
    Box,
    Typography,
} from '@mui/material';
import { CheckCircle, XCircle } from 'lucide-react';
import type { Employee } from '../../types/data.types';

interface DataTableProps {
    data: Employee[];
    totalCount: number;
}

type SortDirection = 'asc' | 'desc';
type SortableColumn = keyof Employee | 'address.city' | 'address.state';

export const DataTable: React.FC<DataTableProps> = ({ data, totalCount }) => {
    const [sortColumn, setSortColumn] = useState<SortableColumn>('id');
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

    const handleSort = (column: SortableColumn) => {
        if (sortColumn === column) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const sortedData = useMemo(() => {
        const sorted = [...data].sort((a, b) => {
            let aValue: any;
            let bValue: any;

            if (sortColumn === 'address.city') {
                aValue = a.address.city;
                bValue = b.address.city;
            } else if (sortColumn === 'address.state') {
                aValue = a.address.state;
                bValue = b.address.state;
            } else {
                aValue = a[sortColumn as keyof Employee];
                bValue = b[sortColumn as keyof Employee];
            }

            // Handle different data types
            if (typeof aValue === 'string' && typeof bValue === 'string') {
                return sortDirection === 'asc'
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            }

            if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });

        return sorted;
    }, [data, sortColumn, sortDirection]);

    const formatCurrency = (amount: number): string => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const TableHeaderCell: React.FC<{
        column: SortableColumn;
        label: string;
    }> = ({ column, label }) => (
        <TableCell>
            <TableSortLabel
                active={sortColumn === column}
                direction={sortColumn === column ? sortDirection : 'asc'}
                onClick={() => handleSort(column)}
            >
                <strong>{label}</strong>
            </TableSortLabel>
        </TableCell>
    );

    if (data.length === 0) {
        return (
            <Paper elevation={2} sx={{ p: 4 }}>
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Typography variant='h6' color='text.secondary'>
                        No results found
                    </Typography>
                    <Typography
                        variant='body2'
                        color='text.secondary'
                        sx={{ mt: 1 }}
                    >
                        Try adjusting your filters to see more results
                    </Typography>
                </Box>
            </Paper>
        );
    }

    return (
        <Paper elevation={2}>
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant='body1'>
                    Showing <strong>{data.length}</strong> of{' '}
                    <strong>{totalCount}</strong> records
                </Typography>
            </Box>

            <TableContainer sx={{ maxHeight: 600 }}>
                <Table stickyHeader size='small'>
                    <TableHead>
                        <TableRow>
                            <TableHeaderCell column='id' label='ID' />
                            <TableHeaderCell column='name' label='Name' />
                            <TableHeaderCell column='email' label='Email' />
                            <TableHeaderCell
                                column='department'
                                label='Department'
                            />
                            <TableHeaderCell column='role' label='Role' />
                            <TableHeaderCell column='salary' label='Salary' />
                            <TableHeaderCell
                                column='joinDate'
                                label='Join Date'
                            />
                            <TableHeaderCell column='isActive' label='Status' />
                            <TableCell>
                                <strong>Skills</strong>
                            </TableCell>
                            <TableHeaderCell
                                column='address.city'
                                label='City'
                            />
                            <TableHeaderCell
                                column='address.state'
                                label='State'
                            />
                            <TableHeaderCell
                                column='projects'
                                label='Projects'
                            />
                            <TableHeaderCell
                                column='performanceRating'
                                label='Rating'
                            />
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sortedData.map((employee) => (
                            <TableRow key={employee.id} hover>
                                <TableCell>{employee.id}</TableCell>
                                <TableCell>{employee.name}</TableCell>
                                <TableCell>{employee.email}</TableCell>
                                <TableCell>{employee.department}</TableCell>
                                <TableCell>{employee.role}</TableCell>
                                <TableCell>
                                    {formatCurrency(employee.salary)}
                                </TableCell>
                                <TableCell>
                                    {formatDate(employee.joinDate)}
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        icon={
                                            employee.isActive ? (
                                                <CheckCircle size={16} />
                                            ) : (
                                                <XCircle size={16} />
                                            )
                                        }
                                        label={
                                            employee.isActive
                                                ? 'Active'
                                                : 'Inactive'
                                        }
                                        color={
                                            employee.isActive
                                                ? 'success'
                                                : 'default'
                                        }
                                        size='small'
                                    />
                                </TableCell>
                                <TableCell>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            gap: 0.5,
                                            flexWrap: 'wrap',
                                            maxWidth: 200,
                                        }}
                                    >
                                        {employee.skills
                                            .slice(0, 3)
                                            .map((skill) => (
                                                <Chip
                                                    key={skill}
                                                    label={skill}
                                                    size='small'
                                                    variant='outlined'
                                                />
                                            ))}
                                        {employee.skills.length > 3 && (
                                            <Chip
                                                label={`+${employee.skills.length - 3}`}
                                                size='small'
                                            />
                                        )}
                                    </Box>
                                </TableCell>
                                <TableCell>{employee.address.city}</TableCell>
                                <TableCell>{employee.address.state}</TableCell>
                                <TableCell align='center'>
                                    {employee.projects}
                                </TableCell>
                                <TableCell align='center'>
                                    {employee.performanceRating.toFixed(1)}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};
