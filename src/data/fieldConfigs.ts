/**
 * Field configuration defining filterable fields and their operators
 */
import { FieldType, type FieldConfig } from '../types/filter.types';

// Get unique values from mock data for select fields
// In a real app, this would come from API or be dynamically generated
const departments = [
    'Engineering',
    'Sales',
    'Marketing',
    'HR',
    'Finance',
    'Operations',
];
const cities = [
    'San Francisco',
    'New York',
    'Austin',
    'Seattle',
    'Boston',
    'Chicago',
    'Los Angeles',
    'Denver',
    'Atlanta',
    'Portland',
];
const states = ['CA', 'NY', 'TX', 'WA', 'MA', 'IL', 'CO', 'GA', 'OR'];
const countries = [
    'USA',
    'India',
    'UK',
    'Canada',
    'Australia',
    'Germany',
    'France',
    'Japan',
    'China',
    'Brazil',
];
const skills = [
    'React',
    'TypeScript',
    'Node.js',
    'GraphQL',
    'Python',
    'Java',
    'AWS',
    'Docker',
    'Kubernetes',
    'MongoDB',
    'PostgreSQL',
    'Redis',
    'Vue.js',
    'Angular',
    'Express',
    'Django',
    'Spring Boot',
    'Git',
    'CI/CD',
    'Testing',
];

export const fieldConfigs: FieldConfig[] = [
    {
        name: 'name',
        label: 'Name',
        type: FieldType.TEXT,
        operators: [
            'equals',
            'contains',
            'startsWith',
            'endsWith',
            'notContains',
        ],
    },
    {
        name: 'email',
        label: 'Email',
        type: FieldType.TEXT,
        operators: [
            'equals',
            'contains',
            'startsWith',
            'endsWith',
            'notContains',
        ],
    },
    {
        name: 'department',
        label: 'Department',
        type: FieldType.SINGLE_SELECT,
        operators: ['is', 'isNot'],
        options: departments.map((dept) => ({ label: dept, value: dept })),
    },
    {
        name: 'role',
        label: 'Role',
        type: FieldType.TEXT,
        operators: [
            'equals',
            'contains',
            'startsWith',
            'endsWith',
            'notContains',
        ],
    },
    {
        name: 'salary',
        label: 'Salary',
        type: FieldType.AMOUNT,
        operators: ['between'],
    },
    {
        name: 'joinDate',
        label: 'Join Date',
        type: FieldType.DATE,
        operators: ['between'],
    },
    {
        name: 'isActive',
        label: 'Active Status',
        type: FieldType.BOOLEAN,
        operators: ['is'],
        options: [
            { label: 'Active', value: true },
            { label: 'Inactive', value: false },
        ],
    },
    {
        name: 'skills',
        label: 'Skills',
        type: FieldType.MULTI_SELECT,
        operators: ['in', 'notIn'],
        options: skills.map((skill) => ({ label: skill, value: skill })),
    },
    {
        name: 'address.city',
        label: 'City',
        type: FieldType.SINGLE_SELECT,
        operators: ['is', 'isNot'],
        options: cities.map((city) => ({ label: city, value: city })),
        path: 'address.city',
    },
    {
        name: 'address.state',
        label: 'State',
        type: FieldType.SINGLE_SELECT,
        operators: ['is', 'isNot'],
        options: states.map((state) => ({ label: state, value: state })),
        path: 'address.state',
    },
    {
        name: 'address.country',
        label: 'Country',
        type: FieldType.SINGLE_SELECT,
        operators: ['is', 'isNot'],
        options: countries.map((country) => ({
            label: country,
            value: country,
        })),
        path: 'address.country',
    },
    {
        name: 'projects',
        label: 'Projects',
        type: FieldType.NUMBER,
        operators: [
            'equals',
            'greaterThan',
            'lessThan',
            'greaterThanOrEqual',
            'lessThanOrEqual',
        ],
    },
    {
        name: 'performanceRating',
        label: 'Performance Rating',
        type: FieldType.NUMBER,
        operators: [
            'equals',
            'greaterThan',
            'lessThan',
            'greaterThanOrEqual',
            'lessThanOrEqual',
        ],
    },
];
