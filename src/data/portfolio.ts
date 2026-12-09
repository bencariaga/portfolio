export interface NavLink {
    name: string;
    href: string;
}

export interface SocialLink {
    name: string;
    href: string;
    iconClass: string;
}

export interface Interest {
    title: string;
    subtitle: string;
    description: string;
    iconClass: string;
    imageSrc?: string;
    imageAlt?: string;
}

export interface ProjectLink {
    text: string;
    href: string;
    icon?: string;
}

export interface Project {
    id: string;
    number: string;
    title: string;
    tagline: string;
    status: string;
    problem: string;
    description: string;
    role: string;
    contributions: string[];
    techStack: string[];
    imageSrc: string;
    imageAlt: string;
    links: ProjectLink[];
    confidentialNotice?: string;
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

export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    location: string;
    highlights: string[];
}

export interface CredentialItem {
    title: string;
    issuer: string;
    date: string;
    type: 'Certification' | 'Seminar' | 'Convention' | 'Symposium';
    description?: string;
}

export interface LeadershipItem {
    role: string;
    organization: string;
    period: string;
    description: string;
}

export const navLinks: NavLink[] = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Interests', href: '#interests' },
    { name: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
    {
        name: 'GitHub',
        href: 'https://github.com/bencariaga',
        iconClass: 'fa-brands fa-github',
    },
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/benhur-cariaga/',
        iconClass: 'fa-brands fa-linkedin',
    },
    {
        name: 'Email',
        href: 'https://mail.google.com/mail/?fs=1&to=bencariaga13@gmail.com&tf=cm',
        iconClass: 'fa-solid fa-envelope',
    },
];

export const featuredProjects: Project[] = [
    {
        id: 'htcgsc-gorms',
        number: '01',
        title: 'HTCGSC Guidance Office Records Management System',
        tagline: 'Digital Student Guidance Records & Workflow Platform',
        status: 'Deployed · Restricted Institutional Access',
        problem: 'Manual paper filing at the Guidance and Testing Center made retrieving student records, tracking referrals, and coordinating appointments slow and error-prone.',
        description:
            'A centralized web application built for the Guidance and Testing Center (GTC) of Holy Trinity College of General Santos City to digitize student guidance records, referrals, and appointment scheduling.',
        role: 'Full-Stack Developer',
        contributions: [
            'Designed PostgreSQL database schemas for student guidance files, referrals, counseling notes, and appointment schedules.',
            'Implemented role-based administrative access with one-time password (OTP) login verification.',
            'Built responsive, reactive interfaces using Laravel Livewire, Alpine.js, and Tailwind CSS without full page reloads.',
            'Configured automated testing and cloud deployment on Render with a managed PostgreSQL database.',
        ],
        techStack: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'PostgreSQL', 'Render'],
        imageSrc: '/images/htcgsc-gorms.png',
        imageAlt: 'HTCGSC Guidance Office Records Management System dashboard interface',
        links: [{ text: 'Repository', href: 'https://github.com/bencariaga/htcgsc-gorms', icon: 'fa-brands fa-github' }],
        confidentialNotice: 'Access to sensitive student records is restricted to authorized school personnel.',
    },
    {
        id: 'amping-mamans',
        number: '02',
        title: 'AMPING Medical Assistance Monitoring and Notification System',
        tagline: 'Municipal Medical Assistance Tracking & Applicant Notifications',
        status: 'Academic / Institutional · Private Data',
        problem: 'Processing medical assistance applications manually created bottlenecks in tracking document requirements, categorizing aid, and updating applicants on their status.',
        description:
            'A database-driven web application developed for the Auxiliaries and Medical Program for Individuals and Needy Generals (AMPING) in General Santos City to streamline applicant recordkeeping and status notifications.',
        role: 'Full-Stack Developer',
        contributions: [
            'Built MySQL database tables and CRUD workflows to register applicants, manage assistance categories, and track review stages.',
            'Created an administrative review interface for searching, evaluating, and updating application statuses.',
            'Implemented applicant notification workflows to communicate approvals and missing requirements.',
            'Developed responsive forms and dashboards using Laravel Blade, Bootstrap, and JavaScript.',
        ],
        techStack: ['Laravel', 'JavaScript', 'Bootstrap', 'MySQL'],
        imageSrc: '/images/amping-mamans.png',
        imageAlt: 'AMPING Medical Assistance Monitoring and Notification System interface',
        links: [{ text: 'Repository', href: 'https://github.com/bencariaga/amping-mamans', icon: 'fa-brands fa-github' }],
        confidentialNotice: 'Applicant records are kept private to protect citizen medical information.',
    },
    {
        id: 'novel-book-maker',
        number: '03',
        title: 'Novel Book Maker',
        tagline: 'Novel-Writing & Fictional-Universe Management Application',
        status: 'Personal Project · In Development',
        problem: 'Long-form fiction writers often juggle scattered documents for chapters, character sheets, and worldbuilding lore without unified relational structure.',
        description:
            'A personal software project exploring structured novel-writing and fictional-universe management—organizing novels, chapters, characters, and worldbuilding notes in one Laravel-powered workspace.',
        role: 'Creator & Developer',
        contributions: [
            'Modeling relational schemas for multi-novel projects, chapters, character profiles, and lore entries.',
            'Developing an editorial workflow using Laravel and the TALL Stack (Tailwind CSS, Alpine.js, Livewire).',
            'Focusing on clean information architecture for navigating interconnected story elements.',
        ],
        techStack: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS'],
        imageSrc: '/images/novel-book-maker.png',
        imageAlt: 'Novel Book Maker dashboard screenshot',
        links: [{ text: 'Repository', href: 'https://github.com/bencariaga/novel-book-maker', icon: 'fa-brands fa-github' }],
    },
    {
        id: 'needle-daw',
        number: '04',
        title: 'Needle DAW',
        tagline: 'Exploratory Digital Audio Workstation Interface',
        status: 'Personal Project · Exploratory',
        problem: 'Many full-featured DAWs present dense, visually overwhelming interfaces that create friction for quick beat-making, arrangement, and audio editing.',
        description:
            'An exploratory audio workstation project inspired by Audacity, investigating cleaner DAW interface design, component architecture, and potential Rust/Tauri desktop integration.',
        role: 'Creator & Developer',
        contributions: [
            'Prototyping a modular, readable workstation UI using React, TypeScript, and Tailwind CSS.',
            'Setting up end-to-end interface verification with Playwright.',
            'Exploring future desktop audio processing integration with Rust and Tauri.',
        ],
        techStack: ['TypeScript', 'Tailwind CSS', 'React', 'Tauri'],
        imageSrc: '/images/needle-daw.png',
        imageAlt: 'Needle DAW audio workstation interface prototype',
        links: [{ text: 'Repository', href: 'https://github.com/bencariaga/needle-daw', icon: 'fa-brands fa-github' }],
    },
];

