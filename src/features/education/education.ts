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
