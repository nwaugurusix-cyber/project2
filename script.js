// ==================== AUTHENTICATION MANAGEMENT ====================
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const userProfile = document.getElementById('userProfile');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const loginBtnNav = document.getElementById('loginBtnNav');
const signupBtnNav = document.getElementById('signupBtnNav');
const getQuoteBtn = document.getElementById('getQuoteBtn');

// Switch to signup modal
const switchToSignup = () => {
    loginModal.classList.remove('show');
    signupModal.classList.add('show');
};

// Switch to login modal
const switchToLogin = () => {
    signupModal.classList.remove('show');
    loginModal.classList.add('show');
};

// Toggle password visibility
const togglePassword = (fieldId) => {
    const field = document.getElementById(fieldId);
    if (field.type === 'password') {
        field.type = 'text';
    } else {
        field.type = 'password';
    }
};

// Validate password strength
const validatePassword = (password) => {
    const minLength = password.length >= 6;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return minLength && hasUppercase && hasNumber;
};

// Login form handling
loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }

    if (!password) {
        alert('Please enter your password');
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Save logged-in user
        localStorage.setItem('currentUser', JSON.stringify({
            name: user.name,
            email: user.email
        }));

        alert('Login successful!');
        loginForm.reset();
        loginModal.classList.remove('show');
        updateUserUI();
        document.body.style.overflow = 'auto';
    } else {
        alert('Invalid email or password');
    }
});

// Sign up form handling
signupForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const agree = document.getElementById('agreeTerms').checked;

    // Validation
    if (!name || name.length < 2) {
        alert('Please enter a valid name');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }

    if (!validatePassword(password)) {
        alert('Password must be at least 6 characters with 1 uppercase and 1 number');
        return;
    }

    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }

    if (!agree) {
        alert('Please agree to the Terms & Conditions');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        alert('Email already registered');
        return;
    }

    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    // Log user in
    localStorage.setItem('currentUser', JSON.stringify({ name, email }));

    alert('Account created successfully!');
    signupForm.reset();
    signupModal.classList.remove('show');
    updateUserUI();
    document.body.style.overflow = 'auto';
});

// Update user UI
const updateUserUI = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (currentUser) {
        loginBtnNav.style.display = 'none';
        signupBtnNav.style.display = 'none';
        userProfile.style.display = 'flex';
        userName.textContent = currentUser.name;
    } else {
        loginBtnNav.style.display = 'inline-block';
        signupBtnNav.style.display = 'inline-block';
        userProfile.style.display = 'none';
    }
};

// Logout
logoutBtn?.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    updateUserUI();
    alert('Logged out successfully');
});

// Login button in navbar
loginBtnNav?.addEventListener('click', () => {
    loginModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Signup button in navbar
signupBtnNav?.addEventListener('click', () => {
    signupModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Get quote button
getQuoteBtn?.addEventListener('click', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        // Pre-fill contact form if logged in
        document.getElementById('name').value = currentUser.name;
        document.getElementById('email').value = currentUser.email;
    }
    openContactModal();
});

// ==================== MODAL MANAGEMENT ====================
const contactModal = document.getElementById('contactModal');
const videoModal = document.getElementById('videoModal');
const serviceModal = document.getElementById('serviceModal');
const modalCloses = document.querySelectorAll('.modal-close');

// Open contact modal
const openContactModal = () => {
    contactModal.classList.add('show');
    document.body.style.overflow = 'hidden';
};

// Close modal
const closeModal = (modal = contactModal) => {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
};

// Modal close buttons
modalCloses.forEach(btn => {
    btn.addEventListener('click', function() {
        const modal = this.closest('.modal');
        closeModal(modal);
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === contactModal) closeModal(contactModal);
    if (e.target === videoModal) closeModal(videoModal);
    if (e.target === serviceModal) closeModal(serviceModal);
    if (e.target === loginModal) closeModal(loginModal);
    if (e.target === signupModal) closeModal(signupModal);
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (contactModal.classList.contains('show')) closeModal(contactModal);
        if (videoModal.classList.contains('show')) closeModal(videoModal);
        if (serviceModal.classList.contains('show')) closeModal(serviceModal);
        if (loginModal.classList.contains('show')) closeModal(loginModal);
        if (signupModal.classList.contains('show')) closeModal(signupModal);
    }
});

// ==================== CONTACT FORM HANDLING ====================
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePhone = (phone) => {
    if (!phone) return true; // Optional field
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        company: document.getElementById('company').value.trim(),
        service: document.getElementById('service').value,
        message: document.getElementById('message').value.trim()
    };

    // Validation
    if (!formData.name) {
        showFormError('Please enter your name');
        return;
    }

    if (!validateEmail(formData.email)) {
        showFormError('Please enter a valid email address');
        return;
    }

    if (formData.phone && !validatePhone(formData.phone)) {
        showFormError('Please enter a valid phone number');
        return;
    }

    if (!formData.company) {
        showFormError('Please enter your company name');
        return;
    }

    if (!formData.service) {
        showFormError('Please select a service');
        return;
    }

    if (!formData.message || formData.message.length < 10) {
        showFormError('Please enter a message with at least 10 characters');
        return;
    }

    // Save to localStorage
    saveFormData(formData);

    // Show success message
    contactForm.style.display = 'none';
    successMessage.style.display = 'flex';

    // Log to console (simulate sending)
    console.log('Form submitted:', formData);

    // Reset form after 3 seconds
    setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'flex';
        successMessage.style.display = 'none';
    }, 3000);
});

