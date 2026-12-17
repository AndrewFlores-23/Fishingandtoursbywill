/* Página de inicio. El orden de las secciones es el que se acordó con Will en el tablero del
   2026-12-14: qué es esto, si es de fiar, qué puedo hacer y cómo reservo. */
import { SITIO } from "../config.mjs";
import { META, PORTADA, RESERVA, CONFIANZA, GRUPOS, PESCA, PEDIDOS, SOBRE, PLAN, PASOS, PREGUNTAS } from "../contenido/inicio.mjs";
import { pagina, direccion } from "./base.mjs";
import { esc, tx, raiz, whatsapp, foto, logo, ICONO } from "./util.mjs";

const estrellas = `<span class="estrellas" aria-hidden="true">${ICONO.estrella.repeat(5)}</span>`;

function portada(L) {
  return `<section class="portada" aria-labelledby="titulo-portada">
  <div class="portada-marco" data-marea>
    <div class="portada-fondo">
      <picture class="portada-foto">
        <source media="(max-width: 700px)" srcset="/img/fotos/portada-cel-576.webp" width="576" height="720">
        <img src="/img/fotos/portada-1280.webp" srcset="/img/fotos/portada-640.webp 640w, /img/fotos/portada-1280.webp 1280w" sizes="100vw" width="1280" height="720" alt="${esc(tx(PORTADA.alt, L))}" fetchpriority="high" decoding="async">
      </picture>
      <video class="portada-video" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-video data-base="/video/portada"></video>
      <div class="marea" aria-hidden="true"><i></i><i></i></div>
      <div class="oleaje orilla" data-mar aria-hidden="true"><i></i><i></i></div>
    </div>
    <div class="cont">
      <div class="portada-texto" data-marea-texto>
        <p class="insignia">${estrellas}<b>${tx({ en: SITIO.google.nota, es: SITIO.google.nota.replace(".", ",") }, L)}</b> ${tx(PORTADA.insignia, L)}<span class="insignia-lugar"> · ${PORTADA.insigniaLugar}</span></p>
        <h1 id="titulo-portada"><span class="ceja">${tx(PORTADA.ceja, L)}</span> ${tx(PORTADA.titulo, L)}</h1>
        <p class="portada-sub">${tx(PORTADA.sub, L)}</p>
        <div class="botones">
          <a class="btn btn-oro btn-grande" href="#tours">${tx(PORTADA.boton1, L)}</a>
          <a class="btn btn-claro btn-grande" href="#plan">${tx(PORTADA.boton2, L)}${ICONO.flecha}</a>
        </div>
      </div>
      <button class="portada-pausa" type="button" hidden data-video-boton data-pausar="${esc(tx(PORTADA.pausar, L))}" data-reanudar="${esc(tx(PORTADA.reanudar, L))}" aria-label="${esc(tx(PORTADA.pausar, L))}"><span class="i-pausa">${ICONO.pausa}</span><span class="i-play">${ICONO.play}</span></button>
    </div>
  </div>
  <div class="cont">
    ${reserva(L)}
  </div>
</section>`;
}

/* Barra de reserva rápida: por ahora arma el mensaje de WhatsApp (estatico/js/sitio.js). Cuando
   exista el sistema de reservas, este mismo formulario lleva a /book/ con los datos puestos. */
function reserva(L) {
  const pesca = PESCA.salidas
    .map((s, i) => `<option${i === 0 ? ' data-grupo="fishing"' : ""}>${tx({ en: "Sport fishing", es: "Pesca deportiva" }, L)} · ${tx(s.nombre, L)} ($${s.precio})</option>`)
    .join("");
  const grupos = GRUPOS.lista
    .filter((g) => g.id !== "fishing")
    .map((g) => `<option data-grupo="${g.id}">${tx(g.nombre, L)}</option>`)
    .join("");
  const personas = Array.from({ length: 10 }, (_, i) => `<option${i === 1 ? " selected" : ""}>${i + 1}</option>`).join("") + "<option>10+</option>";
  return `<form class="reserva" id="book" action="https://wa.me/${SITIO.whatsapp}" method="get" target="_blank" rel="noopener" data-reserva data-mensaje="${esc(tx(RESERVA.mensaje, L))}" data-sin-fecha="${esc(tx(RESERVA.sinFecha, L))}" aria-label="${esc(tx(RESERVA.titulo, L))}">
      <label class="campo campo-tour">
        <span>${ICONO.pin}${tx(RESERVA.tour, L)}</span>
        <select name="tour" data-tour>
          <optgroup label="${tx({ en: "Fishing · the Poseidon", es: "Pesca · el Poseidon" }, L)}">${pesca}</optgroup>
          <optgroup label="Tours">${grupos}</optgroup>
          <option>${tx(RESERVA.sinDecidir, L)}</option>
        </select>
      </label>
      <label class="campo">
        <span>${ICONO.calendario}${tx(RESERVA.fecha, L)}</span>
        <input type="date" name="fecha" data-fecha>
      </label>
      <label class="campo campo-personas">
        <span>${ICONO.grupo}${tx(RESERVA.personas, L)}</span>
        <select name="personas">${personas}</select>
      </label>
      <button class="btn btn-marino btn-grande" type="submit">${tx(RESERVA.boton, L)}${ICONO.flecha}</button>
      <p class="reserva-nota">${ICONO.whatsapp}${tx(RESERVA.nota, L)}</p>
    </form>`;
}

