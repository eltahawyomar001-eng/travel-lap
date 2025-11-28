/**
 * TRAVEL LAB — MAIN JAVASCRIPT
 * Minimal vanilla JS for navigation and micro-interactions
 */

// =========================================
// MOBILE NAVIGATION TOGGLE
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const body = document.body;

    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', function() {
            // Toggle active classes
            navToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
            
            // Prevent body scroll when mobile nav is open
            if (mobileNav.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });

        // Close mobile nav when clicking a link
        const mobileNavLinks = mobileNav.querySelectorAll('a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                body.style.overflow = '';
            });
        });

        // Close mobile nav on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                navToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                body.style.overflow = '';
            }
        });
    }
});

// =========================================
// HEADER SCROLL EFFECT
// =========================================

let lastScrollTop = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class for styling
    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// =========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for internal anchors (not just "#")
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// =========================================
// FORM ENHANCEMENT (CONTACT PAGE)
// =========================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // In a real implementation, you would send this to your backend
        console.log('Form submitted:', data);
        
        // Show success message (placeholder)
        alert('Thank you for your message. We\'ll be in touch within 24 hours.');
        
        // Reset form
        contactForm.reset();
        
        // In production, integrate with your email service or CRM:
        // - Netlify Forms
        // - Formspree
        // - Custom backend endpoint
        // - HubSpot / Salesforce API
    });
    
    // Optional: Real-time validation
    const requiredFields = contactForm.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#B8936B';
            } else {
                this.style.borderColor = '';
            }
        });
    });
}

// =========================================
// LAZY LOAD IMAGES (PERFORMANCE)
// =========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// =========================================
// FADE-IN ON SCROLL (OPTIONAL)
// =========================================

// Uncomment this section if you want subtle fade-in animations on scroll
/*
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

// Add .fade-in class to elements you want to animate
document.querySelectorAll('.fade-in').forEach(el => {
    fadeInObserver.observe(el);
});

// Add this CSS to your stylesheet:
// .fade-in { opacity: 0; transform: translateY(20px); transition: all 0.6s ease-out; }
// .fade-in-visible { opacity: 1; transform: translateY(0); }
*/

// =========================================
// GET URL PARAMETERS (FOR CONTACT FORM)
// =========================================

// Auto-fill contact form based on URL parameters
// Example: contact.html?service=commercial-strategy
const urlParams = new URLSearchParams(window.location.search);
const serviceParam = urlParams.get('service');

if (serviceParam && contactForm) {
    const messageField = document.querySelector('#message');
    if (messageField && !messageField.value) {
        const serviceNames = {
            'commercial-strategy': 'Commercial Strategy & Performance',
            'change-management': 'Change Management & Enterprise Transformation',
            'distribution': 'Distribution & Partnership Strategy',
            'market-entry': 'Market Entry & ANZ Readiness'
        };
        
        const serviceName = serviceNames[serviceParam] || serviceParam;
        messageField.value = `I'm interested in discussing ${serviceName}.`;
        messageField.focus();
    }
}
