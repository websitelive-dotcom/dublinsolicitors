// Gary Matthews Solicitors - Main JavaScript

document.addEventListener('DOMContentLoaded', function () {

    // ===== Mobile Navigation =====
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    const dropdowns = document.querySelectorAll('.has-dropdown');

    if (hamburger && nav) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            nav.classList.toggle('open');
        });
    }

    // Mobile dropdown toggles
    dropdowns.forEach(function (dd) {
        const link = dd.querySelector('a');
        if (link) {
            link.addEventListener('click', function (e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dd.classList.toggle('dd-open');
                }
            });
        }
    });

    // Close nav on outside click
    document.addEventListener('click', function (e) {
        if (nav && hamburger && !nav.contains(e.target) && !hamburger.contains(e.target)) {
            nav.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });

    // ===== FAQ Accordion =====
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function () {
                const isOpen = item.classList.contains('open');
                faqItems.forEach(function (i) { i.classList.remove('open'); });
                if (!isOpen) { item.classList.add('open'); }
            });
        }
    });

    // ===== Contact / Hero Form Submission =====
    const forms = document.querySelectorAll('.site-form');
    forms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const successMsg = form.querySelector('.form-success');
            if (btn) {
                btn.textContent = 'Sending…';
                btn.disabled = true;
            }
            setTimeout(function () {
                if (successMsg) {
                    successMsg.classList.add('show');
                }
                form.reset();
                if (btn) {
                    btn.textContent = btn.dataset.original || 'Send Message';
                    btn.disabled = false;
                }
            }, 1200);
        });

        const btn = form.querySelector('button[type="submit"]');
        if (btn) btn.dataset.original = btn.textContent;
    });

    // ===== Scroll-triggered counter animation =====
    const stats = document.querySelectorAll('.stat-number[data-target]');
    if (stats.length > 0) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-target'), 10);
                    const suffix = el.getAttribute('data-suffix') || '';
                    let current = 0;
                    const increment = Math.ceil(target / 60);
                    const timer = setInterval(function () {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = current.toLocaleString() + suffix;
                    }, 25);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.4 });
        stats.forEach(function (s) { observer.observe(s); });
    }

    // ===== Sticky header shadow =====
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 20) {
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // ===== Set active nav link =====
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav ul li a').forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
});
