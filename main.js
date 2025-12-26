const faqItems = document.querySelectorAll('.faq__item');

if (faqItems.length) {
    faqItems.forEach(item => {
        const button = item.querySelector('.faq__question');

        button.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');

            faqItems.forEach(i => i.classList.remove('is-open'));

            if (!isOpen) {
                item.classList.add('is-open');
            }
        });
    });
}


// ---------------------------
const consent = document.getElementById('consent');
const accept = document.getElementById('consentAccept');
const decline = document.getElementById('consentDecline');

const CONSENT_KEY = 'renderedIdeasConsent';

if (consent) {
    const saved = localStorage.getItem(CONSENT_KEY);

    if (saved) {
        consent.classList.add('is-hidden');
    }

    const setConsent = (value) => {
        localStorage.setItem(CONSENT_KEY, value);
        consent.classList.add('is-hidden');
    };

    accept.addEventListener('click', () => setConsent('accepted'));
    decline.addEventListener('click', () => setConsent('declined'));
}


// ----------------------------
const burger = document.querySelector('.site-header__burger');
const mobilePanel = document.querySelector('.mobile-panel');
const mobileLinks = document.querySelectorAll('.mobile-panel__menu a');

if (burger && mobilePanel) {
    burger.addEventListener('click', () => {
        mobilePanel.classList.toggle('active');
        document.body.classList.toggle('menu-lock');
    });

    mobilePanel.addEventListener('click', (e) => {
        if (e.target === mobilePanel) {
            mobilePanel.classList.remove('active');
            document.body.classList.remove('menu-lock');
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobilePanel.classList.remove('active');
            document.body.classList.remove('menu-lock');
        });
    });
}



// -----------------------
    const cards = document.querySelectorAll('.flow-card');

    const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.3 });

    cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
});

