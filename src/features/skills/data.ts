export interface SkillItem {
    name: string;
    highlight?: boolean;
    iconUrl?: string;
    invertOnDark?: boolean;
    note?: string;
}

export interface SkillGroup {
    category: string;
    description: string;
    iconClass: string;
    skills: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
    {
        category: 'Backend Development',
        description: 'Server-side application logic, relational data handling, and web services.',
        iconClass: 'fa-solid fa-server',
        skills: [
            { name: 'PHP', highlight: true, iconUrl: 'https://api.iconify.design/skill-icons/php-light.svg' },
            { name: 'Laravel', highlight: true, iconUrl: 'https://api.iconify.design/logos/laravel.svg' },
            { name: 'Livewire', highlight: true, iconUrl: 'https://api.iconify.design/simple-icons/livewire.svg?color=%23fb70a9' },
            { name: 'Node.js', iconUrl: 'https://api.iconify.design/logos/nodejs-icon.svg' },
            { name: 'NPM', iconUrl: 'https://api.iconify.design/logos/npm-icon.svg' },
            { name: 'Composer', iconUrl: 'https://api.iconify.design/logos/composer.svg' },
        ],
    },
    {
        category: 'Frontend Development',
        description: 'Responsive, accessible user interfaces for desktop and mobile browsers.',
        iconClass: 'fa-solid fa-code',
        skills: [
            { name: 'HTML', iconUrl: 'https://api.iconify.design/logos/html-5.svg' },
            { name: 'CSS', iconUrl: 'https://api.iconify.design/logos/css-3.svg' },
            { name: 'JavaScript', iconUrl: 'https://api.iconify.design/logos/javascript.svg' },
            { name: 'Tailwind CSS', highlight: true, iconUrl: 'https://api.iconify.design/logos/tailwindcss-icon.svg' },
            { name: 'Alpine.js', highlight: true, iconUrl: 'https://api.iconify.design/simple-icons/alpinedotjs.svg?color=%238bc0d0' },
            { name: 'Bootstrap', iconUrl: 'https://api.iconify.design/logos/bootstrap.svg' },
            { name: 'Astro.js', iconUrl: 'https://api.iconify.design/logos/astro-icon.svg', invertOnDark: true },
        ],
    },
    {
        category: 'Databases & Data Modeling',
        description: 'Relational database design, migrations, and structured queries.',
        iconClass: 'fa-solid fa-database',
        skills: [{ name: 'MySQL', highlight: true, iconUrl: 'https://api.iconify.design/selfhst/mysql.svg' }, { name: 'PostgreSQL', highlight: true, iconUrl: 'https://api.iconify.design/logos/postgresql.svg' }, { name: 'SQL', highlight: true, iconUrl: 'https://api.iconify.design/vscode-icons/file-type-sql.svg' }, { name: 'Eloquent ORM' }, { name: 'Migration' }, { name: 'Seeding' }],
    },
    {
        category: 'Tools & Deployment',
        description: 'Version control, package management, and cloud hosting.',
        iconClass: 'fa-solid fa-terminal',
        skills: [
            { name: 'Git', highlight: true, iconUrl: 'https://api.iconify.design/logos/git-icon.svg' },
            { name: 'GitHub', highlight: true, iconUrl: 'https://api.iconify.design/logos/github-icon.svg', invertOnDark: true },
            { name: 'Docker', iconUrl: 'https://api.iconify.design/logos/docker-icon.svg' },
            { name: 'Render', iconUrl: 'https://api.iconify.design/simple-icons/render.svg?color=%23ffffff', invertOnDark: true },
            { name: 'GitHub Pages', iconUrl: 'https://api.iconify.design/selfhst/git-pages.svg' },
        ],
    },
    {
        category: 'Engineering Practices',
        description: 'Workflows and habits for reliable, maintainable software.',
        iconClass: 'fa-solid fa-shield-halved',
        skills: [{ name: 'PHPUnit', iconUrl: 'https://phpunit.de/img/phpunit.svg' }, { name: 'Pest', iconUrl: 'https://pestphp.com/www/favicon.svg' }, { name: 'CRUD' }, { name: 'RBAC' }, { name: 'Modular Code Organization' }, { name: 'Debugging' }],
    },
];

export const secondarySkills: SkillItem[] = [
    { name: 'TypeScript', note: 'Type-safe frontend development', iconUrl: 'https://api.iconify.design/logos/typescript-icon.svg' },
    { name: 'React.js', note: 'Component-based UI prototyping', iconUrl: 'https://api.iconify.design/material-icon-theme/react-ts.svg' },
    { name: 'C', note: 'Memory layout & CS fundamentals', iconUrl: 'https://api.iconify.design/vscode-icons/file-type-c.svg' },
    { name: 'C++', note: 'Memory layout & CS fundamentals', iconUrl: 'https://api.iconify.design/logos/c-plusplus.svg' },
    { name: 'Rust', note: 'Systems programming & desktop exploration', iconUrl: 'https://api.iconify.design/logos/rust.svg', invertOnDark: true },
    { name: 'Python', note: 'Scripting & automation', iconUrl: 'https://api.iconify.design/logos/python.svg' },
    { name: 'Playwright', note: 'End-to-end browser testing', iconUrl: 'https://api.iconify.design/logos/playwright.svg' },
    { name: 'Application Security', note: 'Secure auth & input validation' },
];
