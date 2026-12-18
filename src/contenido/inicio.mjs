/* Textos de la página de inicio, en inglés (raíz: la web es para turistas) y español (/es/).
   Regla: aquí no se inventa nada. Lo que Will no ha confirmado va sin precio, sin horas y sin
   cantidades; la lista está en el README. */

export const META = {
  titulo: {
    en: "Fishing Charters & Tours in Tamarindo, Costa Rica | Will I Am",
    es: "Pesca deportiva y tours en Tamarindo, Costa Rica | Will I Am",
  },
  descripcion: {
    en: "Sport fishing on the Poseidon from $450 per boat, sunset catamarans, ATVs, volcanoes and waterfalls. Book direct with Will, a 5.0-star local guide in Tamarindo.",
    es: "Pesca deportiva en el Poseidon desde $450 por bote, catamarán al atardecer, cuadraciclos, volcanes y cataratas. Reserve directo con Will, guía local de Tamarindo con 5,0 estrellas.",
  },
};

export const MENU = [
  { id: "tours", en: "Tours", es: "Tours" },
  { id: "fishing", en: "Fishing", es: "Pesca" },
  { id: "catamarans", en: "Catamarans", es: "Catamaranes" },
  { id: "about", en: "About Will", es: "Sobre Will" },
  { id: "contact", en: "Contact", es: "Contacto" },
];

export const TEXTO = {
  saltar: { en: "Skip to content", es: "Saltar al contenido" },
  reservar: { en: "Book now", es: "Reservar" },
  menu: { en: "Menu", es: "Menú" },
  cerrar: { en: "Close menu", es: "Cerrar menú" },
  idioma: { en: "Language", es: "Idioma" },
  whatsapp: { en: "Chat on WhatsApp", es: "Escribir por WhatsApp" },
  vistaPrevia: {
    en: "Vista previa en construcción · las fotos de los tours son de muestra",
    es: "Vista previa en construcción · las fotos de los tours son de muestra",
  },
};

export const PORTADA = {
  ceja: { en: "Fishing charters & tours", es: "Pesca deportiva y tours" },
  titulo: {
    en: "Your best days in Tamarindo start with <em>Will.</em>",
    es: "Sus mejores días en Tamarindo empiezan con <em>Will.</em>",
  },
  sub: {
    en: "Sport fishing on the Poseidon, sunset catamarans, ATVs, volcanoes and waterfalls. One local guide for every tour, one WhatsApp message away.",
    es: "Pesca deportiva en el Poseidon, catamarán al atardecer, cuadraciclos, volcanes y cataratas. Un solo guía local para todos los tours, a un mensaje de WhatsApp.",
  },
  insignia: { en: "on Google", es: "en Google" },
  insigniaLugar: "Tamarindo, Costa Rica",
  boton1: { en: "See all tours", es: "Ver los tours" },
  boton2: { en: "Plan my trip", es: "Planear mi viaje" },
  alt: {
    en: "A small fishing boat heading out at sunset off the coast of Tamarindo",
    es: "Un bote de pesca saliendo al atardecer frente a la costa de Tamarindo",
  },
};

/* Barra de reserva rápida. Mientras se construye el sistema de reservas, arma un mensaje de
   WhatsApp para Will con el tour, la fecha y las personas. */
export const RESERVA = {
  titulo: { en: "Check availability", es: "Consultar disponibilidad" },
  tour: { en: "Tour", es: "Tour" },
  fecha: { en: "Date", es: "Fecha" },
  personas: { en: "Guests", es: "Personas" },
  boton: { en: "Check availability", es: "Consultar" },
  nota: {
    en: "Opens WhatsApp with your request. Will confirms the spot personally.",
    es: "Abre WhatsApp con su consulta. Will confirma el cupo personalmente.",
  },
  sinDecidir: { en: "Not sure yet, help me choose", es: "Todavía no sé, ayúdeme a elegir" },
  mensaje: {
    en: "Hi Will! I'd like to check availability.\nTour: {tour}\nDate: {fecha}\nGuests: {personas}",
    es: "¡Hola Will! Quiero consultar disponibilidad.\nTour: {tour}\nFecha: {fecha}\nPersonas: {personas}",
  },
  sinFecha: { en: "flexible", es: "flexible" },
};

