export interface ProjectLink {
    text: string;
    href: string;
    icon?: string;
}

export type ProjectStatus = 'Completed' | 'In Development' | 'Experimental';

export interface Project {
    id: string;
    title: string;
    tagline: string;
    status: ProjectStatus;
    problem: string;
    description: string;
    contributions: string[];
    techStack: string[];
    imageSrc: string;
    imageAlt: string;
    links: ProjectLink[];
}

export const featuredProjects: Project[] = [
    {
        id: 'htcgsc-gorms',
        title: 'HTCGSC Guidance Office Records Management System',
        tagline: 'Bringing student guidance records and appointments together.',
        status: 'Completed',
        problem: 'Manual paper filing at the Guidance and Testing Center made retrieving student records, tracking referrals, and coordinating appointments slow and error-prone.',
        description: 'A full-stack web application built to organize student guidance records, referrals, and appointment scheduling for Holy Trinity College of General Santos City’s Guidance and Testing Center. It integrates the Center’s existing Google Forms workflow so students can submit requests online or via QR code while staff manage records in one place.',
        contributions: [
            'Centralizes student profiles, contact details, referral histories, and appointment records in searchable, sortable, filterable, and paginated tables.',
            'Integrates Google Forms via Google Apps Script and implements password authentication with email and SMS one-time password (OTP) verification.',
            'Supports appointment scheduling and rescheduling (excluding weekends and holidays) with automated email and SMS reminders at the following amount of hours before the appointment: 24, 12, 6, 3, and 1.',
            'Provides an administrative dashboard with six operational metrics, date-range Excel and PDF reports, audit logs, and downloadable QR codes.',
        ],
        techStack: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Render'],
        imageSrc: '/images/htcgsc-gorms.png',
        imageAlt: 'HTCGSC Guidance Office Records Management System dashboard interface',
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/htcgsc-gorms', icon: 'fa-brands fa-github' }],
    },
    {
        id: 'amping-mamans',
        title: 'AMPING Medical Assistance Monitoring and Notification System',
        tagline: 'Making medical assistance records easier to manage.',
        status: 'Completed',
        problem: 'Manual recordkeeping for municipal medical assistance slowed down applicant tracking, financial monitoring, Guarantee Letter preparation, and applicant updates.',
        description: 'A database-driven web application developed as an academic capstone project for General Santos City’s AMPING program. It digitizes applicant and patient records, automates assistance calculations, tracks budgets, generates printable Guarantee Letters, and sends one-way SMS updates.',
        contributions: [
            'Manages applicant profiles, patient records, household details, and requests for hospital bills, prescriptions, lab tests, hemodialysis, and blood.',
            'Automates eligible assistance calculations using configurable tariff lists and tracks annual budgets, supplementary funds, sponsors, and balances.',
            'Generates printable Guarantee Letters from customizable templates and sends approval and 90-day reapplication SMS alerts via TextBee SMS API.',
            'Separates Program Head and staff privileges with role-based access control, operational/financial reports, and activity audit trails.',
        ],
        techStack: ['Laravel', 'JavaScript', 'Bootstrap', 'MySQL', 'TextBee'],
        imageSrc: '/images/amping-mamans.png',
        imageAlt: 'AMPING Medical Assistance Monitoring and Notification System interface',
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/amping-mamans', icon: 'fa-brands fa-github' }],
    },
    {
        id: 'novel-book-maker',
        title: 'Novel Book Maker',
        tagline: 'Your stories, characters, and worlds, all in one place.',
        status: 'In Development',
        problem: 'Aspiring novelists often juggle scattered documents for chapters, character sheets, and worldbuilding notes or feel overwhelmed by complex writing tools.',
        description: 'A free, privacy-respecting web application currently in active development to help beginning novelists plan stories and organize fictional universes. Inspired by Scrivener and Manuskript, it aims to bring book planning, outlines, characters, settings, and timelines into one straightforward workspace.',
        contributions: [
            'Designing relational data models for novels, story outlines, characters and relationships, settings, and story timelines.',
            'Building a clean, approachable editorial interface with the TALL Stack (Tailwind CSS, Alpine.js, Laravel, and Livewire).',
            'Prioritizing common story-planning tasks and privacy without overwhelming users with unnecessary complexity.',
        ],
        techStack: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS'],
        imageSrc: '/images/novel-book-maker.png',
        imageAlt: 'Novel Book Maker dashboard screenshot',
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/novel-book-maker', icon: 'fa-brands fa-github' }],
    },
    {
        id: 'needle-daw',
        title: 'Needle DAW',
        tagline: 'Powerful audio production without the overwhelming user interface.',
        status: 'Experimental',
        problem: 'Many digital audio workstations present dense, intimidating interfaces that create friction for voiceovers, podcasts, and music production.',
        description: 'An experimental desktop audio workstation concept aiming to pair the visual simplicity of an audio editor like Audacity with the capabilities of a DAW like FL Studio. Currently a UI prototype, its long-term vision includes built-in effects, extensible plugins, and non-generative AI tools such as stem separation and mixing assistance.',
        contributions: [
            'Prototyping a modular, readable workstation interface using React, TypeScript, and Tailwind CSS.',
            'Setting up end-to-end interface verification with Playwright.',
            'Exploring potential desktop integration with Rust and Tauri for future audio processing.',
        ],
        techStack: ['TypeScript', 'Tailwind CSS', 'React', 'Tauri'],
        imageSrc: '/images/needle-daw.png',
        imageAlt: 'Needle DAW audio workstation interface prototype',
        links: [{ text: 'Go to its repository on GitHub', href: 'https://github.com/bencariaga/needle-daw', icon: 'fa-brands fa-github' }],
    },
];
