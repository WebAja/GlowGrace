document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. SWIPER SLIDER INITIALIZATION
       ========================================================================== */
    
    // Slider Paket Layanan
    const swiperPaket = new Swiper('.swiper-paket', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.pagination-paket',
            clickable: true,
        },
        navigation: {
            nextEl: '.next-paket',
            prevEl: '.prev-paket',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });

    // Slider Testimoni
    const swiperTesti = new Swiper('.swiper-testi', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.pagination-testi',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });

    /* ==========================================================================
       2. MOBILE MENU NAVBAR TOGGLE
       ========================================================================== */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburgerBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburgerBtn.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    /* ==========================================================================
       3. FAQ ACCORDION TOGGLE
       ========================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(f => {
                f.classList.remove('active');
                f.querySelector('.faq-toggle').textContent = '+';
            });

            // Open clicked if was not active
            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.faq-toggle').textContent = '-';
            }
        });
    });

    /* ==========================================================================
       4. SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
       ========================================================================== */
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15
    });

    reveals.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       5. HERO PILL DISMISS
       ========================================================================== */
    const pillClose = document.querySelector('.pill-close');
    const pillTag = document.querySelector('.pill-tag');

    if (pillClose && pillTag) {
        pillClose.addEventListener('click', () => {
            pillTag.style.display = 'none';
        });
    }

});