export const CONFIANZA = [
  { valor: { en: "5.0 ★", es: "5,0 ★" }, texto: { en: "on Google, 16 reviews", es: "en Google, 16 opiniones" } },
  { valor: { en: "8+ years", es: "8+ años" }, texto: { en: "guiding in Tamarindo", es: "guiando en Tamarindo" } },
  { valor: { en: "Our own boat", es: "Bote propio" }, texto: { en: "the Poseidon, 25 ft", es: "el Poseidon, 25 pies" } },
  { valor: { en: "WhatsApp", es: "WhatsApp" }, texto: { en: "Will answers personally", es: "Will responde en persona" } },
];

/* Los seis grupos. `foto` es un nombre de estatico/img/fotos (sin tamaño); `logo` usa el logo
   del Poseidon; sin ninguno de los dos sale el recuadro «fotos pronto». `elegir` es el valor que
   queda marcado en la barra de reserva al tocar la tarjeta. */
export const GRUPOS = {
  ceja: { en: "Tours", es: "Tours" },
  titulo: { en: "Six ways to spend a day here.", es: "Seis formas de pasar un día aquí." },
  intro: {
    en: "Will runs his own fishing boat and works with trusted local operators for everything else, so you book the whole trip with one person.",
    es: "Will tiene su propio bote de pesca y trabaja con operadores de confianza de la zona para todo lo demás: usted reserva todo el viaje con una sola persona.",
  },
  enlace: { en: "Ask about these", es: "Consultar" },
  pronto: { en: "Photos coming soon", es: "Fotos pronto" },
  anterior: { en: "Previous tours", es: "Tours anteriores" },
  siguiente: { en: "More tours", es: "Más tours" },
  lista: [
    {
      id: "fishing",
      nombre: { en: "Fishing", es: "Pesca" },
      texto: { en: "Half day, ¾ day or full day on the Poseidon, Will's own boat.", es: "Medio día, ¾ de día o día completo en el Poseidon, el bote de Will." },
      logo: true,
    },
    {
      id: "ocean",
      nombre: { en: "Ocean & Sunset", es: "Mar y atardecer" },
      texto: { en: "Sunset catamaran, sea turtles and private sunset beach hopping.", es: "Catamarán al atardecer, tortugas y atardecer privado por las playas." },
      foto: "atardecer",
      posicion: "50% 60%",
      alt: { en: "Sunset over the Pacific with a small boat crossing the water", es: "Atardecer sobre el Pacífico con un bote cruzando el agua" },
    },
    {
      id: "adventure",
      nombre: { en: "Adventure", es: "Aventura" },
      texto: { en: "ATVs and UTVs, horseback riding to Playa Conchal and surf lessons.", es: "Cuadraciclos y UTV, cabalgata a Playa Conchal y clases de surf." },
      foto: "surf",
      posicion: "60% 50%",
      alt: { en: "A surfer riding a turquoise wave", es: "Un surfista sobre una ola turquesa" },
    },
    {
      id: "volcanoes",
      nombre: { en: "Volcanoes & Waterfalls", es: "Volcanes y cataratas" },
      texto: { en: "Rincón de la Vieja combo, Río Celeste, La Leona waterfall and hot springs.", es: "Combo en Rincón de la Vieja, Río Celeste, catarata La Leona y aguas termales." },
      icono: "volcan",
    },
    {
      id: "wildlife",
      nombre: { en: "Wildlife & Nature", es: "Naturaleza" },
      texto: { en: "Turtle nesting in season and more wildlife outings. Ask Will what is running this week.", es: "Desove de tortugas en temporada y más salidas de naturaleza. Pregúntele a Will qué hay esta semana." },
      icono: "hoja",
    },
    {
      id: "private",
      nombre: { en: "Private & Custom", es: "Privados y a la medida" },
      texto: { en: "Private tours, big groups, a private chef and full-week plans.", es: "Tours privados, grupos grandes, chef privado y planes de semana completa." },
      foto: "barbacoa",
      posicion: "60% 55%",
      alt: { en: "Cooking over an open fire on the beach", es: "Cocinando sobre una fogata en la playa" },
    },
  ],
};

/* Pesca: datos y precios de su ficha pública del Poseidon. Precios por bote completo, hasta 4
   pescadores. Falta confirmar con Will que reservando directo son los mismos. */
