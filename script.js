// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const typewriter = document.getElementById('typewriter');
const contactForm = document.getElementById('contactForm');
const preloader = document.getElementById('preloader');

// ===== Preloader Logic =====
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
    // Force scroll to top on refresh
    window.scrollTo(0, 0);

    // Initialize morphing icon
    initMorphingIcon();

    // Initialize looping logo icons
    initLoopingLogo();

    // Reduced to 2.5s for a snappier entrance
    setTimeout(() => {
        preloader.classList.add('fade-out');

        // Start hero animations after preloader is gone
        setTimeout(() => {
            initHeroEntrance();
        }, 200);
    }, 2500);
});

function initLoopingLogo() {
    const logoContainers = document.querySelectorAll('.navbar-logo-morph');

    logoContainers.forEach(container => {
        const icons = container.querySelectorAll('i');
        let current = 0;

        function cycle() {
            // Remove previous active/exit states
            icons.forEach(i => i.classList.remove('active', 'exit'));

            // Set exit for the one that was just active
            const prev = (current - 1 + icons.length) % icons.length;
            icons[prev].classList.add('exit');

            // Set current as active
            icons[current].classList.add('active');

            current = (current + 1) % icons.length;
            setTimeout(cycle, 2500); // Cycle every 2.5 seconds
        }

        cycle();
    });
} const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playClickSound() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // Layer 1: The "click" of the key switch
    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(1800, now);
    osc1.frequency.exponentialRampToValueAtTime(900, now + 0.01);
    gain1.gain.setValueAtTime(0.02, now);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.01);
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);

    // Layer 2: The "thud" of the key bottoming out
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(250, now);
    osc2.frequency.exponentialRampToValueAtTime(100, now + 0.05);
    gain2.gain.setValueAtTime(0.04, now);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);

    osc1.start(now);
    osc1.stop(now + 0.01);
    osc2.start(now);
    osc2.stop(now + 0.05);
}

function initClickSounds() {
    const clickables = document.querySelectorAll('.btn, .social-link, .nav-link, .mobile-link, .project-link, .interest-item, .contact-social, .logo, button');

    clickables.forEach(el => {
        el.addEventListener('mousedown', playClickSound);
    });
}

function initMorphingIcon() {
    const elements = document.querySelectorAll('.morphing-icon i, .morphing-icon .morphing-text');
    let current = 0;

    function next() {
        if (current < elements.length) {


            // Remove previous exit state
            if (current > 0) {
                elements[current - 1].classList.remove('active');
                elements[current - 1].classList.add('exit');
            }

            // Set current as active
            elements[current].classList.add('active');

            current++;
            // Switch elements every 0.6s
            setTimeout(next, 600);
        }
    }

    // Start sequence
    next();

    // Initialize click sounds
    initClickSounds();
}

// Resume AudioContext on first interaction
['click', 'touchstart', 'mousedown', 'keydown'].forEach(event => {
    document.addEventListener(event, () => {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }, { once: true });
});

function initHeroEntrance() {
    const heroElements = document.querySelectorAll('.hero-content > *, .hero-visual');
    const navElements = document.querySelectorAll('.nav-container > *');

    // Animate Nav
    navElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animate Hero Elements with stagger
    heroElements.forEach((el, index) => {
        el.classList.add('reveal'); // Ensure it has reveal class
        setTimeout(() => {
            el.classList.add('active');
        }, index * 150); // Stagger every 150ms
    });

    // Expand background spheres
    document.querySelectorAll('.gradient-sphere').forEach(sphere => {
        sphere.style.transition = 'transform 3s ease-out';
        sphere.style.transform = 'scale(1.2)';
    });
}

// ===== Navbar Scroll Effect =====
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    lastScrollY = window.scrollY;
});

// ===== Mobile Menu Toggle =====
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// ===== Typewriter Effect =====
const phrases = [
    'AI/ML Developer',
    'Full Stack Developer',
    'Problem Solver',
    'Chess Enthusiast',
    'Creative Designer'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typewriter.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typewriter.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500; // Pause before next phrase
    }

    setTimeout(typeEffect, typingSpeed);
}

