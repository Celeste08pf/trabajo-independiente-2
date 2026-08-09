// =========================================================
// GameZone — efectos.js
// Actividad: aparición escalonada y pulso continuo
// Programación Web · Unitrópico
//
// Este archivo es independiente de parallax.js: el parallax
// controla el hero, y efectos.js controla la aparición del
// catálogo al hacer scroll (PASO 4 de la guía).
// =========================================================

const tarjetas = document.querySelectorAll(".producto.reveal");

const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada, i) {
    if (entrada.isIntersecting) {
      // Retraso escalonado: cada tarjeta espera un poco más que la anterior
      setTimeout(function () {
        entrada.target.classList.add("visible"); // aparece (fade + translateY + scale)
      }, i * 150);

      observador.unobserve(entrada.target); // se revela una sola vez
    }
  });
}, { threshold: 0.2 });

tarjetas.forEach(function (t) {
  observador.observe(t);
});
