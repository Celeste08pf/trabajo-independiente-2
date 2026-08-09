# Reflexión — ¿Cuándo una animación ayuda a la venta y cuándo estorba?

Aplicando esto sobre GameZone me di cuenta de que ya tenía, sin querer, un buen ejemplo de cada caso.

El badge "-30% HOY" es el caso donde la animación sí ayuda. Antes solo tenía una sombra fija, y aunque
se veía bien, se perdía un poco entre el laptop y el resto de capas del hero. Con el pulso, ese anillo
que se expande y se apaga cada 1.8 segundos hace que el ojo llegue ahí primero sin que tenga que gritar
con colores ni texto en mayúscula sostenida. Es discreto, no bloquea nada, y deja claro qué es lo más
importante de la portada. Por eso decidí dejarlo solo en el badge y en el ícono del carrito —cada uno
con un color distinto (magenta y cian)— y no en los demás botones: si el "Ver catálogo" también latiera,
ya no sabría hacia dónde mirar primero.

Donde una animación estorbaría es, por ejemplo, si el catálogo completo apareciera de golpe con un salto
brusco de escala en vez del fade suave que usé. Al principio pensé en hacer el `scale` más agresivo
(de 0.7 a 1) para que se notara más, pero al probarlo se sentía como si las tarjetas "rebotaran", y eso
distrae de lo que en realidad importa en una tienda: el precio y el botón de agregar al carrito. Ahí
preferí que el movimiento fuera casi un detalle de fondo, no el protagonista.

En resumen, con GameZone traté de usar el mismo criterio en todo: el pulso donde quiero que el cliente
actúe (la oferta, el carrito) y la aparición suave donde solo quiero acompañar la lectura (el menú, el
catálogo), sin que el movimiento le quite protagonismo a los productos.