export const PESCA = {
  /* Posición de Tamarindo (10,30° N, 85,84° O), como se anota en una carta náutica. */
  carta: { en: "Tamarindo, Guanacaste · 10°18′ N, 85°50′ W", es: "Tamarindo, Guanacaste · 10°18′ N, 85°50′ O" },
  ceja: { en: "Sport fishing", es: "Pesca deportiva" },
  titulo: { en: "Go fishing on the Poseidon.", es: "Salga a pescar en el Poseidon." },
  intro: {
    en: "A 25-foot center console that leaves from Tamarindo with Captain Leo at the helm. Guests have landed sailfish, roosterfish, yellowfin tuna, wahoo and mahi-mahi.",
    es: "Una consola central de 25 pies que sale de Tamarindo con el capitán Leo al mando. Sus clientes han sacado pez vela, pez gallo, atún aleta amarilla, wahoo y dorado.",
  },
  datos: [
    { en: "25 ft center console", es: "Consola central de 25 pies" },
    { en: "Yamaha 250 HP engine", es: "Motor Yamaha de 250 HP" },
    { en: "Shimano tackle on board", es: "Equipo Shimano a bordo" },
    { en: "GPS and fish finder", es: "GPS y sonar" },
    { en: "Captain Leo, 20+ years fishing", es: "Capitán Leo, más de 20 años pescando" },
    { en: "Up to 4 anglers", es: "Hasta 4 pescadores" },
  ],
  salidasTitulo: { en: "Trips and prices", es: "Salidas y precios" },
  salidas: [
    { nombre: { en: "Half day · morning", es: "Medio día · mañana" }, precio: 450 },
    { nombre: { en: "Half day · afternoon", es: "Medio día · tarde" }, precio: 450 },
    { nombre: { en: "¾ day", es: "¾ de día" }, precio: 650 },
    { nombre: { en: "Full day", es: "Día completo" }, precio: 850 },
  ],
  porBote: { en: "per boat", es: "por bote" },
  nota: { en: "Prices are for the whole boat, not per person. Up to 4 anglers.", es: "El precio es por el bote completo, no por persona. Hasta 4 pescadores." },
  boton: { en: "Book the Poseidon", es: "Reservar el Poseidon" },
  logoAlt: {
    en: "Poseidon logo: the sea god holding a trident over a roosterfish, Tamarindo, Costa Rica",
    es: "Logo del Poseidon: el dios del mar con su tridente sobre un pez gallo, Tamarindo, Costa Rica",
  },
};

/* Catamaranes: sección aparte que pidió Will (2026-12-18). Solo dice lo confirmado: que los
   reserva con operadores de la zona y que hay salida al atardecer. Faltan los botes, los
   horarios, qué incluye y los precios; cuando Will los mande, se quita `pronto`. */
export const CATAMARANES = {
  ceja: { en: "Catamarans", es: "Catamaranes" },
  titulo: { en: "A day on the water, by catamaran.", es: "Un día en el mar, en catamarán." },
  intro: {
    en: "Will books catamaran trips off Tamarindo with local operators he trusts, the sunset sail included. Send him your date and how many are coming, and he tells you which boats have room.",
    es: "Will reserva salidas en catamarán frente a Tamarindo con operadores de la zona en los que confía, incluida la del atardecer. Envíele su fecha y cuántos vienen, y él le dice qué botes tienen cupo.",
  },
  boton: { en: "Ask about catamarans", es: "Consultar por catamaranes" },
  pronto: { en: "Boats, schedules and prices coming soon", es: "Botes, horarios y precios pronto" },
};

/* Los más pedidos: tours que nombran sus opiniones y su catálogo. Sin precio ni duración hasta
   que Will llene el formulario. */
