// Theme Toggle Functionality
const themeBtn = document.getElementById('themeBtn');
const body = document.body;
const themeIcon = themeBtn.querySelector('i');

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);

// Update icon based on current theme
updateThemeIcon(currentTheme);

themeBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Update navbar background immediately after theme change
    setTimeout(() => {
        const navbar = document.querySelector('.navbar');
        
        if (window.scrollY > 100) {
            navbar.style.background = newTheme === 'dark' 
                ? 'rgba(15, 20, 30, 0.98)' 
                : 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = newTheme === 'dark' 
                ? 'rgba(15, 20, 30, 0.95)' 
                : 'rgba(255, 255, 255, 0.95)';
        }
    }, 50);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Language Toggle Functionality
const langBtn = document.getElementById('langBtn');
const langText = langBtn.querySelector('.lang-text');
let currentLang = localStorage.getItem('language') || 'en';

// Update language on page load
updateLanguage(currentLang);

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    updateLanguage(currentLang);
    localStorage.setItem('language', currentLang);
});

// Update the language toggle function to include resume button
function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-en][data-hi]');
    
    elements.forEach(element => {
        if (lang === 'hi') {
            element.textContent = element.getAttribute('data-hi');
        } else {
            element.textContent = element.getAttribute('data-en');
        }
    });
    
    // Update language button text
    if (lang === 'hi') {
        langText.textContent = 'EN';
        document.documentElement.lang = 'hi';
    } else {
        langText.textContent = 'हिं';
        document.documentElement.lang = 'en';
    }
}

// Optional: Add resume download tracking
document.querySelector('.resume-btn')?.addEventListener('click', () => {
    console.log('Resume downloaded');
    // You can add analytics tracking here
});


// Project filtering functionality
// Debug version with console logs
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

console.log('Filter buttons found:', filterBtns.length);
console.log('Project cards found:', projectCards.length);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        console.log('Button clicked:', btn.getAttribute('data-filter'));
        
        // Remove active class from all buttons
        filterBtns.forEach(button => button.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        console.log('Filter value:', filterValue);
        
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            console.log('Card category:', cardCategory, 'Filter:', filterValue);
            
            if (filterValue === 'all' || cardCategory === filterValue) {
                card.style.display = 'block';
                card.classList.remove('hide');
                card.classList.add('show');
                console.log('Showing card:', cardCategory);
            } else {
                card.classList.remove('show');
                card.classList.add('hide');
                console.log('Hiding card:', cardCategory);
            }
        });
    });
});


// Smooth scrolling for navigation links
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

// Enhanced navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (window.scrollY > 100) {
        navbar.style.background = currentTheme === 'dark' 
            ? 'rgba(15, 20, 30, 0.98)' 
            : 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = currentTheme === 'dark' 
            ? 'rgba(15, 20, 30, 0.95)' 
            : 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Animate skill bars on scroll
const observeSkills = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            });
        }
    });
}, {
    threshold: 0.5
});

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    observeSkills.observe(skillsSection);
}

// Smooth scroll reveal for project cards
const observeProjects = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, {
    threshold: 0.1
});

// Initially hide all project cards for animation
projectCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.6s ease-out';
    observeProjects.observe(card);
});

// Form submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert(currentLang === 'hi' ? 'कृपया सभी फील्ड भरें' : 'Please fill in all fields');
        return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = currentLang === 'hi' ? 'भेजा जा रहा है...' : 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert(currentLang === 'hi' ? 'संदेश भेज दिया गया!' : 'Message sent successfully!');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Mobile menu toggle (basic implementation)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Add hover effect to project tags
document.addEventListener('DOMContentLoaded', () => {
    const projectTags = document.querySelectorAll('.project-tags span');
    
    projectTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'translateY(-2px)';
            tag.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        });
        
        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'translateY(0)';
            tag.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        });
    });
});
