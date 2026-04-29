document.addEventListener("DOMContentLoaded", () => {
    
    // ==== 1. Navigation Menu Toggle & Active State ==== //
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Scroll spy for active nav link
    const sections = document.querySelectorAll('.section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current) && current !== '') {
                item.classList.add('active');
            }
        });
    });

    // ==== 2. Scroll Reveal Animations ==== //
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==== 3. Advanced Parallax scroll tracking ==== //
    const parallaxElements = document.querySelectorAll('.parallax');
    
    const parallaxObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            } else {
                entry.target.classList.remove('in-view');
            }
        });
    }, { threshold: 0 });

    parallaxElements.forEach(el => parallaxObserver.observe(el));

    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateParallax(lastScrollY);
                ticking = false;
            });
            ticking = true;
        }
    });

    function updateParallax(scrollY) {
        parallaxElements.forEach(element => {
            if (element.classList.contains('in-view')) {
                const speed = parseFloat(element.getAttribute('data-speed')) || 0.05;
                const rect = element.getBoundingClientRect();
                const centerOffset = rect.top + (rect.height / 2) - (window.innerHeight / 2);
                
                const yPos = centerOffset * Math.abs(speed) * (speed > 0 ? -1 : 1); 
                
                element.style.setProperty('--parallax-y', `${yPos}px`);
                
                if(!element.classList.contains('is-hovered')) {
                     element.style.transform = `translateY(var(--parallax-y, 0px))`;
                }
            }
        });
    }
    updateParallax(window.scrollY);

    // ==== 4. 3D Tilt Effect Setup (Anti-Gravity mouse repel) ==== //
    const tiltables = document.querySelectorAll('.tiltable');

    tiltables.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.classList.add('is-hovered');
            element.style.transition = 'none'; 
        });

        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10deg for smoother look
            const rotateY = ((x - centerX) / centerX) * 10;
            
            element.style.transform = `translateY(var(--parallax-y, 0px)) perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1)`;
        });

        element.addEventListener('mouseleave', () => {
            element.classList.remove('is-hovered');
            element.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
            element.style.transform = `translateY(var(--parallax-y, 0px))`;
        });
    });
});
