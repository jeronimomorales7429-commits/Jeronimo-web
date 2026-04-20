// cart.js - lógica de carrito

document.addEventListener('DOMContentLoaded', () => {
  let carrito = [];
  try { const guardado = localStorage.getItem('carrito'); if (guardado) carrito = JSON.parse(guardado); } catch(e) { carrito = []; }

  const carritoBtn = document.querySelector('.carrito-btn');
  const carritoPanel = document.getElementById('carritoPanel');
  const carritoCerrar = carritoPanel ? carritoPanel.querySelector('.carrito-cerrar') : null;
  const carritoContador = document.querySelector('.carrito-contador');
  const carritoLista = carritoPanel ? carritoPanel.querySelector('.carrito-lista') : null;
  const carritoTotal = carritoPanel ? carritoPanel.querySelector('.carrito-total') : null;
  const carritoEnviar = carritoPanel ? carritoPanel.querySelector('.carrito-enviar') : null;

  function guardar() { try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch(e) {} }

  function actualizarCarritoUI() {
    const total = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    if (carritoContador) carritoContador.textContent = total;
    if (carritoLista) {
      carritoLista.innerHTML = '';
      if (!carrito.length) {
        carritoLista.innerHTML = '<p>El carrito está vacío.</p>';
      } else {
        carrito.forEach(p => {
          const div = document.createElement('div');
            div.className = 'carrito-item';
            div.innerHTML = `
              <img src="${p.img}" alt="${p.nombre}" style="width:40px;height:40px;border-radius:6px;margin-right:0.7em;vertical-align:middle;">
              <span>${p.nombre}</span>
              <span style="margin-left:0.7em;">x${p.cantidad}</span>
              <span style="float:right;">$${(p.precio * p.cantidad).toLocaleString()}</span>
              <button class="carrito-quitar" title="Quitar" data-nombre="${p.nombre}" style="margin-left:0.7em;">&times;</button>`;
          carritoLista.appendChild(div);
        });
      }
    }
    if (carritoTotal) {
      const suma = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
      carritoTotal.textContent = carrito.length ? `Total: $${suma.toLocaleString()}` : '';
    }
    if (carritoEnviar) carritoEnviar.disabled = !carrito.length;
    guardar();
  }

  function agregarAlCarrito(producto) {
    const idx = carrito.findIndex(p => p.nombre === producto.nombre);
    if (idx >= 0) carrito[idx].cantidad += 1; else carrito.push({...producto, cantidad:1});
    actualizarCarritoUI();
    mostrarConfirmacion(producto.nombre);
  }

  function mostrarConfirmacion(nombre) {
    const tarjeta = Array.from(document.querySelectorAll('.producto-tarjeta')).find(t => t.getAttribute('data-nombre') === nombre);
    if (!tarjeta) return;
    let conf = tarjeta.querySelector('.agregado-msg');
    if (!conf) { conf = document.createElement('div'); conf.className = 'agregado-msg'; conf.textContent = '¡Agregado!'; tarjeta.appendChild(conf); }
    conf.style.opacity = 1; conf.style.transform = 'translateY(-18px) scale(1.1)';
    setTimeout(() => { conf.style.opacity = 0; conf.style.transform = 'translateY(0) scale(1)'; }, 1100);
  }

  if (carritoBtn && carritoPanel) carritoBtn.addEventListener('click', () => carritoPanel.classList.add('abierto'));
  if (carritoCerrar && carritoPanel) carritoCerrar.addEventListener('click', () => carritoPanel.classList.remove('abierto'));

  if (carritoLista) carritoLista.addEventListener('click', e => {
    if (e.target.classList.contains('carrito-quitar')) {
      const nombre = e.target.getAttribute('data-nombre');
      carrito = carrito.filter(p => p.nombre !== nombre);
      actualizarCarritoUI();
    }
  });

  document.querySelectorAll('.agregar-carrito').forEach(btn => {
    btn.addEventListener('click', () => {
      const tarjeta = btn.closest('.producto-tarjeta');
      if (!tarjeta || tarjeta.classList.contains('agotado')) return;
      const producto = {
        nombre: tarjeta.getAttribute('data-nombre'),
        precio: Number(tarjeta.getAttribute('data-precio')),
        img: tarjeta.getAttribute('data-img'),
        disponible: tarjeta.getAttribute('data-disponible') === 'true'
      };
      agregarAlCarrito(producto);
    });
  });

  if (carritoEnviar) carritoEnviar.addEventListener('click', () => {
    if (!carrito.length) return;
    const productos = carrito.map(p => `${p.nombre} x${p.cantidad}`).join(', ');
    window.location.href = `contacto.html?pedido=${encodeURIComponent(productos)}`;
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && carritoPanel && carritoPanel.classList.contains('abierto')) {
      carritoPanel.classList.remove('abierto');
    }
  });

  actualizarCarritoUI();
  const style = document.createElement('style');
  style.textContent = `.agregado-msg{position:absolute;top:10px;left:50%;transform:translateX(-50%) scale(1);background:#217a21;color:#fff;padding:.3em 1.2em;border-radius:16px;font-size:1em;font-weight:bold;opacity:0;pointer-events:none;z-index:10;transition:opacity .4s,transform .4s;box-shadow:0 2px 8px rgba(33,122,33,.13);}`;
  document.head.appendChild(style);
});
