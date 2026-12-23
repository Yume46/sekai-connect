
/* =================================
   SEKAI CONNECT — JAVASCRIPT
================================= */

// MOBILE NAVIGATION

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

    function openMenu() {

        navLinks.classList.add('active');

        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Close navigation menu');

        menuToggle.textContent = '✕';

    }

    function closeMenu() {

        navLinks.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');

        menuToggle.textContent = '☰';

    }

    // Toggle mobile navigation

    menuToggle.addEventListener('click', () => {

        const isOpen = navLinks.classList.contains('active');

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // Close menu after selecting a navigation link

    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    // Close menu with Escape key

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape' && navLinks.classList.contains('active')) {

            closeMenu();
            menuToggle.focus();

        }

    });

}