const showFormError = (message) => {
    alert(message);
};

const saveFormData = (data) => {
    const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
    submissions.push({
        ...data,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('formSubmissions', JSON.stringify(submissions));
};

// ==================== CTA BUTTONS ====================
const allCtaButtons = document.querySelectorAll('.cta-btn');

allCtaButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Don't interfere with form submit button
        if (this.type === 'submit') return;

        const text = this.textContent.toLowerCase();
        
        if (text.includes('quote') || text.includes('solution') || text.includes('about more')) {
            e.preventDefault();
            openContactModal();
        } else if (text.includes('demo')) {
            e.preventDefault();
            videoModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// ==================== SERVICE BUTTONS ====================
const serviceDetails = {
    'Business Growth': {
        icon: '📈',
        title: 'Business Growth Strategy',
        description: 'Unlock your full business potential with our comprehensive growth strategies. We analyze market opportunities, optimize operations, and develop scalable solutions tailored to your industry.',
        features: [
            'Market Analysis & Opportunity Identification',
            'Strategic Planning & Roadmap Development',
            'Operations Optimization',
            'Scaling & Expansion Strategy',
            'Performance Metrics & KPI Setup'
        ]
    },
    'Analysis of Security': {
        icon: '🔐',
        title: 'Security Analysis & Risk Management',
        description: 'Protect your business from emerging threats with our comprehensive security analysis. We identify vulnerabilities, assess risks, and implement robust protection strategies.',
        features: [
            'Comprehensive Security Audit',
            'Risk Assessment & Analysis',
            'Vulnerability Identification',
            'Compliance Review',
            'Security Recommendations & Implementation'
        ]
    },
    'Marketing Solution': {
        icon: '🎯',
        title: 'Modern Marketing Solutions',
        description: 'Transform your brand presence with data-driven marketing strategies. From digital campaigns to brand positioning, we create solutions that drive measurable results.',
        features: [
            'Digital Marketing Strategy',
            'Brand Positioning & Development',
            'Campaign Management & Execution',
            'Analytics & Performance Tracking',
            'Content Strategy & Creation'
        ]
    }
};

const serviceButtons = document.querySelectorAll('.service-btn');

serviceButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const serviceTitle = this.closest('.service-card').querySelector('.service-title').textContent;
        const service = serviceDetails[serviceTitle];

        if (service) {
            const detailHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">${service.icon}</div>
                    <h3 style="margin-bottom: 1rem; color: var(--text-primary);">${service.title}</h3>
                    <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">${service.description}</p>
                    <h4 style="text-align: left; margin-bottom: 1rem; color: var(--text-primary);">Key Features:</h4>
                    <ul style="text-align: left; list-style: none; margin-bottom: 1.5rem;">
                        ${service.features.map(feature => `
                            <li style="margin-bottom: 0.8rem; color: var(--text-secondary); display: flex; align-items: center;">
                                <span style="color: var(--accent-blue); margin-right: 0.5rem; font-weight: bold;">✓</span>
                                ${feature}
                            </li>
                        `).join('')}
                    </ul>
                    <button class="cta-btn primary" style="width: 100%;" onclick="openContactModal()">Get Started →</button>
                </div>
            `;
            document.getElementById('serviceDetail').innerHTML = detailHTML;
            serviceModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// ==================== MOBILE MENU TOGGLE ====================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('active');
        hamburger?.classList.remove('active');
    });
});

// ==================== ACCORDION ====================
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    
    header.addEventListener('click', () => {
        const wasActive = item.classList.contains('active');
        
        // Close all other items
        accordionItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // Toggle current item
        if (!wasActive) {
            item.classList.add('active');
        }
    });

    // Keyboard support
    header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            header.click();
        }
    });
});

// ==================== ANIMATED COUNTERS ====================
const counters = document.querySelectorAll('.stat-counter');
let counterStarted = false;

const startCounters = () => {
    if (counterStarted) return;
    counterStarted = true;

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;

        const updateCount = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = target;
            }
        };

        updateCount();
    });
};

// Intersection Observer for counters
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.classList.contains('statistics')) {
            startCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statisticsSection = document.querySelector('.statistics');
if (statisticsSection) {
    observer.observe(statisticsSection);
}

// ==================== SCROLL ANIMATIONS ====================
const observerFadeUp = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

// Observe elements for fade-up animation
document.querySelectorAll('.service-card, .stat-box, .accordion-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observerFadeUp.observe(el);
});

// ==================== SMOOTH SCROLL BEHAVIOR ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== PARALLAX EFFECT ====================
const handleParallax = () => {
    const scrollPosition = window.scrollY;
    const blobs = document.querySelectorAll('.blob');
    
    blobs.forEach((blob, index) => {
        const speed = 0.5 + index * 0.1;
        blob.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
};

window.addEventListener('scroll', handleParallax, { passive: true });

// ==================== BUTTON INTERACTIONS ====================
const ctaButtons = document.querySelectorAll('.cta-btn, .service-btn');

ctaButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        if (this.type !== 'submit') {
            this.style.transform = 'translateY(-2px)';
        }
    });

    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });

    button.addEventListener('click', function(e) {
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ==================== NAVBAR BACKGROUND ON SCROLL ====================
const navbar = document.querySelector('.navbar');
let isNavbarTransparent = true;

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        if (isNavbarTransparent) {
            navbar.style.background = 'rgba(5, 8, 22, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(79, 107, 255, 0.1)';
            isNavbarTransparent = false;
        }
    } else {
        if (!isNavbarTransparent) {
            navbar.style.background = 'rgba(5, 8, 22, 0.8)';
            navbar.style.boxShadow = 'none';
            isNavbarTransparent = true;
        }
    }
}, { passive: true });

// ==================== LAZY LOADING IMAGES ====================
const lazyImages = document.querySelectorAll('img');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.onload = () => {
                img.style.transition = 'opacity 0.3s ease';
                img.style.opacity = '1';
            };
            observer.unobserve(img);
        }
    });
}, { threshold: 0.1 });

lazyImages.forEach(img => {
    imageObserver.observe(img);
});

// ==================== ACTIVE NAV LINK ON SCROLL ====================
const sections = document.querySelectorAll('section');
const navLinkElements = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinkElements.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}, { passive: true });

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease-out';
});

// ==================== RIPPLE EFFECT STYLES ====================
const style = document.createElement('style');
style.textContent = `
    .cta-btn, .service-btn {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ==================== TOUCH DEVICE DETECTION ====================
const isTouchDevice = () => {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
};

if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// ==================== KEYBOARD NAVIGATION ====================
document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        navLinks?.classList.remove('active');
        hamburger?.classList.remove('active');
    }
});

// ==================== SERVICE CARD INTERACTIONS ====================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== INITIALIZATION ====================
console.log('%c🚀 Quantum Consulting Platform Loaded', 'color: #4F6BFF; font-size: 16px; font-weight: bold;');
console.log('%cAll features are now fully functional!', 'color: #4F6BFF; font-size: 14px;');

// Make functions global for HTML onclick attributes
window.openContactModal = openContactModal;
window.closeModal = closeModal;

// Check if user is already logged in
updateUserUI();

// Make more functions global
window.togglePassword = togglePassword;
window.switchToSignup = switchToSignup;
window.switchToLogin = switchToLogin;
