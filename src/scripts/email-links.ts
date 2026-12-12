const RECIPIENT_EMAIL = 'bencariaga13@gmail.com';
const ENCODED_RECIPIENT = encodeURIComponent(RECIPIENT_EMAIL);

const DESKTOP_GMAIL_URL = `https://mail.google.com/mail/?fs=1&to=${ENCODED_RECIPIENT}&tf=cm`;
const ANDROID_INTENT_URL = `intent://compose?to=${ENCODED_RECIPIENT}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(DESKTOP_GMAIL_URL)};end`;
const IOS_GMAIL_URL = `googlegmail:///co?to=${ENCODED_RECIPIENT}`;
const MAILTO_URL = `mailto:${RECIPIENT_EMAIL}`;

type Platform = 'android' | 'ios' | 'other-mobile' | 'desktop';

function detectPlatform(): Platform {
    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    if (isAndroid) {
        return 'android';
    }

    const isIOS =
        /iPad|iPhone|iPod/i.test(ua) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS) {
        return 'ios';
    }

    const isOtherMobile = /Mobi|Mobile|Tablet|IEMobile|Opera Mini|BlackBerry/i.test(ua);
    if (isOtherMobile) {
        return 'other-mobile';
    }

    return 'desktop';
}

function getEmailDestination(platform: Platform): string {
    switch (platform) {
        case 'android':
            return ANDROID_INTENT_URL;
        case 'ios':
            return IOS_GMAIL_URL;
        case 'other-mobile':
            return MAILTO_URL;
        case 'desktop':
        default:
            return DESKTOP_GMAIL_URL;
    }
}

const emailLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-email-link]'));

if (emailLinks.length > 0) {
    const platform = detectPlatform();
    const destination = getEmailDestination(platform);

    emailLinks.forEach((link) => {
        link.href = destination;

        if (platform !== 'desktop') {
            link.removeAttribute('target');
            link.removeAttribute('rel');
        }

        if (platform === 'ios') {
            link.addEventListener('click', () => {
                let appOpened = false;

                const markOpened = () => {
                    if (document.visibilityState === 'hidden') {
                        appOpened = true;
                        cleanup();
                    }
                };

                const cleanup = () => {
                    document.removeEventListener('visibilitychange', markOpened);
                    window.removeEventListener('pagehide', markOpened);
                    window.clearTimeout(fallbackTimer);
                };

                document.addEventListener('visibilitychange', markOpened);
                window.addEventListener('pagehide', markOpened);

                const fallbackTimer = window.setTimeout(() => {
                    cleanup();
                    if (!appOpened && document.visibilityState === 'visible') {
                        window.location.href = MAILTO_URL;
                    }
                }, 1200);
            });
        }
    });
}
