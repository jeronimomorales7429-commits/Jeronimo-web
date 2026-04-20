// core.js - navegación, animaciones y utilidades básicas

document.addEventListener('DOMContentLoaded', () => {
  // Menú hamburguesa
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
  // Resaltar enlace activo
  document.querySelectorAll('nav a').forEach(link => {
    if (window.location.pathname.endsWith(link.getAttribute('href'))) {
      link.classList.add('active');
    }
  });
  // Fade-in inicial
  const fadeEls = document.querySelectorAll('.card, section, main');
  fadeEls.forEach(el => { el.style.opacity = 0; el.style.transform = 'translateY(30px)'; });
  setTimeout(() => {
    fadeEls.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity .7s, transform .7s';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, i * 120);
    });
  }, 200);
});
