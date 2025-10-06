document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation
    function initMobileNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }
    
    // Typing Animation for Hero Title
    function initTypingAnimation() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const originalText = "Hi, I'm Aditya Dange";
            const name = "Aditya Dange";
            const gradientSpan = `<span class="gradient-text">${name}</span>`;
            
            heroTitle.innerHTML = '';
            let i = 0;
            
            function typeWriter() {
                if (i < originalText.length) {
                    if (originalText.substring(i, i + name.length) === name) {
                        heroTitle.innerHTML = originalText.substring(0, i) + gradientSpan;
                        i = originalText.length; // End animation
                    } else {
                        heroTitle.innerHTML = originalText.substring(0, i + 1);
                        i++;
                    }
                    setTimeout(typeWriter, 100);
                }
            }
            setTimeout(typeWriter, 500);
        }
    }

    // Scroll Progress Indicator
    function initScrollProgress() {
        const progressBar = document.querySelector('.scroll-progress');
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }
    
    // Active Nav Link on Scroll
    function initActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 75) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Theme Toggle
    function initThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        const body = document.body;
        
        // Check for saved theme in localStorage
        if (localStorage.getItem('theme') === 'light') {
            body.classList.add('light-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            
            // Save theme to localStorage
            if (body.classList.contains('light-theme')) {
                localStorage.setItem('theme', 'light');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem('theme', 'dark');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }
    
    // ...existing code...

    // Initialize all functions
    initMobileNavigation();
    initTypingAnimation();
    initScrollProgress();
    initActiveNavLink();
    initThemeToggle();
        // Starfield background
        function initStarfield() {
            const canvas = document.getElementById('starfield');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            let width = canvas.width = window.innerWidth;
            let height = canvas.height = window.innerHeight;

            const numStars = Math.max(80, Math.floor((width * height) / 6000));
            const stars = [];

            function rand(min, max) { return Math.random() * (max - min) + min; }

            for (let i = 0; i < numStars; i++) {
                stars.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    z: rand(0.1, 1.0),
                    vx: rand(-0.02, 0.02),
                    vy: rand(-0.02, 0.02),
                    size: rand(0.4, 1.8),
                    twinkle: Math.random() * Math.PI * 2
                });
            }

            let last = performance.now();
            let running = true;

            function resize() {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            }

            window.addEventListener('resize', resize);
            document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) last = performance.now(); });

            function draw(now) {
                if (!running) { requestAnimationFrame(draw); return; }
                const dt = Math.min(40, now - last);
                last = now;

                ctx.clearRect(0, 0, width, height);

                // subtle gradient background overlay (keeps CSS background visible)
                const g = ctx.createLinearGradient(0, 0, 0, height);
                g.addColorStop(0, 'rgba(10,10,20,0.0)');
                g.addColorStop(1, 'rgba(0,0,0,0.15)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, width, height);

                for (let s of stars) {
                    s.x += s.vx * dt * (0.06 + s.z);
                    s.y += s.vy * dt * (0.06 + s.z);

                    // wrap
                    if (s.x < 0) s.x += width;
                    if (s.x > width) s.x -= width;
                    if (s.y < 0) s.y += height;
                    if (s.y > height) s.y -= height;

                    s.twinkle += dt * 0.01;
                    const alpha = 0.5 + 0.5 * Math.sin(s.twinkle);

                    const radius = s.size * (0.6 + s.z);
                    ctx.beginPath();
                    ctx.fillStyle = `rgba(255,255,255,${(alpha * s.z).toFixed(3)})`;
                    ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
                    ctx.fill();
                }

                requestAnimationFrame(draw);
            }

            requestAnimationFrame(draw);
        }

    initStarfield();
    
    // ...existing code...
});
