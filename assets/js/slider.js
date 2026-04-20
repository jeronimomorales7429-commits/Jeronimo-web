// slider.js - slider accesible

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider-galeria[data-slider]');
  if (!slider) return;
  const pista = slider.querySelector('.slider-fotos');
  const items = Array.from(slider.querySelectorAll('.slider-item'));
  const prevBtn = slider.querySelector('.slider-btn.prev');
  const nextBtn = slider.querySelector('.slider-btn.next');
  const indicadoresCont = document.getElementById('slider-indicadores');
  const tituloEl = document.getElementById('slider-titulo');
  const descEl = document.getElementById('slider-desc');
  let index = 0;
  let bloqueado = false;
  let touchStartX = 0;

  if (indicadoresCont && indicadoresCont.children.length === 0) {
    items.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role','tab');
      btn.setAttribute('aria-label', `Ver item ${i+1} de ${items.length}`);
      btn.addEventListener('click', () => moverA(i));
      indicadoresCont.appendChild(btn);
    });
  }
  const indicadores = indicadoresCont ? Array.from(indicadoresCont.querySelectorAll('button')) : [];

  function actualizarUI() {
    pista.style.transform = `translateX(${-index * 100}%)`;
    const fig = items[index];
    if (tituloEl && descEl && fig) {
      const nuevoTitulo = fig.getAttribute('data-titulo') || fig.querySelector('figcaption')?.textContent || '';
      const nuevaDesc = fig.getAttribute('data-desc') || '';
      tituloEl.textContent = nuevoTitulo;
      descEl.textContent = nuevaDesc;
    }
    indicadores.forEach((b, i) => {
      if (i === index) { b.setAttribute('aria-selected','true'); b.setAttribute('tabindex','0'); }
      else { b.setAttribute('aria-selected','false'); b.setAttribute('tabindex','-1'); }
    });
  }
  function moverA(nuevo) {
    if (bloqueado) return;
    index = (nuevo + items.length) % items.length;
    bloqueado = true;
    actualizarUI();
    setTimeout(() => bloqueado = false, 620);
  }
  function moverSig() { moverA(index + 1); }
  function moverAnt() { moverA(index - 1); }

  prevBtn && prevBtn.addEventListener('click', moverAnt);
  nextBtn && nextBtn.addEventListener('click', moverSig);

  slider.addEventListener('keydown', e => {
    switch (e.key) {
      case 'ArrowRight': e.preventDefault(); moverSig(); break;
      case 'ArrowLeft': e.preventDefault(); moverAnt(); break;
      case 'Home': e.preventDefault(); moverA(0); break;
      case 'End': e.preventDefault(); moverA(items.length - 1); break;
    }
  });
  pista.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, {passive:true});
  pista.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { dx < 0 ? moverSig() : moverAnt(); }
  });

  actualizarUI();
});
