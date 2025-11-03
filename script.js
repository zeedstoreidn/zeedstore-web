const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav-menu');

// toggle class "hidden" saat klik
toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
});