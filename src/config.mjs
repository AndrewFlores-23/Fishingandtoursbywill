/* Datos del negocio, en un solo lugar. Todo lo que está aquí es real y verificado; lo que falta
   confirmar con Will está anotado en el README («Lo que todavía es de muestra»). */

export const SITIO = {
  /* false = vista previa: cada página lleva noindex, robots.txt bloquea todo y sale la franja
     «Vista previa». Se pasa a true el día que la web sale al público. */
  publicado: false,

  /* Dirección definitiva. El QR de las tarjetas impresas apunta a
     https://fishingandtoursbywill.com/?utm_source=tarjeta&utm_medium=impreso y no se puede
     cambiar: la portada tiene que vivir siempre aquí, con https. */
  dominio: "https://fishingandtoursbywill.com",

  nombre: "Will I Am Fishing Charters & Tours",
  corto: "Will I Am",
  lema: { en: "Fishing & Tours", es: "Pesca y tours" },

  whatsapp: "50689357619",
  telefono: "+506 8935-7619",

  lugar: { pueblo: "Tamarindo", provincia: "Guanacaste", pais: "Costa Rica", codigoPais: "CR" },

  redes: {
    instagram: "https://www.instagram.com/will_iamfishingcr/",
    facebook: "https://www.facebook.com/willimfishing/",
  },

  /* Google: 5,0 con 15 opiniones (comprobado el 2026-12-07). El enlace abre su ficha. */
  google: {
    nota: "5.0",
    opiniones: 15,
    url: "https://www.google.com/maps/search/?api=1&query=Will+I+am+Fishing+Charters+and+Tours+Tamarindo+Costa+Rica",
  },

  anios: 8,          // «8+ years», de su ficha de FishingBooker
  adelanto: 20,      // % para apartar (confirmado por Will, 2026-12-16)
  pagos: ["PayPal", "SINPE Móvil", { en: "Bank transfer", es: "Transferencia" }],

  hechoPor: { nombre: "AW-RiseCR", url: "https://awrisecr.com" },
};
