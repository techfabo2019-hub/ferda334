/* ============================================
   ULTRA-MODERN GAMING PORTFOLIO
   Interactive JavaScript Effects
   ============================================ */

// Smooth 3D Tilt Effect for Cards
class TiltEffect {
    constructor() {
        this.cards = document.querySelectorAll('.social-link, .stat-card');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', this.handleMouseMove.bind(this));
            card.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
        });
    }

    handleMouseMove(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px) scale(1.02)`;
        card.style.transition = 'none';
    }

    handleMouseLeave(e) {
        const card = e.currentTarget;
        card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    }
}

// Magnetic Button Effect
class MagneticEffect {
    constructor() {
        this.links = document.querySelectorAll('.social-link');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('mousemove', this.handleMouseMove.bind(this));
            link.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
        });
    }

    handleMouseMove(e) {
        const link = e.currentTarget;
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const icon = link.querySelector('.link-icon');
        const arrow = link.querySelector('.link-arrow');
        
        if (icon) {
            icon.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.1) rotate(5deg)`;
        }
        
        if (arrow) {
            arrow.style.transform = `translateX(${5 + x * 0.05}px)`;
        }
    }

    handleMouseLeave(e) {
        const link = e.currentTarget;
        const icon = link.querySelector('.link-icon');
        const arrow = link.querySelector('.link-arrow');
        
        if (icon) {
            icon.style.transform = 'translate(0, 0) scale(1) rotate(0)';
        }
        
        if (arrow) {
            arrow.style.transform = 'translateX(0)';
        }
    }
}

// Ripple Effect on Click
class RippleEffect {
    constructor() {
        this.links = document.querySelectorAll('.social-link');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', this.createRipple.bind(this));
        });
    }

    createRipple(e) {
        const link = e.currentTarget;
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
            z-index: 10;
        `;
        
        link.style.position = 'relative';
        link.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Smooth Scroll Reveal
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('.social-link, .stat-card, .header');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        this.elements.forEach(element => {
            observer.observe(element);
        });
    }
}

// Cursor Trail Effect
class CursorTrail {
    constructor() {
        this.trail = [];
        this.maxTrail = 20;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', this.handleMouseMove.bind(this));
    }

    handleMouseMove(e) {
        if (Math.random() > 0.7) {
            this.createTrailDot(e.clientX, e.clientY);
        }
    }

    createTrailDot(x, y) {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            background: linear-gradient(135deg, #a855f7, #ec4899);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: fade-out-trail 1s ease-out forwards;
        `;
        
        document.body.appendChild(dot);
        
        setTimeout(() => dot.remove(), 1000);
    }
}

// Add trail animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes fade-out-trail {
        from {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3);
        }
    }
`;
document.head.appendChild(trailStyle);

// Parallax Effect for Gradient Orbs
class ParallaxOrbs {
    constructor() {
        this.orbs = document.querySelectorAll('.gradient-orb');
        this.init();
    }

    init() {
        window.addEventListener('mousemove', this.handleMouseMove.bind(this));
    }

    handleMouseMove(e) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        this.orbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.05;
            const moveX = (x - 0.5) * 100 * speed;
            const moveY = (y - 0.5) * 100 * speed;
            
            orb.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }
}

// Stats Counter Animation
class StatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat-value');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                        this.animateValue(entry.target);
                        entry.target.classList.add('counted');
                    }
                });
            },
            { threshold: 0.5 }
        );

        this.stats.forEach(stat => observer.observe(stat));
    }

    animateValue(element) {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const number = parseInt(text.replace(/\D/g, ''));
        
        if (isNaN(number)) return;
        
        const duration = 2000;
        const steps = 60;
        const increment = number / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
                element.textContent = text;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (hasPlus ? '+' : '');
            }
        }, duration / steps);
    }
}

// Dynamic Gradient Animation
class GradientAnimation {
    constructor() {
        this.title = document.querySelector('.main-title');
        this.init();
    }

    init() {
        if (!this.title) return;
        
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            const color1 = `hsl(${hue}, 70%, 60%)`;
            const color2 = `hsl(${(hue + 60) % 360}, 70%, 60%)`;
            const color3 = `hsl(${(hue + 120) % 360}, 70%, 60%)`;
            
            this.title.style.background = `linear-gradient(135deg, ${color1}, ${color2}, ${color3})`;
            this.title.style.backgroundClip = 'text';
            this.title.style.webkitBackgroundClip = 'text';
        }, 50);
    }
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all interactive effects
    new TiltEffect();
    new MagneticEffect();
    new RippleEffect();
    new ScrollReveal();
    new CursorTrail();
    new ParallaxOrbs();
    new StatsCounter();
    new GradientAnimation();
    
    // Add smooth transitions to all cards
    const cards = document.querySelectorAll('.social-link, .stat-card');
    cards.forEach(card => {
        card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    
    // Console easter egg
    console.log('%c🎮 GAMING PORTFOLIO 🎮', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #a855f7, #ec4899); -webkit-background-clip: text; color: transparent;');
    console.log('%cBuilt with modern web technologies', 'font-size: 14px; color: #a855f7;');
    
    // Add loaded class to body
    document.body.classList.add('loaded');
});

// Performance optimization - Throttle scroll and mouse events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Add any scroll-based animations here
    }, 10);
});

// Smooth page transitions
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles for keyboard navigation
const keyboardStyle = document.createElement('style');
keyboardStyle.textContent = `
    .keyboard-nav *:focus {
        outline: 2px solid #a855f7;
        outline-offset: 4px;
        border-radius: 0.5rem;
    }
`;
document.head.appendChild(keyboardStyle);
