/* Mi Almacén · animaciones al bajar. Sin librerías. */
(function(){
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raiz = document.documentElement;
  if (quieto || !('IntersectionObserver' in window)) { raiz.classList.remove('js'); return; }

  // Bloques que aparecen suave al entrar en pantalla
  var aparecer = new IntersectionObserver(function(entradas){
    entradas.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add('visible'); aparecer.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  document.querySelectorAll('.aparece').forEach(function(el){
    // pequeño escalonado entre tarjetas de una misma grilla
    var i = 0, h = el.previousElementSibling;
    while (h) { if (h.classList.contains('aparece')) i++; h = h.previousElementSibling; }
    el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
    aparecer.observe(el);
  });

  // Celular fijo: cambia la pantalla según la función que está en el medio
  var pasos = document.querySelectorAll('.muestra[data-pantalla]');
  var fotos = document.querySelectorAll('.recorrido-fijo img');
  var puntos = document.querySelectorAll('.recorrido-fijo .puntos i');
  if (!pasos.length || !fotos.length) return;
  var activa = 0;
  function mostrar(n){
    if (n === activa) return; activa = n;
    fotos.forEach(function(f, i){ f.classList.toggle('activa', i === n); });
    puntos.forEach(function(p, i){ p.classList.toggle('activa', i === n); });
    pasos.forEach(function(p, i){ p.classList.toggle('actual', i === n); });
  }
  pasos[0].classList.add('actual');
  var medio = new IntersectionObserver(function(entradas){
    entradas.forEach(function(e){ if (e.isIntersecting) mostrar(+e.target.dataset.pantalla); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  pasos.forEach(function(p){ medio.observe(p); });
})();
