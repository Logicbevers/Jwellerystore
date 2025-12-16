// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Unobserve after animation triggers (animations only trigger once)
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.section-title, .featured-title, .collection-grid-title, .footer-heading, .featured-item, .collection-item, .parallax-content'
    );

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Throttle scroll event for performance optimization
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Parallax scrolling effect for Parallax Interlude section
            const parallax = document.querySelector('.parallax-bg');
            const parallaxSection = document.querySelector('.parallax-interlude');

            if (parallax && parallaxSection) {
                const scrolled = window.pageYOffset;
                const parallaxTop = parallaxSection.offsetTop;
                const parallaxHeight = parallaxSection.offsetHeight;

                // Only apply parallax when section is in viewport
                if (scrolled > parallaxTop - window.innerHeight &&
                    scrolled < parallaxTop + parallaxHeight) {
                    const offset = (scrolled - parallaxTop) * 0.5;
                    parallax.style.transform = `translateY(${offset}px)`;
                }
            }

            // Navbar scroll state
            const navbar = document.getElementById('navbar');
            if (navbar) {
                if (window.scrollY > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }

            ticking = false;
        });

        ticking = true;
    }
});

// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
