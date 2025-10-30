// ===========================
// SMOOTH SCROLL FOR NAVIGATION
// ===========================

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

// ===========================
// INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in sections
const fadeInElements = document.querySelectorAll('.fade-in');
fadeInElements.forEach(element => {
    observer.observe(element);
});

// ===========================
// BACK TO TOP BUTTON
// ===========================

const backToTopButton = document.getElementById('backToTop');

// Show/hide button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

// Scroll to top when button is clicked
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// NAVIGATION ACTIVE STATE
// ===========================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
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

// ===========================
// SKILL CARDS ANIMATION
// ===========================

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ===========================
// PROJECT CARDS HOVER EFFECT
// ===========================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===========================
// CURSOR TRAIL EFFECT (OPTIONAL)
// ===========================

// Add subtle cursor glow effect on hover
const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// ===========================
// PROFILE IMAGE ERROR HANDLING
// ===========================

const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    profileImage.addEventListener('error', function() {
        console.log('Profile image not found. Placeholder will be displayed.');
    });
}

// ===========================
// NAVIGATION SCROLL EFFECT
// ===========================

const nav = document.querySelector('.nav');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow when scrolling
    if (scrollTop > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(11, 61, 145, 0.3)';
    } else {
        nav.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ===========================
// CONSOLE MESSAGE
// ===========================

console.log('%c👋 Welcome to Mohd Numaan\'s Portfolio!', 'color: #1E90FF; font-size: 20px; font-weight: bold;');
console.log('%cDesigned & Developed with ❤️', 'color: #FFFFFF; font-size: 14px;');

// ===========================
// INITIALIZATION
// ===========================

// Trigger initial check for visible sections
window.dispatchEvent(new Event('scroll'));

// Log that the app is ready
console.log('✅ Portfolio website loaded successfully!');