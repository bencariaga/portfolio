export interface TechStackItem {
    name: string;
    iconUrl: string;
    description: string;
    invertOnDark?: boolean;
}

export interface SkillItem {
    name: string;
    highlight?: boolean;
    iconUrl?: string;
}

export interface SkillGroup {
    category: string;
    description: string;
    iconClass: string;
    skills: SkillItem[];
}

export const techStackItems: TechStackItem[] = [
    {
        name: 'JavaScript',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/javascript/javascript-original.svg',
        description: 'High-level scripting language powering interactive browser behavior and client-side logic.',
    },
    {
        name: 'TypeScript',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/typescript/typescript-original.svg',
        description: 'Typed superset of JavaScript that adds static type checking for safer, more maintainable code.',
    },
    {
        name: 'Node.js',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/nodejs/nodejs-original.svg',
        description: 'JavaScript runtime environment used for build tooling, package management, and server-side scripts.',
    },
    {
        name: 'PHP',
        iconUrl: 'https://api.iconify.design/skill-icons/php-light.svg',
        description: 'Server-side scripting language at the core of my full-stack web applications and Laravel backend.',
    },
    {
        name: 'Tailwind CSS',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/tailwindcss/tailwindcss-original.svg',
        description: 'Utility-first CSS framework for building responsive, consistent interfaces directly in markup.',
    },
    {
        name: 'Alpine.js',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/alpinejs/alpinejs-original.svg',
        description: 'Lightweight JavaScript framework for adding reactive behavior directly within HTML templates.',
    },
    {
        name: 'Laravel',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/laravel/laravel-original.svg',
        description: 'Full-stack PHP framework providing routing, Eloquent ORM, authentication, and structured MVC workflows.',
    },
    {
        name: 'Livewire',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/livewire/livewire-original.svg',
        description: 'Full-stack framework for Laravel that enables dynamic, reactive interfaces without leaving PHP.',
    },
    {
        name: 'Bootstrap',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/bootstrap/bootstrap-original.svg',
        description: 'Responsive CSS component library used for structured administrative forms and dashboards.',
    },
    {
        name: 'React.js',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/react/react-original.svg',
        description: 'Component-based UI library explored for interactive desktop and audio workstation interfaces.',
    },
    {
        name: 'MySQL',
        iconUrl: 'https://api.iconify.design/devicon/mysql-wordmark.svg',
        description: 'Relational database management system used for structured CRUD workflows and application data.',
    },
    {
        name: 'PostgreSQL',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/postgresql/postgresql-original.svg',
        description: 'Open-source object-relational database system used for institutional records and cloud deployments.',
    },
    {
        name: 'Git',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/git/git-original.svg',
        description: 'Distributed version control system for tracking code changes, branching, and collaboration.',
    },
    {
        name: 'GitHub',
        iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/github.svg',
        description: 'Code hosting platform for repository management, version history, and GitHub Pages deployment.',
        invertOnDark: true,
    },
    {
        name: 'GitHub Pages',
        iconUrl: 'https://api.iconify.design/selfhst/git-pages.svg',
        description: 'Static site hosting service used to publish this Astro portfolio directly from GitHub.',
    },
    {
        name: 'Render',
        iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/render.svg',
        description: 'Cloud application platform used to deploy Laravel web services and managed PostgreSQL databases.',
        invertOnDark: true,
    },
    {
        name: 'C',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/c/c-original.svg',
        description: 'Foundational procedural language studied to understand memory layout and low-level computing.',
    },
    {
        name: 'C++',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/cplusplus/cplusplus-original.svg',
        description: 'Systems programming language explored for performance-critical concepts and computer science fundamentals.',
    },
    {
        name: 'Rust',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/rust/rust-original.svg',
        description: 'Memory-safe systems language explored for high-performance desktop utilities and audio tooling.',
        invertOnDark: true,
    },
    {
        name: 'Tauri',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/tauri/tauri-original.svg',
        description: 'Framework for building lightweight desktop applications with web frontends and a Rust backend.',
    },
];

