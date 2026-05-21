document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerClose');

    if (navToggle && mobileDrawer && drawerClose) {
        navToggle.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
        });
        drawerClose.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for reaching out to Butter & Crumbs! We will contact you shortly.');
            contactForm.reset();
        });
    }
    
    updateCartUI();
});
