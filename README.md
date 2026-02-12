# Dynamic Filter Component System

A powerful, type-safe, reusable filter builder for React data tables with TypeScript. This system provides an intuitive interface for filtering complex datasets with multiple data types and operators.

![Filter System Demo](https://img.shields.io/badge/TypeScript-100%25-blue) ![React](https://img.shields.io/badge/React-19.2-61dafb) ![Material%20UI](https://img.shields.io/badge/Material--UI-7.3-007FFF)

## ✨ Features

### 🎯 Core Functionality

- **Dynamic Filter Builder**: Add, remove, and configure multiple filter conditions
- **Multi-Type Support**: 7 different data types with appropriate operators
- **Type-Safe**: Full TypeScript support with strict type checking
- **Real-Time Filtering**: Instant table updates as filters are applied
- **Nested Object Support**: Filter on nested properties (e.g., `address.city`)
- **Array Filtering**: Support for multi-select fields with IN/NOT IN operations
- **Sortable Table**: Click column headers to sort data
- **Responsive UI**: Clean Material UI design that works on all screen sizes

### 📊 Supported Data Types & Operators

| Data Type         | Operators                                                  | Input Type                   |
| ----------------- | ---------------------------------------------------------- | ---------------------------- |
| **Text**          | Equals, Contains, Starts With, Ends With, Does Not Contain | Text input                   |
| **Number**        | Equals, Greater Than, Less Than, ≥, ≤                      | Number input                 |
| **Date**          | Between (date range)                                       | Date range picker            |
| **Amount**        | Between (min/max range)                                    | Currency inputs with $       |
| **Single Select** | Is, Is Not                                                 | Dropdown menu                |
| **Multi-Select**  | In, Not In                                                 | Multi-select with checkboxes |
| **Boolean**       | Is                                                         | Radio buttons (True/False)   |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Edstruments_FE

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── FilterBuilder/
│   │   ├── FilterBuilder.tsx       # Main filter container
│   │   ├── FilterCondition.tsx     # Individual filter row
│   │   ├── FieldSelector.tsx       # Field dropdown
│   │   ├── OperatorSelector.tsx    # Operator dropdown
│   │   └── inputs/
│   │       ├── TextInput.tsx
│   │       ├── NumberInput.tsx
│   │       ├── DateRangeInput.tsx
│   │       ├── AmountRangeInput.tsx
│   │       ├── SingleSelectInput.tsx
│   │       ├── MultiSelectInput.tsx
│   │       └── BooleanInput.tsx
│   └── DataTable/
│       └── DataTable.tsx           # Sortable data table
├── types/
│   ├── filter.types.ts             # Filter type definitions
│   └── data.types.ts               # Employee data types
├── utils/
│   ├── filterEngine.ts             # Core filtering algorithms
│   ├── operators.ts                # Operator configurations
│   └── validation.ts               # Input validation
├── data/
│   ├── mockData.ts                 # 60 sample employee records
│   └── fieldConfigs.ts             # Field configurations
└── App.tsx                         # Main application
```

## 🔧 Usage

### Basic Example

```tsx
import { FilterBuilder } from './components/FilterBuilder/FilterBuilder';
import { DataTable } from './components/DataTable/DataTable';
import { fieldConfigs } from './data/fieldConfigs';
import { applyFilters } from './utils/filterEngine';

function MyComponent() {
    const [data, setData] = useState(originalData);

    const handleFiltersApply = (filters) => {
        const filtered = applyFilters(originalData, filters);
        setData(filtered);
    };

    return (
        <>
            <FilterBuilder
                fields={fieldConfigs}
                onFiltersApply={handleFiltersApply}
            />
            <DataTable data={data} totalCount={originalData.length} />
        </>
    );
}
```

### Creating Custom Field Configurations

```tsx
import { FieldType, FieldConfig } from './types/filter.types';

const customFields: FieldConfig[] = [
    {
        name: 'username',
        label: 'Username',
        type: FieldType.TEXT,
        operators: ['equals', 'contains', 'startsWith'],
    },
    {
        name: 'age',
        label: 'Age',
        type: FieldType.NUMBER,
        operators: ['equals', 'greaterThan', 'lessThan'],
    },
    {
        name: 'status',
        label: 'Status',
        type: FieldType.SINGLE_SELECT,
        operators: ['is', 'isNot'],
        options: [
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' },
        ],
    },
];
```

## 🏗️ Architecture

### Component Hierarchy

```
App
├── FilterBuilder
│   └── FilterCondition[]
│       ├── FieldSelector
│       ├── OperatorSelector
│       └── [Dynamic Input Component]
└── DataTable
```

### State Management

- **Local State**: FilterBuilder manages filter conditions
- **Lift State Up**: Applied filters passed to parent via callback
- **Immutable Updates**: All state changes create new objects

### Filtering Engine

The `filterEngine.ts` implements efficient client-side filtering:

- **AND Logic**: All filters must match (can be modified for OR)
- **Type-Specific Evaluation**: Each data type has optimized comparison
- **Nested Access**: Dot notation support for nested objects
- **Case-Insensitive**: Text matching ignores case
- **Null Handling**: Gracefully handles missing/null values

## 🎨 Customization

### Styling

The application uses Material UI's theming system:

```tsx
const theme = createTheme({
    palette: {
        primary: { main: '#1976d2' },
        secondary: { main: '#dc004e' },
    },
});
```

### Adding New Field Types

1. Add type to `FieldType` enum in `filter.types.ts`
2. Define operators in type definitions
3. Create input component in `inputs/`
4. Add case to `FilterCondition.tsx` render switch
5. Implement evaluation in `filterEngine.ts`

## 📊 Sample Data

The application includes 60 mock employee records with:

- Diverse departments and roles
- Salary range: $45,000 - $150,000
- Join dates: 2019 - 2024
- 3-6 skills per employee
- 10 different cities across US
- Performance ratings: 2.5 - 5.0

## 🧪 Testing

### TypeScript Type Checking

```bash
npm run build
# or
npx tsc --noEmit
```

### Manual Testing Checklist

- [ ] Add multiple filters
- [ ] Test each operator type
- [ ] Verify text filtering (case-insensitive)
- [ ] Test number comparisons
- [ ] Test date ranges
- [ ] Test amount ranges
- [ ] Test single/multi-select
- [ ] Test boolean filters
- [ ] Verify nested object filtering
- [ ] Test array filtering (skills)
- [ ] Remove individual filters
- [ ] Clear all filters
- [ ] Sort table columns
- [ ] Verify record counts

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

## 🎯 Technical Highlights

### TypeScript Excellence

- Strict mode enabled
- Comprehensive type definitions
- No `any` types in production code
- Discriminated unions for type safety

### Performance

- Memoized sorting in DataTable
- Efficient array operations
- Minimal re-renders with proper React patterns
- Optimized for 50+ records

### Code Quality

- Modular component architecture
- Clear separation of concerns
- Reusable utilities
- Comprehensive inline documentation

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue in the repository.

---

Built with ❤️ using React, TypeScript, and Material UI
