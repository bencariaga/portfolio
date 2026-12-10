export interface ProjectLink {
    text: string;
    href: string;
    icon?: string;
}

export interface Project {
    id: string;
    title: string;
    tagline: string;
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

export const featuredProjects: Project[] = [
    {
        id: 'htcgsc-gorms',
        title: 'HTCGSC Guidance Office Records Management System',
        tagline: 'Digital Student Guidance Records & Workflow Platform',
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
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/htcgsc-gorms', icon: 'fa-brands fa-github' }],
        confidentialNotice: 'Access to sensitive student records is restricted to authorized school personnel.',
    },
    {
        id: 'amping-mamans',
        title: 'AMPING Medical Assistance Monitoring and Notification System',
        tagline: 'Municipal Medical Assistance Tracking & Applicant Notifications',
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
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/amping-mamans', icon: 'fa-brands fa-github' }],
        confidentialNotice: 'Applicant records are kept private to protect citizen medical information.',
    },
    {
        id: 'novel-book-maker',
        title: 'Novel Book Maker',
        tagline: 'Novel-Writing & Fictional-Universe Management Application',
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
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/novel-book-maker', icon: 'fa-brands fa-github' }],
    },
    {
        id: 'needle-daw',
        title: 'Needle DAW',
        tagline: 'Exploratory Digital Audio Workstation Interface',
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
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/needle-daw', icon: 'fa-brands fa-github' }],
    },
];
