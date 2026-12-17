/* Arma en _proximamente/ la página «en construcción» del dominio principal y su 404:
   `npm run proximamente`. Toma del sitio solo lo que necesita (fuentes, logos, íconos) y le pone a
   cada archivo la huella de su contenido en la dirección, igual que tools/build.mjs. */
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SITIO } from "../src/config.mjs";
import { proximamente, noEncontradaProximamente } from "../src/plantillas/proximamente.mjs";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA = resolve(RAIZ, process.argv[2] || "_proximamente");
const ESTATICO = join(RAIZ, "estatico");
const FUENTE = join(RAIZ, "proximamente");

rmSync(SALIDA, { recursive: true, force: true });
mkdirSync(SALIDA, { recursive: true });

/* Lo que se copia del sitio. */
const DEL_SITIO = [
  "fuentes/outfit.woff2",
  "fuentes/inter-latin-400-normal.woff2",
  "fuentes/inter-latin-600-normal.woff2",
  "img/logo/will-iam-vertical-280.webp",
  "img/logo/will-iam-vertical-560.webp",
  "img/logo/will-iam-vertical-840.webp",
  "img/logo/pez-96.webp",
  "img/logo/pez-192.webp",
  "img/compartir.jpg",
  "favicon.ico",
  "favicon-48.png",
  "apple-touch-icon.png",
  "icono-512.png",
];
for (const f of DEL_SITIO) {
  mkdirSync(dirname(join(SALIDA, f)), { recursive: true });
  cpSync(join(ESTATICO, f), join(SALIDA, f));
}
for (const f of ["aw-risecr-64.webp", "aw-risecr-128.webp"]) cpSync(join(FUENTE, f), join(SALIDA, f));

const huella = (ruta) => {
  const archivo = join(SALIDA, ruta);
  if (!existsSync(archivo)) throw new Error(`Falta el archivo ${ruta}`);
  return createHash("sha1").update(readFileSync(archivo)).digest("hex").slice(0, 8);
};
const ESTATICOS = /\/(?:(?:img|fuentes)\/[A-Za-z0-9_\-./]+|aw-risecr-\d+)\.(?:webp|jpg|png|woff2)/g;
const conHuellas = (texto) => texto.replace(ESTATICOS, (ruta) => `${ruta}?v=${huella(ruta)}`);

const css = conHuellas(readFileSync(join(FUENTE, "proximamente.css"), "utf8"))
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{};,>])\s*/g, "$1")
  .replace(/;}/g, "}")
  .trim();
writeFileSync(join(SALIDA, "proximamente.css"), css);
const v = createHash("sha1").update(css).digest("hex").slice(0, 8);

const errores = [];
for (const [ruta, html] of [["index.html", proximamente(v)], ["404.html", noEncontradaProximamente(v)]]) {
  let salida;
  try {
    salida = conHuellas(html);
  } catch (e) {
    errores.push(`${ruta}: ${e.message}`);
    continue;
  }
  for (const m of salida.matchAll(/(?:href|src)="(\/[^"#?]+\.[a-z0-9]+)(?:\?[^"]*)?"/g)) if (!existsSync(join(SALIDA, m[1]))) errores.push(`${ruta}: falta ${m[1]}`);
  writeFileSync(join(SALIDA, ruta), salida);
}
if (errores.length) {
  console.error("El armado encontró problemas:\n  " + errores.join("\n  "));
  process.exit(1);
}

/* El dominio principal sí se deja ver por Google: es la página real del negocio por ahora. */
writeFileSync(join(SALIDA, "robots.txt"), "User-agent: *\nAllow: /\n");
const UN_ANIO = "public, max-age=31536000, immutable";
writeFileSync(
  join(SALIDA, "_headers"),
  `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'none'; font-src 'self'; base-uri 'self'; frame-ancestors 'self'
/proximamente.css
  Cache-Control: ${UN_ANIO}
/fuentes/*
  Cache-Control: ${UN_ANIO}
/img/*
  Cache-Control: ${UN_ANIO}
/aw-risecr-*
  Cache-Control: ${UN_ANIO}
`
);

const kb = (ruta) => (statSync(join(SALIDA, ruta)).size / 1024).toFixed(1) + " KB";
console.log(`Página «en construcción» armada en ${SALIDA}  (${SITIO.dominio})`);
console.log(`  index.html ${kb("index.html")} · 404.html ${kb("404.html")} · proximamente.css ${kb("proximamente.css")}`);
