/* Worker de la vista previa (preview.fishingandtoursbywill.com). Le pone llave al sitio en
   construcción: solo se ve entrando por el enlace secreto que se le da a Will.

   - El enlace secreto es https://preview.fishingandtoursbywill.com/entrar/<llave>. Al abrirlo se
     guarda una galleta en ese navegador (180 días) y se pasa al inicio; desde ahí Will navega
     normal y cada vez que recarga ve lo último que se publicó en la vista previa.
   - Sin la galleta, cualquier dirección de la vista previa manda a la página pública
     «en construcción» del dominio principal.
   - La llave NO está en el repositorio: es un secreto del Worker (`LLAVE`). Para cambiarla (y
     dejar sin efecto el enlace anterior): `npx wrangler secret put LLAVE --config
     wrangler.vista-previa.jsonc`. Si falta, la vista previa no abre para nadie.

   El sitio definitivo no usa este archivo: usa worker/video.js, sin llave. */
import video from "./video.js";

const GALLETA = "__Host-vista";
const DIAS = 180;
const PUBLICO = "https://fishingandtoursbywill.com/";

/* Compara sin dar pistas por el tiempo que tarda. */
async function iguales(a, b) {
  const cod = new TextEncoder();
  const [ha, hb] = await Promise.all([crypto.subtle.digest("SHA-256", cod.encode(a)), crypto.subtle.digest("SHA-256", cod.encode(b))]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let dif = 0;
  for (let i = 0; i < x.length; i++) dif |= x[i] ^ y[i];
  return dif === 0;
}

function galleta(req) {
  for (const parte of (req.headers.get("Cookie") || "").split(";")) {
    const [nombre, ...valor] = parte.trim().split("=");
    if (nombre === GALLETA) return valor.join("=");
  }
  return "";
}

const redirigir = (a, extra = {}) =>
  new Response(null, { status: 302, headers: { Location: a, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer", ...extra } });

export default {
  async fetch(req, env, ctx) {
    const llave = env.LLAVE;
    if (!llave) return new Response("Vista previa sin llave configurada.", { status: 503, headers: { "Cache-Control": "no-store" } });

    const url = new URL(req.url);
    const entrada = /^\/entrar\/([^/]+)\/?$/.exec(url.pathname);
    if (entrada) {
      if (!(await iguales(decodeURIComponent(entrada[1]), llave))) return redirigir(PUBLICO);
      return redirigir("/", { "Set-Cookie": `${GALLETA}=${llave}; Path=/; Max-Age=${DIAS * 86400}; Secure; HttpOnly; SameSite=Lax` });
    }

    const tiene = galleta(req);
    if (!tiene || !(await iguales(tiene, llave))) return redirigir(PUBLICO);

    if (url.pathname.startsWith("/video/")) return video.fetch(req, env, ctx);
    return env.ASSETS.fetch(req);
  },
};
