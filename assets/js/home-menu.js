const menuToggle = document.querySelector('.home-menu-toggle');
const homeNav = document.getElementById('home-nav');

const menuIsOpen = () => menuToggle.getAttribute('aria-expanded') === 'true';

menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', String(!menuIsOpen()));
});

homeNav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !menuIsOpen() || !menuToggle.getClientRects().length) {
    return;
  }

  menuToggle.setAttribute('aria-expanded', 'false');
  if (link.getAttribute('href').startsWith('#')) {
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  }
});

menuToggle.closest('header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuIsOpen() && menuToggle.getClientRects().length) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus({ preventScroll: true });
  }
});

menuToggle.hidden = false;
