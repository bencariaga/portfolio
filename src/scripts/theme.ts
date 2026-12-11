const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
const themeQuery = window.matchMedia('(prefers-color-scheme: light)');

if (toggles.length > 0) {
    let hasSavedPreference = false;

    try {
        const savedTheme = localStorage.getItem('portfolio-theme');
        hasSavedPreference = savedTheme === 'light' || savedTheme === 'dark';
    } catch (error) {
        console.warn('Unable to read the saved theme preference.', error);
    }

    const applyTheme = (theme: 'light' | 'dark') => {
        document.documentElement.dataset.theme = theme;
        toggles.forEach((toggle) => {
            toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        });
    };

    applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

    if (!hasSavedPreference) {
        themeQuery.addEventListener('change', (event) => {
            if (!hasSavedPreference) {
                applyTheme(event.matches ? 'light' : 'dark');
            }
        });
    }

    toggles.forEach((toggle) => {
        toggle.addEventListener('click', () => {
            const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            hasSavedPreference = true;
            applyTheme(nextTheme);

            try {
                localStorage.setItem('portfolio-theme', nextTheme);
            } catch (error) {
                console.error('Unable to save the theme preference.', error);
            }
        });
    });
}
