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

// Create minimalist Material UI theme
const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#0f172a', // Slate 900
            light: '#334155',
            dark: '#020617',
        },
        secondary: {
            main: '#64748b', // Slate 500
            light: '#94a3b8',
            dark: '#475569',
        },
        error: {
            main: '#ef4444',
            light: '#f87171',
            dark: '#dc2626',
        },
        background: {
            default: '#ffffff',
            paper: '#ffffff',
        },
        text: {
            primary: '#0f172a',
            secondary: '#64748b',
        },
        divider: '#e2e8f0',
    },
    typography: {
        fontFamily:
            '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        h3: {
            fontWeight: 600,
            letterSpacing: '-0.025em',
            color: '#0f172a',
        },
        h4: {
            fontWeight: 600,
            letterSpacing: '-0.025em',
        },
        h6: {
            fontWeight: 600,
            letterSpacing: '-0.01em',
        },
        button: {
            textTransform: 'none',
            fontWeight: 500,
            letterSpacing: '0.01em',
        },
    },
    shape: {
        borderRadius: 6,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                    padding: '8px 16px',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                },
                contained: {
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                        backgroundColor: '#334155',
                    },
                },
                outlined: {
                    borderColor: '#e2e8f0',
                    color: '#0f172a', // Slate 900 text for better contrast
                    '&:hover': {
                        backgroundColor: '#f8fafc',
                        borderColor: '#cbd5e1',
                    },
                },
            },
        },
        MuiPaper: {
            defaultProps: {
                elevation: 0,
            },
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    border: '1px solid #e2e8f0',
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                size: 'small',
                variant: 'outlined',
            },
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        backgroundColor: '#fff',
                        '& fieldset': {
                            borderColor: '#e2e8f0',
                        },
                        '&:hover fieldset': {
                            borderColor: '#cbd5e1',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#0f172a',
                            borderWidth: '1px',
                        },
                    },
                },
            },
        },
        MuiSelect: {
            defaultProps: {
                size: 'small',
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    fontWeight: 500,
                },
                filled: {
                    backgroundColor: '#f1f5f9',
                    color: '#475569',
                },
            },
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
            <Box
                sx={{
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                    py: 4,
                    width: '100%',
                    maxWidth: '100vw',
                    overflowX: 'hidden',
                }}
            >
                <Container maxWidth='xl' sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                    <Box sx={{ mb: 5, textAlign: 'left' }}>
                        <Typography
                            variant='h3'
                            component='h1'
                            gutterBottom
                            sx={{ fontWeight: 700, color: 'text.primary' }}
                        >
                            Employees
                        </Typography>
                        <Typography
                            variant='body1'
                            color='text.secondary'
                            sx={{ fontSize: '1.1rem' }}
                        >
                            Manage and filter employee records
                        </Typography>
                    </Box>

                    <FilterBuilder
                        fields={fieldConfigs}
                        onFiltersApply={handleFiltersApply}
                    />

                    <Box sx={{ mt: 4 }}>
                        <DataTable
                            data={filteredData}
                            totalCount={mockEmployees.length}
                        />
                    </Box>
                </Container>
            </Box>
        </ThemeProvider>
    );
}

export default App;
