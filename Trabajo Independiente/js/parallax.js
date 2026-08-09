// =========================================================
// GameZone — parallax.js
// Programación Web · Unitrópico
// =========================================================

// Paso 7 — Accesibilidad: si el usuario prefiere menos movimiento,
// no activamos el parallax controlado por JS.
const prefiereMenosMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// 1. Tomamos todas las capas del héroe (incluida la sexta capa del reto)
const capas = document.querySelectorAll(".capa");

// 2. Cada vez que se hace scroll, movemos cada capa según su velocidad
function actualizarParallax() {
  const scroll = window.scrollY;

  capas.forEach(function (capa) {
    const velocidad = parseFloat(capa.dataset.velocidad);
    const desplazamiento = scroll * velocidad;
    capa.style.transform = "translate3d(0," + desplazamiento + "px,0)";
  });
}

// Paso 5 — Optimización con requestAnimationFrame:
// el evento "scroll" se dispara muchísimas veces; en vez de recalcular
// en cada disparo, esperamos al próximo frame de dibujo del navegador.
let animando = false;

function alHacerScroll() {
  if (!animando) {
    window.requestAnimationFrame(function () {
      actualizarParallax();
      animando = false;
    });
    animando = true;
  }
}

if (!prefiereMenosMovimiento) {
  window.addEventListener("scroll", alHacerScroll);
  // Ejecutamos una vez al cargar por si la página no inicia en el tope.
  actualizarParallax();
}
