export interface NavLink {
    name: string;
    href: string;
    iconClass: string;
}

export const navLinks: NavLink[] = [
    { name: 'About', href: '#about', iconClass: 'fa-solid fa-circle-info' },
    { name: 'Projects', href: '#projects', iconClass: 'fa-solid fa-folder' },
    { name: 'Skills', href: '#skills', iconClass: 'fa-solid fa-lightbulb' },
    { name: 'Education', href: '#education', iconClass: 'fa-solid fa-graduation-cap' },
    { name: 'Interests', href: '#interests', iconClass: 'fa-solid fa-heart' },
    { name: 'Contact', href: '#contact', iconClass: 'fa-solid fa-phone' },
];
