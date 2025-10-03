// Modern Chef Dmitry Website - Vanilla JavaScript
// No jQuery required!

document.addEventListener('DOMContentLoaded', function() {

    // ===============================================
    // Smooth Scrolling Navigation
    // ===============================================
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===============================================
    // Contact Form Handling
    // ===============================================
    const contactForm = document.getElementById('contact-form');
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Clear previous messages
        errorMessage.textContent = '';
        successMessage.textContent = '';

        // Get form values
        const formData = new FormData();
        formData.append('name', document.getElementById('contact-name').value.trim());
        formData.append('email', document.getElementById('contact-email').value.trim());
        formData.append('message', document.getElementById('contact-message').value.trim());

        // Get Turnstile response
        const turnstileResponse = document.querySelector('[name="cf-turnstile-response"]');
        if (turnstileResponse) {
            formData.append('cf-turnstile-response', turnstileResponse.value);
        }

        // Basic validation
        if (!formData.get('name') || !formData.get('email') || !formData.get('message')) {
            errorMessage.textContent = 'Please fill in all required fields.';
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.get('email'))) {
            errorMessage.textContent = 'Please enter a valid email address.';
            return;
        }

        // Disable submit button during submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        try {
            const response = await fetch('/contact', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.email_sent === 'success') {
                successMessage.textContent = 'Thank you for contacting us! We\'ll get back to you soon.';
                contactForm.reset();

                // Reset Turnstile if available
                if (typeof turnstile !== 'undefined') {
                    turnstile.reset();
                }
            } else {
                errorMessage.textContent = 'There was an error sending your message. Please try again or call us directly.';
            }
        } catch (error) {
            console.error('Form submission error:', error);
            errorMessage.textContent = 'Network error. Please check your connection and try again, or call us at (416) 399-7077.';
        } finally {
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });

    // ===============================================
    // Intersection Observer for Animations
    // ===============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for fade-in animations
    const animatedElements = document.querySelectorAll('.service-item, .faq-item, .about-grid');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===============================================
    // Lazy Loading Images Enhancement
    // ===============================================
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading natively
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src; // Trigger loading
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    // ===============================================
    // Performance: Reduce motion for users who prefer it
    // ===============================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        document.querySelectorAll('*').forEach(el => {
            el.style.animation = 'none';
            el.style.transition = 'none';
        });
    }

    // ===============================================
    // Add active state to navigation on scroll
    // ===============================================
    let lastScrollPosition = 0;
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navButtons.forEach(btn => {
                    if (btn.getAttribute('data-target') === sectionId) {
                        btn.style.background = 'rgba(255, 255, 255, 0.3)';
                    } else {
                        btn.style.background = 'rgba(255, 255, 255, 0.15)';
                    }
                });
            }
        });

        lastScrollPosition = scrollPosition;
    });

    // ===============================================
    // Accessibility: Keyboard navigation improvements
    // ===============================================
    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ===============================================
    // Console message for developers
    // ===============================================
    console.log('%cChef Dmitry Website 🍴', 'font-size: 20px; font-weight: bold; color: #e67e22;');
    console.log('%cModern, accessible, and performant!', 'font-size: 14px; color: #2c3e50;');
    console.log('%cBuilt with vanilla JavaScript - no jQuery needed!', 'font-size: 12px; color: #27ae60;');
});
