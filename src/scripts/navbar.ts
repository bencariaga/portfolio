const SECTION_IDS = ['about', 'projects', 'skills', 'education', 'interests', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"]')
).filter((link) => {
    const id = link.getAttribute('href')?.slice(1);
    return id !== undefined && SECTION_IDS.includes(id as SectionId);
});

if (navLinks.length > 0) {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => el !== null
    );

    let activeId: SectionId | null = null;
    let lockUntil = 0;

    const setActiveSection = (id: SectionId) => {
        if (activeId === id) return;
        activeId = id;

        navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${id}`;
            if (isMatch) {
                link.setAttribute('aria-current', 'location');
                link.dataset.active = 'true';
            } else {
                link.removeAttribute('aria-current');
                delete link.dataset.active;
            }
        });
    };

    const getHashSection = (): SectionId | null => {
        const hash = window.location.hash.slice(1);
        return SECTION_IDS.includes(hash as SectionId) ? (hash as SectionId) : null;
    };

    const resolveScrollSection = (): SectionId => {
        const scrollTop = window.scrollY;
        const viewportHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        if (scrollTop <= 20) {
            return 'about';
        }

        if (scrollTop + viewportHeight >= docHeight - 20) {
            return 'contact';
        }

        const header = document.querySelector('header');
        const offset = (header ? header.offsetHeight : 80) + 24;
        const readingLine = scrollTop + offset;

        let current: SectionId = 'about';
        for (const section of sections) {
            if (section.offsetTop <= readingLine) {
                current = section.id as SectionId;
            }
        }
        return current;
    };

    // Click-driven highlighting
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            const id = link.getAttribute('href')?.slice(1) as SectionId | undefined;
            if (id && SECTION_IDS.includes(id)) {
                lockUntil = Date.now() + 700;
                setActiveSection(id);
            }
        });
    });

    // Scroll-driven highlighting with IntersectionObserver + lightweight boundary check
    const observer = new IntersectionObserver(
        () => {
            if (Date.now() < lockUntil) return;
            setActiveSection(resolveScrollSection());
        },
        {
            rootMargin: '-96px 0px -55% 0px',
            threshold: [0, 0.1, 0.25, 0.5],
        }
    );

    sections.forEach((section) => observer.observe(section));

    let scrollTicking = false;
    const onScroll = () => {
        if (scrollTicking || Date.now() < lockUntil) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
            scrollTicking = false;
            if (Date.now() >= lockUntil) {
                setActiveSection(resolveScrollSection());
            }
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const syncFromHash = () => {
        const hashSection = getHashSection();
        if (hashSection) {
            lockUntil = Date.now() + 500;
            setActiveSection(hashSection);
        } else {
            setActiveSection(resolveScrollSection());
        }
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);

    // Initial state
    syncFromHash();
}
