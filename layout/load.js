document.addEventListener("DOMContentLoaded", () => {
    Promise.all([
        fetch('/layout/header.html').then(res => res.text()),
        fetch('/layout/footer.html').then(res => res.text())
    ]).then(([headerHtml, footerHtml]) => {
        const headerEl = document.getElementById('header-placeholder');
        if (headerEl) headerEl.outerHTML = headerHtml;

        const footerEl = document.getElementById('footer-placeholder');
        if (footerEl) footerEl.outerHTML = footerHtml;

        initScripts();
    }).catch(err => {
        console.error("Failed to load layout:", err);
    });
});

function initScripts() {
    // 1. Initialize Lucide Icons (if used on legacy subpages)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Initialize AOS (if used on subpages)
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 700, once: true, offset: 40 });
    } else if (document.querySelector('[data-aos]')) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/aos@2.3.1/dist/aos.js';
        script.onload = () => AOS.init({ duration: 700, once: true, offset: 40 });
        document.body.appendChild(script);
    }

    // 3. Mobile Hamburger Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 4. Footer year
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 4. Active Nav Link Logic (Desktop & Mobile)
    let currentPath = window.location.pathname;
    if (currentPath.endsWith('.html')) currentPath = currentPath.replace('.html', '');
    if (currentPath === '/index' || currentPath === '') currentPath = '/';

    const matchRoute = (href) => {
        if (href === currentPath) return true;
        if (currentPath.startsWith('/projects/') && href === '/proyek') return true;
        if (currentPath.startsWith('/services/') && href === '/layanan') return true;
        if (currentPath.startsWith('/articles/') && href === '/artikel') return true;
        return false;
    };

    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('data-nav') || link.getAttribute('href');
        if (matchRoute(href)) {
            link.className = 'nav-link px-4 py-1.5 rounded-full text-sm font-semibold bg-brand-500 text-ink-900 transition-all';
        } else {
            link.className = 'nav-link px-4 py-1.5 rounded-full text-sm font-medium text-ink-600 hover:text-ink-900 hover:bg-cream-100 transition-all';
        }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        const href = link.getAttribute('data-nav') || link.getAttribute('href');
        if (matchRoute(href)) {
            link.className = 'mobile-nav-link flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold text-brand-600 bg-cream-100';
        } else {
            link.className = 'mobile-nav-link flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-medium text-ink-600';
        }
    });
}

// Global CV Modal helpers
window.openCVModal = function() {
    const modal = document.getElementById('cv-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
};

window.closeCVModal = function() {
    const modal = document.getElementById('cv-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};