export const PEDIDOS = {
  ceja: { en: "Most popular", es: "Los más elegidos" },
  titulo: { en: "The tours guests ask Will for.", es: "Los tours que más le piden a Will." },
  pedir: { en: "Ask Will", es: "Consultar" },
  primero: { en: "No. 1 · Most requested", es: "N.º 1 · El más pedido" },
  /* El orden de la lista ES el puesto: el primero sale grande, con foto. Hoy está puesto a mano,
     con lo que nombran sus opiniones y su catálogo. Cuando exista el sistema de reservas, este
     orden debe salir de lo que la gente de verdad reserva. */
  lista: [
    {
      nombre: { en: "Sunset catamaran", es: "Catamarán al atardecer" },
      grupo: "ocean",
      foto: "atardecer",
      posicion: "50% 62%",
      alt: { en: "Sunset over the Pacific with a small boat crossing the water", es: "Atardecer sobre el Pacífico con un bote cruzando el agua" },
    },
    { nombre: { en: "ATV & UTV tours", es: "Tours en cuadraciclo y UTV" }, grupo: "adventure" },
    { nombre: { en: "Rincón de la Vieja adventure combo", es: "Combo de aventura en Rincón de la Vieja" }, grupo: "volcanoes" },
    { nombre: { en: "Río Celeste", es: "Río Celeste" }, grupo: "volcanoes" },
    { nombre: { en: "Horseback riding to Playa Conchal", es: "Cabalgata a Playa Conchal" }, grupo: "adventure" },
    { nombre: { en: "Surf lessons", es: "Clases de surf" }, grupo: "adventure" },
  ],
};

/* Sobre Will + opiniones. Los temas salen de lo que repiten sus opiniones de Google; las
   frases textuales se agregan cuando Will las apruebe. */
export const SOBRE = {
  ceja: { en: "About Will", es: "Sobre Will" },
  titulo: { en: "A local who knows everyone.", es: "Un local que conoce a todo el mundo." },
  parrafos: [
    {
      en: "Will has been guiding in Tamarindo for more than 8 years. He plans your days around the weather, finds a spot when everything looks full and stays in touch on WhatsApp for your whole stay.",
      es: "Will lleva más de 8 años guiando en Tamarindo. Acomoda sus días según el clima, consigue cupo cuando todo parece lleno y lo acompaña por WhatsApp durante toda su estadía.",
    },
    {
      en: "When you book direct, you talk to the person who actually runs your day, and your money stays in the local community.",
      es: "Al reservar directo, usted habla con la persona que de verdad organiza su día, y su dinero se queda en la comunidad.",
    },
  ],
  nota: { en: "5.0", es: "5,0" },
  opiniones: { en: "16 Google reviews, every one of them five stars", es: "16 opiniones en Google, todas de cinco estrellas" },
  temasTitulo: { en: "What guests mention most", es: "Lo que más mencionan sus clientes" },
  temas: [
    { en: "Will's personal attention", es: "La atención personal de Will" },
    { en: "Fast replies on WhatsApp", es: "Respuestas rápidas por WhatsApp" },
    { en: "Fair prices", es: "Precios justos" },
    { en: "Early starts, before the heat", es: "Salidas temprano, antes del calor" },
    { en: "Friendly local guides", es: "Guías locales y amables" },
    { en: "Plenty of fish", es: "Mucha pesca" },
  ],
  logoAlt: { en: "Will I Am logo, Tamarindo", es: "Logo de Will I Am, Tamarindo" },
};

/* Plan My Trip: paquete de una semana para extranjeros (lo pidió Will, 2026-12-16). El plan día
   por día y el precio salen del formulario. */
export const PLAN = {
  ceja: { en: "Plan my trip", es: "Planear mi viaje" },
  titulo: { en: "A full week in Tamarindo, planned by Will.", es: "Una semana completa en Tamarindo, planeada por Will." },
  intro: {
    en: "Tell Will your dates and who is coming. He puts the week together, so you land with everything arranged.",
    es: "Dígale a Will sus fechas y quiénes vienen. Él arma la semana, y usted llega con todo resuelto.",
  },
  incluye: [
    { icono: "cama", en: "A place to stay", es: "Hospedaje" },
    { icono: "van", en: "Pickups and transport", es: "Recogida y transporte" },
    { icono: "brujula", en: "Tours for every day", es: "Tours para cada día" },
    { icono: "chef", en: "A private chef", es: "Chef privado" },
  ],
  boton: { en: "Send Will my dates", es: "Enviarle mis fechas a Will" },
  mensaje: {
    en: "Hi Will! I'd like you to plan my trip to Tamarindo.\nDates: \nPeople: \nWhat we'd love to do: ",
    es: "¡Hola Will! Quiero que me ayude a planear mi viaje a Tamarindo.\nFechas: \nPersonas: \nLo que nos gustaría hacer: ",
  },
};

