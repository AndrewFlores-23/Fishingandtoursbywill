/* Arma el sitio en _site/ (o en la carpeta que se pase): `npm run build`.
   Sin dependencias. Además de escribir las páginas:
   - le pone a cada archivo estático (foto, video, fuente, CSS, JS) una huella de su contenido en
     la dirección (?v=…), para que el navegador lo guarde un año y aun así vea los cambios;
   - escribe sitemap.xml, robots.txt y _headers (cabeceras de seguridad y de caché);
   - revisa que cada archivo y cada ancla que nombra una página exista. Si algo falta, falla. */
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SITIO } from "../src/config.mjs";
import { inicio, noEncontrada } from "../src/plantillas/inicio.mjs";
import { direccion } from "../src/plantillas/base.mjs";
import { MUESTRA } from "../src/contenido/redes.mjs";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA = resolve(RAIZ, process.argv[2] || "_site");
const ESTATICO = join(RAIZ, "estatico");

rmSync(SALIDA, { recursive: true, force: true });
mkdirSync(SALIDA, { recursive: true });
cpSync(ESTATICO, SALIDA, { recursive: true, filter: (f) => !f.endsWith(".DS_Store") && !f.endsWith("medidas.json") });

/* --- Huellas --- */
const huellas = new Map();
function huella(ruta) {
  if (!huellas.has(ruta)) {
    const archivo = join(SALIDA, ruta);
    if (!existsSync(archivo)) throw new Error(`Falta el archivo ${ruta}`);
    huellas.set(ruta, createHash("sha1").update(readFileSync(archivo)).digest("hex").slice(0, 8));
  }
  return huellas.get(ruta);
}
const ESTATICOS = /\/(?:img|video|fuentes)\/[A-Za-z0-9_\-./]+\.(?:webp|jpg|png|svg|mp4|webm|woff2)/g;
const conHuellas = (texto) => texto.replace(ESTATICOS, (ruta) => `${ruta}?v=${huella(ruta)}`);

/* --- CSS: sin comentarios ni espacios de sobra, y con huellas en las fuentes --- */
const cssRuta = join(SALIDA, "css", "sitio.css");
const css = conHuellas(readFileSync(cssRuta, "utf8"))
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{};,>])\s*/g, "$1")
  .replace(/;}/g, "}")
  .trim();
writeFileSync(cssRuta, css);

/* Una sola versión para el CSS y el JS (cambia si cambia cualquiera de los dos). */
const v = createHash("sha1").update(css).update(readFileSync(join(SALIDA, "js", "sitio.js"))).digest("hex").slice(0, 8);
/* El video se pide desde el script: su huella viaja en un atributo. */
const vVideo = createHash("sha1")
  .update(readdirSync(join(SALIDA, "video")).sort().map((f) => f + statSync(join(SALIDA, "video", f)).size).join("|"))
  .digest("hex")
  .slice(0, 8);

/* --- Páginas --- */
const PAGINAS = [
  { ruta: "index.html", html: inicio("en", v), L: "en", enMapa: true },
  { ruta: "es/index.html", html: inicio("es", v), L: "es", enMapa: true },
  { ruta: "404.html", html: noEncontrada(v) },
];
const errores = [];
/* Scripts escritos dentro de la página (la apertura): la política de seguridad solo los deja
   correr si lleva la huella exacta de cada uno. Los datos estructurados no cuentan: no se ejecutan. */
