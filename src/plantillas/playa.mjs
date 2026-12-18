/* Conchas y estrellas de mar sobre la arena del fondo. Son dibujos SVG propios, en los colores del
   sitio (crema, oro y bronce). Los moldes van una sola vez en la página (`moldesPlaya`) y cada
   pieza es una copia (`playa`). Son adorno: van ocultas para los lectores de pantalla.

   Las medidas de cada dibujo las calculó un script (brazos de la estrella, lóbulos de la concha,
   vueltas del caracol); para cambiarlos conviene redibujar, no retocar los números a mano. */

const MOLDES = {
  estrella: `<path d="M40.2 38.7C44.5 -2.2 55.5 -2.2 59.8 38.7C96.4 32 99.7 42.6 65.6 57.5C85.6 95 76.5 101.2 49.6 68.5C23.4 96.4 14.6 89.8 34.3 57.1C-2.8 41.7 0.4 31.1 40.2 38.7Z" fill="#D99A5B" stroke="#8A5A2B" stroke-width="2.4" stroke-linejoin="round"/><g fill="#FBE7C6"><circle cx="50" cy="39" r="2.1"/><circle cx="50" cy="30" r="1.7"/><circle cx="50" cy="22" r="1.3"/><circle cx="62.4" cy="48.2" r="2.1"/><circle cx="71" cy="45.6" r="1.7"/><circle cx="78.7" cy="43.2" r="1.3"/><circle cx="57.3" cy="62.8" r="2.1"/><circle cx="62.3" cy="70.2" r="1.7"/><circle cx="66.8" cy="76.9" r="1.3"/><circle cx="42.2" cy="62.4" r="2.1"/><circle cx="36.8" cy="69.6" r="1.7"/><circle cx="31.9" cy="76" r="1.3"/><circle cx="37.6" cy="48.2" r="2.1"/><circle cx="29" cy="45.6" r="1.7"/><circle cx="21.3" cy="43.2" r="1.3"/><circle cx="50" cy="52" r="2.6"/></g>`,
  concha: `<path d="M35 80h30l4 11H31z" fill="#F3DDB8" stroke="#8A5A2B" stroke-width="2.2" stroke-linejoin="round"/><path d="M43 82L-1.2 55Q-2.2 44.8 6.5 40.8Q8.4 30.4 18.1 28.9Q23 19.3 33 20.9Q40.6 13.2 50 18Q59.4 13.2 67 20.9Q77 19.3 81.9 28.9Q91.6 30.4 93.5 40.8Q102.2 44.8 101.2 55L57 82Z" fill="#FFF6E4" stroke="#8A5A2B" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 80L10.8 44.7M50 80L21.3 34M50 80L34.7 26.8M50 80L50 24.2M50 80L65.3 26.8M50 80L78.7 34M50 80L89.2 44.7" fill="none" stroke="#CDA26B" stroke-width="1.6" stroke-linecap="round"/><path d="M24.6 64.1A30 30 0 0 1 75.4 64.1" fill="none" stroke="#E6C898" stroke-width="1.4" stroke-linecap="round"/>`,
  caracol: `<path d="M50 5Q44.1 12 44.2 18Q38.6 24.5 40.3 31Q32.5 38.5 35.9 46Q25.6 54.5 30.8 63Q17.7 72.5 25.2 82Q26.9 95 52 96Q78.9 96 74.8 82Q82.3 72.5 69.2 63Q74.4 54.5 64.1 46Q67.5 38.5 59.7 31Q61.4 24.5 55.8 18Q55.9 12 50 5Z" fill="#FBEBCF" stroke="#8A5A2B" stroke-width="2.4" stroke-linejoin="round"/><path d="M44.2 18Q50 23.7 55.8 18M40.3 31Q50 37.5 59.7 31M35.9 46Q50 53.4 64.1 46M30.8 63Q50 71.4 69.2 63" fill="none" stroke="#B9824A" stroke-width="1.8" stroke-linecap="round"/><path d="M52 92q13 -1 16 -11q-9 -2 -14 3z" fill="#D9A56A" stroke="#8A5A2B" stroke-width="1.6" stroke-linejoin="round"/><g fill="#D9A56A"><circle cx="45" cy="56" r="1.6"/><circle cx="55" cy="73" r="1.8"/><circle cx="41" cy="74" r="1.5"/><circle cx="50" cy="40" r="1.3"/></g>`,
  galleta: `<circle cx="50" cy="50" r="43" fill="#FFF6E4" stroke="#8A5A2B" stroke-width="2.4"/><g fill="none" stroke="#CDA26B" stroke-width="1.7"><ellipse cx="50" cy="33" rx="5.2" ry="12.5" transform="rotate(0 50 50)"/><ellipse cx="50" cy="33" rx="5.2" ry="12.5" transform="rotate(72 50 50)"/><ellipse cx="50" cy="33" rx="5.2" ry="12.5" transform="rotate(144 50 50)"/><ellipse cx="50" cy="33" rx="5.2" ry="12.5" transform="rotate(216 50 50)"/><ellipse cx="50" cy="33" rx="5.2" ry="12.5" transform="rotate(288 50 50)"/></g><path d="M68.2 24.9L72 19.7M79.5 59.6L85.7 61.6M50 81L50 87.5M20.5 59.6L14.3 61.6M31.8 24.9L28 19.7" stroke="#B9824A" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="50" r="2.6" fill="#B9824A"/>`,
};

/** Los moldes, una vez por página, antes de la primera pieza. */
export function moldesPlaya() {
  return `<svg class="playa-moldes" aria-hidden="true" focusable="false">${Object.entries(MOLDES)
    .map(([nombre, dibujo]) => `<symbol id="playa-${nombre}" viewBox="0 0 100 100">${dibujo}</symbol>`)
    .join("")}</svg>`;
}

/** Una pieza sobre la arena. `x` es su lugar a lo ancho (0 a 100), `giro` en grados y `talla` un
    multiplicador del tamaño normal. Va montada sobre el borde de arriba de su sección, en el
    espacio vacío entre una sección y la anterior. */
export function playa(cual, { x = 50, giro = 0, talla = 1, baja = 0 } = {}) {
  if (!MOLDES[cual]) throw new Error(`No existe el dibujo de playa «${cual}»`);
  return `<svg class="playa" style="--x:${x}%;--giro:${giro}deg;--talla:${talla};--baja:${baja}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#playa-${cual}"/></svg>`;
}
