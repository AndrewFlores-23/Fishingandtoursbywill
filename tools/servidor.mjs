/* Servidor local para ver _site/ en la computadora: `npm run vista` y abrir
   http://127.0.0.1:8820. Solo para trabajar; en internet lo sirve Cloudflare. */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/* Segundo argumento opcional: la carpeta a servir (por ejemplo `_proximamente`). */
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..", process.argv[3] || "_site");
const PUERTO = Number(process.argv[2]) || 8820;
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm",
};

createServer(async (req, res) => {
  let ruta = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (ruta.endsWith("/")) ruta += "index.html";
  let archivo = join(RAIZ, ruta);
  if (!archivo.startsWith(RAIZ)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(archivo)).isDirectory()) { res.writeHead(301, { Location: ruta + "/" }).end(); return; }
  } catch {
    archivo = join(RAIZ, "404.html");
    res.statusCode = 404;
  }
  try {
    const datos = await readFile(archivo);
    const cabeceras = { "Content-Type": TIPOS[extname(archivo)] || "application/octet-stream", "Cache-Control": "no-store", "Accept-Ranges": "bytes" };
    // Safari solo reproduce video si el servidor responde pedidos por rango.
    const rango = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (rango && res.statusCode !== 404) {
      const ini = Number(rango[1]);
      const fin = rango[2] ? Number(rango[2]) : datos.length - 1;
      res.writeHead(206, { ...cabeceras, "Content-Range": `bytes ${ini}-${fin}/${datos.length}`, "Content-Length": fin - ini + 1 });
      res.end(datos.subarray(ini, fin + 1));
      return;
    }
    res.writeHead(res.statusCode, { ...cabeceras, "Content-Length": datos.length });
    res.end(req.method === "HEAD" ? undefined : datos);
  } catch {
    res.writeHead(404).end("No encontrado");
  }
}).listen(PUERTO, "127.0.0.1", () => console.log(`Vista local: http://127.0.0.1:${PUERTO}`));