const huellasScript = new Set();
/* Anclas: «#x» se busca en la misma página; «/#x» y «/es/#x», en el inicio de ese idioma. */
const idsDe = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const idsInicio = { "/": idsDe(PAGINAS[0].html), "/es/": idsDe(PAGINAS[1].html) };
for (const p of PAGINAS) {
  let html;
  try {
    html = conHuellas(p.html).replace('data-base="/video/portada"', `data-base="/video/portada" data-v="${vVideo}"`);
  } catch (e) {
    errores.push(`${p.ruta}: ${e.message}`);
    continue;
  }
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) huellasScript.add(`'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`);
  const ids = idsDe(html);
  for (const m of html.matchAll(/href="(\/|\/es\/)?#([^"]+)"/g)) {
    if (!(m[1] ? idsInicio[m[1]] : ids).has(m[2])) errores.push(`${p.ruta}: el ancla ${m[1] || ""}#${m[2]} no existe`);
  }
  // Archivos locales de la cabecera (íconos, manifiesto, CSS, JS).
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]+\.[a-z0-9]+)(?:\?[^"]*)?"/g)) if (!existsSync(join(SALIDA, m[1]))) errores.push(`${p.ruta}: falta ${m[1]}`);
  const destino = join(SALIDA, p.ruta);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, html);
}
if (errores.length) {
  console.error("El armado encontró problemas:\n  " + errores.join("\n  "));
  process.exit(1);
}

/* --- Videos de las redes ---
   La página pide /redes.json para pintar los carruseles de «Sobre Will». Mientras las cuentas no
   estén conectadas, sale con los videos de muestra; el conector lo reemplaza con los reales. */
try {
  const redes = conHuellas(JSON.stringify(MUESTRA));
  for (const m of redes.matchAll(/"img":"(\/[^"?]+)/g)) if (!existsSync(join(SALIDA, m[1]))) throw new Error(`falta ${m[1]}`);
  writeFileSync(join(SALIDA, "redes.json"), redes);
} catch (e) {
  console.error(`redes.json: ${e.message}`);
  process.exit(1);
}

/* --- sitemap.xml y robots.txt --- */
const hoy = new Date().toISOString().slice(0, 10);
const enMapa = PAGINAS.filter((p) => p.enMapa);
writeFileSync(
  join(SALIDA, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${enMapa
  .map(
    (p) => `  <url>
    <loc>${direccion(p.L)}</loc>
    <lastmod>${hoy}</lastmod>
${["en", "es"].map((i) => `    <xhtml:link rel="alternate" hreflang="${i}" href="${direccion(i)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${direccion("en")}"/>
  </url>`
  )
  .join("\n")}
</urlset>
`
);
writeFileSync(
  join(SALIDA, "robots.txt"),
  SITIO.publicado ? `User-agent: *\nAllow: /\n\nSitemap: ${SITIO.dominio}/sitemap.xml\n` : "# Vista previa: todavía no es pública.\nUser-agent: *\nDisallow: /\n"
);

/* --- Cabeceras (Cloudflare lee _headers) --- */
const UN_ANIO = "public, max-age=31536000, immutable";
writeFileSync(
  join(SALIDA, "_headers"),
  `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'${[...huellasScript].map((h) => " " + h).join("")}; media-src 'self'; font-src 'self'; form-action https://wa.me; base-uri 'self'; frame-ancestors 'self'
${SITIO.publicado ? "" : "  X-Robots-Tag: noindex, nofollow, noarchive\n"}
/redes.json
  Cache-Control: public, max-age=300
/css/*
  Cache-Control: ${UN_ANIO}
/js/*
  Cache-Control: ${UN_ANIO}
/fuentes/*
  Cache-Control: ${UN_ANIO}
/img/*
  Cache-Control: ${UN_ANIO}
/video/*
  Cache-Control: ${UN_ANIO}
`
);

/* --- Resumen con pesos, para vigilar el rendimiento --- */
const kb = (ruta) => (statSync(join(SALIDA, ruta)).size / 1024).toFixed(1) + " KB";
console.log(`Sitio armado en ${SALIDA}  (${SITIO.publicado ? "PÚBLICO" : "vista previa, noindex"})`);
console.log(`  index.html ${kb("index.html")} · es/index.html ${kb("es/index.html")} · sitio.css ${kb("css/sitio.css")} · sitio.js ${kb("js/sitio.js")}`);
