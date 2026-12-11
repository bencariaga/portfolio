export interface SocialLink {
    name: string;
    href: string;
    iconClass: string;
}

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
