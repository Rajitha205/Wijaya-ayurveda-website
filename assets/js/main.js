document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Fade-in Animations on Scroll
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.querySelector('i').classList.toggle('fa-bars');
        mobileToggle.querySelector('i').classList.toggle('fa-times');
    });

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                navLinks.classList.remove('active'); // Close mobile menu if open
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hero Section Animation & Parallax
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-background');
    const leaves = document.querySelectorAll('.leaf');

    const leafStates = Array.from(leaves).map(() => ({ x: 0, y: 0 }));

    leaves.forEach((leaf, idx) => {
        leaf.addEventListener('mouseenter', () => {
            // Quickly move to a random nearby "safe" space
            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 100; // Move 100-200px away
            leafStates[idx].x = Math.cos(angle) * distance;
            leafStates[idx].y = Math.sin(angle) * distance;
        });
    });

    let tick = false;

    window.addEventListener('scroll', () => {
        if (!tick) {
            window.requestAnimationFrame(() => {
                const scrollValue = window.scrollY;
                const windowHeight = window.innerHeight;

                if (scrollValue <= windowHeight) {
                    // 1. Background Zoom-out Transition
                    const scaleFactor = 1.1 - (scrollValue / windowHeight) * 0.1;
                    if (heroBg) {
                        heroBg.style.transform = `scale(${Math.max(1, scaleFactor)})`;
                        heroBg.style.backgroundPositionY = `${scrollValue * 0.2}px`;
                    }

                    // 2. Floating Leaf Parallax & Interactive Offsets
                    leaves.forEach((leaf, idx) => {
                        const speed = 0.08 + (idx * 0.03);
                        const scrollY = scrollValue * speed;
                        const hoverX = leafStates[idx].x;
                        const hoverY = leafStates[idx].y + scrollY;
                        const rotation = scrollValue * 0.1 + (idx * 15); // Added base rotation offset for variety

                        leaf.style.transform = `translate(${hoverX}px, ${hoverY}px) rotate(${rotation}deg)`;
                    });
                }

                tick = false;
            });
            tick = true;
        }
    });

    // Initial draw to apply base transforms
    leaves.forEach((leaf, idx) => {
        leaf.style.transform = `translate(0px, 0px) rotate(${idx * 15}deg)`;
    });

    // Dark Mode Logic
    const themeToggle = document.querySelector('.theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
        }
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.querySelector('i').classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
        }
    });
});
