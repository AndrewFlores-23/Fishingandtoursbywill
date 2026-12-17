/* Página «en construcción» del dominio principal (fishingandtoursbywill.com) y su 404.
   Es lo que abre el QR de las tarjetas mientras el sitio de verdad se termina. Va en inglés con el
   español al lado, en una sola página. No usa JavaScript: todo el movimiento es CSS.
   Se arma con `npm run proximamente` (tools/proximamente.mjs) y se publica con
   wrangler.proximamente.jsonc. Cuando el sitio se publique, este Worker se borra. */
import { SITIO } from "../config.mjs";
import { esc, whatsapp, ICONO } from "./util.mjs";

const TEXTO = {
  titulo: "Will I Am Fishing Charters & Tours | Tamarindo, Costa Rica",
  descripcion:
    "Sport fishing charters and tours in Tamarindo, Costa Rica. Our new website is under construction and will open soon. · Pesca deportiva y tours en Tamarindo. Sitio web en construcción.",
  mensaje: "Hi Will! I found you through your website and I'd like to ask about your tours.",
};

const LOGO = {
  srcset: "/img/logo/will-iam-vertical-280.webp 280w, /img/logo/will-iam-vertical-560.webp 560w, /img/logo/will-iam-vertical-840.webp 840w",
  sizes: "(min-width: 520px) 320px, 64vw",
};
const logoWill = (clase) =>
  `<img class="${clase}" src="/img/logo/will-iam-vertical-560.webp" srcset="${LOGO.srcset}" sizes="${LOGO.sizes}" width="320" height="307" alt="${clase === "pp-lleno" ? "Will I Am Fishing Charters & Tours, Tamarindo, Costa Rica" : ""}">`;

const BOTE = `<svg class="pp-bote" viewBox="0 0 44 30" aria-hidden="true" focusable="false"><path d="M15 17V9.500h11V17M12 9.500h17M32 17l6-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 17h40l-5.200 8.200A4 4 0 0 1 33.400 27H11a4 4 0 0 1-3.400-1.900z" fill="currentColor"/><path d="M9 21.500h24" fill="none" stroke="#D8B382" stroke-width="1.800" stroke-linecap="round"/></svg>`;

function cabeza({ titulo, indexar, v }) {
  const datos = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITIO.nombre,
    url: `${SITIO.dominio}/`,
    telephone: `+${SITIO.whatsapp}`,
    image: `${SITIO.dominio}/img/compartir.jpg`,
    logo: `${SITIO.dominio}/icono-512.png`,
    address: { "@type": "PostalAddress", addressLocality: SITIO.lugar.pueblo, addressRegion: SITIO.lugar.provincia, addressCountry: SITIO.lugar.codigoPais },
    sameAs: Object.values(SITIO.redes),
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(TEXTO.descripcion)}">
<meta name="robots" content="${indexar ? "index, follow, max-image-preview:large" : "noindex, follow"}">
${indexar ? `<link rel="canonical" href="${SITIO.dominio}/">` : ""}
<meta name="theme-color" content="#FBF6EC">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITIO.nombre)}">
<meta property="og:title" content="${esc(TEXTO.titulo)}">
<meta property="og:description" content="${esc(TEXTO.descripcion)}">
<meta property="og:url" content="${SITIO.dominio}/">
<meta property="og:image" content="${SITIO.dominio}/img/compartir.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/fuentes/outfit.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fuentes/inter-latin-400-normal.woff2" crossorigin>
<link rel="stylesheet" href="/proximamente.css?v=${v}">
${indexar ? `<script type="application/ld+json">${JSON.stringify(datos)}</script>` : ""}
</head>`;
}

/* Redes de Will y, mientras tanto, su WhatsApp: quien escanea la tarjeta quiere escribirle. */
const acciones = `<div class="pp-acciones">
      <a class="pp-btn pp-btn-oro" href="${whatsapp(TEXTO.mensaje)}" target="_blank" rel="noopener">${ICONO.whatsapp}<span>WhatsApp ${SITIO.telefono}</span></a>
      <a class="pp-btn" href="${SITIO.redes.instagram}" target="_blank" rel="noopener">${ICONO.instagram}<span>Instagram</span></a>
      <a class="pp-btn" href="${SITIO.redes.facebook}" target="_blank" rel="noopener">${ICONO.facebook}<span>Facebook</span></a>
    </div>`;

/* Pie: el mar (oleaje con el bote pasando) y el crédito de quien desarrolla el sitio. */
const pie = `<footer class="pp-pie">
  <div class="pp-mar" aria-hidden="true"><i></i><i></i>${BOTE}</div>
  <div class="pp-credito">
    <a href="${SITIO.hechoPor.url}" target="_blank" rel="noopener">
      <img src="/aw-risecr-64.webp" srcset="/aw-risecr-64.webp 64w, /aw-risecr-128.webp 128w" sizes="52px" width="52" height="52" alt="">
      <span><small>Website developed by <i>·</i> <span lang="es">Sitio desarrollado por</span></small><b>${SITIO.hechoPor.nombre}</b></span>
    </a>
    <p>© 2026 ${esc(SITIO.nombre)} · Tamarindo, Guanacaste, Costa Rica</p>
  </div>
</footer>`;

export function proximamente(v) {
  return `${cabeza({ titulo: TEXTO.titulo, indexar: true, v })}
<body>
<main class="pp">
  <div class="pp-in">
    <p class="pp-ceja">Under construction <i>·</i> <span lang="es">En construcción</span></p>
    <div class="pp-logo">${logoWill("pp-sombra")}${logoWill("pp-lleno")}</div>
    <h1>Our new website is on its way.</h1>
    <p class="pp-es pp-es-titulo" lang="es">Nuestro nuevo sitio web viene en camino.</p>
    <p class="pp-texto">It will be open to the public soon. Follow Will on social media to be the first to know when it launches.</p>
    <p class="pp-texto pp-es" lang="es">Muy pronto estará disponible al público. Siga las redes de Will para enterarse cuando se anuncie.</p>
    ${acciones}
  </div>
</main>
${pie}
</body>
</html>
`;
}

/* 404: el «0» es un ojo de buey con el pez gallo del logo de Will adentro. */
export function noEncontradaProximamente(v) {
  return `${cabeza({ titulo: `Page not found | ${SITIO.nombre}`, indexar: false, v })}
<body>
<main class="pp">
  <div class="pp-in">
    <p class="pp-ceja">Under construction <i>·</i> <span lang="es">En construcción</span></p>
    <p class="pp-404" aria-label="404">
      <span aria-hidden="true">4</span>
      <span class="pp-ojo" aria-hidden="true"><img src="/img/logo/pez-192.webp" srcset="/img/logo/pez-96.webp 96w, /img/logo/pez-192.webp 192w" sizes="(min-width: 520px) 150px, 30vw" width="192" height="129" alt=""><i></i></span>
      <span aria-hidden="true">4</span>
    </p>
    <h1>This page drifted out to sea.</h1>
    <p class="pp-es pp-es-titulo" lang="es">Esta página se fue mar adentro.</p>
    <p class="pp-texto">Our website is still under construction and will be open to the public soon. Follow Will on social media to know when it launches.</p>
    <p class="pp-texto pp-es" lang="es">El sitio todavía está en construcción y muy pronto estará disponible al público. Siga las redes de Will para enterarse cuando se anuncie.</p>
    <p class="pp-volver"><a class="pp-btn pp-btn-marino" href="/">Back to the start <span lang="es">· Volver al inicio</span></a></p>
    ${acciones}
  </div>
</main>
${pie}
</body>
</html>
`;
}
