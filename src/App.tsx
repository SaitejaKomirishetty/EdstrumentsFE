/**
 * Main application component integrating FilterBuilder and DataTable
 */
import React, { useState } from 'react';
import {
    Container,
    Typography,
    Box,
    CssBaseline,
    ThemeProvider,
    createTheme,
} from '@mui/material';
import { FilterBuilder } from './components/FilterBuilder/FilterBuilder';
import { DataTable } from './components/DataTable/DataTable';
import { mockEmployees } from './data/mockData';
import { fieldConfigs } from './data/fieldConfigs';
import { applyFilters } from './utils/filterEngine';
import type { FilterCondition } from './types/filter.types';

// Create Material UI theme
const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
    },
});

function App() {
    const [filteredData, setFilteredData] = useState(mockEmployees);

    const handleFiltersApply = (filters: FilterCondition[]) => {
        const result = applyFilters(mockEmployees, filters);
        setFilteredData(result);
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Container maxWidth='xl' sx={{ py: 4 }}>
                <Box sx={{ mb: 4, textAlign: 'center' }}>
                    <Typography variant='h3' component='h1' gutterBottom>
                        Dynamic Filter System
                    </Typography>
                    <Typography variant='body1' color='text.secondary'>
                        A powerful, type-safe filter builder for data tables
                    </Typography>
                </Box>

                <FilterBuilder
                    fields={fieldConfigs}
                    onFiltersApply={handleFiltersApply}
                />

                <DataTable
                    data={filteredData}
                    totalCount={mockEmployees.length}
                />
            </Container>
        </ThemeProvider>
    );
}

export default App;
