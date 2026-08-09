# Reflexión — Reto de cierre

**¿En qué parte de una tienda real usarías parallax con JavaScript y en cuál te bastaría con CSS?**

En GameZone usaría **JavaScript solo en la portada (hero)**, porque ahí es donde de verdad
se necesita control fino: seis capas con velocidades distintas (0.10 a 0.95) que crean la sensación
de profundidad alrededor del producto estrella. Ese nivel de detalle —varias capas moviéndose a
ritmos diferentes, cada una con su propio `data-velocidad`— solo se logra calculando el desplazamiento
en cada frame con `requestAnimationFrame`. Es la parte de la página donde quiero que el usuario se
detenga un segundo, así que vale la pena el costo de rendimiento adicional.

Para el **banner de ofertas** ("Gamer Week"), en cambio, me basta con `background-attachment: fixed`
en CSS puro. Ahí no necesito capas independientes ni control por producto: solo quiero que el fondo
se sienta "fijo" mientras el texto pasa por encima, para reforzar el mensaje de la oferta. Usar CSS
aquí es más liviano (no depende de JavaScript, no escucha el evento `scroll`, no hay riesgo de que
un script roto deje el banner sin efecto) y el navegador lo optimiza mejor que cualquier cálculo manual.

**En resumen:** JavaScript donde el parallax es parte del producto (la portada, donde compito por
mostrar profundidad y jerarquía visual con varias capas), y CSS puro donde el parallax es solo un
acento atmosférico de una sección secundaria (el banner de ofertas). Esa combinación también respeta
la accesibilidad: ambos casos se desactivan automáticamente si el usuario tiene activada la preferencia
`prefers-reduced-motion`.
