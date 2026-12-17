/* Will I Am Fishing Charters & Tours. Un solo script chico, sin librerías, cargado con defer.
   Sin él la página se lee y se navega igual: solo se pierden el video, el menú del celular y el
   mensaje armado de WhatsApp. */
(function () {
  "use strict";
  var d = document;
  d.documentElement.classList.add("js");
  var menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Cabecera: transparente sobre la portada, cápsula con su color al bajar --- */
  var cab = d.querySelector("[data-cab]");
  if (cab) {
    var sombra = function () { cab.classList.toggle("bajo", window.scrollY > 24); };
    sombra();
    window.addEventListener("scroll", sombra, { passive: true });
  }

  /* --- Menú del celular --- */
  var botonMenu = d.querySelector("[data-menu]");
  var menu = d.getElementById("menu-cel");
  if (botonMenu && menu) {
    var cerrarMenu = function () {
      menu.hidden = true;
      if (cab) cab.classList.remove("abierto");
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.setAttribute("aria-label", botonMenu.dataset.abrir);
    };
    botonMenu.addEventListener("click", function () {
      if (!menu.hidden) return cerrarMenu();
      menu.hidden = false;
      if (cab) cab.classList.add("abierto");
      botonMenu.setAttribute("aria-expanded", "true");
      botonMenu.setAttribute("aria-label", botonMenu.dataset.cerrar);
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) cerrarMenu(); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { cerrarMenu(); botonMenu.focus(); } });
  }

  /* --- Video de fondo de la portada ---
     La foto es lo que cuenta para la velocidad: el video se pide después de que la página
     terminó de cargar, en el tamaño de la pantalla (celular o computadora), y no se pide si la
     persona pidió menos movimiento o tiene el ahorro de datos activado. Se pausa cuando sale de
     la pantalla y con el botón. */
  var video = d.querySelector("[data-video]");
  var botonVideo = d.querySelector("[data-video-boton]");
  var conexion = navigator.connection || {};
  var lenta = conexion.saveData || /(^|-)2g$/.test(conexion.effectiveType || "");
  if (video && !menosMovimiento && !lenta) {
    var pausadoAMano = false;
    var empezar = function () {
      var base = video.dataset.base + (window.matchMedia("(max-width: 700px)").matches ? "-cel" : "-720");
      [["webm", 'video/webm; codecs="vp9"'], ["mp4", "video/mp4"]].forEach(function (f) {
        var s = d.createElement("source");
        s.src = base + "." + f[0] + (video.dataset.v ? "?v=" + video.dataset.v : "");
        s.type = f[1];
        video.appendChild(s);
      });
      video.addEventListener("playing", function () {
        video.classList.add("lista");
        if (botonVideo) botonVideo.hidden = false;
      }, { once: true });
      video.load();
      var p = video.play();
      if (p && p.catch) p.catch(function () {});

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (v) {
          if (pausadoAMano) return;
          if (v[0].isIntersecting) { var q = video.play(); if (q && q.catch) q.catch(function () {}); }
          else video.pause();
        }, { threshold: 0.15 }).observe(video);
      }
    };
    if (botonVideo) {
      botonVideo.addEventListener("click", function () {
        pausadoAMano = !video.paused;
        if (video.paused) video.play(); else video.pause();
        botonVideo.classList.toggle("en-pausa", pausadoAMano);
        botonVideo.setAttribute("aria-label", pausadoAMano ? botonVideo.dataset.reanudar : botonVideo.dataset.pausar);
      });
    }
    var despues = function () { (window.requestIdleCallback || function (f) { setTimeout(f, 300); })(empezar); };
    if (d.readyState === "complete") despues(); else window.addEventListener("load", despues, { once: true });
  }

  /* --- Reserva rápida: arma el mensaje de WhatsApp --- */
  var reserva = d.querySelector("[data-reserva]");
  if (reserva) {
    var tour = reserva.querySelector("[data-tour]");
    var fecha = reserva.querySelector("[data-fecha]");
    if (fecha) {
      var hoy = new Date();
      fecha.min = hoy.getFullYear() + "-" + String(hoy.getMonth() + 1).padStart(2, "0") + "-" + String(hoy.getDate()).padStart(2, "0");
    }
    reserva.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = reserva.dataset.sinFecha;
      if (fecha && fecha.value) {
        var p = fecha.value.split("-");
        f = new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(d.documentElement.lang === "es" ? "es-CR" : "en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
      }
      var texto = reserva.dataset.mensaje
        .replace("{tour}", tour.value)
        .replace("{fecha}", f)
        .replace("{personas}", reserva.elements.personas.value);
      window.open(reserva.action + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });

    /* Tarjetas y botones que dejan el tour ya elegido en la barra. */
    d.querySelectorAll("[data-elegir]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var opcion = tour.querySelector('[data-grupo="' + a.dataset.elegir + '"]');
        if (!opcion) return;
        e.preventDefault();
        tour.value = opcion.value;
        reserva.scrollIntoView({ behavior: menosMovimiento ? "auto" : "smooth", block: "center" });
        reserva.classList.remove("resaltar");
        void reserva.offsetWidth;
        reserva.classList.add("resaltar");
      });
    });
  }

  /* --- Carrusel de tours (celular y tablet) ---
     El deslizado es scroll nativo con imán (CSS). Aquí solo van los puntos y las flechas, y
     aparecen únicamente cuando la lista de verdad se desliza: en computadora es cuadrícula. */
  var lista = d.querySelector("[data-carrusel]");
  var control = d.querySelector("[data-carrusel-control]");
  if (lista && control) {
    var tarjetas = Array.prototype.slice.call(lista.children);
    var puntos = control.querySelector(".puntos");
    var anterior = control.querySelector("[data-anterior]");
    var siguiente = control.querySelector("[data-siguiente]");
    tarjetas.forEach(function () { puntos.appendChild(d.createElement("i")); });
    var actual = function () {
      var tope = lista.scrollWidth - lista.clientWidth;
      if (lista.scrollLeft >= tope - 4) return tarjetas.length - 1;
      var mejor = 0, menor = Infinity;
      tarjetas.forEach(function (t, i) {
        var dist = Math.abs(t.offsetLeft - tarjetas[0].offsetLeft - lista.scrollLeft);
        if (dist < menor) { menor = dist; mejor = i; }
      });
      return mejor;
    };
    var pintar = function () {
      var desliza = lista.scrollWidth > lista.clientWidth + 4;
      control.hidden = !desliza;
      if (!desliza) return;
      var a = actual();
      Array.prototype.forEach.call(puntos.children, function (p, i) { p.classList.toggle("activo", i === a); });
      anterior.disabled = lista.scrollLeft <= 4;
      siguiente.disabled = lista.scrollLeft >= lista.scrollWidth - lista.clientWidth - 4;
    };
    var mover = function (sentido) {
      var paso = tarjetas.length > 1 ? tarjetas[1].offsetLeft - tarjetas[0].offsetLeft : lista.clientWidth;
      lista.scrollBy({ left: sentido * paso, behavior: menosMovimiento ? "auto" : "smooth" });
    };
    anterior.addEventListener("click", function () { mover(-1); });
    siguiente.addEventListener("click", function () { mover(1); });
    var enCola = false;
    lista.addEventListener("scroll", function () {
      if (enCola) return;
      enCola = true;
      requestAnimationFrame(function () { enCola = false; pintar(); });
    }, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(pintar).observe(lista); else window.addEventListener("resize", pintar);
    pintar();
  }

  /* --- Entradas suaves al bajar --- */
  if (!menosMovimiento && "IntersectionObserver" in window) {
    var piezas = d.querySelectorAll(".enc, .grupos, .pesca, .pedidos > li, .sobre > *, .plan, .pasos > li, .faq details");
    var ver = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("visto");
        ver.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    piezas.forEach(function (p) { p.classList.add("aparece"); ver.observe(p); });
  }

  /* --- Animaciones de scroll: la marea de la portada y el rumbo de «Cómo reservar» ---
     Un solo oyente de scroll, que solo calcula mientras alguna de las dos piezas está a la
     vista y pinta una vez por cuadro. Solo mueve transformaciones (y el recorte de dos líneas). */
  var marco = d.querySelector("[data-marea]");
  var rumbo = d.querySelector("[data-rumbo]");
  if (!menosMovimiento && "IntersectionObserver" in window && (marco || rumbo)) {
    var limitar = function (n) { return n < 0 ? 0 : n > 1 ? 1 : n; };
    var olas = marco ? marco.querySelectorAll(".marea i") : [];
    var textoPortada = marco && marco.querySelector("[data-marea-texto]");
    var bote = rumbo && rumbo.querySelector(".rumbo-bote");
    var pasosLi = rumbo ? rumbo.querySelectorAll(".pasos > li") : [];
    var nums = rumbo ? rumbo.querySelectorAll(".num") : [];
    var puntosRumbo = [];
    var aLaVista = { marea: false, rumbo: false };

    /* Dónde está cada número dentro del bloque (medidas de maquetación: no las altera la
       entrada suave de las tarjetas). En pantallas anchas el rumbo va horizontal. */
    var medir = function () {
      if (!rumbo || nums.length < 2) return;
      var horizontal = window.matchMedia("(min-width: 800px)").matches;
      var caja = function (n) {
        var x = 0, y = 0, e = n;
        while (e && e !== rumbo) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
        return { x: x, y: y, w: n.offsetWidth, h: n.offsetHeight };
      };
      puntosRumbo = Array.prototype.map.call(nums, function (n, i) {
        var c = caja(n);
        if (horizontal) return { x: i === 0 ? c.x + c.w + 32 : i === nums.length - 1 ? c.x - 30 : c.x + c.w / 2, y: c.y + c.h / 2 };
        return { x: c.x + c.w / 2 - 1, y: i === 0 ? c.y + c.h + 26 : i === nums.length - 1 ? c.y - 6 : c.y + c.h / 2 + 10 };
      });
    };

    var pintarScroll = function () {
      enColaScroll = false;
      var alto = window.innerHeight;
      if (marco && aLaVista.marea) {
        var cm = marco.getBoundingClientRect();
        var m = limitar(-cm.top / (cm.height * 0.9));
        var base = (1 - m * 0.74) * 100;
        if (m <= 0) base = 101;
        olas[0].style.transform = "translate3d(" + (m * 110).toFixed(1) + "px," + (base - 3 - m * 3).toFixed(2) + "%,0)";
        olas[1].style.transform = "translate3d(" + (-m * 90).toFixed(1) + "px," + base.toFixed(2) + "%,0)";
        if (textoPortada) textoPortada.style.transform = "translate3d(0," + (m * 46).toFixed(1) + "px,0)";
      }
      if (rumbo && aLaVista.rumbo && puntosRumbo.length) {
        var cr = rumbo.getBoundingClientRect();
        var ultimo = puntosRumbo[puntosRumbo.length - 1];
        var largo = Math.max(ultimo.y + alto * 0.22, alto * 0.42);
        var r = limitar((alto * 0.8 - cr.top) / largo);
        var tramos = puntosRumbo.length - 1;
        var pos = r * tramos, i = Math.min(Math.floor(pos), tramos - 1), f = pos - i;
        for (var k = 0; k < tramos; k++) pasosLi[k].style.setProperty("--s", limitar(pos - k).toFixed(3));
        for (var n = 1; n < nums.length; n++) nums[n].classList.toggle("llego", pos >= n - 0.02);
        var a = puntosRumbo[i], b = puntosRumbo[i + 1];
        bote.style.transform = "translate3d(" + (a.x + (b.x - a.x) * f).toFixed(1) + "px," + (a.y + (b.y - a.y) * f).toFixed(1) + "px,0)";
        bote.classList.toggle("navega", r > 0.01);
      }
    };
    var enColaScroll = false;
    var alScroll = function () {
      if (enColaScroll || !(aLaVista.marea || aLaVista.rumbo)) return;
      enColaScroll = true;
      requestAnimationFrame(pintarScroll);
    };
    var vigia = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { aLaVista[en.target === marco ? "marea" : "rumbo"] = en.isIntersecting; });
      alScroll();
    }, { rootMargin: "120px 0px" });
    if (marco) vigia.observe(marco);
    if (rumbo && bote && nums.length > 1) {
      rumbo.classList.add("vivo");
      nums[0].classList.add("llego");
      medir();
      vigia.observe(rumbo);
      if ("ResizeObserver" in window) new ResizeObserver(function () { medir(); alScroll(); }).observe(rumbo);
    }
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", function () { medir(); alScroll(); }, { passive: true });
  }

  /* --- Detalles marinos que se mueven (oleaje del pie, rosa de los vientos): solo a la vista --- */
  var mar = d.querySelectorAll("[data-mar]");
  if (mar.length && !menosMovimiento && "IntersectionObserver" in window) {
    var ojo = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { en.target.classList.toggle("en-vista", en.isIntersecting); });
    }, { rootMargin: "60px" });
    Array.prototype.forEach.call(mar, function (m) { ojo.observe(m); });
  }

  var anio = d.querySelector("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();
})();