function confianza(L) {
  return `<section class="confianza" aria-label="${tx({ en: "Why book with Will", es: "Por qué reservar con Will" }, L)}">
  <div class="cont">
    <ul class="confianza-lista">
      ${CONFIANZA.map((c) => `<li><b>${tx(c.valor, L)}</b><span>${tx(c.texto, L)}</span></li>`).join("\n      ")}
    </ul>
  </div>
</section>`;
}

function encabezado(bloque, L, { id, centro = false } = {}) {
  return `<header class="enc${centro ? " enc-centro" : ""}">
      <p class="ceja">${tx(bloque.ceja, L)}</p>
      <h2${id ? ` id="${id}"` : ""}>${tx(bloque.titulo, L)}</h2>
      ${bloque.intro ? `<p class="enc-intro">${tx(bloque.intro, L)}</p>` : ""}
    </header>`;
}

function grupos(L) {
  const tarjeta = (g) => {
    let imagen;
    if (g.foto) imagen = foto(g.foto, { alt: tx(g.alt, L), sizes: "(min-width: 1000px) 380px, (min-width: 640px) 44vw, 80vw", posicion: g.posicion });
    else if (g.logo) imagen = `<span class="grupo-logo">${logo("poseidon", { ancho: 230, alt: "" })}</span>`;
    else imagen = `<span class="grupo-pronto">${ICONO[g.icono]}<small>${tx(GRUPOS.pronto, L)}</small></span>`;
    return `<li>
        <a class="grupo" href="#book" data-elegir="${g.id}">
          <span class="grupo-img">${imagen}</span>
          <span class="grupo-txt">
            <b>${tx(g.nombre, L)}</b>
            <span>${tx(g.texto, L)}</span>
            <em>${tx(GRUPOS.enlace, L)}${ICONO.flecha}</em>
          </span>
        </a>
      </li>`;
  };
  return `<section class="sec" id="tours" aria-labelledby="t-tours">
  <div class="cont">
    ${encabezado(GRUPOS, L, { id: "t-tours" })}
    <ul class="grupos" id="lista-tours" data-carrusel tabindex="-1">
      ${GRUPOS.lista.map(tarjeta).join("\n      ")}
    </ul>
    <div class="carrusel-control" data-carrusel-control hidden>
      <button type="button" data-anterior aria-controls="lista-tours" aria-label="${esc(tx(GRUPOS.anterior, L))}">${ICONO.atras}</button>
      <div class="puntos" aria-hidden="true"></div>
      <button type="button" data-siguiente aria-controls="lista-tours" aria-label="${esc(tx(GRUPOS.siguiente, L))}">${ICONO.flecha}</button>
    </div>
  </div>
</section>`;
}

function pesca(L) {
  return `<section class="sec sec-pesca" id="fishing" aria-labelledby="t-pesca">
  <div class="cont">
    <div class="pesca">
      <div class="pesca-logo">${logo("poseidon", { ancho: 420, alt: tx(PESCA.logoAlt, L) })}</div>
      <div class="pesca-txt">
        ${encabezado(PESCA, L, { id: "t-pesca" })}
        <ul class="checks">
          ${PESCA.datos.map((d) => `<li>${ICONO.tridente}${tx(d, L)}</li>`).join("\n          ")}
        </ul>
      </div>
      <div class="salidas">
        <h3>${tx(PESCA.salidasTitulo, L)}</h3>
        <ul>
          ${PESCA.salidas.map((s) => `<li><span>${tx(s.nombre, L)}</span><b>$${s.precio}<small> ${tx(PESCA.porBote, L)}</small></b></li>`).join("\n          ")}
        </ul>
        <p>${tx(PESCA.nota, L)}</p>
        <a class="btn btn-oro btn-grande" href="#book" data-elegir="fishing">${tx(PESCA.boton, L)}${ICONO.flecha}</a>
      </div>
      <p class="pesca-carta">${ICONO.ancla}${tx(PESCA.carta, L)}</p>
    </div>
  </div>
</section>`;
}

