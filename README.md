# Fishing and Tours by Will

Web de **Will I Am Fishing Charters & Tours** (Tamarindo, Guanacaste): pesca deportiva en el Poseidon y tours. Abre en inglés (raíz, porque es para turistas) y tiene español en `/es/`.

- Dominio: `fishingandtoursbywill.com` (DNS en la cuenta de Cloudflare de Will).
- El QR de las tarjetas impresas apunta a `https://fishingandtoursbywill.com/?utm_source=tarjeta&utm_medium=impreso`: la portada tiene que vivir siempre en ese dominio.
- Proyecto acordado: web multipágina con reservas y panel. **Hoy está el esqueleto de la página de inicio.**
- Hecho por AW-RiseCR.

## Cómo se arma

Sitio estático, sin dependencias. Un script de Node genera las páginas:

```bash
npm run build
```

Queda en `_site/` (no va al repo). Para verlo en la computadora:

```bash
npm run vista
```

y abrir http://127.0.0.1:8820.

## Vista previa para Will (enlace secreto)

El sitio en construcción está en `preview.fishingandtoursbywill.com`, con llave: solo abre entrando por el enlace
secreto `https://preview.fishingandtoursbywill.com/entrar/<llave>`. Ese enlace guarda una galleta en el navegador
(180 días) y pasa al inicio; desde ahí se navega normal (`/` inglés, `/es/` español) y al recargar se ve lo último
publicado. Sin la galleta, cualquier dirección manda a la página pública «en construcción» del dominio principal.

- El candado es `worker/vista-previa.js`. La llave **no está en este repositorio**: es el secreto `LLAVE` del Worker
  `will-vista-previa` (cuenta de Cloudflare de Will). En la Mac de Andrew quedó guardada en el Llavero como
  `will-vista-previa-llave`.
- Para cambiar la llave (el enlace anterior deja de servir): `npx wrangler secret put LLAVE --config wrangler.vista-previa.jsonc`.
- Además lleva `noindex` en cada página, en las cabeceras y en `robots.txt`.

Para actualizar lo que ve Will:

```bash
npm run build
```

```bash
npx wrangler deploy --config wrangler.vista-previa.jsonc
```

Cuando la web salga al público en el dominio principal, ese Worker se borra.

## Dónde está cada cosa

- `src/config.mjs`: nombre, WhatsApp, redes, calificación de Google, adelanto y la bandera `publicado`.
- `src/contenido/inicio.mjs`: todos los textos del inicio, en `{ en, es }`.
- `src/plantillas/`: `base.mjs` (cabeza, cabecera, pie), `inicio.mjs` (las secciones y los datos para Google) y `util.mjs` (fotos, logos, íconos).
- `estatico/`: CSS, JS, fuentes (Outfit e Inter), imágenes y video ya optimizados.
- `marca/`: originales. `logo/originales/` (PNG transparentes y PDF de las tres variantes del logo) y `fotos-de-muestra/`.
- `tools/build.mjs`: arma `_site/`, pone la huella de contenido en cada archivo, escribe `sitemap.xml`, `robots.txt` y `_headers`, y falla si una página nombra un archivo o un ancla que no existe.
- `tools/imagenes.py`: saca de `marca/` los logos, los íconos, las fotos en tres anchos y la imagen para compartir.
- `tools/video-portada.sh`: convierte el video ya editado de la portada a los cuatro archivos web y su primer cuadro.
- `worker/video.js`: lo único que no es estático. Atiende solo `/video/*`, porque Safari (iPhone) pide los videos por partes y los archivos estáticos de Cloudflare Workers no contestan esos pedidos; sin esto el video de la portada no corre en iPhone.

## Diseño

Dirección **«Costa clara»**, la que eligió Will en el tablero del 14 dic 2026: clara, cercana, todo redondeado (botones incluidos). Los colores salen de su logo:

| Color | Valor | Uso |
|---|---|---|
| Marino | `#072B4C` | Texto, botones principales, bloques oscuros |
| Celeste | `#9FBCD1` / `#E4EDF4` | Fondos suaves |
| Arena | `#F2DFC7` | Bloques cálidos |
| Papel | `#FBF6EC` | Fondo de la página |
| Oro | `#D8B382` | El acento: lo que se toca (Book now) y lo que se resalta |
| Bronce | `#A07745` / `#7F5A2B` | Etiquetas chicas |

