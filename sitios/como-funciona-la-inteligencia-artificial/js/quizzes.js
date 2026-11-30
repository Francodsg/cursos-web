// Motor de quizzes: opción múltiple (om), verdadero/falso (vf), ordenar pasos (ord) y emparejar (emp).
// Retroalimentación inmediata o al final, enlaces a la lección para repasar y bancos por módulo.
(function () {
  "use strict";
  var T = window.T;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function md(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function barajar(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function textoRespuesta(q) {
    if (q.t === "om") return q.o[q.c];
    if (q.t === "vf") return q.c ? T.quiz.verdadero : T.quiz.falso;
    if (q.t === "ord") return q.o.map(function (x, i) { return (i + 1) + ". " + x; }).join(" · ");
    if (q.t === "emp") return q.pares.map(function (p) { return p[0] + " → " + p[1]; }).join(" · ");
    return "";
  }
  function preparar(q) {
    var c = JSON.parse(JSON.stringify(q));
    if (c.t === "om") {
      var idx = c.o.map(function (_, i) { return i; }), b = barajar(idx);
      if (c.o.some(function (o) { return /anteriores|ninguna de/i.test(o); })) b = idx;
      c.o = b.map(function (i) { return q.o[i]; }); c.c = b.indexOf(q.c);
    }
    if (c.t === "ord") { c.mezcla = barajar(c.o.map(function (_, i) { return i; })); if (c.mezcla.every(function (v, i) { return v === i; }) && c.o.length > 1) c.mezcla.reverse(); }
    if (c.t === "emp") c.derechas = barajar(c.pares.map(function (p) { return p[1]; }));
    return c;
  }

  function htmlPregunta(q, k) {
    var h = '<div class="q" data-k="' + k + '"><p class="enun">' + (k + 1) + ". " + md(q.p) + "</p>";
    if (q.t === "om") h += '<div class="opciones">' + q.o.map(function (o, i) { return '<button type="button" class="opcion" data-i="' + i + '"><b>' + "abcdef"[i] + ")</b> " + md(o) + "</button>"; }).join("") + "</div>";
    else if (q.t === "vf") h += '<div class="opciones"><button type="button" class="opcion" data-i="1">' + T.quiz.verdadero + '</button><button type="button" class="opcion" data-i="0">' + T.quiz.falso + "</button></div>";
    else if (q.t === "ord") h += '<ol class="orden-lista">' + q.mezcla.map(function (i) { return '<li data-i="' + i + '"><span>' + md(q.o[i]) + '</span><button type="button" class="iconbtn" data-m="-1" aria-label="' + T.btn.subir + '">↑</button><button type="button" class="iconbtn" data-m="1" aria-label="' + T.btn.bajar + '">↓</button></li>'; }).join("") + '</ol><button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    else if (q.t === "emp") h += '<div class="empareja">' + q.pares.map(function (p, i) { return '<label><span>' + md(p[0]) + '</span><select data-i="' + i + '"><option value="">' + T.quiz.elige + "</option>" + q.derechas.map(function (d) { return '<option>' + esc(d) + "</option>"; }).join("") + "</select></label>"; }).join("") + '</div><button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    return h + '<div class="retro" hidden aria-live="polite"></div></div>';
  }

  // opts: {id, preguntas, modo:"inmediato"|"final", aprobar, alTerminar(pct, aprobado), titulo, regenerar()}
  function montar(cont, opts) {
    var qs = opts.preguntas, resp = new Array(qs.length), ok = new Array(qs.length);
    var div = document.createElement("div"); div.className = "quiz"; div.setAttribute("data-quiz", opts.id);
    div.innerHTML = (opts.titulo ? "<h3>" + esc(opts.titulo) + "</h3>" : "") + qs.map(htmlPregunta).join("") + '<div class="pie-quiz" aria-live="polite"></div>';
    cont.appendChild(div);
    var inmediato = opts.modo !== "final";

    function retro(k) {
      var q = qs[k], el = div.querySelector('.q[data-k="' + k + '"]'), r = el.querySelector(".retro");
      if (resp[k] === undefined) { ok[k] = false; }
      r.hidden = false; r.className = "retro " + (ok[k] ? "bien" : "mal");
      var enlace = q._lec ? ' <a href="#/leccion/' + q._lec + '">' + T.quiz.repasa + " lección " + q._lec.replace("-", ".") + "</a>" : "";
      r.innerHTML = "<b>" + (ok[k] ? T.quiz.correcto : T.quiz.incorrecto) + "</b> " + (ok[k] ? "" : T.quiz.laRespuesta + " <b>" + md(textoRespuesta(q)) + "</b>. ") + md(q.e || "") + (ok[k] ? "" : enlace);
      el.querySelectorAll(".opcion").forEach(function (b) { b.disabled = true; b.classList.remove("elegida"); var i = +b.getAttribute("data-i"); var correcta = q.t === "om" ? i === q.c : (i === 1) === !!q.c; if (correcta) b.classList.add("correcta"); else if (resp[k] === i) b.classList.add("incorrecta"); });
      el.querySelectorAll("select,.comprobar,.orden-lista button").forEach(function (x) { x.disabled = true; });
    }
    function registrar(k, valor, correcto) {
      if (resp[k] !== undefined && inmediato) return;
      resp[k] = valor; ok[k] = correcto;
      if (inmediato) retro(k);
      else { var el = div.querySelector('.q[data-k="' + k + '"]'); el.querySelectorAll(".opcion").forEach(function (b) { b.classList.toggle("elegida", +b.getAttribute("data-i") === valor); }); }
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
      var temas = {}; qs.forEach(function (q, k) { if (!ok[k] && q._lec) temas[q._lec] = q._lecT || q._lec; });
      var listaTemas = Object.keys(temas).map(function (l) { return '<li><a href="#/leccion/' + l + '">Lección ' + l.replace("-", ".") + " " + esc(temas[l]) + "</a></li>"; }).join("");
      div.querySelector(".pie-quiz").innerHTML = '<div class="recuadro ' + (aprobado || !opts.aprobar ? "bien" : "aviso") + '"><p class="resultado-quiz"><b>Resultado: ' + buenas + " de " + qs.length + " (" + pct + " %)</b>" + (opts.aprobar ? " · " + (aprobado ? T.quiz.aprobado : T.quiz.noAprobado) : "") + "</p>" +
        (listaTemas ? "<p>Temas para repasar:</p><ul>" + listaTemas + "</ul>" : "") + '<div class="botones"><button type="button" class="btn sec reintentar">' + T.btn.reintentar + "</button></div></div>";
      if (opts.alTerminar) opts.alTerminar(pct, aprobado);
    }
    div.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var qd = b.closest(".q"); var k = qd ? +qd.getAttribute("data-k") : -1, q = qs[k];
      if (b.classList.contains("reintentar")) { div.remove(); var n = opts.regenerar ? opts.regenerar() : opts; montar(cont, n); return; }
      if (b.classList.contains("calificar")) { qs.forEach(function (_, i) { retro(i); }); terminar(); return; }
      if (!q) return;
      if (b.classList.contains("opcion")) { var i = +b.getAttribute("data-i"); registrar(k, i, q.t === "om" ? i === q.c : (i === 1) === !!q.c); }
      else if (b.getAttribute("data-m")) { var li = b.closest("li"), m = +b.getAttribute("data-m"); if (m < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (m > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); b.focus(); }
      else if (b.classList.contains("comprobar")) {
        if (q.t === "ord") { var orden = Array.prototype.map.call(qd.querySelectorAll(".orden-lista li"), function (x) { return +x.getAttribute("data-i"); }); registrar(k, orden.join(","), orden.every(function (v, i) { return v === i; })); }
        if (q.t === "emp") {
          var sels = qd.querySelectorAll("select"), todas = true, bien = true;
          sels.forEach(function (s) { var i = +s.getAttribute("data-i"); if (!s.value) todas = false; if (s.value !== q.pares[i][1]) bien = false; });
          if (!todas) { var r = qd.querySelector(".retro"); r.hidden = false; r.className = "retro mal"; r.textContent = "Elige una opción en cada fila."; return; }
          registrar(k, "emp", bien);
        }
        if (!inmediato) { b.textContent = "Guardado"; }
      }
    });
    revisar();
    return div;
  }

  function bancoModulo(m) {
    var b = [];
    m.lecciones.forEach(function (l) { (l.quiz || []).forEach(function (q) { var c = JSON.parse(JSON.stringify(q)); c._lec = l.id; c._lecT = l.t; b.push(c); }); });
    (m.extra || []).forEach(function (q) { var c = JSON.parse(JSON.stringify(q)); c._lec = c.lec || null; if (c._lec) { var l = m.lecciones.filter(function (x) { return x.id === c._lec; })[0]; c._lecT = l ? l.t : ""; } b.push(c); });
    return b;
  }
  function quizModulo(m) { var n = m.quizN || 15; return barajar(bancoModulo(m)).slice(0, n).map(preparar); }
  function diagnostico() { return (window.DIAGNOSTICO || []).map(preparar); }
  function examenFinal() {
    var mods = window.CURSO.modulos.filter(function (m) { return m.n > 0; }), sel = [];
    mods.forEach(function (m) { sel = sel.concat(barajar(bancoModulo(m)).slice(0, 2)); });
    var extra = barajar(window.EXAMEN_EXTRA || []);
    sel = sel.concat(extra.slice(0, Math.max(0, 50 - sel.length)));
    return barajar(sel).slice(0, 50).map(preparar);
  }
  window.QUIZ = { montar: montar, preparar: preparar, quizModulo: quizModulo, examenFinal: examenFinal, diagnostico: diagnostico, bancoModulo: bancoModulo, textoRespuesta: textoRespuesta, barajar: barajar, md: md };
})();