// Start typewriter effect
typeEffect();

// ===== Smooth Scroll for Navigation Links =====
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

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Unobserve once animation is triggered
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with reveal classes
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.section-header, .project-card, .skill-category, .achievement-card, .contact-info, .contact-form, .about-content, .about-visual, .interest-item');

    revealElements.forEach((el, index) => {
        el.classList.add('reveal');

        // Add staggering to grid items
        if (el.classList.contains('project-card') ||
            el.classList.contains('skill-category') ||
            el.classList.contains('achievement-card')) {
            el.classList.add('reveal-stagger');
            el.style.setProperty('--delay', (index % 3) + 1);
        }

        observer.observe(el);
    });
}

initScrollAnimations();

// ===== Contact Form Handling =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Create mailto link
    const mailtoLink = `mailto:itzaaryan360@gmail.com?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(message)}%0A%0AFrom: ${name}%0AEmail: ${email}`;

    // Open email client
    window.location.href = mailtoLink;

    // Reset form
    contactForm.reset();

    // Show success feedback
    showNotification('Opening email client...');
});

// ===== Notification System =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        padding: 16px 24px;
        background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
        color: white;
        border-radius: 12px;
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    const slideInStyles = document.createElement('style');
    slideInStyles.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(slideInStyles);

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Parallax Effect for Hero =====
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    if (scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroVisual.style.transform = `translateY(${scrollY * 0.2}px)`;
        hero.style.opacity = 1 - (scrollY / window.innerHeight) * 0.5;
    }
});

// ===== Skill Tags Hover Effect =====
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
    });

    tag.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// ===== Active Navigation Link Highlighting =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active link styles
const activeStyles = document.createElement('style');
activeStyles.textContent = `
    .nav-link.active {
        color: var(--text-primary);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(activeStyles);

// ===== Floating Badges Animation Enhancement =====
const floatingBadges = document.querySelectorAll('.floating-badge');

floatingBadges.forEach((badge, index) => {
    badge.addEventListener('mouseenter', () => {
        badge.style.transform = 'scale(1.2) translateY(-10px)';
        badge.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.3)';
    });

    badge.addEventListener('mouseleave', () => {
        badge.style.transform = '';
        badge.style.boxShadow = '';
    });
});

// ===== 3D Tilt Effect for Cards =====
const tiltCards = document.querySelectorAll('.project-card, .skill-category, .achievement-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.15s ease';
    });
});

// ===== Magnetic Button Effect =====
const magneticBtns = document.querySelectorAll('.btn, .social-link');

magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// Text reveals are now handled by the main Intersection Observer in initScrollAnimations()

// ===== Smooth Counter Animation =====
const counters = document.querySelectorAll('.stat-number');

const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const endValue = parseInt(target.textContent);
            let startValue = 0;
            const duration = 2000;
            const increment = endValue / (duration / 16);

            const counter = setInterval(() => {
                startValue += increment;
                if (startValue >= endValue) {
                    target.textContent = endValue + '+';
                    clearInterval(counter);
                } else {
                    target.textContent = Math.floor(startValue) + '+';
                }
            }, 16);

            countObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => countObserver.observe(counter));

// ===== Glow Effect Following Mouse =====
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.project-card, .skill-category, .achievement-card');

    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ===== Interest Popup Logic =====
const interestItems = document.querySelectorAll('.interest-item');
let activePopup = null;

// Create popup element
const popup = document.createElement('div');
popup.className = 'interest-popup';
popup.innerHTML = `
    <div class="interest-popup-arrow"></div>
    <div class="interest-popup-header">
        <i class=""></i>
        <span class="popup-title"></span>
    </div>
    <div class="interest-popup-body"></div>
