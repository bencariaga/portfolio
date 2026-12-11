const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactViewport = window.matchMedia('(max-width: 639px)');

let observer: IntersectionObserver | undefined;

const observeElements = () => {
    observer?.disconnect();

    if (revealElements.length === 0 || reducedMotion.matches || !('IntersectionObserver' in window)) {
        document.documentElement.classList.remove('scroll-reveal-ready');
        return;
    }

    observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const element = entry.target as HTMLElement;

                if (entry.isIntersecting) {
                    element.classList.add('is-revealed');
                    element.classList.remove('is-exiting');
                } else if (element.classList.contains('is-revealed')) {
                    element.classList.add('is-exiting');
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );

    revealElements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add('scroll-reveal-ready');
};

observeElements();
reducedMotion.addEventListener('change', observeElements);
compactViewport.addEventListener('change', observeElements);
