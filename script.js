/* ========================================
   MODERN PORTFOLIO WEBSITE - JAVASCRIPT
   Interactive features, smooth scrolling, and form handling
   ======================================== */

// ========== DOCUMENT READY ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    setupSmoothScroll();
    setupFormHandling();
    setupNavigation();
    setupScrollEffects();
}

// ========== SMOOTH SCROLL FUNCTIONALITY ==========
function setupSmoothScroll() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get the target section
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll to target
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open (for future mobile menu implementation)
                closeMobileMenu();
            }
        });
    });
    
    // Handle button smooth scroll
    const ctaButtons = document.querySelectorAll('.btn[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = button.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ========== NAVIGATION ACTIVE STATE ==========
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========== FORM HANDLING ==========
function setupFormHandling() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            submitForm(name, email, message);
        });
    }
}

// ========== EMAIL VALIDATION ==========
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ========== FORM SUBMISSION ==========
function submitForm(name, email, message) {
    // Get the form button
    const submitButton = document.querySelector('.contact-form button');
    const originalText = submitButton.textContent;
    
    // Disable button and show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    
    // Simulate API call (in production, this would send to a backend)
    setTimeout(() => {
        // Show success message
        showNotification(`Thanks for reaching out, ${name}! I'll get back to you soon.`, 'success');
        
        // Reset form
        document.getElementById('contactForm').reset();
        
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;
        
        // Log the message (in production, send to backend)
        console.log('Form submitted:', { name, email, message });
    }, 1500);
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        font-weight: 500;
        z-index: 10000;
        animation: slideInNotification 0.3s ease-out;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981';
        notification.style.color = 'white';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
        notification.style.color = 'white';
    } else {
        notification.style.backgroundColor = '#6366f1';
        notification.style.color = 'white';
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ========== SCROLL EFFECTS ==========
function setupScrollEffects() {
    // Animate elements on scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe skill cards and contact cards
    const animateElements = document.querySelectorAll('.skill-card, .contact-card, .info-item');
    animateElements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ========== MOBILE MENU HELPER ==========
function closeMobileMenu() {
    // Placeholder for future mobile menu implementation
    // This can be expanded when adding a hamburger menu
}

// ========== UTILITY: ADD ANIMATION TO DOCUMENT ==========
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInNotification {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutNotification {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== INITIALIZE ANIMATIONS ==========
addAnimationStyles();

// ========== ACTIVE NAV LINK STYLING ==========
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
        font-weight: 700;
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ========== PERFORMANCE: LAZY LOAD IMAGES (Future Enhancement) ==========
// This function can be used when adding images to the portfolio
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-lazy]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.lazy;
                    image.removeAttribute('data-lazy');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// ========== KEYBOARD ACCESSIBILITY ==========
document.addEventListener('keydown', (e) => {
    // Escape key closes any modals (if implemented)
    if (e.key === 'Escape') {
        closeAllModals();
    }
    
    // Tab key for accessibility
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

function closeAllModals() {
    // Placeholder for modal closing logic
}

// ========== CONSOLE MESSAGE ==========
console.log('%c🚀 Welcome to Yashita Shreya\'s Portfolio!', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and Vanilla JavaScript', 'font-size: 14px; color: #64748b;');