export const PASOS = {
  ceja: { en: "How to book", es: "Cómo reservar" },
  titulo: { en: "Booked in three steps.", es: "Reservado en tres pasos." },
  lista: [
    {
      titulo: { en: "Pick a tour and a date", es: "Elija tour y fecha" },
      texto: { en: "Use the form above or message Will directly.", es: "Con el formulario de arriba o escribiéndole a Will." },
    },
    {
      titulo: { en: "Will confirms your spot", es: "Will confirma su cupo" },
      texto: { en: "He checks the boat or the operator and answers on WhatsApp.", es: "Revisa el bote o el operador y le responde por WhatsApp." },
    },
    {
      titulo: { en: "Hold it with a 20% deposit", es: "Aparte con el 20 %" },
      texto: { en: "Pay by PayPal, bank transfer or SINPE Móvil and get your confirmation.", es: "Pague por PayPal, transferencia o SINPE Móvil y reciba su confirmación." },
    },
  ],
};

/* Solo preguntas con respuesta confirmada. Qué llevar, recogida, niños, clima y cancelaciones
   entran cuando Will responda el formulario. */
export const PREGUNTAS = {
  ceja: { en: "Questions", es: "Preguntas" },
  titulo: { en: "Good to know before you book.", es: "Bueno saberlo antes de reservar." },
  lista: [
    {
      p: { en: "How do I book a tour?", es: "¿Cómo reservo un tour?" },
      r: {
        en: "Send the request form on this page or message Will on WhatsApp. He confirms availability and you hold your spot with a 20% deposit.",
        es: "Envíe el formulario de esta página o escríbale a Will por WhatsApp. Él confirma la disponibilidad y usted aparta su cupo con un adelanto del 20 %.",
      },
    },
    {
      p: { en: "How can I pay?", es: "¿Cómo puedo pagar?" },
      r: {
        en: "The deposit can be paid by PayPal, bank transfer or SINPE Móvil.",
        es: "El adelanto se puede pagar por PayPal, transferencia bancaria o SINPE Móvil.",
      },
    },
    {
      p: { en: "Is the fishing price per person or per boat?", es: "¿El precio de la pesca es por persona o por bote?" },
      r: {
        en: "Per boat. The Poseidon takes up to 4 anglers and the price covers the whole boat, starting at $450 for a half day.",
        es: "Por bote. El Poseidon lleva hasta 4 pescadores y el precio cubre el bote completo, desde $450 el medio día.",
      },
    },
    {
      p: { en: "Where do fishing trips leave from?", es: "¿De dónde salen las salidas de pesca?" },
      r: {
        en: "From Tamarindo. Will sends you the exact meeting point and time with your confirmation.",
        es: "De Tamarindo. Will le envía el punto de encuentro y la hora exacta con su confirmación.",
      },
    },
    {
      p: { en: "Can Will organize my whole stay?", es: "¿Will puede organizar toda mi estadía?" },
      r: {
        en: "Yes. With Plan My Trip he arranges a full week: a place to stay, pickups, tours and a private chef.",
        es: "Sí. Con Plan My Trip arma una semana completa: hospedaje, recogidas, tours y chef privado.",
      },
    },
  ],
};

export const PIE = {
  titulo: { en: "Ready when you are.", es: "Cuando usted diga." },
  texto: {
    en: "Message Will and tell him what you have in mind. He answers personally.",
    es: "Escríbale a Will y cuéntele qué tiene en mente. Él responde en persona.",
  },
  lugar: { en: "Tamarindo, Guanacaste, Costa Rica", es: "Tamarindo, Guanacaste, Costa Rica" },
  contacto: { en: "Contact", es: "Contacto" },
  explorar: { en: "Explore", es: "Explorar" },
  seguir: { en: "Follow", es: "Síganos" },
  derechos: { en: "All rights reserved.", es: "Todos los derechos reservados." },
  hecho: { en: "Website by", es: "Sitio web por" },
  mensaje: {
    en: "Hi Will! I found you on your website and I'd like to ask about your tours.",
    es: "¡Hola Will! Lo encontré en su página web y quiero consultar por sus tours.",
  },
};
