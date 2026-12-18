/* Redes de Will dentro de «Sobre Will»: un carrusel de videos por red (Instagram, TikTok y
   Facebook) y, debajo, su ficha de Google invitando a dejar una opinión.

   Los videos NO se escriben a mano. La página pide `/redes.json` y pinta lo que venga ahí; ese
   archivo lo va a mantener al día el conector de cada red (ver «Videos de las redes» en el
   README). Mientras las cuentas de Will no estén conectadas, `tools/build.mjs` escribe ese archivo
   con los videos de muestra de abajo, que usan las fotos de muestra del sitio. */
import { SITIO } from "../config.mjs";

export const REDES = {
  ceja: { en: "Follow along", es: "Sígalo en redes" },
  titulo: { en: "Will's latest videos.", es: "Los últimos videos de Will." },
  intro: {
    en: "New videos land here on their own, straight from Will's profiles. Tap one to watch it.",
    es: "Los videos nuevos llegan aquí solos, directo de los perfiles de Will. Toque uno para verlo.",
  },
  ver: { en: "Watch on", es: "Ver en" },
  seguir: { en: "Follow on", es: "Seguir en" },
  pendiente: { en: "Account to be confirmed", es: "Cuenta por confirmar" },
  muestra: { en: "Sample video", es: "Video de muestra" },
  anterior: { en: "Previous videos", es: "Videos anteriores" },
  siguiente: { en: "More videos", es: "Más videos" },
};

/* Orden en que salen. `icono` es el nombre en ICONO (src/plantillas/util.mjs). */
export const LISTA_REDES = [
  { id: "instagram", nombre: "Instagram", icono: "instagram" },
  { id: "tiktok", nombre: "TikTok", icono: "tiktok" },
  { id: "facebook", nombre: "Facebook", icono: "facebook" },
];

/* Ficha de Google. La nota y la cantidad salen de src/config.mjs (comprobadas a mano). */
export const FICHA = {
  ceja: { en: "Google reviews", es: "Opiniones en Google" },
  tipo: { en: "Tour operator · Tamarindo, Guanacaste", es: "Turoperador · Tamarindo, Guanacaste" },
  titulo: { en: "Been out with Will? Tell the next traveler.", es: "¿Ya salió con Will? Cuénteselo al próximo viajero." },
  texto: {
    en: "A review takes a minute, and it is what helps a local guide the most.",
    es: "Una opinión toma un minuto, y es lo que más ayuda a un guía local.",
  },
  dejar: { en: "Leave a review on Google", es: "Dejar una opinión en Google" },
  leer: { en: "Read the reviews", es: "Leer las opiniones" },
};

/* --- Videos de muestra ---
   Mismo formato que va a entregar el conector:
     { actualizado, muestra, redes: { instagram: [{ url, img, texto, fecha }], tiktok: […], facebook: […] } }
   `url` abre el video en su red, `img` es la carátula (siempre servida desde este sitio),
   `texto` el pie del video y `fecha` el día de publicación (AAAA-MM-DD). */
const CARATULAS = ["/img/fotos/atardecer-480.webp", "/img/fotos/surf-480.webp", "/img/fotos/portada-cel-576.webp", "/img/fotos/barbacoa-480.webp"];
const deMuestra = (url, desde) =>
  Array.from({ length: 6 }, (_, i) => ({ url, img: CARATULAS[(i + desde) % CARATULAS.length], texto: "", fecha: "" }));

export const MUESTRA = {
  actualizado: "muestra-1",
  muestra: true,
  redes: {
    instagram: deMuestra(SITIO.redes.instagram, 0),
    tiktok: deMuestra(SITIO.redes.tiktok, 2),
    facebook: deMuestra(SITIO.redes.facebook, 1),
  },
};
