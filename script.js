
        // Menu Toggle for Mobile
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');
        const nav = document.querySelector('nav');

        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

     // Navbar scroll effect and active link
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }

            // Active navigation on scroll
            let current = '';
            const sections = document.querySelectorAll('section');

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });

        // Scroll Animation Observer
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, observerOptions);

        // Observe all animated elements
        const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
        animatedElements.forEach(el => observer.observe(el));

        // Initial animation for About section (on page load)
        window.addEventListener('load', () => {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                const aboutElements = aboutSection.querySelectorAll('.fade-in, .scale-in');
                
                setTimeout(() => {
                    aboutElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('show');
                        }, index * 200);
                    });
                }, 100);
            }
        });

        // Tech Stack Tabs
        const tabButtons = document.querySelectorAll('.tab-btn');
        const techGrids = document.querySelectorAll('.tech-stack-grid');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons and grids
                tabButtons.forEach(btn => btn.classList.remove('active'));
                techGrids.forEach(grid => grid.classList.remove('active'));

                // Add active class to clicked button
                button.classList.add('active');

                // Show corresponding tech stack
                const targetTab = button.getAttribute('data-tab');
                document.getElementById(targetTab).classList.add('active');
            });
        });

        // Skill Bar Animation
        const skillBars = document.querySelectorAll('.skill-bar-fill');
        let skillsAnimated = false;

        const animateSkillBars = () => {
            if (skillsAnimated) return;

            const skillSection = document.querySelector('#skills');
            const sectionTop = skillSection.offsetTop;
            const sectionHeight = skillSection.clientHeight;
            const scrollPosition = window.scrollY + window.innerHeight;

            if (scrollPosition > sectionTop + sectionHeight / 2) {
                skillBars.forEach((bar, index) => {
                    setTimeout(() => {
                        const width = bar.getAttribute('data-width');
                        bar.style.width = width;
                    }, index * 200);
                });
                skillsAnimated = true;
            }
        };

        window.addEventListener('scroll', animateSkillBars);
    