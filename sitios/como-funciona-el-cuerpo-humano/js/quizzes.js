// Motor de quizzes: opción múltiple («om»), verdadero/falso («vf»), mito o realidad («mito»),
// ordenar pasos («ord»), relacionar columnas («rel») y señalar en el diagrama del cuerpo («diag»).
// Retroalimentación inmediata con explicación y enlace a la lección para repasar.
(function () {
  "use strict";
  var T = window.T;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function md(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>"); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Nombres de las zonas del diagrama del cuerpo (las dibuja js/sim-cuerpo.js).
  var ZONAS = { cerebro: "el cerebro", tiroides: "la tiroides", pulmones: "los pulmones", corazon: "el corazón", higado: "el hígado", estomago: "el estómago", pancreas: "el páncreas", rinones: "los riñones", intestino: "el intestino", vejiga: "la vejiga", suprarrenales: "las glándulas suprarrenales", musculo: "un músculo del muslo", hueso: "un hueso (el fémur)" };

  function textoRespuesta(q) {
    if (q.t === "om") return q.o[q.c];
    if (q.t === "vf") return q.c ? T.quiz.verdadero : T.quiz.falso;
    if (q.t === "mito") return q.c ? T.quiz.realidad : T.quiz.mito;
    if (q.t === "ord") return q.o.map(function (x, i) { return (i + 1) + ". " + x; }).join(" · ");
    if (q.t === "rel") return q.pares.map(function (p) { return p[0] + " → " + p[1]; }).join(" · ");
    if (q.t === "diag") return ZONAS[q.c] || q.c;
    return "";
  }

  // Copia lista para mostrar: baraja opciones, orden y columnas.
  function preparar(q) {
    var c = JSON.parse(JSON.stringify(q));
    if (c.t === "om") {
      var idx = c.o.map(function (_, i) { return i; }), b = barajar(idx);
      if (c.o.some(function (o) { return /anteriores/i.test(o); })) b = idx;
      c.o = b.map(function (i) { return q.o[i]; }); c.c = b.indexOf(q.c);
    }
    if (c.t === "ord") c.mezcla = barajar(c.o.map(function (_, i) { return i; }));
    if (c.t === "rel") c.derechas = barajar(c.pares.map(function (p) { return p[1]; }));
    return c;
  }

  function htmlPregunta(q, k) {
    var h = '<div class="q" data-k="' + k + '"><p class="enun">' + (k + 1) + ". " + md(q.p) + "</p>";
    if (q.t === "om") h += '<div class="opciones">' + q.o.map(function (o, i) { return '<button type="button" class="opcion" data-i="' + i + '"><b>' + "abcdef"[i] + ")</b> <span>" + md(o) + "</span></button>"; }).join("") + "</div>";
    else if (q.t === "vf") h += '<div class="opciones"><button type="button" class="opcion" data-i="1">' + T.quiz.verdadero + '</button><button type="button" class="opcion" data-i="0">' + T.quiz.falso + "</button></div>";
    else if (q.t === "mito") h += '<div class="opciones"><button type="button" class="opcion" data-i="0">🚫 ' + T.quiz.mito + '</button><button type="button" class="opcion" data-i="1">✅ ' + T.quiz.realidad + "</button></div>";
    else if (q.t === "ord") h += '<ol class="orden-lista">' + q.mezcla.map(function (i) { return '<li data-i="' + i + '"><span>' + md(q.o[i]) + '</span><button type="button" class="iconbtn" data-m="-1" aria-label="' + T.btn.subir + '">↑</button><button type="button" class="iconbtn" data-m="1" aria-label="' + T.btn.bajar + '">↓</button></li>'; }).join("") + '</ol><button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    else if (q.t === "rel") h += q.pares.map(function (p, i) { return '<div class="rel-fila"><span>' + md(p[0]) + '</span><select data-i="' + i + '" aria-label="Pareja de ' + esc(p[0]) + '"><option value="">' + T.quiz.elige + "</option>" + q.derechas.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + "</option>"; }).join("") + "</select></div>"; }).join("") + '<button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    else if (q.t === "diag") h += '<div class="diag">' + (window.CUERPO ? window.CUERPO.svg({ zonas: true }) : "") + '</div><p class="sim-nota">Toca la parte correcta del diagrama.</p>';
    return h + '<div class="retro" hidden aria-live="polite"></div></div>';
  }

  // opciones: {id, preguntas, modo:"inmediato"|"final", aprobar, alTerminar(pct, aprobado), titulo, enlaceLeccion, regenerar}
  function montar(cont, opts) {
    var qs = opts.preguntas, resp = new Array(qs.length), ok = new Array(qs.length);
    var div = document.createElement("div"); div.className = "quiz"; div.setAttribute("data-quiz", opts.id);
    div.innerHTML = (opts.titulo ? "<h3>" + esc(opts.titulo) + "</h3>" : "") + qs.map(htmlPregunta).join("") + '<div class="pie-quiz"></div>';
    cont.appendChild(div);
    var inmediato = opts.modo !== "final";

    function esCorrectaBoton(q, i) { return q.t === "om" ? i === q.c : (i === 1) === !!q.c; }
    function retro(k) {
      var q = qs[k], el = div.querySelector('.q[data-k="' + k + '"]'), r = el.querySelector(".retro");
      r.hidden = false; r.className = "retro " + (ok[k] ? "bien" : "mal");
      var enlace = opts.enlaceLeccion && q._lec ? ' <a href="#/leccion/' + q._lec + '">' + T.quiz.repasa + " lección " + q._lec.replace("-", ".") + "</a>" : "";
      r.innerHTML = "<b>" + (ok[k] ? T.quiz.correcto : T.quiz.incorrecto) + "</b> " + (ok[k] ? "" : T.quiz.laRespuesta + " <b>" + md(textoRespuesta(q)) + "</b>. ") + md(q.e || "") + (ok[k] ? "" : enlace);
      el.querySelectorAll(".opcion").forEach(function (b) { b.disabled = true; b.style.outline = ""; var i = +b.getAttribute("data-i"); if (esCorrectaBoton(q, i)) b.classList.add("correcta"); else if (resp[k] === i) b.classList.add("incorrecta"); });
      el.querySelectorAll(".zona").forEach(function (z) { var zz = z.getAttribute("data-z"); z.style.fill = ""; if (zz === q.c) z.classList.add("correcta"); else if (zz === resp[k]) z.classList.add("incorrecta"); });
      el.querySelectorAll("select,.comprobar,.orden-lista button").forEach(function (x) { x.disabled = true; });
    }
    function registrar(k, valor, correcto) {
      if (resp[k] !== undefined && inmediato) return;
      resp[k] = valor; ok[k] = correcto;
      if (inmediato) retro(k);
      else {
        var el = div.querySelector('.q[data-k="' + k + '"]');
        el.querySelectorAll(".opcion").forEach(function (b) { b.style.outline = (+b.getAttribute("data-i") === valor) ? "3px solid var(--accent)" : ""; });
        el.querySelectorAll(".zona").forEach(function (z) { z.style.fill = z.getAttribute("data-z") === valor ? "var(--accent-soft)" : ""; });
        var r = el.querySelector(".retro"); if (qs[k].t === "ord" || qs[k].t === "rel") { r.hidden = false; r.className = "retro"; r.textContent = "Respuesta guardada. Puedes cambiarla antes de calificar."; }
      }
      revisar();
    }
    function revisar() {
      var pie = div.querySelector(".pie-quiz"), n = resp.filter(function (x) { return x !== undefined; }).length;
      if (inmediato) { if (n === qs.length) terminar(); }
      else pie.innerHTML = '<p class="estado">Respondidas: ' + n + " de " + qs.length + '</p><button type="button" class="btn calificar"' + (n < qs.length ? " disabled" : "") + ">" + T.btn.calificar + "</button>";
    }
    function terminar() {
      var buenas = ok.filter(Boolean).length, pct = Math.round(buenas * 100 / qs.length);
      var aprobado = pct >= (opts.aprobar || 0);
      var pie = div.querySelector(".pie-quiz");
      var temas = {}; qs.forEach(function (q, k) { if (!ok[k] && q._lec) temas[q._lec] = q._lecT || q._lec; });
      var listaTemas = Object.keys(temas).map(function (l) { return '<li><a href="#/leccion/' + l + '">Lección ' + l.replace("-", ".") + " " + esc(temas[l]) + "</a></li>"; }).join("");
      pie.innerHTML = '<div class="recuadro ' + (aprobado || !opts.aprobar ? "bien" : "aviso") + '"><p class="resultado-quiz"><b>Resultado: ' + buenas + " de " + qs.length + " (" + pct + " %)</b>" + (opts.aprobar ? " · " + (aprobado ? T.quiz.aprobado : T.quiz.noAprobado) : "") + "</p>" +
        (listaTemas ? "<p>Temas para repasar:</p><ul>" + listaTemas + "</ul>" : "") + '<div class="botones"><button type="button" class="btn sec reintentar">' + T.btn.reintentar + "</button></div></div>";
      if (opts.alTerminar) opts.alTerminar(pct, aprobado, resp);
    }
    div.addEventListener("click", function (e) {
      var b = e.target.closest("button, .zona"); if (!b) return;
      var qd = b.closest(".q"); var k = qd ? +qd.getAttribute("data-k") : -1, q = qs[k];
      if (b.classList.contains("reintentar")) { div.remove(); montar(cont, opts.regenerar ? opts.regenerar() : opts); return; }
      if (b.classList.contains("calificar")) { qs.forEach(function (_, i) { retro(i); }); terminar(); return; }
      if (!q) return;
      if (b.classList.contains("opcion")) { var i = +b.getAttribute("data-i"); registrar(k, i, esCorrectaBoton(q, i)); }
      else if (b.classList.contains("zona")) { var z = b.getAttribute("data-z"); registrar(k, z, z === q.c); }
      else if (b.getAttribute("data-m")) { var li = b.closest("li"), m = +b.getAttribute("data-m"); if (m < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (m > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); b.focus(); }
      else if (b.classList.contains("comprobar")) {
        if (q.t === "ord") { var orden = Array.prototype.map.call(qd.querySelectorAll(".orden-lista li"), function (x) { return +x.getAttribute("data-i"); }); registrar(k, orden.join(","), orden.every(function (v, i) { return v === i; })); }
        if (q.t === "rel") {
          var sels = qd.querySelectorAll("select"), vals = Array.prototype.map.call(sels, function (s) { return s.value; });
          if (vals.some(function (v) { return !v; })) { var r = qd.querySelector(".retro"); r.hidden = false; r.className = "retro mal"; r.textContent = "Elige una pareja para cada elemento."; return; }
          registrar(k, vals.join("|"), vals.every(function (v, i) { return v === q.pares[i][1]; }));
        }
      }
    });
    div.querySelectorAll(".zona").forEach(function (z) { z.setAttribute("tabindex", "0"); z.setAttribute("role", "button"); z.setAttribute("aria-label", "Zona del cuerpo: " + (ZONAS[z.getAttribute("data-z")] || "")); z.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); z.dispatchEvent(new MouseEvent("click", { bubbles: true })); } }); });
    revisar();
    return div;
  }

  // ---------- Bancos ----------
  function bancoModulo(m) {
    var b = [];
    m.lecciones.forEach(function (l) { (l.quiz || []).forEach(function (q) { var c = JSON.parse(JSON.stringify(q)); c._lec = l.id; c._lecT = l.t; b.push(c); }); });
    (m.extra || []).forEach(function (q) { var c = JSON.parse(JSON.stringify(q)); c._lec = c.lec || null; if (c._lec) { var l = m.lecciones.filter(function (x) { return x.id === c._lec; })[0]; c._lecT = l ? l.t : ""; } b.push(c); });
    return b;
  }
  function quizModulo(m) {
    var n = m.quizN || 15, banco = m.n === 0 ? (m.diagnostico || []) : bancoModulo(m);
    var extras = barajar(banco.filter(function (q) { return !q._lec || (m.extra || []).some(function () { return false; }); }));
    // Se garantiza al menos una pregunta de cada lección cuando hay espacio.
    var sel = [], usadas = {};
    if (m.n > 0) m.lecciones.forEach(function (l) { var ps = barajar(banco.filter(function (q) { return q._lec === l.id; })); if (ps[0] && sel.length < n) { sel.push(ps[0]); usadas[banco.indexOf(ps[0])] = 1; } });
    var resto = barajar(banco.filter(function (q, i) { return !usadas[i]; }));
    for (var i = 0; sel.length < n && i < resto.length; i++) sel.push(resto[i]);
    void extras;
    return barajar(sel).map(preparar);
  }
  function examenNivel(nivel) {
    var mods = window.CURSO.modulos.filter(function (m) { return m.nivel === nivel; }), sel = [];
    var porMod = Math.ceil(20 / Math.max(1, mods.length));
    mods.forEach(function (m) { sel = sel.concat(barajar(bancoModulo(m)).slice(0, porMod)); });
    return barajar(sel).slice(0, 20).map(preparar);
  }
  function examenFinal() {
    var casos = barajar(window.EXAMEN_FINAL || []).slice(0, 18), sel = casos.map(function (q) { var c = JSON.parse(JSON.stringify(q)); c._lec = c.lec || null; return c; });
    var mods = window.CURSO.modulos.filter(function (m) { return m.n > 0; });
    mods.forEach(function (m) { sel = sel.concat(barajar(bancoModulo(m)).slice(0, 2)); });
    return barajar(sel).slice(0, 40).map(preparar);
  }

  window.QUIZ = { montar: montar, preparar: preparar, quizModulo: quizModulo, examenNivel: examenNivel, examenFinal: examenFinal, bancoModulo: bancoModulo, textoRespuesta: textoRespuesta, barajar: barajar, md: md, ZONAS: ZONAS };
})();
