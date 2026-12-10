export interface NavLink {
    name: string;
    href: string;
}

export interface SocialLink {
    name: string;
    href: string;
    iconClass: string;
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
