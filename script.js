/**
 * Grand Elegance Hall - Digital Platform
 * JavaScript functionality for bookings, gallery filtering, and interactions
 */

// ===========================
// Configuration
// ===========================

const CONFIG = {
    toastDuration: 4000,
    animationDuration: 300,
};

// Sample testimonials for rotation
const testimonials = [
    {
        name: 'Anjali Rajput',
        event: 'Wedding • June 2023',
        text: 'Grand Elegance transformed our wedding day into a fairy tale. The attention to detail was impeccable!'
    },
    {
        name: 'Rajesh Kumar',
        event: 'Corporate Event • April 2024',
        text: 'Amazing infrastructure and hospitality. The AV team is top-notch and the catering was exceptional.'
    }
];

// ===========================
// DOM Ready
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupAccessibility();
});

function initializeApp() {
    console.log('Grand Elegance Hall Platform Initialized');
    setMinDateForBooking();
}

// ===========================
// Navigation & Menu
// ===========================

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('active');
    });
});

// ===========================
// Smooth Scrolling
// ===========================

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===========================
// Booking Form Handlers
// ===========================

function handleBooking(event) {
    event.preventDefault();

    const eventDate = document.getElementById('event-date').value;
    const guestCount = document.getElementById('guest-count').value;
    const eventType = document.getElementById('event-type').value;

    // Validate form
    if (!eventDate || !guestCount || !eventType) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    // Check if date is valid
    const selectedDate = new Date(eventDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        showToast('Please select a future date', 'error');
        return;
    }

    // Format date
    const formattedDate = selectedDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Show confirmation
    const summary = `${eventType.charAt(0).toUpperCase() + eventType.slice(1)} for ${guestCount} guests on ${formattedDate}`;
    
    showToast(`Availability checked for: ${summary}`, 'success');
    
    // Log booking inquiry (in real app, send to server)
    logBookingInquiry({
        eventDate,
        guestCount,
        eventType,
        timestamp: new Date()
    });

    // Reset form
    event.target.reset();
}

function setMinDateForBooking() {
    const dateInput = document.getElementById('event-date');
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${year}-${month}-${day}`;
    }
}

function logBookingInquiry(data) {
    console.log('Booking Inquiry:', data);
    // In production, send to backend API
    // fetch('/api/bookings', { method: 'POST', body: JSON.stringify(data) })
}

// ===========================
// Gallery Filtering
// ===========================

function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filter items
    items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
            }, 10);
        } else {
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.display = 'none';
            }, CONFIG.animationDuration);
        }
    });
}

// ===========================
// Pricing & Package Selection
// ===========================

function selectPackage(packageName) {
    // Scroll to booking section
    scrollToSection('booking');
    
    // Pre-populate form or show message
    showToast(`${packageName} package selected. Let's check availability!`, 'info');
    
    // Log package selection
    logPackageSelection(packageName);
}

function logPackageSelection(packageName) {
    console.log('Package Selected:', packageName);
    // In production, track analytics
    // analytics.track('package_selected', { package: packageName })
}

// ===========================
// Contact Form Handler
// ===========================

function handleContactForm(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const eventDetails = document.getElementById('event-details').value.trim();

    // Validate
    if (!name || !email || !phone || !eventDetails) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    // Validate email
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    // Validate phone
    if (!isValidPhone(phone)) {
        showToast('Please enter a valid phone number', 'error');
        return;
    }

    // Disable submit button
    const submitBtn = event.target.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Simulate sending (in production, connect to backend)
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        showToast('Inquiry sent successfully! We\'ll contact you soon.', 'success');
        
        // Log inquiry
        logContactInquiry({
            name,
            email,
            phone,
            eventDetails,
            timestamp: new Date()
        });

        // Reset form
        event.target.reset();
    }, 1500);
}

function logContactInquiry(data) {
    console.log('Contact Inquiry:', data);
    // In production, send to backend API
    // fetch('/api/inquiries', { method: 'POST', body: JSON.stringify(data) })
}

// ===========================
// Validation Functions
// ===========================

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function isValidPhone(phone) {
    const regex = /^[+]?[\d\s-()]{10,}$/;
    return regex.test(phone);
}

