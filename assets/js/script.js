/**
 * Main Interactive Application Script
 * Service Equipment Co.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate On Scroll) Library
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 40
        });
    }

    // 2. Sticky Header Scroll Effect
    const header = document.getElementById('header_section');
    const backToTopBtn = document.getElementById('backToTop');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Header Background Glass Effect on Scroll
        if (header) {
            if (scrollY > 50) {
                header.classList.add('header_scrolled');
            } else {
                header.classList.remove('header_scrolled');
            }
        }

        // Back to Top Button Visibility
        if (backToTopBtn) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check on page load

    // 3. Back to Top Click Action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Smooth Anchor Link Navigation
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    const headerHeight = header ? header.offsetHeight : 0;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 5. Refresh AOS animations on language toggle
    window.addEventListener('languageChanged', () => {
        if (typeof AOS !== 'undefined') {
            setTimeout(() => {
                AOS.refresh();
            }, 150);
        }
    });

    // 6. Animated Statistics Number Counter
    const counterElements = document.querySelectorAll('.counter_val');
    let countersStarted = false;

    const runCounterAnimation = () => {
        counterElements.forEach((counter) => {
            const target = +counter.getAttribute('data-target');
            const suffix = counter.getAttribute('data-suffix') || '';
            const duration = 1800; // ms
            const frameRate = 25; // ms
            const totalSteps = duration / frameRate;
            const stepValue = target / totalSteps;
            let currentCount = 0;

            const counterInterval = setInterval(() => {
                currentCount += stepValue;
                if (currentCount >= target) {
                    counter.textContent = target + suffix;
                    clearInterval(counterInterval);
                } else {
                    counter.textContent = Math.floor(currentCount) + suffix;
                }
            }, frameRate);
        });
    };

    if ('IntersectionObserver' in window) {
        const statsSectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    runCounterAnimation();
                }
            });
        }, { threshold: 0.25 });

        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            statsSectionObserver.observe(aboutSection);
        }
    } else {
        // Fallback for older browsers
        runCounterAnimation();
    }

    // 7. Interactive Services List Row Active State
    const serviceRows = document.querySelectorAll('.service_item_row');
    serviceRows.forEach((row) => {
        row.addEventListener('click', () => {
            serviceRows.forEach((item) => item.classList.remove('active'));
            row.classList.add('active');
        });
    });

    // 8. Projects Swiper Carousel Initialization
    let projectsSwiperInstance = null;

    const initProjectsSwiper = () => {
        if (typeof Swiper !== 'undefined' && document.querySelector('.projects_swiper')) {
            const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

            if (projectsSwiperInstance) {
                projectsSwiperInstance.destroy(true, true);
            }

            projectsSwiperInstance = new Swiper('.projects_swiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                speed: 750,
                rtl: isRTL,
                autoplay: {
                    delay: 5500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                },
                pagination: {
                    el: '.projects_swiper_pagination',
                    clickable: true
                }
            });
        }
    };

    initProjectsSwiper();

    // Re-initialize Swiper on language toggle to adapt direction
    window.addEventListener('languageChanged', () => {
        initProjectsSwiper();
    });

    // 9. Interactive Product Cards Active State
    const productCards = document.querySelectorAll('.product_item_card');
    productCards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
            productCards.forEach((c) => c.classList.remove('active'));
            card.classList.add('active');
        });
        card.addEventListener('click', () => {
            productCards.forEach((c) => c.classList.remove('active'));
            card.classList.add('active');
        });
    });
});
