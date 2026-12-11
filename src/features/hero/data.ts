export interface TechStackItem {
    name: string;
    iconUrl: string;
    description: string;
    invertOnDark?: boolean;
}

export interface Aspiration {
    label: string;
    title: string;
    description: string;
    labelColor: 'text-cyan-300' | 'text-fuchsia-300' | 'text-purple-300';
    primary?: boolean;
}

export const aspirations: Aspiration[] = [
    {
        label: 'Primary Direction',
        title: 'Web Developer',
        description: 'Specializing in PHP, Laravel, and full-stack web apps that solve everyday recordkeeping and workflow problems.',
        labelColor: 'text-cyan-300',
        primary: true,
    },
    {
        label: 'Hobby & Side Hustle',
        title: 'Music Producer',
        description: 'Amateur remix and mashup creator using Audacity since 2021, inspiring me to develop Needle DAW.',
        labelColor: 'text-fuchsia-300',
    },
    {
        label: 'Hobby & Side Hustle',
        title: 'Novelist',
        description: 'Writing poems, short stories, and novels through independent study, inspiring me to develop Novel Book Maker.',
        labelColor: 'text-purple-300',
    },
];

export const techStackItems: TechStackItem[] = [
    // Row 1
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
        iconUrl: 'https://api.iconify.design/skill-icons/php-dark.svg',
        description: 'Server-side scripting language at the core of my full-stack web applications and Laravel backend.',
        invertOnDark: true,
    },
    // Row 2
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
    // Row 3
    {
        name: 'Bootstrap',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/bootstrap/bootstrap-original.svg',
        description: 'Responsive CSS component library used for structured administrative forms and dashboards.',
    },
    {
        name: 'React.js',
        iconUrl: 'https://api.iconify.design/material-icon-theme/react-ts.svg',
        description: 'Component-based UI library explored for interactive desktop and audio workstation interfaces.',
    },
    {
        name: 'MySQL',
        iconUrl: 'https://api.iconify.design/selfhst/mysql.svg',
        description: 'Relational database management system used for structured CRUD workflows and application data.',
    },
    {
        name: 'PostgreSQL',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/postgresql/postgresql-original.svg',
        description: 'Open-source object-relational database system used for institutional records and cloud deployments.',
    },
    // Row 4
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
    // Row 5
    {
        name: 'C',
        iconUrl: 'https://api.iconify.design/vscode-icons/file-type-c.svg',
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