// ===========================
// Toast Notifications
// ===========================

function showToast(message, type = 'info') {
    // Create container if doesn't exist
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 400px;
        `;
        document.body.appendChild(container);
        addToastStyles();
    }

    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    
    const icon = getToastIcon(type);
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${escapeHtml(message)}</span>
            <button class="toast-close" aria-label="Close notification">×</button>
        </div>
    `;

    container.appendChild(toast);

    // Close button handler
    toast.querySelector('.toast-close').addEventListener('click', () => {
        removeToast(toast);
    });

    // Auto remove
    const timeoutId = setTimeout(() => {
        removeToast(toast);
    }, CONFIG.toastDuration);

    // Clear timeout on manual close
    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(timeoutId);
    });

    return toast;
}

function removeToast(toast) {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(400px)';
    
    setTimeout(() => {
        toast.remove();
    }, 300);
}

function getToastIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    return icons[type] || icons.info;
}

function addToastStyles() {
    if (document.getElementById('toast-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
        .toast {
            background: white;
            padding: 16px;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            animation: slideInRight 0.3s ease forwards;
            border-left: 4px solid #3498db;
            transition: all 0.3s ease;
        }

        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(400px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .toast-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .toast-icon {
            font-weight: bold;
            font-size: 20px;
            flex-shrink: 0;
        }

        .toast--success {
            border-left-color: #27ae60;
        }

        .toast--success .toast-icon {
            color: #27ae60;
        }

        .toast--error {
            border-left-color: #e74c3c;
        }

        .toast--error .toast-icon {
            color: #e74c3c;
        }

        .toast--info {
            border-left-color: #3498db;
        }

        .toast--info .toast-icon {
            color: #3498db;
        }

        .toast--warning {
            border-left-color: #f39c12;
        }

        .toast--warning .toast-icon {
            color: #f39c12;
        }

        .toast-message {
            flex: 1;
            color: #333;
            font-size: 14px;
        }

        .toast-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: color 0.2s ease;
        }

        .toast-close:hover {
            color: #333;
        }

        @media (max-width: 480px) {
            #toast-container {
                left: 20px !important;
                right: 20px !important;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===========================
// Utility Functions
// ===========================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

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

// ===========================
// Event Listeners Setup
// ===========================

function setupEventListeners() {
    // Close mobile menu on outside click
    document.addEventListener('click', function(event) {
        const navbar = document.querySelector('.navbar');
        const navMenu = document.querySelector('.nav-menu');
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (!navbar.contains(event.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // Gallery items click handling
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const caption = this.querySelector('.gallery-overlay p').textContent;
            showToast(`Viewing: ${caption}`, 'info');
            // In production, open lightbox or modal
        });
    });

    // Smooth scroll with offset for fixed navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#' && 
                this.getAttribute('href') !== '#home') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ===========================
// Accessibility Setup
// ===========================

function setupAccessibility() {
    // Add proper ARIA labels
    document.querySelectorAll('.filter-btn').forEach((btn, index) => {
        btn.setAttribute('aria-label', `Filter gallery by ${btn.textContent}`);
    });

    // Add role to interactive elements
    document.querySelectorAll('.service-card').forEach(card => {
        card.setAttribute('role', 'article');
    });

    // Keyboard navigation for buttons
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        }
    });

    // Focus visible for keyboard users
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('using-keyboard');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('using-keyboard');
    });
}

// Add keyboard focus styles
const keyboardFocusStyle = document.createElement('style');
keyboardFocusStyle.textContent = `
    body.using-keyboard button:focus-visible,
    body.using-keyboard a:focus-visible,
    body.using-keyboard input:focus-visible,
    body.using-keyboard select:focus-visible,
    body.using-keyboard textarea:focus-visible {
        outline: 2px solid #D4AF37;
        outline-offset: 2px;
    }
`;
document.head.appendChild(keyboardFocusStyle);

// ===========================
// Animation Observer (Scroll animations)
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .testimonial-card, .pricing-card').forEach(el => {
    observer.observe(el);
});

// ===========================
// Export for Testing
// ===========================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleBooking,
        handleContactForm,
        filterGallery,
        selectPackage,
        isValidEmail,
        isValidPhone
    };
}
