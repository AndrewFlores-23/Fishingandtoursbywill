/* Piezas pequeñas que usan todas las plantillas. */
import { readFileSync } from "node:fs";
import { SITIO } from "../config.mjs";

export const esc = (t) =>
  String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Texto en el idioma de la página: acepta { en, es } o un texto suelto. */
export const tx = (v, L) => (v && typeof v === "object" ? v[L] : v);

/* Raíz de cada idioma: el inglés va en / y el español en /es/. */
export const raiz = (L) => (L === "es" ? "/es/" : "/");

export const whatsapp = (mensaje) =>
  `https://wa.me/${SITIO.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;

/* Medidas reales de cada foto (las deja tools/imagenes.py). */
const MEDIDAS = JSON.parse(readFileSync(new URL("../../estatico/img/fotos/medidas.json", import.meta.url), "utf8"));

/* <img> de una foto con sus tres anchos. `sizes` dice cuánto ocupa en pantalla, para que el
   navegador baje el tamaño justo. Todo lo que no está en la primera pantalla carga perezoso. */
export function foto(nombre, { alt = "", sizes = "100vw", clase = "", posicion = "", perezosa = true } = {}) {
  const m = MEDIDAS[nombre];
  if (!m) throw new Error(`Falta la foto «${nombre}» en estatico/img/fotos (correr tools/imagenes.py)`);
  const srcset = m.anchos.map((a) => `/img/fotos/${nombre}-${a}.webp ${a}w`).join(", ");
  const mayor = m.anchos[m.anchos.length - 1];
  return `<img src="/img/fotos/${nombre}-${mayor}.webp" srcset="${srcset}" sizes="${sizes}" width="${m.ancho}" height="${m.alto}" alt="${esc(alt)}"${clase ? ` class="${clase}"` : ""}${posicion ? ` style="object-position:${posicion}"` : ""}${perezosa ? ' loading="lazy" decoding="async"' : ""}>`;
}

/* Logos: [archivo base, anchos disponibles, alto/ancho]. */
const LOGOS = {
  horizontal: ["will-iam-horizontal", [152, 304, 456], 1997 / 4336],
  vertical: ["will-iam-vertical", [280, 560, 840], 3723 / 3887],
  poseidon: ["poseidon", [320, 640, 960], 3331 / 3568],
};
export function logo(cual, { ancho, alt = "", clase = "", perezoso = true } = {}) {
  const [base, anchos, razon] = LOGOS[cual];
  const srcset = anchos.map((a) => `/img/logo/${base}-${a}.webp ${a}w`).join(", ");
  return `<img src="/img/logo/${base}-${anchos[1]}.webp" srcset="${srcset}" sizes="${ancho}px" width="${ancho}" height="${Math.round(ancho * razon)}" alt="${esc(alt)}"${clase ? ` class="${clase}"` : ""}${perezoso ? ' loading="lazy" decoding="async"' : ""}>`;
}

/* Íconos a línea, todos con el mismo trazo. */
const I = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
export const ICONO = {
  flecha: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  tridente: I('<path d="M12 3v18M6.500 4.500V9a5.500 5.500 0 0 0 11 0V4.500M9.300 16.500h5.400"/>'),
  ancla: I('<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8.500 11h7M5 14a7 7 0 0 0 14 0"/>'),
  atras: I('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  abajo: I('<path d="m6 9 6 6 6-6"/>'),
  pin: I('<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
  calendario: I('<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
  grupo: I('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4"/><path d="M15.5 4.9a3.2 3.2 0 0 1 0 6.2M17.5 14.9c1.7.7 2.9 2.4 3.3 5.1"/>'),
  check: I('<path d="m5 12.5 4.2 4.2L19 7"/>'),
  menu: I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  cerrar: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  play: I('<path d="M8 5.5v13l10.5-6.5z"/>'),
  volcan: I('<path d="M3 20 9.5 8h5L21 20z"/><path d="M9.5 8c.8 1.2 1.7 1.8 2.5 1.8S13.700 9.200 14.500 8"/><path d="M10 4.500c0-1 .8-1.500 1.500-1.500M13.500 5c.3-1 1.200-1.600 2.200-1.500"/>'),
  hoja: I('<path d="M5 19c0-8 5-13 14-14 0 9-4 14-12 14-.7 0-1.400 0-2 0z"/><path d="M5 19c2.500-4.500 5.500-7.500 9.500-9.500"/>'),
  cama: I('<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.800"/>'),
  van: I('<path d="M2.500 16V8a1.500 1.500 0 0 1 1.500-1.500h10.500l5 4.500 2 1v4h-2"/><path d="M9.500 16h5M2.500 16h2"/><circle cx="7" cy="16.500" r="2"/><circle cx="17" cy="16.500" r="2"/><path d="M14.500 6.500V11h5"/>'),
  brujula: I('<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>'),
  chef: I('<path d="M7 14a4 4 0 1 1 1.200-7.800 4 4 0 0 1 7.600 0A4 4 0 1 1 17 14z"/><path d="M7 14v5.500h10V14M7 17h10"/>'),
  instagram: I('<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><circle cx="16.700" cy="7.300" r=".600" fill="currentColor"/>'),
  tiktok: I('<path d="M14 3.500v11a3.800 3.800 0 1 1-3.800-3.800"/><path d="M14 3.500c.300 2.900 2 4.700 5 5"/>'),
  facebook: I('<path d="M14 8.500V7a1.500 1.500 0 0 1 1.500-1.500H17V3h-2.500A3.500 3.500 0 0 0 11 6.500v2H8.500V11H11v10h3V11h2.500l.5-2.500z"/>'),
  estrella: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="m12 2.800 2.800 5.900 6.400.800-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.800z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.200A9.700 9.700 0 0 0 3.600 16.800L2.300 21.700l5-1.300A9.700 9.700 0 1 0 12 2.200zm0 1.700a8 8 0 1 1-4.100 14.900l-.3-.2-3 .8.800-2.900-.2-.3A8 8 0 0 1 12 3.900zM8.600 7.300c-.2 0-.5.100-.7.400-.300.300-1 1-1 2.300s1 2.700 1.200 2.900c.100.200 2 3.100 4.900 4.300 2.400 1 2.900.800 3.400.700.500 0 1.700-.700 1.900-1.300.200-.700.200-1.200.200-1.300-.100-.100-.300-.200-.600-.400l-1.900-.900c-.300-.100-.500-.100-.700.200l-.900 1.100c-.200.200-.300.200-.600.100a6.600 6.600 0 0 1-1.900-1.200 7.300 7.300 0 0 1-1.400-1.700c-.100-.300 0-.400.100-.600l.400-.500c.200-.200.200-.300.300-.500.100-.200 0-.400 0-.500l-.900-2.100c-.200-.500-.400-.500-.600-.500z"/></svg>`,
};
