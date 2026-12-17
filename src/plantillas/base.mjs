/* Estructura común de toda página: <head> con lo que pide Google, cabecera, pie y el botón
   flotante de WhatsApp. */
import { SITIO } from "../config.mjs";
import { MENU, TEXTO, PIE } from "../contenido/inicio.mjs";
import { esc, tx, raiz, whatsapp, logo, ICONO } from "./util.mjs";

const IDIOMAS = ["en", "es"];
const LOCALE = { en: "en_US", es: "es_CR" };

/* Dirección completa de una página en un idioma. `ruta` va sin barra inicial ("" = inicio). */
export const direccion = (L, ruta = "") => `${SITIO.dominio}${raiz(L)}${ruta}`;

function cabeza({ L, titulo, descripcion, ruta, datos, v, precargas = "" }) {
  const robots = SITIO.publicado ? "index, follow, max-image-preview:large" : "noindex, nofollow, noarchive";
  const alternos = IDIOMAS.map((i) => `<link rel="alternate" hreflang="${i}" href="${direccion(i, ruta)}">`).join("\n");
  return `<!doctype html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${direccion(L, ruta)}">
${alternos}
<link rel="alternate" hreflang="x-default" href="${direccion("en", ruta)}">
<meta name="theme-color" content="#FBF6EC">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITIO.nombre)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${direccion(L, ruta)}">
<meta property="og:image" content="${SITIO.dominio}/img/compartir.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${LOCALE[L]}">
${IDIOMAS.filter((i) => i !== L).map((i) => `<meta property="og:locale:alternate" content="${LOCALE[i]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/sitio.webmanifest">
<link rel="preload" as="font" type="font/woff2" href="/fuentes/outfit.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fuentes/inter-latin-400-normal.woff2" crossorigin>
${precargas}
<link rel="stylesheet" href="/css/sitio.css?v=${v}">
<script type="application/ld+json">${JSON.stringify(datos)}</script>
<script src="/js/sitio.js?v=${v}" defer></script>
</head>`;
}

/* Cabecera. Es una cápsula flotante. En las páginas que empiezan con una portada a pantalla
   completa (`sobrePortada`), arriba va transparente sobre la imagen y al bajar toma su color.
   En el inicio los enlaces son anclas de la misma página; cuando existan las páginas
   internas (/tours/, /fishing/…), aquí se cambia `#id` por su dirección. */
function cabecera(L, ruta, sobrePortada) {
  const otro = L === "en" ? "es" : "en";
  const enlaces = MENU.map((m) => `<a href="${raiz(L)}#${m.id}">${tx(m, L)}</a>`).join("");
  const idioma = `<span class="idioma" aria-label="${tx(TEXTO.idioma, L)}">${IDIOMAS.map((i) =>
    i === L ? `<b aria-current="true">${i.toUpperCase()}</b>` : `<a href="${raiz(i)}${ruta}" hreflang="${i}" lang="${i}">${i.toUpperCase()}</a>`
  ).join('<i aria-hidden="true">·</i>')}</span>`;
  return `<header class="cab${sobrePortada ? " cab-sobre" : ""}" data-cab>
  <div class="cont cab-in">
    <a class="cab-logo" href="${raiz(L)}" aria-label="${esc(SITIO.nombre)}">${logo("horizontal", { ancho: 168, alt: "", perezoso: false })}</a>
    <nav class="cab-nav" aria-label="${L === "en" ? "Main" : "Principal"}">${enlaces}</nav>
    <div class="cab-der">
      ${idioma}
      <a class="btn btn-oro cab-reservar" href="${raiz(L)}#book">${tx(TEXTO.reservar, L)}</a>
      <button class="cab-menu" type="button" aria-expanded="false" aria-controls="menu-cel" data-menu data-abrir="${tx(TEXTO.menu, L)}" data-cerrar="${tx(TEXTO.cerrar, L)}" aria-label="${tx(TEXTO.menu, L)}"><span class="i-abrir">${ICONO.menu}</span><span class="i-cerrar">${ICONO.cerrar}</span></button>
    </div>
  </div>
  <nav class="menu-cel" id="menu-cel" aria-label="${tx(TEXTO.menu, L)}" hidden>
    ${MENU.map((m) => `<a href="${raiz(L)}#${m.id}">${tx(m, L)}${ICONO.flecha}</a>`).join("")}
    <a class="btn btn-oro" href="${raiz(L)}#book">${tx(TEXTO.reservar, L)}</a>
  </nav>
</header>`;
}

function pie(L) {
  const wa = whatsapp(tx(PIE.mensaje, L));
  return `<div class="oleaje" data-mar aria-hidden="true"><i></i><i></i></div>
<footer class="pie" id="contact">
  <div class="cont">
    <div class="pie-llamado">
      <div>
        <h2>${tx(PIE.titulo, L)}</h2>
        <p>${tx(PIE.texto, L)}</p>
      </div>
      <a class="btn btn-oro btn-grande" href="${wa}" target="_blank" rel="noopener">${ICONO.whatsapp}${SITIO.telefono}</a>
    </div>
    <div class="pie-cols">
      <div class="pie-marca">
        ${logo("vertical", { ancho: 190, alt: tx({ en: "Will I Am logo: Poseidon with his trident, Tamarindo", es: "Logo de Will I Am: Poseidón con su tridente, Tamarindo" }, L) })}
      </div>
      <div>
        <h3>${tx(PIE.contacto, L)}</h3>
        <ul>
          <li><a href="${wa}" target="_blank" rel="noopener">WhatsApp ${SITIO.telefono}</a></li>
          <li>${tx(PIE.lugar, L)}</li>
        </ul>
      </div>
      <div>
        <h3>${tx(PIE.explorar, L)}</h3>
        <ul>
          ${MENU.filter((m) => m.id !== "contact").map((m) => `<li><a href="${raiz(L)}#${m.id}">${tx(m, L)}</a></li>`).join("")}
          <li><a href="${raiz(L)}#plan">Plan My Trip</a></li>
        </ul>
      </div>
      <div>
        <h3>${tx(PIE.seguir, L)}</h3>
        <ul class="pie-redes">
          <li><a href="${SITIO.redes.instagram}" target="_blank" rel="noopener">${ICONO.instagram}Instagram</a></li>
          <li><a href="${SITIO.redes.facebook}" target="_blank" rel="noopener">${ICONO.facebook}Facebook</a></li>
        </ul>
      </div>
    </div>
    <div class="pie-fin">
      <span>© <span data-anio>2026</span> ${esc(SITIO.nombre)}. ${tx(PIE.derechos, L)}</span>
      <span>${tx(PIE.hecho, L)} <a href="${SITIO.hechoPor.url}" target="_blank" rel="noopener">${SITIO.hechoPor.nombre}</a></span>
    </div>
  </div>
</footer>
<a class="wa-flotante" href="${wa}" target="_blank" rel="noopener" aria-label="${tx(TEXTO.whatsapp, L)}" title="${tx(TEXTO.whatsapp, L)}"><img src="/img/logo/pez-96.webp" srcset="/img/logo/pez-96.webp 96w, /img/logo/pez-192.webp 192w" sizes="46px" width="46" height="31" alt="" decoding="async" fetchpriority="low"></a>`;
}

export function pagina({ L, titulo, descripcion, ruta = "", datos, v, precargas, cuerpo, apertura = "", sobrePortada = false }) {
  const franja = SITIO.publicado ? "" : `<p class="franja-previa">${tx(TEXTO.vistaPrevia, L)}</p>`;
  return `${cabeza({ L, titulo, descripcion, ruta, datos, v, precargas })}
<body>
${apertura}<a class="saltar" href="#contenido">${tx(TEXTO.saltar, L)}</a>
${franja}
${cabecera(L, ruta, sobrePortada)}
<main id="contenido">
${cuerpo}
</main>
${pie(L)}
</body>
</html>
`;
}
