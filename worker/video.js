/* Worker del sitio. Solo atiende /video/*: todo lo demás lo sirve Cloudflare directo desde
   _site/ sin pasar por aquí (ver `run_worker_first` en wrangler*.jsonc).

   Por qué existe: Safari (iPhone, iPad y Mac) pide los videos por partes («Range: bytes=0-1»)
   y no los reproduce si el servidor le contesta con el archivo entero. Los archivos estáticos
   de Workers no atienden esos pedidos, así que aquí se corta el pedazo y se responde 206.
   Los videos de portada pesan alrededor de 1 MB: cortarlos en memoria es barato. */

export default {
  async fetch(req, env) {
    const rango = req.headers.get("Range");
    // Se pide el archivo completo a los estáticos (sin Range ni condicionales).
    const completo = await env.ASSETS.fetch(new Request(req.url, { method: "GET" }));
    if (!completo.ok || (req.method !== "GET" && req.method !== "HEAD")) return completo;

    const cabeceras = new Headers(completo.headers);
    cabeceras.set("Accept-Ranges", "bytes");
    if (!rango) return new Response(req.method === "HEAD" ? null : completo.body, { status: 200, headers: cabeceras });

    const datos = await completo.arrayBuffer();
    const total = datos.byteLength;
    const m = /^bytes=(\d*)-(\d*)$/.exec(rango.trim());
    let ini, fin;
    if (m && m[1] !== "") {
      ini = Number(m[1]);
      fin = m[2] !== "" ? Math.min(Number(m[2]), total - 1) : total - 1;
    } else if (m && m[2] !== "") {
      // «bytes=-500»: los últimos 500.
      ini = Math.max(total - Number(m[2]), 0);
      fin = total - 1;
    }
    if (ini === undefined || ini > fin || ini >= total) {
      cabeceras.set("Content-Range", `bytes */${total}`);
      return new Response(null, { status: 416, headers: cabeceras });
    }
    cabeceras.set("Content-Range", `bytes ${ini}-${fin}/${total}`);
    cabeceras.set("Content-Length", String(fin - ini + 1));
    cabeceras.delete("Content-Encoding");
    return new Response(req.method === "HEAD" ? null : datos.slice(ini, fin + 1), { status: 206, headers: cabeceras });
  },
};