Tipografías: Outfit (títulos) e Inter (texto), servidas desde el propio sitio.

Logos: el horizontal va en la cabecera, el vertical en «About Will» y en el pie, y el del Poseidon en la sección de pesca. La cabeza de Poseidón es el ícono de la pestaña.

## Apertura del logo

Al entrar al inicio, el logo de Will se llena como agua, con una ola en el borde, y la pantalla se
retira hacia arriba en tres capas (papel, celeste y marino). Dura unos 2,9 s.

- Sale **una vez por visita** (`sessionStorage`): al cambiar de idioma o volver al inicio no se repite.
  Mientras `publicado` es `false`, recargar la página la vuelve a mostrar, para poder revisarla.
- Cualquier toque, tecla o intento de bajar la salta. Con «reducir movimiento» no aparece.
- El movimiento es todo CSS (`.intro` en `estatico/css/sitio.css`); los tiempos están en ese bloque.
- El marcado y su script chico están en `src/plantillas/inicio.mjs` (`APERTURA`). El script va escrito
  dentro de la página, así que `tools/build.mjs` calcula su huella y la autoriza en la política de
  seguridad (`script-src 'sha256-…'`). Si se cambia el script, la huella se actualiza sola al armar.
- Para quitarla: borrar `apertura: APERTURA` en `inicio()`.

## Detalles marinos

Todos son CSS o SVG, sin imágenes pesadas ni librerías:

- **Olita** antes de cada rótulo de sección (`.ceja::before`).
- **Pesca:** fondo de carta náutica (`estatico/img/carta.svg`, curvas de profundidad), tridentes en la
  lista y la posición de Tamarindo al pie del bloque (`PESCA.carta`).
- **Plan My Trip:** rosa de los vientos de fondo (`ROSA` en `src/plantillas/inicio.mjs`), gira muy despacio.
- **Cómo reservar:** rumbo punteado entre los tres pasos (solo en pantallas anchas).
- **Botón flotante:** lleva el pez gallo del logo de Will en vez del ícono de WhatsApp (abre el chat igual). El
  recorte está en `marca/logo/originales/pez-gallo-recorte.png`.
- **Pie:** empieza con oleaje (`.oleaje`), dos olas que se cruzan.
- **Orilla de la portada:** el video no termina en un corte recto, sino en el mismo oleaje (`.oleaje.orilla`),
  con la ola del frente del color de la página.

Lo que se mueve (oleaje y rosa) solo corre mientras está a la vista (`data-mar` en `sitio.js`) y se
detiene con «reducir movimiento».

## Animaciones de scroll

Son dos, a propósito: más que eso cansa y se siente a plantilla.

- **Barra superior:** es una cápsula flotante. En el inicio, arriba va transparente sobre la portada (solo el
  logo conserva su pastilla crema) y al bajar toma su color. La clase `cab-sobre` la pone `sobrePortada: true`.
- **Portada a fondo completo:** el video va de lado a lado de la pantalla, sin marco ni tarjeta.
- **La marea de la portada** (`.marea`): al bajar, dos olas suben desde el borde de abajo y cubren el
  video; el texto se queda un poco atrás.
- **El rumbo de «Cómo reservar»** (`.rumbo`): la línea punteada se dibuja, un bote la recorre y cada
  número se llena cuando el bote llega. En celular la ruta baja por la izquierda de los pasos.

Las mueve un solo bloque de `estatico/js/sitio.js` («Animaciones de scroll»): calcula solo mientras
la pieza está a la vista y pinta una vez por cuadro. Sin script o con «reducir movimiento», la
portada queda sin olas y el rumbo sale completo, sin bote.

## Rendimiento y Google, desde el inicio

