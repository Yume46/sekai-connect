/* =================================
   SEKAI CONNECT — JAVASCRIPT
================================= */
alert("Sekai Connect JavaScript is working!");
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

    menuToggle.addEventListener('click', () => {
alert("Menu button click detected!");
        const isOpen = navLinks.classList.contains('active');

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
            menuToggle.focus();
        }

    });

}
