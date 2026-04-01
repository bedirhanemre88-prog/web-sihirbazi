// ============================================
// WebSihirbazı — "Alchemy Gold" Scripts
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Loader ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        // Trigger hero reveals after loader hides
        setTimeout(triggerHeroReveal, 200);
    }, 1200);

    // --- Golden Spark Canvas ---
    const canvas = document.getElementById('sparkCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let sparks = [];

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        class Spark {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.3;
                this.speedY = -(Math.random() * 0.3 + 0.1);
                this.speedX = (Math.random() - 0.5) * 0.2;
                this.opacity = Math.random() * 0.6 + 0.1;
                this.life = Math.random() * 200 + 100;
                this.age = 0;
                // Gold to teal color range
                this.gold = Math.random() > 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.age++;
                if (this.age > this.life || this.y < -10) this.reset();
            }
            draw() {
                const fade = 1 - (this.age / this.life);
                const alpha = this.opacity * fade;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.gold
                    ? `rgba(212, 160, 57, ${alpha})`
                    : `rgba(45, 212, 191, ${alpha * 0.6})`;
                ctx.fill();
                // Glow
                if (this.size > 1.2) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
                    ctx.fillStyle = this.gold
                        ? `rgba(212, 160, 57, ${alpha * 0.06})`
                        : `rgba(45, 212, 191, ${alpha * 0.04})`;
                    ctx.fill();
                }
            }
        }

        const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 10000));
        for (let i = 0; i < count; i++) sparks.push(new Spark());

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            sparks.forEach(s => { s.update(); s.draw(); });
            requestAnimationFrame(animate);
        };
        animate();
    }

    // --- Custom Cursor ---
    const cursor = document.getElementById('cursor');
    const trail = document.getElementById('cursorTrail');

    if (cursor && trail && window.innerWidth > 768) {
        let mx = 0, my = 0, cx = 0, cy = 0, tx = 0, ty = 0;

        document.addEventListener('mousemove', e => {
            mx = e.clientX;
            my = e.clientY;
        });

        const moveCursor = () => {
            // Cursor: fast follow
            cx += (mx - cx) * 0.2;
            cy += (my - cy) * 0.2;
            cursor.style.left = cx + 'px';
            cursor.style.top = cy + 'px';

            // Trail: slower follow
            tx += (mx - tx) * 0.08;
            ty += (my - ty) * 0.08;
            trail.style.left = tx + 'px';
            trail.style.top = ty + 'px';

            requestAnimationFrame(moveCursor);
        };
        moveCursor();

        // Hover state on interactive elements
        document.querySelectorAll('a, button, .bento-card, .team-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // --- Magnetic buttons ---
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // --- 3D Tilt ---
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotX = (y - 0.5) * -8;
            const rotY = (x - 0.5) * 8;
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.01)`;

            // Glow follow
            const glow = card.querySelector('.bento-glow');
            if (glow) {
                card.style.setProperty('--mx', (x * 100) + '%');
                card.style.setProperty('--my', (y * 100) + '%');
            }
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // --- Navbar scroll ---
    const nav = document.getElementById('nav');
    const toTop = document.getElementById('toTop');

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
        if (toTop) toTop.classList.toggle('visible', window.scrollY > 500);
    });

    // --- Back to top ---
    if (toTop) {
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Mobile nav ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });

    // --- Hero text reveal ---
    function triggerHeroReveal() {
        const rows = document.querySelectorAll('.reveal-text');
        rows.forEach((row, i) => {
            setTimeout(() => row.classList.add('visible'), i * 150);
        });

        const fades = document.querySelectorAll('.hero-content .reveal-fade');
        fades.forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), rows.length * 150 + 200 + i * 200);
        });
    }

    // --- Scroll-triggered reveals ---
    const revealElements = document.querySelectorAll(
        '.bento-card, .team-card, .about-grid, .section-label, .section-title, .contact-email, .about-stats, .cta-inner'
    );

    revealElements.forEach(el => el.classList.add('fade-in'));

    // Stagger children in grids
    document.querySelectorAll('.bento, .team-grid, .team-solo').forEach(grid => {
        grid.querySelectorAll('.fade-in').forEach((item, i) => {
            item.style.transitionDelay = (i * 0.12) + 's';
        });
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));

    // --- Active nav link ---
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        navItems.forEach(item => {
            item.style.color = '';
            if (item.getAttribute('href') === '#' + current) {
                item.style.color = 'var(--white)';
            }
        });
    });
});
