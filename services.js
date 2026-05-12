document.addEventListener('DOMContentLoaded', () => {
    
    // 1. GESTION DU MENU MOBILE
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // 2. ANIMATION DES SERVICES (Effet au scroll)
    const serviceBoxes = document.querySelectorAll('.service-box');

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    serviceBoxes.forEach((box, index) => {
        // Appliquer le délai pour un effet cascade
        box.style.transition = `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.1}s`;
        appearanceObserver.observe(box);
    });

});