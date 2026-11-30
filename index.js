/* ========================================
   DOM Elements
   ======================================== */
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');

/* ========================================
   Project Data
   Each project defines only the links it actually has —
   the modal never renders a dead "#" link.
   ======================================== */
const projectsData = {
    kenswed: {
        title: 'School Management System (KSSMS)',
        image: 'assets/kenswed-dashboard.png',
        alt: 'School Management System (KSSMS) dashboard showing student registration and exam results',
        description: 'A web-based school management system for managing student registration, exam schedules, live results entry, and report generation, with an admin dashboard for staff and real-time access to student performance data.',
        tech: 'PHP • MySQL • Bootstrap • Chart.js',
        role: 'Lead Developer — database design, admin dashboard, results release workflow, and reporting modules.',
        demoUrl: 'https://kssms.vercel.app/',
        demoLabel: 'Visit Live Site',
        repoUrl: 'https://github.com/JOHN-ITDEVELOPER',
        repoLabel: 'GitHub Profile'
    },
    atm: {
        title: 'ATM System',
        image: 'assets/atm-system.png',
        alt: 'ATM System VB.NET desktop banking application interface',
        description: 'A desktop banking application simulating ATM operations: authentication, account management, deposits and withdrawals, balance inquiry, transaction history, and mini-statement generation.',
        tech: 'VB.NET • SQLite • MS Access',
        role: 'Lead Developer — banking operations, authentication, database schema, and desktop UI.',
        demoUrl: null,
        repoUrl: 'https://github.com/JOHN-ITDEVELOPER/AtmSystem_VB.NET',
        repoLabel: 'View Repository'
    },
    speedtest: {
        title: 'Speed Test',
        image: 'assets/speedtest.png',
        alt: 'Speed Test web application showing download, upload, and latency metrics',
        description: 'A web-based internet speed testing application that measures download speed, upload speed, and network latency, with visual result graphs.',
        tech: 'HTML • CSS • JavaScript',
        role: 'Lead Developer — UI/UX, speed testing logic, and results visualization.',
        demoUrl: 'https://netspeed-test.vercel.app/',
        demoLabel: 'Visit Live Site',
        repoUrl: 'https://github.com/JOHN-ITDEVELOPER/Net_SpeedTest',
        repoLabel: 'View Repository'
    },
    'password-manager': {
        title: 'Password Manager',
        image: null,
        alt: '',
        description: 'A desktop application built with Java for storing and managing credentials locally using AES encryption, featuring a password generator, edit/delete actions, and encrypted vault backups.',
        tech: 'Java • Swing • AES Encryption',
        role: 'Lead Developer — Swing UI, AES encryption module, and encrypted backup functionality.',
        demoUrl: null,
        repoUrl: 'https://github.com/JOHN-ITDEVELOPER',
        repoLabel: 'GitHub Profile'
    },
    'ai-attendance': {
        title: 'AI Attendance System',
        image: 'assets/ai-attendance.png',
        alt: 'AI Attendance System facial recognition check-in interface',
        description: 'An attendance tracking prototype using facial recognition for automated student and employee check-ins with timestamp recording, built with a type-safe React and TypeScript frontend.',
        tech: 'React • TypeScript • Facial Recognition API',
        role: 'Frontend Developer — React components, API integration, state management, and responsive UI.',
        demoUrl: null,
        repoUrl: 'https://github.com/JOHN-ITDEVELOPER',
        repoLabel: 'GitHub Profile'
    }
};

/* ========================================
   Mobile Menu Toggle
   ======================================== */
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
});

/* ========================================
   Project Modal Functionality
   ======================================== */
let lastFocusedElement = null;

projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openProjectFromCard(card);
    });
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProjectFromCard(card);
        }
    });
});

function openProjectFromCard(card) {
    const projectKey = card.getAttribute('data-project');
    const project = projectsData[projectKey];
    if (project) {
        lastFocusedElement = card;
        openProjectModal(project);
    }
}

function createDetailSection(headingText, bodyText) {
    const heading = document.createElement('h3');
    heading.textContent = headingText;
    const paragraph = document.createElement('p');
    paragraph.textContent = bodyText;
    return [heading, paragraph];
}