export const skillGroups: SkillGroup[] = [
    {
        category: 'Backend Development',
        description: 'Server-side application logic, relational data handling, and web services.',
        iconClass: 'fa-solid fa-server',
        skills: [
            { name: 'PHP', highlight: true, iconUrl: 'https://api.iconify.design/skill-icons/php-light.svg' },
            { name: 'Laravel', highlight: true, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/laravel/laravel-original.svg' },
            { name: 'Livewire', highlight: true, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/livewire/livewire-original.svg' },
            { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/nodejs/nodejs-original.svg' },
            { name: 'Composer', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/composer/composer-original.svg' },
            { name: 'RESTful APIs' },
        ],
    },
    {
        category: 'Frontend Development',
        description: 'Responsive, accessible user interfaces for desktop and mobile browsers.',
        iconClass: 'fa-solid fa-code',
        skills: [
            { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/html5/html5-original.svg' },
            { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/css3/css3-original.svg' },
            { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/javascript/javascript-original.svg' },
            { name: 'Tailwind CSS', highlight: true, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/tailwindcss/tailwindcss-original.svg' },
            { name: 'Alpine.js', highlight: true, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/alpinejs/alpinejs-original.svg' },
            { name: 'Bootstrap', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/bootstrap/bootstrap-original.svg' },
            { name: 'Astro', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/astro/astro-original.svg' },
        ],
    },
    {
        category: 'Databases & Data Modeling',
        description: 'Relational database design, migrations, and structured queries.',
        iconClass: 'fa-solid fa-database',
        skills: [
            { name: 'MySQL', highlight: true, iconUrl: 'https://api.iconify.design/devicon/mysql-wordmark.svg' },
            { name: 'PostgreSQL', highlight: true, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/postgresql/postgresql-original.svg' },
            { name: 'Eloquent ORM' },
            { name: 'Migrations & Seeding' },
            { name: 'SQL & Relational Design' },
        ],
    },
    {
        category: 'Tools & Deployment',
        description: 'Version control, package management, and cloud hosting.',
        iconClass: 'fa-solid fa-terminal',
        skills: [
            { name: 'Git & GitHub', highlight: true, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/git/git-original.svg' },
            { name: 'NPM', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/npm/npm-original-wordmark.svg' },
            { name: 'Render', iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/render.svg' },
            { name: 'GitHub Pages', iconUrl: 'https://api.iconify.design/selfhst/git-pages.svg' },
            { name: 'Docker (Basics)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/docker/docker-original.svg' },
            { name: 'Nginx (Basics)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/nginx/nginx-original.svg' },
        ],
    },
    {
        category: 'Engineering Practices',
        description: 'Workflows and habits for reliable, maintainable software.',
        iconClass: 'fa-solid fa-shield-halved',
        skills: [
            { name: 'CRUD Workflows' },
            { name: 'Modular Code Organization' },
            { name: 'Role-Based Auth & OTP' },
            { name: 'PHPUnit & Pest' },
            { name: 'Systematic Debugging' },
            { name: 'Web Accessibility' },
        ],
    },
];

export const secondarySkills = [
    { name: 'Rust', note: 'Systems programming & desktop exploration', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/rust/rust-original.svg' },
    { name: 'Python', note: 'Scripting & automation', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/python/python-original.svg' },
    { name: 'C / C++', note: 'Memory layout & CS fundamentals', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/cplusplus/cplusplus-original.svg' },
    { name: 'TypeScript', note: 'Type-safe frontend development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/typescript/typescript-original.svg' },
    { name: 'React.js', note: 'Component-based UI prototyping', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/react/react-original.svg' },
    { name: 'Playwright', note: 'End-to-end browser testing', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/playwright/playwright-original.svg' },
    { name: 'Application Security', note: 'Secure auth & input validation' },
];
