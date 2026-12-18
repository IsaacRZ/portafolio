/**
 * Lógica del portafolio: enlaces de WhatsApp, menú móvil, terminal animada,
 * filtros + tarjetas + modal de proyectos y calculadora de ahorro.
 * Lee window.PROJECTS y window.CATEGORIES (definidos en js/projects.js).
 * Sin dependencias externas (SPEC R8).
 */
(function () {
  "use strict";

  // Número en formato internacional sin "+" para wa.me.
  var WHATSAPP_NUMBER = "50686267216";
  var WHATSAPP_TEXT =
    "Hola Isaac, vi tu sitio y me interesa el piloto gratuito de 2 semanas. Mi negocio es: ";

  // Respeta la preferencia del sistema de reducir animaciones.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Escapa texto antes de insertarlo como HTML (los datos son propios, pero por higiene). */
  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- WhatsApp: todos los .js-whatsapp abren el chat con mensaje prellenado ----------
  var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_TEXT);
  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.setAttribute("href", waUrl);
  });

  // ---------- Menú móvil ----------
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  // Cierra el menú al elegir una sección.
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Terminal animada del hero (decorativa) ----------
  var termLines = [
    "$ nueva_cita --cliente \"María\" --hora 15:00",
    "✓ horario libre (la base de datos impide choques)",
    "✓ cita guardada",
    "⏰ recordatorio programado: 24 h antes",
    "⏰ recordatorio programado: 2 h antes",
    "→ el dueño ve la agenda y decide",
    "",
    "$ procesar_factura factura.pdf",
    "✓ remitente verificado (DMARC/DKIM)",
    "✓ 12 campos extraídos · 1 marcado PENDIENTE",
    "→ esperando revisión humana antes de enviar",
  ];
  var term = document.getElementById("terminal");
  if (reduceMotion) {
    term.textContent = termLines.join("\n");
  } else {
    var li = 0, ci = 0;
    (function type() {
      if (li >= termLines.length) {
        // Pausa y reinicia el ciclo.
        setTimeout(function () { term.textContent = ""; li = 0; ci = 0; type(); }, 4000);
        return;
      }
      var line = termLines[li];
      if (ci <= line.length) {
        // Reescribe todo el contenido: líneas completas + la línea en curso.
        term.textContent = termLines.slice(0, li).join("\n") + (li ? "\n" : "") + line.slice(0, ci) + "▌";
        ci++;
        setTimeout(type, line.charAt(0) === "$" ? 38 : 14);
      } else {
        li++; ci = 0;
        setTimeout(type, 260);
      }
    })();
  }

  // ---------- Proyectos: filtros, tarjetas y modal (SPEC R3) ----------
  var projects = window.PROJECTS || [];
  var categories = window.CATEGORIES || {};
  var grid = document.getElementById("project-grid");
  var filters = document.getElementById("filters");
  var modal = document.getElementById("project-modal");
  var modalContent = document.getElementById("modal-content");
  var lastFocus = null;

  // Botones de filtro: solo categorías que tienen al menos un proyecto (más "todos").
  Object.keys(categories).forEach(function (key) {
    if (key !== "todos" && !projects.some(function (p) { return p.category === key; })) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (key === "todos" ? " is-active" : "");
    b.dataset.filter = key;
    b.setAttribute("aria-pressed", key === "todos" ? "true" : "false");
    b.textContent = categories[key];
    filters.appendChild(b);
  });

  function renderGrid(filter) {
    var list = projects.filter(function (p) { return filter === "todos" || p.category === filter; });
    grid.innerHTML = list.map(function (p) {
      return (
        '<button type="button" class="card" data-id="' + esc(p.id) + '">' +
          // Ilustración del proyecto (si tiene). Rotulada para no confundirla con una captura real.
          (p.image
            ? '<span class="card__media"><img src="' + esc(p.image) + '" alt="Ilustración: ' + esc(p.title) +
              '" width="640" height="360" loading="lazy" decoding="async"><span class="card__label">Ilustración</span></span>'
            : "") +
          '<span class="card__top"><span class="badge">' + esc(p.status) + '</span><span class="card__year">' + esc(p.year) + "</span></span>" +
          '<span class="card__title">' + esc(p.title) + "</span>" +
          '<span class="card__sub">' + esc(p.subtitle) + "</span>" +
          '<span class="card__sum">' + esc(p.summary) + "</span>" +
          '<span class="tags">' + p.stack.slice(0, 4).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</span>" +
          '<span class="card__more">Ver detalle →</span>' +
        "</button>"
      );
    }).join("");
  }

  filters.addEventListener("click", function (e) {
    var btn = e.target.closest(".chip");
    if (!btn) return;
    filters.querySelectorAll(".chip").forEach(function (c) {
      var on = c === btn;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    renderGrid(btn.dataset.filter);
  });

  function openModal(id) {
    var p = projects.find(function (x) { return x.id === id; });
    if (!p) return;
    lastFocus = document.activeElement;
    modalContent.innerHTML =
      (p.image
        ? '<figure class="modal__media"><img src="' + esc(p.image) + '" alt="Ilustración: ' + esc(p.title) +
          '" width="640" height="360"><figcaption>Ilustración del sistema con datos genéricos</figcaption></figure>'
        : "") +
      '<p class="eyebrow">' + esc(p.subtitle) + "</p>" +
      '<h3 id="modal-title">' + esc(p.title) + "</h3>" +
      '<p><span class="badge">' + esc(p.status) + "</span> <span class=\"muted\">" + esc(p.year) + "</span></p>" +
      "<h4>El problema</h4><p>" + esc(p.problem) + "</p>" +
      "<h4>Qué construí</h4><ul>" + p.solution.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
      '<h4>Qué queda en manos humanas</h4><p class="human">' + esc(p.human) + "</p>" +
      (p.metrics && p.metrics.length ? "<h4>Datos</h4><ul class=\"metrics\">" + p.metrics.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" : "") +
      '<div class="tags">' + p.stack.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
      // Enlace al código solo para repos públicos (campo opcional `repo`).
      (p.repo ? '<a class="btn btn--ghost modal__repo" target="_blank" rel="noopener" href="' + esc(p.repo) + '">Ver código en GitHub ↗</a> ' : "") +
      '<a class="btn js-whatsapp" target="_blank" rel="noopener" href="' + waUrl + '">Quiero algo así para mi negocio</a>';
    modal.showModal();
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    modal.close();
  }
  // Devuelve el foco a la tarjeta que abrió el modal (accesibilidad).
  modal.addEventListener("close", function () { if (lastFocus) lastFocus.focus(); });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  // Clic en el fondo (fuera del contenido) cierra. Esc lo maneja <dialog> nativamente.
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (card) openModal(card.dataset.id);
  });

  renderGrid("todos");

  // ---------- Calculadora (SPEC R5): solo números del visitante, rotulado como estimación ----------
  var WEEKS_PER_MONTH = 4.33;
  var hIn = document.getElementById("c-hours");
  var rIn = document.getElementById("c-rate");
  var pIn = document.getElementById("c-pct");
  var fmtCRC = new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC", maximumFractionDigits: 0 });

  function calc() {
    var hours = Number(hIn.value) || 0;
    var rate = Math.max(0, Number(rIn.value) || 0);
    var pct = (Number(pIn.value) || 0) / 100;
    var saved = hours * WEEKS_PER_MONTH * pct;
    document.getElementById("o-hours").textContent = hours + " h";
    document.getElementById("o-pct").textContent = Math.round(pct * 100) + " %";
    document.getElementById("r-hours").textContent = Math.round(saved) + " h";
    document.getElementById("r-money").textContent = fmtCRC.format(Math.round(saved * rate));
  }
  [hIn, rIn, pIn].forEach(function (el) { el.addEventListener("input", calc); });
  calc();

  // ---------- Efectos inspirados en Magic UI (ver styles.css) ----------

  // Marquee: duplica la lista (oculta para lectores de pantalla) para que el bucle no tenga corte.
  var track = document.querySelector(".marquee__track");
  if (track) {
    var clone = track.firstElementChild.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  }

  // Magic Card: guarda la posición del cursor dentro de la tarjeta para el foco de luz.
  // Se delega en la grilla porque las tarjetas se regeneran al filtrar.
  grid.addEventListener("pointermove", function (e) {
    var card = e.target.closest(".card");
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });

  // Number Ticker: cuenta de 0 al valor final cuando la cifra entra en pantalla.
  // El HTML ya trae el texto final, así que sin JS o con movimiento reducido se ve igual.
  function formatNum(n, dec) {
    if (dec) return n.toFixed(dec).replace(".", ",");
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  var tickers = document.querySelectorAll("[data-to]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var tickIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tickIO.unobserve(en.target);
        var el = en.target, to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0);
        var suf = el.dataset.suf || "", start = performance.now(), dur = 1400;
        (function step(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3); // ease-out cúbico: rápido al inicio, frena al final
          el.textContent = formatNum(to * eased, dec) + suf;
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.6 });
    tickers.forEach(function (el) { tickIO.observe(el); });
  }

  // ---------- Revelado suave de secciones al hacer scroll ----------
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section").forEach(function (s) { s.classList.add("reveal"); io.observe(s); });
  }
})();
