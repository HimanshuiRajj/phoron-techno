/**
 * PHORON TECHNO SOLUTIONS - MAIN JAVASCRIPT
 * Professional Industrial Company Website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHeader();
    initMobileNav();
    initDropdowns();
    initSmoothScroll();
    initContactForm();
    initAnimations();
    initStatsCounter();
});

/**
 * Header Scroll Effect
 */
function initHeader() {
    const header = document.querySelector('.header');
    
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');
    
    if (!mobileToggle || !nav) return;
    
    mobileToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('nav-open');
    });
    
    // Close nav when clicking on a link
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mobileToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
        });
    });

    // Close mobile nav/dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.nav') && !e.target.closest('.mobile-toggle')) {
                mobileToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.classList.remove('nav-open');

                // close any opened dropdowns
                const openDropdowns = document.querySelectorAll('.dropdown.active');
                openDropdowns.forEach(d => d.classList.remove('active'));
            }
        }
    });
}

/**
 * Mobile Dropdowns
 */
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        
        if (!toggle) return;
        
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });
}

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Contact Form Validation
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearFormErrors(contactForm);
        
        // Validate fields
        let isValid = true;
        
        // Name validation
        const nameField = contactForm.querySelector('[name="name"]');
        if (nameField && !validateRequired(nameField.value)) {
            showFieldError(nameField, 'Please enter your name');
            isValid = false;
        }
        
        // Email validation
        const emailField = contactForm.querySelector('[name="email"]');
        if (emailField) {
            if (!validateRequired(emailField.value)) {
                showFieldError(emailField, 'Please enter your email');
                isValid = false;
            } else if (!validateEmail(emailField.value)) {
                showFieldError(emailField, 'Please enter a valid email address');
                isValid = false;
            }
        }
        
        // Phone validation
        const phoneField = contactForm.querySelector('[name="phone"]');
        if (phoneField && !validateRequired(phoneField.value)) {
            showFieldError(phoneField, 'Please enter your phone number');
            isValid = false;
        }
        
        // Subject validation
        const subjectField = contactForm.querySelector('[name="subject"]');
        if (subjectField && !validateRequired(subjectField.value)) {
            showFieldError(subjectField, 'Please enter a subject');
            isValid = false;
        }
        
        // Message validation
        const messageField = contactForm.querySelector('[name="message"]');
        if (messageField && !validateRequired(messageField.value)) {
            showFieldError(messageField, 'Please enter your message');
            isValid = false;
        }
        
        // Service selection validation
        const serviceField = contactForm.querySelector('[name="service"]');
        if (serviceField && !validateRequired(serviceField.value)) {
            showFieldError(serviceField, 'Please select a service');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showFormSuccess(contactForm);
            
            // Reset form
            contactForm.reset();
            
            // In production, you would submit the form here
            // submitForm(contactForm);
        }
    });
    
    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup) {
                formGroup.classList.remove('error');
            }
        });
    });
}

/**
 * Validation Helpers
 */
function validateRequired(value) {
    return value.trim() !== '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.classList.add('error');
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
}

function clearFormErrors(form) {
    const errorGroups = form.querySelectorAll('.form-group.error');
    errorGroups.forEach(group => {
        group.classList.remove('error');
    });
}

function showFormSuccess(form) {
    // Remove existing success message
    const existingSuccess = form.querySelector('.form-success');
    if (existingSuccess) {
        existingSuccess.remove();
    }
    
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.style.cssText = `
        background: #27ae60;
        color: white;
        padding: 15px;
        border-radius: 4px;
        margin-bottom: 20px;
        text-align: center;
        animation: fadeInUp 0.5s ease;
    `;
    successDiv.innerHTML = `
        <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
        Thank you! Your message has been sent successfully. We will get back to you soon.
    `;
    
    form.insertBefore(successDiv, form.firstChild);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

/**
 * Scroll Animations
 */
function initAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .feature-item, .team-card, .stat-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

/**
 * Stats Counter Animation
 */
function initStatsCounter() {
    const statItems = document.querySelectorAll('.stat-item h3');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent);
                animateCounter(target, 0, finalValue, 2000);
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    statItems.forEach(item => {
        observer.observe(item);
    });
}

function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let current = start;
    
    const timer = setInterval(() => {
        current += increment * Math.ceil(range / 50);
        
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        element.textContent = current + '+';
    }, Math.max(stepTime, 30));
}

/**
 * Utility Functions
 */

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Lazy load images
function lazyLoadImages() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Preload critical resources
function preloadResources() {
    const criticalResources = [
        // Add critical CSS or font URLs here
    ];
    
    criticalResources.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = url;
        link.as = 'style';
        document.head.appendChild(link);
    });
}

// Initialize lazy loading on page load
window.addEventListener('load', lazyLoadImages);

// Handle resize events
window.addEventListener('resize', debounce(() => {
    // Close mobile nav on resize to desktop
    if (window.innerWidth > 768) {
        const mobileToggle = document.querySelector('.mobile-toggle');
        const nav = document.querySelector('.nav');
        
        if (mobileToggle && nav) {
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('nav-open');
        }
    }
}, 250));

// Add CSS for nav-open body state
const style = document.createElement('style');
style.textContent = `
    body.nav-open {
        overflow: hidden;
    }
`;
document.head.appendChild(style);
