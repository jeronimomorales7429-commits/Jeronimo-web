// products.js - filtrado en tiempo real del catálogo

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('filtroProductos');
  const resultado = document.getElementById('resultadoBusqueda');
  const tarjetas = Array.from(document.querySelectorAll('.producto-tarjeta'));
  if (!input || !tarjetas.length) return;

  function normalizar(str){
    return (str || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  }

  function filtrar(){
    const q = normalizar(input.value.trim());
    let visibles = 0;
    tarjetas.forEach(t => {
      const nombre = normalizar(t.getAttribute('data-nombre'));
      const coincide = !q || nombre.includes(q);
      t.style.display = coincide ? '' : 'none';
      if (coincide) visibles++;
    });
    if (resultado){
      if (!q){ resultado.textContent = '';} else {
        resultado.textContent = visibles ? `${visibles} resultado${visibles===1?'':'s'} para "${input.value}"` : `Sin resultados para "${input.value}"`;
      }
    }
  }

  input.addEventListener('input', filtrar);
});