- **La portada no espera al video.** Lo primero que se pinta es una foto liviana (35 KB en celular, 68 KB en computadora), pedida con prioridad. El video se pide después de que la página terminó de cargar, en el tamaño de la pantalla (0,5 MB en celular, 1,1 MB en computadora), y no se pide con ahorro de datos ni si la persona pidió menos movimiento. Se pausa solo al salir de la pantalla y tiene botón de pausa.
- Fotos en WebP, en tres anchos, con medidas fijas (la página no salta al cargar) y carga perezosa fuera de la primera pantalla.
- Un solo CSS (5,6 KB comprimido) y un solo script (6 KB) con `defer`. Sin librerías, sin fuentes de terceros, sin widgets.
- Cada archivo lleva su huella en la dirección y se guarda un año en el navegador.
- Un `h1` por página, títulos y descripciones propios por idioma, `canonical`, `hreflang` (en, es, x-default), imagen para compartir, `sitemap.xml` y datos estructurados: negocio (`TravelAgency`), las cuatro salidas de pesca con precio y las preguntas frecuentes.
- Cabeceras de seguridad (CSP, HSTS, nosniff) en `_headers`.

## Lo que todavía es de muestra o falta confirmar

Sale del formulario que Will está llenando y de sus fotos:

- **Fotos y video:** las tres fotos son de Unsplash (`marca/fotos-de-muestra/creditos.txt`) y el video es un montaje de esas fotos (`tools/montaje-de-muestra.sh`). Dos grupos salen con «Photos coming soon». Faltan los clips reales de sus actividades para editar el video de la portada.
- **Precios de pesca:** son los de su ficha pública del Poseidon ($450, $450, $650, $850 por bote). Falta confirmar que reservando directo son los mismos.
- **Grupos y tours:** los seis grupos y los «más pedidos» salen de sus opiniones y su catálogo. Falta la lista real (unos 29), con precios, duración y qué incluye. Por eso no hay cantidades ni precios de tours.
- **Opiniones:** se muestra la nota (5,0 con 15 opiniones) y los temas que más se repiten. Las frases textuales entran cuando Will las apruebe.
- **Plan My Trip:** dice lo confirmado (hospedaje, recogida, tours y chef). Falta el plan día por día y el precio.
- **Preguntas:** solo las que tienen respuesta confirmada. Faltan qué llevar, recogida en el hotel, niños, clima y cancelaciones.
- **Punto de encuentro, horarios, equipo y foto de Will.**
- **Reservas:** la barra «Check availability» arma por ahora un mensaje de WhatsApp para Will. Cuando esté el sistema de reservas, ese mismo formulario lleva a `/book/`.
- **Menú:** Tours, Fishing, About Will y Contact llevan a secciones del inicio hasta que existan sus páginas.

## Para publicar (más adelante)

1. `publicado: true` en `src/config.mjs` (quita `noindex`, abre `robots.txt` y esconde la franja de vista previa).
2. Agregar el dominio en `wrangler.jsonc` y la redirección de `www`.
3. Probar el QR de las tarjetas y dar de alta el sitio en Google Search Console.
4. Borrar el Worker `will-vista-previa`.

## Página «en construcción» (dominio principal)

Mientras el sitio se termina, `fishingandtoursbywill.com` y `www` muestran una sola página: el logo de Will
llenándose, el aviso de que el sitio está en construcción (inglés con el español al lado), su WhatsApp, Instagram y
Facebook, y el crédito de AW-RiseCR con su logo. Cualquier otra dirección muestra el 404 temático: el «0» es un ojo de
buey con el pez gallo del logo. No usa JavaScript.

- Plantilla: `src/plantillas/proximamente.mjs`. Estilos y logo de AW: `proximamente/`.
- Armar: `npm run proximamente` (sale en `_proximamente/`). Ver en la computadora: `npm run vista:proximamente`
  (http://127.0.0.1:8821).
- Publicar: `wrangler deploy --config wrangler.proximamente.jsonc` (Worker `will-proximamente`, cuenta de Will).
- Esta página sí se deja ver por Google (`index, follow`); la vista previa del sitio sigue en `preview.` con noindex.
- El día que el sitio salga al público: se borra el Worker `will-proximamente` y el dominio pasa a `wrangler.jsonc`.
- Cloudflare intenta poner su medidor de visitas (Web Analytics) y la política de seguridad lo bloquea. Si se quieren
  contar las visitas, hay que permitirlo en `tools/proximamente.mjs` (`script-src` y `connect-src`).

