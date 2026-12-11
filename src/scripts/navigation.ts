const button = document.querySelector<HTMLButtonElement>('#mobile-menu-button');
const menu = document.querySelector<HTMLElement>('#mobile-menu');

if (button && menu) {
    button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isOpen));
        menu.classList.toggle('hidden');
    });

    menu.querySelectorAll<HTMLAnchorElement>('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            button.setAttribute('aria-expanded', 'false');
            menu.classList.add('hidden');
        });
    });
}
