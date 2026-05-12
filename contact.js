document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MENU MOBILE
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }

    // 2. GESTION DU FORMULAIRE
    const form = document.querySelector('.contact-form-full');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-submit');
            const originalText = btn.textContent;
            
            btn.textContent = 'Envoi en cours...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Merci ! Géraldine Claire a bien reçu votre message. Vous serez recontacté(e) sous 24h.');
                btn.textContent = originalText;
                btn.disabled = false;
                form.reset();
            }, 1500);
        });
    }

    // 3. EFFET VISUEL FOCUS (Décalage des inputs)
    const inputs = document.querySelectorAll('.input-group input, .input-group textarea, .input-group select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateX(10px)';
        });
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateX(0)';
        });
    });
});