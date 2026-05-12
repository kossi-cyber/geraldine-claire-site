document.addEventListener('DOMContentLoaded', () => {
    
    // 1. GESTION DU MENU MOBILE (Comme sur Home)
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // 2. GESTION DE LA GALERIE (Animation au scroll)
    const galleryCards = document.querySelectorAll('.gallery-card');

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    galleryCards.forEach((card, index) => {
        // État initial avant l'animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.1}s`;
        
        appearanceObserver.observe(card);
    });

    // 3. CLIC MOBILE POUR OVERLAY
    if (window.innerWidth <= 768) {
        galleryCards.forEach(card => {
            card.addEventListener('click', () => {
                const overlay = card.querySelector('.gallery-overlay');
                overlay.style.opacity = overlay.style.opacity === '1' ? '0' : '1';
            });
        });
    }
});