`;
document.body.appendChild(popup);

interestItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();

        const rect = item.getBoundingClientRect();
        const details = item.getAttribute('data-details');
        const title = item.querySelector('span').textContent;
        const iconClass = item.querySelector('i').className;

        // Update popup content
        popup.querySelector('.popup-title').textContent = title;
        popup.querySelector('.interest-popup-body').textContent = details;
        popup.querySelector('.interest-popup-header i').className = iconClass;

        // Position popup
        const popupWidth = 280;
        let left = rect.left + (rect.width / 2) - (popupWidth / 2);
        let top = rect.bottom + 15;

        // Keep within viewport
        if (left < 20) left = 20;
        if (left + popupWidth > window.innerWidth - 20) left = window.innerWidth - popupWidth - 20;

        popup.style.left = `${left}px`;
        popup.style.top = `${top}px`;

        // Position arrow
        const arrow = popup.querySelector('.interest-popup-arrow');
        const arrowLeft = rect.left + (rect.width / 2) - left - 6;
        arrow.style.left = `${arrowLeft}px`;

        // Toggle popup
        if (activePopup === item) {
            closePopup();
        } else {
            popup.classList.add('active');
            activePopup = item;
            item.style.borderColor = 'var(--accent)';
        }
    });
});

function closePopup() {
    popup.classList.remove('active');
    if (activePopup) {
        activePopup.style.borderColor = '';
        activePopup = null;
    }
}

// Close popup on click outside
document.addEventListener('click', (e) => {
    if (!popup.contains(e.target)) {
        closePopup();
    }
});

// Close popup on scroll
window.addEventListener('scroll', closePopup, { passive: true });

// ===== Console Easter Egg =====
console.log('%c👋 Hey there, curious developer!', 'font-size: 24px; font-weight: bold; color: #3F5E96;');
console.log('%cWant to connect? Reach out to me!', 'font-size: 14px; color: #a8b8d0;');
console.log('%c📧 itzaaryan360@gmail.com', 'font-size: 12px; color: #6b8cce;');

// ===== Interactive Dotted Background =====
class InteractiveDots {
    constructor() {
        this.canvas = document.getElementById('dotCanvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.dots = [];
        this.mouse = { x: -1000, y: -1000 };
        this.dotSpacing = 45;
        this.dotRadius = 1.5;
        this.mouseRadius = 180;
        this.pushForce = 0.6;
        this.ease = 0.04;

        this.init();
        this.animate();
        this.bindEvents();
    }

    init() {
        this.resize();
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.createDots();
    }

    createDots() {
        this.dots = [];
        const cols = Math.floor(this.width / this.dotSpacing) + 2;
        const rows = Math.floor(this.height / this.dotSpacing) + 2;

        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                const x = i * this.dotSpacing;
                const y = j * this.dotSpacing;
                this.dots.push({
                    x: x,
                    y: y,
                    baseX: x,
                    baseY: y,
                    vx: 0,
                    vy: 0
                });
            }
        }
    }

    bindEvents() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('resize', () => this.resize());

        // Mobile touch support
        window.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                this.mouse.x = e.touches[0].clientX;
                this.mouse.y = e.touches[0].clientY;
            }
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                this.mouse.x = e.touches[0].clientX;
                this.mouse.y = e.touches[0].clientY;
            }
        }, { passive: true });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.dots.forEach(dot => {
            const dx = this.mouse.x - dot.x;
            const dy = this.mouse.y - dot.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.mouseRadius) {
                const force = (this.mouseRadius - distance) / this.mouseRadius;
                const angle = Math.atan2(dy, dx);
                const pushX = Math.cos(angle) * force * this.pushForce * 50;
                const pushY = Math.sin(angle) * force * this.pushForce * 50;

                dot.vx -= pushX;
                dot.vy -= pushY;
            }

            // Return to base position
            dot.vx += (dot.baseX - dot.x) * this.ease;
            dot.vy += (dot.baseY - dot.y) * this.ease;

            // Friction
            dot.vx *= 0.9;
            dot.vy *= 0.9;

            dot.x += dot.vx;
            dot.y += dot.vy;

            // Draw dot
            const opacity = 0.35 + (distance < this.mouseRadius ? (1 - distance / this.mouseRadius) * 0.55 : 0);
            const size = this.dotRadius * (distance < this.mouseRadius ? 1 + (1 - distance / this.mouseRadius) * 1.2 : 1);

            this.ctx.beginPath();
            this.ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(204, 208, 207, ${opacity})`; // Using --accent color #CCD0CF equivalent
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
    new InteractiveDots();
});
