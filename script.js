
/* =================================
   SEKAI CONNECT — JAVASCRIPT
================================= */

// MOBILE NAVIGATION

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navLinks.classList.toggle('active');

        menuToggle.setAttribute('aria-expanded', isOpen);

        menuToggle.textContent = isOpen ? '✕' : '☰';

    });

    // Close menu after selecting a navigation link

    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('active');

            menuToggle.setAttribute('aria-expanded', 'false');

            menuToggle.textContent = '☰';

        });

    });

}