function openProjectModal(project) {
    document.getElementById('modalTitle').textContent = project.title;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = '';

    if (project.image) {
        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.alt;
        img.loading = 'lazy';
        modalBody.appendChild(img);
    }

    const details = document.createElement('div');
    details.className = 'modal-details';

    createDetailSection('Overview', project.description).forEach(el => details.appendChild(el));
    createDetailSection('Technology Stack', project.tech).forEach(el => details.appendChild(el));
    createDetailSection('My Role', project.role).forEach(el => details.appendChild(el));

    if (project.demoUrl || project.repoUrl) {
        const linksHeading = document.createElement('h3');
        linksHeading.textContent = 'Links';
        details.appendChild(linksHeading);

        const linksDiv = document.createElement('div');
        linksDiv.className = 'modal-links';

        if (project.demoUrl) {
            const demoLink = document.createElement('a');
            demoLink.href = project.demoUrl;
            demoLink.target = '_blank';
            demoLink.rel = 'noopener noreferrer';
            demoLink.innerHTML = `<i class="fas fa-external-link-alt" aria-hidden="true"></i> ${project.demoLabel || 'Live Demo'}`;
            linksDiv.appendChild(demoLink);
        }

        if (project.repoUrl) {
            const repoLink = document.createElement('a');
            repoLink.href = project.repoUrl;
            repoLink.target = '_blank';
            repoLink.rel = 'noopener noreferrer';
            repoLink.innerHTML = `<i class="fab fa-github" aria-hidden="true"></i> ${project.repoLabel || 'View Repository'}`;
            linksDiv.appendChild(repoLink);
        }

        details.appendChild(linksDiv);
    }

    modalBody.appendChild(details);

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
    if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

modalClose.addEventListener('click', closeProjectModal);

projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
    }
});

/* ========================================
   Contact Form Submission
   ======================================== */
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        showToast('Please fill in all fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
    }

    try {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';

        const response = await fetch('https://formspree.io/f/xreapelo', {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { 'Accept': 'application/json' }
        });

        const data = await response.json();

        if (response.ok) {
            showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
        } else {
            const errorMsg = data.errors ? data.errors.map(err => err.message).join(', ') : 'Failed to send message. Please try again.';
            showToast(errorMsg, 'error');
            console.error('Formspree error:', data);
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('An error occurred. Please try again later.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ========================================
   Intersection Observer for Reveal Animations
   ======================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item, .cert-card, .skill-category, .case-study-card, .projects-featured-row .project-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });
}

/* ========================================
   Prefetch Project Images
   ======================================== */
window.addEventListener('load', () => {
    Object.values(projectsData).forEach(project => {
        if (!project.image) return;
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.as = 'image';
        link.href = project.image;
        document.head.appendChild(link);
    });
});

/* ========================================
   Toast Notification
   ======================================== */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show';

    if (type === 'success') toast.classList.add('toast-success');
    if (type === 'error') toast.classList.add('toast-error');

    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

/* ========================================
   More Projects Toggle
   ======================================== */
const loadMoreBtn = document.getElementById('loadMoreBtn');
const moreProjectsGroup = document.getElementById('moreProjectsGroup');

if (loadMoreBtn && moreProjectsGroup) {
    loadMoreBtn.addEventListener('click', () => {
        const isExpanded = loadMoreBtn.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;

        moreProjectsGroup.hidden = !nextState;
        loadMoreBtn.setAttribute('aria-expanded', String(nextState));

        if (nextState) {
            loadMoreBtn.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i> Hide more projects';
            if (!prefersReducedMotion) {
                moreProjectsGroup.querySelectorAll('.project-card').forEach(card => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    requestAnimationFrame(() => {
                        card.style.animation = 'slideUp 0.45s ease forwards';
                    });
                });
            }
        } else {
            loadMoreBtn.innerHTML = '<i class="fas fa-chevron-down" aria-hidden="true"></i> More projects (4)';
        }
    });
}

/* ========================================
   Theme Toggle (Dark/Light Mode)
   ======================================== */
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun" aria-hidden="true"></i>';
    } else {
        document.body.classList.remove('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon" aria-hidden="true"></i>';
    }
}

const savedTheme = localStorage.getItem('theme');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
applyTheme(savedTheme || (systemPrefersLight ? 'light' : 'dark'));

themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
});
