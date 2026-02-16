/**
 * Generate realistic mock employee data for testing the filter system
 */
import type { Employee } from '../types/data.types';

const departments = [
    'Engineering',
    'Sales',
    'Marketing',
    'HR',
    'Finance',
    'Operations',
];
const roles = [
    'Senior Developer',
    'Junior Developer',
    'Tech Lead',
    'Product Manager',
    'Sales Manager',
    'Account Executive',
    'Marketing Specialist',
    'Content Writer',
    'HR Manager',
    'Recruiter',
    'Financial Analyst',
    'Accountant',
    'Operations Manager',
    'Project Manager',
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
const countries = ['USA', 'India', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'China', 'Brazil'];

const firstNames = [
    'John',
    'Jane',
    'Michael',
    'Sarah',
    'David',
    'Emily',
    'Robert',
    'Lisa',
    'James',
    'Jennifer',
    'William',
    'Mary',
    'Richard',
    'Patricia',
    'Thomas',
    'Linda',
    'Charles',
    'Barbara',
    'Daniel',
    'Elizabeth',
    'Matthew',
    'Susan',
    'Christopher',
    'Jessica',
    'Andrew',
    'Karen',
    'Joshua',
    'Nancy',
    'Kevin',
    'Betty',
    'Brian',
    'Helen',
    'George',
    'Sandra',
    'Edward',
    'Donna',
    'Ronald',
    'Carol',
    'Timothy',
    'Ruth',
    'Jason',
    'Sharon',
    'Jeffrey',
    'Michelle',
    'Ryan',
    'Laura',
    'Jacob',
    'Sarah',
    'Gary',
    'Kimberly',
];

const lastNames = [
    'Smith',
    'Johnson',
    'Williams',
    'Brown',
    'Jones',
    'Garcia',
    'Miller',
    'Davis',
    'Rodriguez',
    'Martinez',
    'Hernandez',
    'Lopez',
    'Gonzalez',
    'Wilson',
    'Anderson',
    'Thomas',
    'Taylor',
    'Moore',
    'Jackson',
    'Martin',
    'Lee',
    'Perez',
    'Thompson',
    'White',
    'Harris',
    'Sanchez',
    'Clark',
    'Ramirez',
    'Lewis',
    'Robinson',
    'Walker',
    'Young',
    'Allen',
    'King',
];

// Helper function to get random item from array
const randomItem = <T>(arr: T[]): T =>
    arr[Math.floor(Math.random() * arr.length)];

// Helper function to get random number in range
const randomRange = (min: number, max: number): number =>
    Math.floor(Math.random() * (max - min + 1)) + min;

// Helper function to get random date between two dates
const randomDate = (start: Date, end: Date): string => {
    const date = new Date(
        start.getTime() + Math.random() * (end.getTime() - start.getTime()),
    );
    return date.toISOString().split('T')[0];
};

// Helper function to get random skills
const randomSkills = (): string[] => {
    const count = randomRange(3, 6);
    const selected = new Set<string>();
    while (selected.size < count) {
        selected.add(randomItem(skills));
    }
    return Array.from(selected);
};

// Generate mock employees
const generateMockEmployees = (count: number): Employee[] => {
    const employees: Employee[] = [];

    for (let i = 1; i <= count; i++) {
        const firstName = randomItem(firstNames);
        const lastName = randomItem(lastNames);
        const name = `${firstName} ${lastName}`;
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`;
        const department = randomItem(departments);
        const city = randomItem(cities);
        const state = randomItem(states);

        employees.push({
            id: i,
            name,
            email,
            department,
            role: randomItem(roles),
            salary: randomRange(45000, 150000),
            joinDate: randomDate(
                new Date('2019-01-01'),
                new Date('2024-12-31'),
            ),
            isActive: Math.random() > 0.15, // 85% active
            skills: randomSkills(),
            address: {
                city,
                state,
                country: randomItem(countries),
            },
            projects: randomRange(0, 10),
            lastReview: randomDate(
                new Date('2023-01-01'),
                new Date('2024-12-31'),
            ),
            performanceRating:
                Math.round((2.5 + Math.random() * 2.5) * 10) / 10, // 2.5 to 5.0
        });
    }

    return employees;
};

// Generate 60 employees
export const mockEmployees: Employee[] = generateMockEmployees(60);
