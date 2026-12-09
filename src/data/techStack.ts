export interface TechStackItem {
    name: string;
    iconUrl: string;
    description: string;
}

export const techStackItems: TechStackItem[] = [
    // Row 1
    {
        name: 'JavaScript',
        iconUrl: 'https://api.iconify.design/logos:javascript.svg',
        description: 'High-level scripting language powering interactive browser behavior and client-side logic.',
    },
    {
        name: 'TypeScript',
        iconUrl: 'https://api.iconify.design/logos:typescript-icon.svg',
        description: 'Typed superset of JavaScript that adds static type checking for safer, more maintainable code.',
    },
    {
        name: 'Node.js',
        iconUrl: 'https://api.iconify.design/logos:nodejs-icon.svg',
        description: 'JavaScript runtime environment used for build tooling, package management, and server-side scripts.',
    },
    {
        name: 'PHP',
        iconUrl: 'https://api.iconify.design/logos:php.svg',
        description: 'Server-side scripting language at the core of my full-stack web applications and Laravel backend.',
    },
    // Row 2
    {
        name: 'Tailwind CSS',
        iconUrl: 'https://api.iconify.design/logos:tailwindcss-icon.svg',
        description: 'Utility-first CSS framework for building responsive, consistent interfaces directly in markup.',
    },
    {
        name: 'Alpine.js',
        iconUrl: 'https://api.iconify.design/simple-icons:alpinedotjs.svg?color=%238bc0d0',
        description: 'Lightweight JavaScript framework for adding reactive behavior directly within HTML templates.',
    },
    {
        name: 'Laravel',
        iconUrl: 'https://api.iconify.design/logos:laravel.svg',
        description: 'Full-stack PHP framework providing routing, Eloquent ORM, authentication, and structured MVC workflows.',
    },
    {
        name: 'Livewire',
        iconUrl: 'https://api.iconify.design/simple-icons:livewire.svg?color=%23fb70a9',
        description: 'Full-stack framework for Laravel that enables dynamic, reactive interfaces without leaving PHP.',
    },
    // Row 3
    {
        name: 'Bootstrap',
        iconUrl: 'https://api.iconify.design/logos:bootstrap.svg',
        description: 'Responsive CSS component library used for structured administrative forms and dashboards.',
    },
    {
        name: 'React.js',
        iconUrl: 'https://api.iconify.design/logos:react.svg',
        description: 'Component-based UI library explored for interactive desktop and audio workstation interfaces.',
    },
    {
        name: 'MySQL',
        iconUrl: 'https://api.iconify.design/logos:mysql-icon.svg',
        description: 'Relational database management system used for structured CRUD workflows and application data.',
    },
    {
        name: 'PostgreSQL',
        iconUrl: 'https://api.iconify.design/logos:postgresql.svg',
        description: 'Open-source object-relational database system used for institutional records and cloud deployments.',
    },
    // Row 4
    {
        name: 'Git',
        iconUrl: 'https://api.iconify.design/logos:git-icon.svg',
        description: 'Distributed version control system for tracking code changes, branching, and collaboration.',
    },
    {
        name: 'GitHub',
        iconUrl: 'https://api.iconify.design/simple-icons:github.svg?color=%23ffffff',
        description: 'Code hosting platform for repository management, version history, and GitHub Pages deployment.',
    },
    {
        name: 'GitHub Pages',
        iconUrl: 'https://api.iconify.design/simple-icons:githubpages.svg?color=%2322d3ee',
        description: 'Static site hosting service used to publish this Astro portfolio directly from GitHub.',
    },
    {
        name: 'Render',
        iconUrl: 'https://api.iconify.design/simple-icons:render.svg?color=%23ffffff',
        description: 'Cloud application platform used to deploy Laravel web services and managed PostgreSQL databases.',
    },
    // Row 5
    {
        name: 'C',
        iconUrl: 'https://api.iconify.design/logos:c.svg',
        description: 'Foundational procedural language studied to understand memory layout and low-level computing.',
    },
    {
        name: 'C++',
        iconUrl: 'https://api.iconify.design/logos:c-plusplus.svg',
        description: 'Systems programming language explored for performance-critical concepts and computer science fundamentals.',
    },
    {
        name: 'Rust',
        iconUrl: 'https://api.iconify.design/logos:rust.svg',
        description: 'Memory-safe systems language explored for high-performance desktop utilities and audio tooling.',
    },
    {
        name: 'Tauri',
        iconUrl: 'https://api.iconify.design/logos:tauri.svg',
        description: 'Framework for building lightweight desktop applications with web frontends and a Rust backend.',
    },
];