export const skillGroups: SkillGroup[] = [
    {
        category: 'Backend Development',
        description: 'Server-side application logic, relational data handling, and web services.',
        iconClass: 'fa-solid fa-server',
        skills: [
            { name: 'PHP', highlight: true, iconUrl: 'https://api.iconify.design/logos:php.svg' },
            { name: 'Laravel', highlight: true, iconUrl: 'https://api.iconify.design/logos:laravel.svg' },
            { name: 'Livewire', highlight: true, iconUrl: 'https://api.iconify.design/simple-icons:livewire.svg?color=%23fb70a9' },
            { name: 'Node.js', iconUrl: 'https://api.iconify.design/logos:nodejs-icon.svg' },
            { name: 'Composer', iconUrl: 'https://api.iconify.design/logos:composer.svg' },
            { name: 'RESTful APIs' },
        ],
    },
    {
        category: 'Frontend Development',
        description: 'Responsive, accessible user interfaces for desktop and mobile browsers.',
        iconClass: 'fa-solid fa-code',
        skills: [
            { name: 'HTML5', iconUrl: 'https://api.iconify.design/logos:html-5.svg' },
            { name: 'CSS3', iconUrl: 'https://api.iconify.design/logos:css-3.svg' },
            { name: 'JavaScript', iconUrl: 'https://api.iconify.design/logos:javascript.svg' },
            { name: 'Tailwind CSS', highlight: true, iconUrl: 'https://api.iconify.design/logos:tailwindcss-icon.svg' },
            { name: 'Alpine.js', highlight: true, iconUrl: 'https://api.iconify.design/simple-icons:alpinedotjs.svg?color=%238bc0d0' },
            { name: 'Bootstrap', iconUrl: 'https://api.iconify.design/logos:bootstrap.svg' },
            { name: 'Astro', iconUrl: 'https://api.iconify.design/logos:astro-icon.svg' },
        ],
    },
    {
        category: 'Databases & Data Modeling',
        description: 'Relational database design, migrations, and structured queries.',
        iconClass: 'fa-solid fa-database',
        skills: [
            { name: 'MySQL', highlight: true, iconUrl: 'https://api.iconify.design/logos:mysql-icon.svg' },
            { name: 'PostgreSQL', highlight: true, iconUrl: 'https://api.iconify.design/logos:postgresql.svg' },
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
            { name: 'Git & GitHub', highlight: true, iconUrl: 'https://api.iconify.design/logos:git-icon.svg' },
            { name: 'NPM', iconUrl: 'https://api.iconify.design/logos:npm-icon.svg' },
            { name: 'Render', iconUrl: 'https://api.iconify.design/simple-icons:render.svg?color=%23ffffff' },
            { name: 'GitHub Pages', iconUrl: 'https://api.iconify.design/simple-icons:githubpages.svg?color=%2322d3ee' },
            { name: 'Docker (Basics)', iconUrl: 'https://api.iconify.design/logos:docker-icon.svg' },
            { name: 'Nginx (Basics)', iconUrl: 'https://api.iconify.design/logos:nginx.svg' },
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
            { name: 'PHPUnit & Pest', iconUrl: 'https://api.iconify.design/simple-icons:pestphp.svg?color=%23f472b6' },
            { name: 'Systematic Debugging' },
            { name: 'Web Accessibility' },
        ],
    },
];

