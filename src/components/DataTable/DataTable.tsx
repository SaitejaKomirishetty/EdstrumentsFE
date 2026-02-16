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
type SortableColumn =
    | keyof Employee
    | 'address.city'
    | 'address.state'
    | 'address.country';

// TableHeaderCell component defined outside to prevent recreation on every render
interface TableHeaderCellProps {
    column: SortableColumn;
    label: string;
    sortColumn: SortableColumn;
    sortDirection: SortDirection;
    onSort: (column: SortableColumn) => void;
}

const TableHeaderCell: React.FC<TableHeaderCellProps> = ({
    column,
    label,
    sortColumn,
    sortDirection,
    onSort,
}) => (
    <TableCell>
        <TableSortLabel
            active={sortColumn === column}
            direction={sortColumn === column ? sortDirection : 'asc'}
            onClick={() => onSort(column)}
        >
            <strong>{label}</strong>
        </TableSortLabel>
    </TableCell>
);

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
            let aValue: string | number | boolean | string[];
            let bValue: string | number | boolean | string[];

            if (sortColumn === 'address.city') {
                aValue = a.address.city;
                bValue = b.address.city;
            } else if (sortColumn === 'address.state') {
                aValue = a.address.state;
                bValue = b.address.state;
            } else if (sortColumn === 'address.country') {
                aValue = a.address.country;
                bValue = b.address.country;
            } else {
                aValue = a[sortColumn as Exclude<keyof Employee, 'address'>];
                bValue = b[sortColumn as Exclude<keyof Employee, 'address'>];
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
        <Paper
            elevation={2}
            sx={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}
        >
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant='body1'>
                    Showing <strong>{data.length}</strong> of{' '}
                    <strong>{totalCount}</strong> records
                </Typography>
            </Box>

            <TableContainer
                sx={{ maxHeight: 600, width: '100%', overflowX: 'auto' }}
            >
                <Table stickyHeader size='small' width={'100%'}>
                    <TableHead>
                        <TableRow>
                            <TableHeaderCell
                                column='id'
                                label='ID'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='name'
                                label='Name'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='email'
                                label='Email'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='department'
                                label='Department'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='role'
                                label='Role'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='salary'
                                label='Salary'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='joinDate'
                                label='Join Date'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='isActive'
                                label='Status'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableCell>
                                <strong>Skills</strong>
                            </TableCell>
                            <TableHeaderCell
                                column='address.city'
                                label='City'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='address.state'
                                label='State'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='address.country'
                                label='Country'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='projects'
                                label='Projects'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
                            />
                            <TableHeaderCell
                                column='performanceRating'
                                label='Rating'
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSort={handleSort}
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
                                <TableCell>
                                    {employee.address.country}
                                </TableCell>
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