function pedidos(L) {
  const nombreGrupo = (id) => tx(GRUPOS.lista.find((g) => g.id === id).nombre, L);
  const mensaje = (t) => tx({ en: `Hi Will! I'd like to ask about this tour: ${t}.`, es: `¡Hola Will! Quiero consultar por este tour: ${t}.` }, L);
  return `<section class="sec" aria-labelledby="t-pedidos">
  <div class="cont">
    ${encabezado(PEDIDOS, L, { id: "t-pedidos" })}
    <ol class="pedidos">
      ${PEDIDOS.lista
        .map(
          (t, i) => `<li>
        <a href="${whatsapp(mensaje(tx(t.nombre, L)))}" target="_blank" rel="noopener">
          <span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <span class="pedido-txt"><b>${tx(t.nombre, L)}</b><small>${nombreGrupo(t.grupo)}</small></span>
          <span class="pedido-ir">${tx(PEDIDOS.pedir, L)}${ICONO.flecha}</span>
        </a>
      </li>`
        )
        .join("\n      ")}
    </ol>
  </div>
</section>`;
}

function sobre(L) {
  return `<section class="sec" id="about" aria-labelledby="t-sobre">
  <div class="cont sobre">
    <div class="sobre-logo">${logo("vertical", { ancho: 340, alt: tx(SOBRE.logoAlt, L) })}</div>
    <div class="sobre-txt">
      ${encabezado(SOBRE, L, { id: "t-sobre" })}
      ${SOBRE.parrafos.map((p) => `<p>${tx(p, L)}</p>`).join("\n      ")}
    </div>
    <aside class="opiniones" aria-label="${tx({ en: "Google reviews", es: "Opiniones de Google" }, L)}">
      <p class="opiniones-nota"><b>${tx(SOBRE.nota, L)}</b>${estrellas}</p>
      <p class="opiniones-cuantas">${tx(SOBRE.opiniones, L)}</p>
      <h3>${tx(SOBRE.temasTitulo, L)}</h3>
      <ul class="temas">
        ${SOBRE.temas.map((t) => `<li>${tx(t, L)}</li>`).join("\n        ")}
      </ul>
      <a class="btn btn-linea" href="${SITIO.google.url}" target="_blank" rel="noopener">${tx(SOBRE.boton, L)}${ICONO.flecha}</a>
    </aside>
  </div>
</section>`;
}

/* Rosa de los vientos: adorno de fondo de «Plan My Trip». Gira muy despacio mientras está a la vista. */
const ROSA = `<svg class="plan-rosa" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="100" cy="100" r="97"/><circle cx="100" cy="100" r="88" stroke-width="5" stroke-dasharray="1 5.910"/><circle cx="100" cy="100" r="79"/><path d="M100 24l9 67 67 9-67 9-9 67-9-67-67-9 67-9z"/><path d="M100 24v152M24 100h152" stroke-width=".7"/><path d="M146 54l-31 37M146 146l-37-31M54 146l31-37M54 54l37 31" stroke-width=".9"/><circle cx="100" cy="100" r="5"/><path d="M96.500 17V7l7 10V7" stroke-width="1.400"/></svg>`;

