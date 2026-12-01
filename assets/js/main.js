
// ===============================
// 1. SCROLL REVEAL ANIMATIONS
// ===============================

const revealElements = document.querySelectorAll(
    '.section, .skill-card, .project-card, .tech-strip'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ===============================
// 2. NAVIGATION SCROLL EFFECT
// ===============================

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


// ===============================
// 3. CURRENT YEAR IN FOOTER
// ===============================

const footerText = document.querySelector('.footer p');

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Mark Shalom Ukpong. All rights reserved.`;
}

console.log('Mark Shalom Portfolio loaded successfully.');
