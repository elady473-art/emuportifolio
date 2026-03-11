// Typing Animation
const fullText = 'Web developer';
let typedText = '';
let isDeleting = false;
let charIndex = 0;

function typeAnimation() {
    const typedElement = document.getElementById('typed-text');

    if (!isDeleting) {
        if (charIndex < fullText.length) {
            typedText = fullText.slice(0, charIndex + 1);
            charIndex++;
            typedElement.textContent = typedText;
            setTimeout(typeAnimation, 150);
        } else {
            setTimeout(() => {
                isDeleting = true;
                typeAnimation();
            }, 2000);
        }
    } else {
        if (charIndex > 0) {
            typedText = fullText.slice(0, charIndex - 1);
            charIndex--;
            typedElement.textContent = typedText;
            setTimeout(typeAnimation, 100);
        } else {
            isDeleting = false;
            setTimeout(typeAnimation, 500);
        }
    }
}

// Start typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    typeAnimation();
});

// Smooth Scroll and Active Navigation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Update active nav link on scroll
function updateActiveNav() {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Smooth scroll for nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('data-section');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Download CV Function
function downloadCV() {
    // Create a temporary link element
    const link = document.createElement('a');

    // You can replace this with your actual CV file path
    // For now, it will prompt to download or you can add a PDF file to your project
    const cvUrl = 'https://raw.githubusercontent.com/elady473_art/portfolio/main/cv.png';

    link.href = cvUrl;
    link.download = 'Emebet_Mesfin_CV.png';

    // Append to body, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Add scroll reveal animation
function revealOnScroll() {
    const cards = document.querySelectorAll('.card, .project-card, .skill-card');

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Initialize cards with initial state
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card, .project-card, .skill-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    revealOnScroll();
});

window.addEventListener('scroll', revealOnScroll);

// Mobile Menu Toggle (if needed in the future)
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        console.log('Mobile view - simplified navigation');
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();
