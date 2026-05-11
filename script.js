// Navbar background shifts on scroll (matches Apple's behavior)
const nav = document.querySelector('.nav');
let lastY = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 0) {
    nav.style.background = 'rgba(22, 22, 23, 0.92)';
  } else {
    nav.style.background = 'rgba(22, 22, 23, 0.8)';
  }
  lastY = y;
}, { passive: true });