function plan(L) {
  return `<section class="sec" id="plan" aria-labelledby="t-plan">
  <div class="cont">
    <div class="plan" data-mar>
      ${ROSA}
      <div class="plan-txt">
        ${encabezado(PLAN, L, { id: "t-plan" })}
        <a class="btn btn-marino btn-grande" href="${whatsapp(tx(PLAN.mensaje, L))}" target="_blank" rel="noopener">${ICONO.whatsapp}${tx(PLAN.boton, L)}</a>
      </div>
      <ul class="plan-incluye">
        ${PLAN.incluye.map((p) => `<li><span>${ICONO[p.icono]}</span>${tx(p, L)}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>`;
}

/* El bote que recorre el rumbo de «Cómo reservar» al bajar la página (lo mueve sitio.js). */
const BOTE = `<svg class="rumbo-bote" viewBox="0 0 44 30" aria-hidden="true" focusable="false"><path d="M15 17V9.500h11V17M12 9.500h17M32 17l6-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 17h40l-5.200 8.200A4 4 0 0 1 33.400 27H11a4 4 0 0 1-3.400-1.900z" fill="currentColor"/><path d="M9 21.500h24" fill="none" stroke="#D8B382" stroke-width="1.800" stroke-linecap="round"/></svg>`;

function pasos(L) {
  return `<section class="sec" aria-labelledby="t-pasos">
  <div class="cont">
    ${encabezado(PASOS, L, { id: "t-pasos", centro: true })}
    <div class="rumbo" data-rumbo>
      <ol class="pasos">
        ${PASOS.lista.map((p, i) => `<li><span class="num" aria-hidden="true">${i + 1}</span><h3>${tx(p.titulo, L)}</h3><p>${tx(p.texto, L)}</p></li>`).join("\n        ")}
      </ol>
      ${BOTE}
    </div>
  </div>
</section>`;
}

function preguntas(L) {
  return `<section class="sec" id="faq" aria-labelledby="t-faq">
  <div class="cont cont-angosto">
    ${encabezado(PREGUNTAS, L, { id: "t-faq", centro: true })}
    <div class="faq">
      ${PREGUNTAS.lista.map((q) => `<details><summary>${tx(q.p, L)}${ICONO.abajo}</summary><p>${tx(q.r, L)}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>`;
}

/* Datos para Google (schema.org). Sin calificación: Google no acepta que un negocio marque sus
   propias opiniones; las estrellas le llegan de la ficha de Google, no de aquí. */
function datos(L) {
  const negocio = `${SITIO.dominio}/#negocio`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": negocio,
        name: SITIO.nombre,
        alternateName: "Fishing and Tours by Will",
        description: tx(META.descripcion, L),
        url: direccion(L),
        telephone: `+${SITIO.whatsapp}`,
        image: `${SITIO.dominio}/img/compartir.jpg`,
        logo: `${SITIO.dominio}/icono-512.png`,
        priceRange: "$$",
        currenciesAccepted: "USD, CRC",
        paymentAccepted: "PayPal, SINPE Móvil, Bank transfer",
        address: { "@type": "PostalAddress", addressLocality: SITIO.lugar.pueblo, addressRegion: SITIO.lugar.provincia, addressCountry: SITIO.lugar.codigoPais },
        areaServed: [
          { "@type": "City", name: "Tamarindo" },
          { "@type": "AdministrativeArea", name: "Guanacaste" },
        ],
        knowsLanguage: ["en", "es"],
        sameAs: Object.values(SITIO.redes),
        contactPoint: { "@type": "ContactPoint", contactType: "reservations", telephone: `+${SITIO.whatsapp}`, availableLanguage: ["English", "Spanish"] },
        makesOffer: PESCA.salidas.map((s) => ({
          "@type": "Offer",
          name: `${tx({ en: "Sport fishing charter on the Poseidon", es: "Pesca deportiva en el Poseidon" }, L)} · ${tx(s.nombre, L)}`,
          price: s.precio,
          priceCurrency: "USD",
          description: tx(PESCA.nota, L),
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITIO.dominio}/#sitio`,
        url: `${SITIO.dominio}/`,
        name: SITIO.nombre,
        inLanguage: ["en", "es"],
        publisher: { "@id": negocio },
      },
      {
        "@type": "FAQPage",
        "@id": `${direccion(L)}#preguntas`,
        inLanguage: L,
        mainEntity: PREGUNTAS.lista.map((q) => ({
          "@type": "Question",
          name: tx(q.p, L),
          acceptedAnswer: { "@type": "Answer", text: tx(q.r, L) },
        })),
      },
    ],
  };
}

const LOGO_APERTURA = { srcset: "/img/logo/will-iam-vertical-280.webp 280w, /img/logo/will-iam-vertical-560.webp 560w, /img/logo/will-iam-vertical-840.webp 840w", sizes: "(min-width: 500px) 300px, 62vw" };
/* La foto de portada es lo más grande de la primera pantalla: se pide antes que nada, cada
   pantalla la suya. */
const PRECARGAS = `<link rel="preload" as="image" href="/img/fotos/portada-cel-576.webp" media="(max-width: 700px)" fetchpriority="high">
<link rel="preload" as="image" imagesrcset="/img/fotos/portada-640.webp 640w, /img/fotos/portada-1280.webp 1280w" imagesizes="100vw" media="(min-width: 701px)" fetchpriority="high">
<link rel="preload" as="image" imagesrcset="${LOGO_APERTURA.srcset}" imagesizes="${LOGO_APERTURA.sizes}">`;

/* Apertura: el logo de Will se llena como agua, con una ola en el borde, y la pantalla se retira
   hacia arriba en tres capas (papel, celeste y marino), como una marea.
   - Sale una sola vez por visita (sessionStorage): al cambiar de idioma o volver no se repite.
     Mientras el sitio es vista previa, recargar la página sí la repite.
   - Cualquier toque, tecla o intento de bajar la salta.
   - Con «reducir movimiento» no aparece (CSS).
   - Todo el movimiento es CSS. El script solo decide si se muestra, espera a que el logo esté
     cargado para arrancar y la quita al terminar. Si el script no corriera, el CSS la esconde solo.
   El script va dentro de la página para que decida antes del primer pintado; `tools/build.mjs`
   calcula su huella y la autoriza en la política de seguridad (CSP). */
/* En la vista previa, recargar la página la vuelve a mostrar (para poder revisarla). Ya publicada,
   una vez por visita y nada más. */
const VISTA = SITIO.publicado ? "" : `&&(performance.getEntriesByType("navigation")[0]||{}).type!=="reload"`;
const SCRIPT_APERTURA = `(function(){var i=document.getElementById("intro");if(!i)return;var q=function(){i.remove()},s=null;try{s=window.sessionStorage}catch(e){}if(matchMedia("(prefers-reduced-motion: reduce)").matches||(s&&s.getItem("intro")${VISTA})){q();return}try{s&&s.setItem("intro","1")}catch(e){}var f=function(){if(!i.isConnected)return;i.classList.add("salta");setTimeout(q,320)},g=i.querySelector("img"),v=function(){i.classList.remove("espera")};i.classList.add("espera");if(g.complete&&g.naturalWidth)v();else{g.addEventListener("load",v);g.addEventListener("error",q);setTimeout(function(){if(i.classList.contains("espera"))f()},1600)}["pointerdown","keydown","wheel","touchmove"].forEach(function(e){addEventListener(e,f,{once:true,passive:true})});i.addEventListener("animationend",function(e){if(e.animationName==="intro-fin")q()})})();`;
const imgApertura = (clase) =>
  `<img class="${clase}" src="/img/logo/will-iam-vertical-560.webp" srcset="${LOGO_APERTURA.srcset}" sizes="${LOGO_APERTURA.sizes}" width="300" height="287" alt="" decoding="sync">`;
const APERTURA = `<div class="intro" id="intro" aria-hidden="true">
  <i class="intro-capa intro-c3"></i>
  <i class="intro-capa intro-c2"></i>
  <div class="intro-capa intro-c1"><div class="intro-logo">${imgApertura("intro-sombra")}${imgApertura("intro-lleno")}</div></div>
</div>
<script>${SCRIPT_APERTURA}</script>
`;

export function inicio(L, v) {
  return pagina({
    L,
    v,
    titulo: tx(META.titulo, L),
    descripcion: tx(META.descripcion, L),
    datos: datos(L),
    precargas: PRECARGAS,
    apertura: APERTURA,
    sobrePortada: true,
    cuerpo: [portada(L), confianza(L), grupos(L), pesca(L), pedidos(L), sobre(L), plan(L), pasos(L), preguntas(L)].join("\n"),
  });
}

export function noEncontrada(v) {
  return pagina({
    L: "en",
    v,
    ruta: "",
    titulo: `Page not found | ${SITIO.nombre}`,
    descripcion: "This page does not exist.",
    datos: { "@context": "https://schema.org", "@type": "WebPage", name: "Page not found" },
    cuerpo: `<section class="sec no-encontrada"><div class="cont cont-angosto">
    <p class="ceja">404</p>
    <h1>This page drifted out to sea.</h1>
    <p>Esta página no existe. · This page does not exist.</p>
    <div class="botones"><a class="btn btn-marino btn-grande" href="/">Back to the home page</a><a class="btn btn-linea btn-grande" href="${raiz("es")}">Ir al inicio</a></div>
  </div></section>`,
  });
}
