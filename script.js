document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const loaderOverlay = document.getElementById('loader-overlay');
    const scrollProgress = document.getElementById('scroll-progress');
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    // --- A. Page Load Animation ---
    window.addEventListener('load', () => {
        setTimeout(() => {
            loaderOverlay.style.opacity = '0';
            setTimeout(() => {
                loaderOverlay.style.display = 'none';
                // Trigger initial hero animations
                document.querySelectorAll('.slide-in-left').forEach(el => {
                    el.classList.add('is-visible');
                });
            }, 800);
        }, 200);
    });

    // --- B. Sticky Navbar & Scroll Progress ---
    window.addEventListener('scroll', () => {
        // 1. Sticky Nav
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 2. Scroll Progress Indicator
        const scrollHeight = body.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / scrollHeight) * 100;
        scrollProgress.style.width = `${progress}%`;

        // 3. Trigger Scroll Animations
        checkScrollAnimations();
        updateActiveLink();
    });

    // --- C. Smooth Scrolling & Nav Active State ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (mainNav.classList.contains('open')) {
                mainNav.classList.remove('open');
            }
            navLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('open');
    });
    
    function updateActiveLink() {
        const sections = document.querySelectorAll('.content-section, #home');
        let currentId = '#home';
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            // Check if the section's top edge is within the top 100px of the viewport
            if (rect.top <= 100 && rect.bottom > 100) {
                currentId = '#' + section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentId) {
                link.classList.add('active');
            }
        });
    }

    // --- D. Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of item is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                
                if (target.classList.contains('fade-in-scroll')) {
                    const delay = target.getAttribute('data-delay') || '0';
                    target.style.transitionDelay = `${parseInt(delay) * 0.05}s`; // Faster delay scaling
                    target.classList.add('is-visible');
                    observer.unobserve(target);
                }

                if (target.classList.contains('reveal-stagger')) {
                    const delay = target.getAttribute('data-delay') || '0';
                    target.style.transitionDelay = `${delay}ms`;
                    target.classList.add('revealed');
                    observer.unobserve(target);
                }
            }
        });
    }, observerOptions);

    function checkScrollAnimations() {
        document.querySelectorAll('.fade-in-scroll, .reveal-stagger').forEach(el => {
            observer.observe(el);
        });
    }
    checkScrollAnimations();


    // --- E. Product Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                card.style.display = 'none';
                card.classList.remove('is-visible');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.classList.add('is-visible');
                    }, 50);
                }
            });
        });
    });


    // --- F. Form Handling (Mock Submission) ---
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        formStatus.textContent = 'Sending message...';
        formStatus.style.color = 'var(--color-primary)';

        setTimeout(() => {
            formStatus.textContent = 'Thank you! Your inquiry has been sent successfully.';
            formStatus.style.color = 'var(--color-accent)';
            contactForm.reset();
        }, 1500);
    });
});