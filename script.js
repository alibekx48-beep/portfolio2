/**
 * PREMIUM PORTFOLIO - JAVASCRIPT ENGINE
 * Architecture: Modular, Event-Driven, Intersection Observer-based
 * Performance: Optimized with RAF, debounce, and lazy loading
 */
(function() {
    'use strict';

    // ======================
    // CORE MODULE
    // ======================
    const Core = {
        /**
         * Initialize all application modules
         */
        init() {
            this.cacheDOM();
            this.bindEvents();
            LoadingScreen.init();
            CustomCursor.init();
            ScrollProgress.init();
            Navbar.init();
            BackgroundCanvas.init();
            TypingEffect.init();
            ScrollReveal.init();
            StatsCounter.init();
            SkillsBars.init();
            ProjectsFilter.init();
            ProjectsModal.init();
            TestimonialsSlider.init();
            ContactForm.init();
            NewsletterForm.init();
            ScrollToTop.init();
        },

        cacheDOM() {
            this.window = window;
            this.document = document;
        },

        bindEvents() {
            // Handle resize with debounce
            let resizeTimeout;
            this.window.addEventListener('resize', () => {
                clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(() => {
                    BackgroundCanvas.resize();
                }, 250);
            });
        }
    };

    // ======================
    // UTILITY FUNCTIONS
    // ======================
    const Utils = {
        debounce(func, wait = 100) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        throttle(func, limit = 100) {
            let inThrottle;
            return function executedFunction(...args) {
                if (!inThrottle) {
                    func(...args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        validateEmail(email) {
            const re = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*@[a-z0-9][a-z0-9-]{0,61}[a-z0-9](?:\.[a-z0-9][a-z0-9-]{0,61}[a-z0-9])+$/;
            return re.test(String(email).toLowerCase());
        },

        animateValue(element, start, end, duration = 2000) {
            const range = end - start;
            const startTime = performance.now();

            const step = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const current = Math.floor(progress * range + start);
                element.textContent = current + '+';
                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            };

            requestAnimationFrame(step);
        },

        setCSSVariable(variable, value) {
            document.documentElement.style.setProperty(variable, value);
        },

        getScrollPercent() {
            const h = document.documentElement;
            const b = document.body;
            const st = 'scrollTop';
            const sh = 'scrollHeight';
            return (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
        }
    };

    // ======================
    // LOADING SCREEN
    // ======================
    const LoadingScreen = {
        element: null,
        loaderText: null,
        loaderPercentage: null,
        progress: 0,

        init() {
            this.element = document.getElementById('loading-screen');
            this.loaderText = this.element.querySelector('.loader-text');
            this.loaderPercentage = this.element.querySelector('.loader-percentage');

            this.simulateLoading();
        },

        simulateLoading() {
            const target = 100;
            const interval = setInterval(() => {
                this.progress += Math.random() * 15 + 5;
                if (this.progress >= target) {
                    this.progress = 100;
                    clearInterval(interval);
                    this.hide();
                }
                this.updateDisplay();
            }, 200);
        },

        updateDisplay() {
            this.loaderPercentage.textContent = `${Math.floor(this.progress)}%`;
        },

        hide() {
            setTimeout(() => {
                this.element.classList.add('hidden');
                setTimeout(() => {
                    this.element.style.display = 'none';
                }, 600);
            }, 500);
        }
    };

    // ======================
    // CUSTOM CURSOR
    // ======================
    const CustomCursor = {
        cursor: null,
        follower: null,
        cursorX: 0,
        cursorY: 0,
        followerX: 0,
        followerY: 0,
        isHovering: false,

        init() {
            // Skip on touch devices
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                this.cursor?.remove();
                this.follower?.remove();
                return;
            }

            this.cursor = document.getElementById('cursor');
            this.follower = document.getElementById('cursor-follower');

            if (!this.cursor || !this.follower) return;

            this.trackPosition();
            this.bindEvents();
        },

        trackPosition() {
            const updateFollower = () => {
                this.followerX += (this.cursorX - this.followerX) * 0.15;
                this.followerY += (this.cursorY - this.followerY) * 0.15;

                this.cursor.style.transform = `translate(${this.cursorX}px, ${this.cursorY}px)`;
                this.follower.style.transform = `translate(${this.followerX}px, ${this.followerY}px)`;

                requestAnimationFrame(updateFollower);
            };

            requestAnimationFrame(updateFollower);
        },

        bindEvents() {
            document.addEventListener('mousemove', (e) => {
                this.cursorX = e.clientX;
                this.cursorY = e.clientY;
            });

            document.addEventListener('mousedown', () => {
                this.cursor.classList.add('click');
            });

            document.addEventListener('mouseup', () => {
                this.cursor.classList.remove('click');
            });

            const hoverElements = document.querySelectorAll('a, button, input, textarea, select, .project-card, .tool-item');
            hoverElements.forEach(el => {
                el.addEventListener('mouseenter', () => this.setHover(true));
                el.addEventListener('mouseleave', () => this.setHover(false));
            });
        },

        setHover(isHover) {
            this.isHovering = isHover;
            if (isHover) {
                this.cursor.classList.add('hover');
                this.follower.classList.add('hover');
            } else {
                this.cursor.classList.remove('hover');
                this.follower.classList.remove('hover');
            }
        }
    };

    // ======================
    // SCROLL PROGRESS
    // ======================
    const ScrollProgress = {
        element: null,

        init() {
            this.element = document.getElementById('scroll-progress');
            if (!this.element) return;

            window.addEventListener('scroll', Utils.throttle(() => {
                const percent = Utils.getScrollPercent();
                this.element.style.width = `${percent}%`;
            }, 16));
        }
    };

    // ======================
    // NAVBAR
    // ======================
    const Navbar = {
        element: null,
        menu: null,
        toggle: null,
        links: null,
        mobileMenuOpen: false,

        init() {
            this.element = document.getElementById('navbar');
            this.menu = this.element.querySelector('.nav-menu');
            this.toggle = this.element.querySelector('.mobile-toggle');
            this.links = this.element.querySelectorAll('.nav-link');

            this.bindEvents();
            this.handleScroll();
        },

        bindEvents() {
            this.toggle.addEventListener('click', () => this.toggleMobileMenu());

            window.addEventListener('scroll', Utils.throttle(() => {
                this.handleScroll();
            }, 100));

            this.links.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }

                    if (this.mobileMenuOpen) {
                        this.toggleMobileMenu();
                    }

                    this.setActiveLink(link);
                });
            });
        },

        toggleMobileMenu() {
            this.mobileMenuOpen = !this.mobileMenuOpen;
            this.menu.classList.toggle('open');
            this.toggle.classList.toggle('active');
            this.toggle.setAttribute('aria-expanded', this.mobileMenuOpen);
            document.body.style.overflow = this.mobileMenuOpen ? 'hidden' : '';
        },

        handleScroll() {
            if (window.scrollY > 100) {
                this.element.classList.add('scrolled');
            } else {
                this.element.classList.remove('scrolled');
            }

            // Active link on scroll
            const sections = document.querySelectorAll('section[id]');
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 200;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            this.links.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        },

        setActiveLink(link) {
            this.links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    };

    // ======================
    // BACKGROUND CANVAS (PARTICLES)
    // ======================
    const BackgroundCanvas = {
        canvas: null,
        ctx: null,
        particles: [],
        animationId: null,
        width: 0,
        height: 0,
        mouse: { x: 0, y: 0 },

        init() {
            this.canvas = document.getElementById('bg-canvas');
            if (!this.canvas) return;

            this.ctx = this.canvas.getContext('2d');
            this.resize();
            this.initParticles();
            this.animate();
            this.bindEvents();
        },

        resize() {
            this.width = window.innerWidth;
            this.height = window.innerHeight;
            this.canvas.width = this.width;
            this.canvas.height = this.height;
        },

        initParticles() {
            const particleCount = Math.min(Math.floor((this.width * this.height) / 9000), 150);
            this.particles = [];

            for (let i = 0; i < particleCount; i++) {
                this.particles.push({
                    x: Math.random() * this.width,
                    y: Math.random() * this.height,
                    radius: Math.random() * 2 + 0.5,
                    vx: (Math.random() - 0.5) * 1.5,
                    vy: (Math.random() - 0.5) * 1.5,
                    color: `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.4 + 0.2})`
                });
            }
        },

        bindEvents() {
            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
            });
        },

        drawParticles() {
            this.particles.forEach(p => {
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fillStyle = p.color;
                this.ctx.fill();
            });
        },

        drawConnections() {
            const maxDistance = 100;
            for (let i = 0; i < this.particles.length; i++) {
                for (let j = i + 1; j < this.particles.length; j++) {
                    const dx = this.particles[i].x - this.particles[j].x;
                    const dy = this.particles[i].y - this.particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const opacity = (1 - distance / maxDistance) * 0.2;
                        this.ctx.beginPath();
                        this.ctx.strokeStyle = `rgba(0, 242, 255, ${opacity})`;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                        this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                        this.ctx.stroke();
                    }
                }
            }
        },

        updateParticles() {
            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > this.width) p.vx *= -1;
                if (p.y < 0 || p.y > this.height) p.vy *= -1;

                // Mouse interaction
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 50) {
                    const force = (50 - distance) / 50;
                    p.vx += (dx / distance) * force * 0.5;
                    p.vy += (dy / distance) * force * 0.5;
                }

                // Damping
                p.vx *= 0.98;
                p.vy *= 0.98;
            });
        },

        animate() {
            this.ctx.clearRect(0, 0, this.width, this.height);
            this.updateParticles();
            this.drawParticles();
            this.drawConnections();
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    };

    // ======================
    // TYPING EFFECT
    // ======================
    const TypingEffect = {
        element: null,
        words: ['Frontend Architect', 'UI/UX Engineer', 'Creative Developer', 'Performance Optimizer', 'Design System Expert'],
        wordIndex: 0,
        charIndex: 0,
        isDeleting: false,
        typeSpeed: 100,
        deleteSpeed: 50,
        pause: 2000,

        init() {
            this.element = document.getElementById('typing-text');
            if (!this.element) return;

            this.type();
        },

        type() {
            const currentWord = this.words[this.wordIndex];
            const fullWord = this.isDeleting
                ? currentWord.substring(0, this.charIndex--)
                : currentWord.substring(0, this.charIndex++);

            this.element.textContent = fullWord;

            let speed = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

            if (!this.isDeleting && this.charIndex === currentWord.length + 1) {
                speed = this.pause;
                this.isDeleting = true;
            } else if (this.isDeleting && this.charIndex === 0) {
                this.isDeleting = false;
                this.wordIndex = (this.wordIndex + 1) % this.words.length;
                speed = 500;
            }

            setTimeout(() => this.type(), speed);
        }
    };

    // ======================
    // SCROLL REVEAL (Intersection Observer)
    // ======================
    const ScrollReveal = {
        observer: null,
        elements: [],

        init() {
            this.elements = document.querySelectorAll('.reveal-on-scroll');
            if (this.elements.length === 0) return;

            const options = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15
            };

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        this.observer.unobserve(entry.target);
                    }
                });
            }, options);

            this.elements.forEach(el => this.observer.observe(el));
        }
    };

    // ======================
    // STATS COUNTER
    // ======================
    const StatsCounter = {
        observer: null,
        elements: [],

        init() {
            this.elements = document.querySelectorAll('.stat-number');
            if (this.elements.length === 0) return;

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.dataset.animated) {
                        const target = parseInt(entry.target.dataset.target);
                        Utils.animateValue(entry.target, 0, target, 2000);
                        entry.target.dataset.animated = 'true';
                        this.observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            this.elements.forEach(el => this.observer.observe(el));
        }
    };

    // ======================
    // SKILLS BARS
    // ======================
    const SkillsBars = {
        observer: null,
        elements: [],

        init() {
            this.elements = document.querySelectorAll('.skill-item');
            if (this.elements.length === 0) return;

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.dataset.animated) {
                        const progress = entry.target.dataset.progress;
                        const bar = entry.target.querySelector('.skill-progress');
                        bar.style.width = `${progress}%`;
                        entry.target.dataset.animated = 'true';
                        this.observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            this.elements.forEach(el => this.observer.observe(el));
        }
    };

    // ======================
    // PROJECTS FILTER
    // ======================
    const ProjectsFilter = {
        filterButtons: null,
        projectCards: null,
        sortSelect: null,

        init() {
            this.filterButtons = document.querySelectorAll('.filter-btn');
            this.projectCards = document.querySelectorAll('.project-card');
            this.sortSelect = document.getElementById('sort-select');

            if (!this.filterButtons.length) return;

            this.bindEvents();
        },

        bindEvents() {
            this.filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    this.filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const filter = btn.dataset.filter;
                    this.filterProjects(filter);
                });
            });

            if (this.sortSelect) {
                this.sortSelect.addEventListener('change', () => {
                    this.sortProjects(this.sortSelect.value);
                });
            }
        },

        filterProjects(category) {
            this.projectCards.forEach(card => {
                const cardCategory = card.dataset.category;
                if (category === 'all' || cardCategory === category) {
                    card.style.display = '';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        },

        sortProjects(method) {
            const grid = document.getElementById('projects-grid');
            const cards = Array.from(this.projectCards);
            const sorted = [...cards].sort((a, b) => {
                switch(method) {
                    case 'oldest':
                        return parseInt(a.dataset.date) - parseInt(b.dataset.date);
                    case 'name':
                        return a.dataset.name.localeCompare(b.dataset.name);
                    case 'newest':
                    default:
                        return parseInt(b.dataset.date) - parseInt(a.dataset.date);
                }
            });

            grid.style.opacity = '0';
            setTimeout(() => {
                sorted.forEach(card => grid.appendChild(card));
                grid.style.opacity = '1';
                grid.style.transition = 'opacity 0.3s ease';
            }, 200);
        }
    };

    // ======================
    // PROJECTS MODAL
    // ======================
    const ProjectsModal = {
        modal: null,
        currentSlide: 0,
        slides: null,
        projectData: {
            'Nexus Analytics': {
                title: 'Nexus Analytics Dashboard',
                category: 'Web Application',
                description: 'A comprehensive analytics platform featuring real-time data visualization, custom reporting capabilities, and AI-powered insights. Built with React, TypeScript, and D3.js for optimal performance and user experience.',
                year: '2024',
                client: 'Enterprise SaaS Company',
                liveUrl: '#',
                tech: ['React', 'D3.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
                slides: [1, 2, 3]
            },
            'FitTrack Pro': {
                title: 'FitTrack Pro',
                category: 'Mobile App',
                description: 'Cross-platform fitness application with comprehensive workout logging, nutrition tracking, social features, and personalized coaching algorithms.',
                year: '2023',
                client: 'Fitness Startup',
                liveUrl: '#',
                tech: ['React Native', 'Firebase', 'Redux', 'Node.js'],
                slides: [1, 2, 3]
            },
            // YANGI LOYIHALAR QO'SHILDI
            'Personal Portfolio': {
                title: 'Personal Portfolio',
                category: 'Web Application',
                description: 'A modern, responsive portfolio website designed to showcase my development skills and projects. Built with a focus on performance, accessibility, and clean code using HTML, CSS, and JavaScript.',
                year: '2024',
                client: 'Personal Project',
                liveUrl: '#',
                tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
                slides: [1, 2, 3]
            },
            'E-Commerce Site': {
                title: 'E-Commerce Platform',
                category: 'Web Application',
                description: 'A fully functional online shopping platform featuring product listings, shopping cart functionality, and a seamless checkout experience. Designed to demonstrate dynamic content handling and user interaction.',
                year: '2024',
                client: 'Client Project',
                liveUrl: '#',
                tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
                slides: [1, 2, 3]
            },
            'Website Design': {
                title: 'Modern UI/UX Design',
                category: 'UI/UX Design',
                description: 'A modern website design project focused on creating an exceptional user experience (UX). Features a clean, minimalist interface, intuitive navigation, and visually appealing layouts tailored for maximum user engagement.',
                year: '2024',
                client: 'Design Concept',
                liveUrl: '#',
                tech: ['UI/UX', 'Web Design', 'Figma', 'Prototyping'],
                slides: [1, 2, 3]
            },
            // TUGADI
            'Stellar UI Kit': {
                title: 'Stellar UI Kit',
                category: 'UI/UX Design',
                description: 'Comprehensive design system with 200+ accessible components, comprehensive documentation, and seamless dark/light mode integration.',
                year: '2024',
                client: 'Open Source Project',
                liveUrl: '#',
                tech: ['Figma', 'Storybook', 'SCSS', 'React'],
                slides: [1, 2, 3]
            },
            'EcomVerse': {
                title: 'EcomVerse',
                category: 'Web Application',
                description: 'Modern headless e-commerce platform with real-time inventory management, personalized shopping experiences, and integrated payment processing.',
                year: '2022',
                client: 'E-Commerce Brand',
                liveUrl: '#',
                tech: ['Next.js', 'Stripe', 'Prisma', 'Tailwind CSS'],
                slides: [1, 2, 3]
            },
            'DevFlow': {
                title: 'DevFlow CLI',
                category: 'Developer Tool',
                description: 'Command-line toolkit for developer productivity, featuring automated scaffolding, CI/CD pipeline integration, and performance monitoring.',
                year: '2023',
                client: 'Open Source Project',
                liveUrl: '#',
                tech: ['Node.js', 'CLI', 'Docker', 'GitHub Actions'],
                slides: [1, 2, 3]
            },
            'CloudSync': {
                title: 'CloudSync',
                category: 'Web Application',
                description: 'Collaborative workspace platform with real-time document editing, file sharing, team communication, and project management features.',
                year: '2021',
                client: 'SaaS Startup',
                liveUrl: '#',
                tech: ['Vue.js', 'WebSocket', 'AWS', 'PostgreSQL'],
                slides: [1, 2, 3]
            }
        },

        init() {
            this.modal = document.getElementById('project-modal');
            if (!this.modal) return;

            this.bindEvents();
        },

        bindEvents() {
            document.querySelectorAll('.btn-preview').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const card = btn.closest('.project-card');
                    const projectName = card.dataset.name;
                    this.openModal(projectName);
                });
            });

            this.modal.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
            this.modal.querySelector('.modal-backdrop').addEventListener('click', () => this.closeModal());
            this.modal.querySelector('.slider-prev').addEventListener('click', () => this.prevSlide());
            this.modal.querySelector('.slider-next').addEventListener('click', () => this.nextSlide());

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                    this.closeModal();
                }
            });
        },

        openModal(projectName) {
            const project = this.projectData[projectName];
            if (!project) return;

            this.modal.querySelector('.modal-title').textContent = project.title;
            this.modal.querySelector('.modal-category').textContent = project.category;
            this.modal.querySelector('.modal-description').textContent = project.description;
            
            this.modal.querySelector('.meta-item:nth-child(1) span').textContent = project.year;
            this.modal.querySelector('.meta-item:nth-child(2) span').textContent = project.client;
            this.modal.querySelector('.meta-item:nth-child(3) span').textContent = project.liveUrl;

            const techContainer = this.modal.querySelector('.tech-tags');
            techContainer.innerHTML = '';
            project.tech.forEach(tech => {
                const tag = document.createElement('span');
                tag.className = 'tech-tag';
                tag.textContent = tech;
                techContainer.appendChild(tag);
            });

            this.currentSlide = 0;
            this.updateSlider();

            this.modal.classList.add('active');
            this.modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        },

        closeModal() {
            this.modal.classList.remove('active');
            this.modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        },

        prevSlide() {
            const slides = this.modal.querySelectorAll('.slide');
            this.currentSlide = (this.currentSlide - 1 + slides.length) % slides.length;
            this.updateSlider();
        },

        nextSlide() {
            const slides = this.modal.querySelectorAll('.slide');
            this.currentSlide = (this.currentSlide + 1) % slides.length;
            this.updateSlider();
        },

        updateSlider() {
            const slides = this.modal.querySelectorAll('.slide');
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === this.currentSlide);
            });
        }
    };

    // ======================
    // TESTIMONIALS SLIDER
    // ======================
    const TestimonialsSlider = {
        track: null,
        slides: null,
        dots: null,
        prevBtn: null,
        nextBtn: null,
        currentIndex: 0,
        autoPlayInterval: null,
        autoPlayDelay: 5000,

        init() {
            this.track = document.getElementById('testimonials-track');
            if (!this.track) return;

            this.slides = this.track.querySelectorAll('.testimonial-slide');
            this.dots = document.querySelectorAll('#testimonials-dots .dot');
            this.prevBtn = document.querySelector('.testimonials-prev');
            this.nextBtn = document.querySelector('.testimonials-next');

            this.bindEvents();
            this.startAutoPlay();
        },

        bindEvents() {
            this.prevBtn?.addEventListener('click', () => this.goToPrev());
            this.nextBtn?.addEventListener('click', () => this.goToNext());

            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });

            // Touch/Swipe support
            let touchStartX = 0;
            let touchEndX = 0;

            this.track.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            this.track.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 50) {
                    if (diff > 0) this.goToNext();
                    else this.goToPrev();
                }
            }, { passive: true });
        },

        goToSlide(index) {
            this.currentIndex = index;
            this.slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === this.currentIndex);
            });
            this.dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === this.currentIndex);
            });
            this.resetAutoPlay();
        },

        goToNext() {
            const nextIndex = (this.currentIndex + 1) % this.slides.length;
            this.goToSlide(nextIndex);
        },

        goToPrev() {
            const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
            this.goToSlide(prevIndex);
        },

        startAutoPlay() {
            this.autoPlayInterval = setInterval(() => this.goToNext(), this.autoPlayDelay);
        },

        stopAutoPlay() {
            clearInterval(this.autoPlayInterval);
        },

        resetAutoPlay() {
            this.stopAutoPlay();
            this.startAutoPlay();
        }
    };

    // ======================
    // CONTACT FORM
    // ======================
    const ContactForm = {
        form: null,
        submitBtn: null,
        statusEl: null, 
        fields: {},
        errors: {},

        init() {
            this.form = document.getElementById('contact-form');
            if (!this.form) return;

            this.submitBtn = this.form.querySelector('#submit-btn');
            this.statusEl = this.form.querySelector('#form-status');

            this.fields = {
                name: this.form.querySelector('#name'),
                email: this.form.querySelector('#email'),
                subject: this.form.querySelector('#subject'),
                message: this.form.querySelector('#message')
            };

            this.bindEvents();
        },

        bindEvents() {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.validateAndSubmit();
            });

            // Real-time validation
            Object.values(this.fields).forEach(field => {
                field.addEventListener('input', Utils.debounce(() => {
                    this.validateField(field);
                }, 300));

                field.addEventListener('blur', () => {
                    this.validateField(field);
                });
            });
        },

        validateField(field) {
            const name = field.name;
            const value = field.value.trim();
            let error = '';

            switch(name) {
                case 'name':
                    if (!value) error = 'Name is required';
                    else if (value.length < 2) error = 'Name must be at least 2 characters';
                    break;
                case 'email':
                    if (!value) error = 'Email is required';
                    else if (!Utils.validateEmail(value)) error = 'Please enter a valid email';
                    break;
                case 'subject':
                    if (!value) error = 'Subject is required';
                    break;
                case 'message':
                    if (!value) error = 'Message is required';
                    else if (value.length < 10) error = 'Message must be at least 10 characters';
                    break;
            }

            this.errors[name] = error;
            this.updateFieldState(field, error);
            return !error;
        },

        updateFieldState(field, error) {
            const errorEl = this.form.querySelector(`#${field.name}-error`);
            if (errorEl) {
                errorEl.textContent = error;
            }

            field.classList.toggle('error', !!error);
            field.classList.toggle('success', !error && field.value.trim() !== '');
        },

        validateAndSubmit() {
            let isValid = true;
            Object.values(this.fields).forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            if (!isValid) {
                this.showStatus('Please fix the errors above', 'error');
                return;
            }

            // Simulate submission
            this.submitBtn.classList.add('loading');
            this.submitBtn.disabled = true;

            setTimeout(() => {
                this.submitBtn.classList.remove('loading');
                this.submitBtn.disabled = false;
                this.form.reset();

                // Reset field states
                Object.values(this.fields).forEach(field => {
                    field.classList.remove('error', 'success');
                    const errorEl = this.form.querySelector(`#${field.name}-error`);
                    if (errorEl) errorEl.textContent = '';
                });

                this.showStatus('Message sent successfully! I will get back to you soon.', 'success');

                setTimeout(() => {
                    this.statusEl.style.display = 'none';
                }, 5000);
            }, 2000);
        },

        showStatus(message, type) {
            this.statusEl.textContent = message;
            this.statusEl.className = `form-status ${type}`;
            this.statusEl.style.display = 'block';
        }
    };

    // ======================
    // NEWSLETTER FORM
    // ======================
    const NewsletterForm = {
        form: null,

        init() {
            this.form = document.getElementById('newsletter-form');
            if (!this.form) return;

            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = this.form.querySelector('input');
                if (Utils.validateEmail(input.value)) {
                    // Simulate subscription
                    const btn = this.form.querySelector('button');
                    btn.innerHTML = '<i class="fas fa-check"></i>';
                    btn.style.background = '#00ff88';
                    setTimeout(() => {
                        input.value = '';
                        btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                        btn.style.background = '';
                    }, 2000);
                }
            });
        }
    };

    // ======================
    // SCROLL TO TOP
    // ======================
    const ScrollToTop = {
        btn: null,

        init() {
            this.btn = document.getElementById('scroll-to-top');
            if (!this.btn) return;

            window.addEventListener('scroll', Utils.throttle(() => {
                if (window.scrollY > 500) {
                    this.btn.classList.add('visible');
                } else {
                    this.btn.classList.remove('visible');
                }
            }, 100));

            this.btn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    };

    // ======================
    // INITIALIZE APPLICATION
    // ======================
    document.addEventListener('DOMContentLoaded', () => {
        Core.init();
    });
})();