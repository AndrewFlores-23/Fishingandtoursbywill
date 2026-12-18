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
    /* TikTok: falta que Will confirme si tiene cuenta y cuál es. Vacío = en la vista previa sale
       el carrusel con «Cuenta por confirmar»; con el sitio publicado, ese carrusel no sale. */
    tiktok: "",
  },

  /* Google: 5,0 con 16 opiniones (comprobado el 2026-12-18). `url` abre su ficha y `resena`
     abre directo el formulario para dejar una opinión; los dos usan el identificador de la ficha. */
  google: {
    nota: "5.0",
    opiniones: 16,
    lugar: "ChIJ_zHgibY5no8Rn_eQAC9tjnc",
    url: "https://www.google.com/maps/place/?q=place_id:ChIJ_zHgibY5no8Rn_eQAC9tjnc",
    resena: "https://search.google.com/local/writereview?placeid=ChIJ_zHgibY5no8Rn_eQAC9tjnc",
  },

  anios: 8,          // «8+ years», de su ficha de FishingBooker
  adelanto: 20,      // % para apartar (confirmado por Will, 2026-12-16)
  pagos: ["PayPal", "SINPE Móvil", { en: "Bank transfer", es: "Transferencia" }],

  hechoPor: { nombre: "AW-RiseCR", url: "https://awrisecr.com" },
};
