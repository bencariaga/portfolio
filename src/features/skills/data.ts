export interface SkillItem {
    name: string;
    highlight?: boolean;
    iconUrl?: string;
    invertOnDark?: boolean;
    note?: string;
}

export interface TechStackItem {
    name: string;
    iconUrl: string;
    description: string;
    invertOnDark?: boolean;
}

export const techStackItems: TechStackItem[] = [
    { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/javascript/javascript-original.svg', description: 'A scripting language for interactive browser features and application logic.' },
    { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/typescript/typescript-original.svg', description: 'JavaScript with static types for safer, more maintainable applications.' },
    { name: 'PHP', iconUrl: 'https://api.iconify.design/skill-icons/php-dark.svg', description: 'A server-side language used for dynamic websites and backend applications.', invertOnDark: true },
    { name: 'Bootstrap', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/bootstrap/bootstrap-original.svg', description: 'A responsive component and grid framework for web interfaces.' },
    { name: 'MySQL', iconUrl: 'https://api.iconify.design/selfhst/mysql.svg', description: 'A relational database for storing and querying structured application data.' },
    { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/postgresql/postgresql-original.svg', description: 'A relational database with advanced data types and SQL capabilities.' },
    { name: 'Tailwind', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/tailwindcss/tailwindcss-original.svg', description: 'A utility-first CSS framework for building responsive interfaces.' },
    { name: 'Alpine.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/alpinejs/alpinejs-original.svg', description: 'A lightweight JavaScript framework for declarative browser interactions.' },
    { name: 'Laravel', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/laravel/laravel-original.svg', description: 'A PHP framework for routing, database access, authentication, and web apps.' },
    { name: 'Livewire', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/livewire/livewire-original.svg', description: 'A Laravel framework for server-driven, reactive interfaces.' },
    { name: 'Docker', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/docker/docker-original.svg', description: 'A platform for packaging applications and their dependencies into containers.' },
    { name: 'Render', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/render.svg', description: 'A cloud platform for deploying web services and databases.', invertOnDark: true },
    { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/nodejs/nodejs-original.svg', description: 'A JavaScript runtime for server-side programs and development tools.' },
    { name: 'React.js', iconUrl: 'https://api.iconify.design/material-icon-theme/react-ts.svg', description: 'A component library for building interactive user interfaces.' },
    { name: 'Astro.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/astro/astro-original.svg', description: 'A web framework for fast, content-driven sites with minimal client JavaScript.', invertOnDark: true },
    { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/git/git-original.svg', description: 'A distributed version-control system for tracking source changes.' },
    { name: 'GitHub', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/github.svg', description: 'A platform for hosting repositories, reviews, and collaborative development.', invertOnDark: true },
    { name: 'GitHub Pages', iconUrl: 'https://api.iconify.design/selfhst/git-pages.svg', description: 'A service for publishing static websites directly from GitHub repositories.' },
    { name: 'Playwright', iconUrl: 'https://api.iconify.design/logos/playwright.svg', description: 'A browser automation framework for reliable end-to-end testing.' },
    { name: 'Python', iconUrl: 'https://api.iconify.design/logos/python.svg', description: 'A general-purpose language for scripting, automation, and data processing.' },
    { name: 'C', iconUrl: 'https://api.iconify.design/vscode-icons/file-type-c.svg', description: 'A procedural language for efficient systems and low-level software.' },
    { name: 'C++', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/cplusplus/cplusplus-original.svg', description: 'A systems language with object-oriented and performance-focused features.' },
    { name: 'Rust', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/rust/rust-original.svg', description: 'A systems language focused on memory safety and performance.', invertOnDark: true },
    { name: 'Tauri', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/tauri/tauri-original.svg', description: 'A framework for lightweight desktop apps using web interfaces and Rust.' },
];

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
            { name: 'PHP', highlight: true, iconUrl: 'https://api.iconify.design/skill-icons/php-dark.svg', invertOnDark: true },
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
            { name: 'Bootstrap', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/bootstrap/bootstrap-original.svg' },
            { name: 'Astro.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/astro/astro-original.svg', invertOnDark: true },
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
            { name: 'Render', iconUrl: 'https://api.iconify.design/simple-icons/render.svg?color=%23000000', invertOnDark: true },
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