export const secondarySkills = [
    { name: 'Rust', note: 'Systems programming & desktop exploration', iconUrl: 'https://api.iconify.design/logos:rust.svg' },
    { name: 'Python', note: 'Scripting & automation', iconUrl: 'https://api.iconify.design/logos:python.svg' },
    { name: 'C / C++', note: 'Memory layout & CS fundamentals', iconUrl: 'https://api.iconify.design/logos:c-plusplus.svg' },
    { name: 'TypeScript', note: 'Type-safe frontend development', iconUrl: 'https://api.iconify.design/logos:typescript-icon.svg' },
    { name: 'React.js', note: 'Component-based UI prototyping', iconUrl: 'https://api.iconify.design/logos:react.svg' },
    { name: 'Playwright', note: 'End-to-end browser testing', iconUrl: 'https://api.iconify.design/logos:playwright.svg' },
    { name: 'Application Security', note: 'Secure auth & input validation' },
];

export const education: EducationItem = {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Holy Trinity College of General Santos City',
    location: 'General Santos City, Philippines',
    period: '2022 – 2026',
    highlights: [
        'Focused on database systems, software engineering, and full-stack web development.',
        'Built practical web applications for institutional recordkeeping and municipal assistance workflows.',
        'Participated in regional IT conventions and college research symposiums.',
    ],
};

export const leadership: LeadershipItem = {
    role: 'First-Year Representative',
    organization: 'CETE Department, Holy Trinity College of General Santos City',
    period: 'Academic Year 2022–2023',
    description: 'Served as a student representative facilitating communication between first-year students and department faculty.',
};

export const credentials: CredentialItem[] = [
    {
        title: 'Computer Systems Servicing NC II',
        issuer: 'Technical Education and Skills Development Authority (TESDA)',
        date: 'September 2024',
        type: 'Certification',
        description: 'National certification covering computer assembly, OS configuration, network cabling, and hardware maintenance.',
    },
    {
        title: 'Tech Symposium',
        issuer: 'Holy Trinity College of General Santos City',
        date: 'May 2024',
        type: 'Symposium',
        description: 'Presented and demonstrated student-built software systems.',
    },
    {
        title: '11th PSITS Regional Convention',
        issuer: 'Philippine Society of Information Technology Students Region 12',
        date: 'April 2023',
        type: 'Convention',
        description: 'Regional convention on current software and IT industry practices.',
    },
    {
        title: 'Cybercrime Awareness Seminar',
        issuer: 'PNP Anti-Cybercrime Group (PRO 12)',
        date: 'March 2023',
        type: 'Seminar',
        description: 'Seminar on digital security awareness and cyber threat prevention.',
    },
];

export interface TechStackItem {
    name: string;
    iconUrl: string;
    description: string;
    invertOnDark?: boolean;
}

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
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/php/php-original.svg',
        description: 'Server-side scripting language at the core of my full-stack web applications and Laravel backend.',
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
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/react/react-original.svg',
        description: 'Component-based UI library explored for interactive desktop and audio workstation interfaces.',
    },
    {
        name: 'MySQL',
        iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/mysql/mysql-original.svg',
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
        iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/githubpages.svg',
        description: 'Static site hosting service used to publish this Astro portfolio directly from GitHub.',
        invertOnDark: true,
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

export const secondaryInterests: Interest[] = [
    {
        title: 'Systems Programming & Low-Level Computing',
        subtitle: 'Technical Exploration',
        description: 'Exploring memory layout, hardware efficiency, and how software operates beneath the surface using Rust, C, and C++.',
        iconClass: 'fa-solid fa-microchip',
        imageSrc: '/images/information-technologist.png',
        imageAlt: 'Information technologist illustration representing systems exploration',
    },
    {
        title: 'Cybersecurity & Application Security',
        subtitle: 'Technical Exploration',
        description: 'Studying secure authentication, input validation, and defensive programming to protect web applications against common vulnerabilities.',
        iconClass: 'fa-solid fa-lock',
        imageSrc: '/images/cybersecurity-expert.png',
        imageAlt: 'Cybersecurity and application security illustration',
    },
    {
        title: 'Music Production & Audio Software',
        subtitle: 'Creative & Technical Interest',
        description: 'Listening to favorite tracks from the mid-2010s, experimenting with amateur remixes and mashups, and learning Audacity since 2019—inspiring my Needle DAW interface exploration.',
        iconClass: 'fa-solid fa-wave-square',
        imageSrc: '/images/disc-jockey.png',
        imageAlt: 'Disc jockey illustration representing music production and audio software',
    },
    {
        title: 'Creative Writing & Novel Development',
        subtitle: 'Literary & Creative Interest',
        description: 'Reading literary works and writing poems, short stories, and novels through independent study—connecting storytelling with structured worldbuilding in Novel Book Maker.',
        iconClass: 'fa-solid fa-feather-pointed',
        imageSrc: '/images/novelist.png',
        imageAlt: 'Novelist illustration representing creative writing and worldbuilding',
    },
];
