// Motor de quizzes: opción múltiple, verdadero/falso, numérica (con unidades y prefijos, ±2 %),
// ordenar pasos y señalar en un diagrama. Retroalimentación inmediata y enlaces a la lección.
(function () {
  "use strict";
  var N = window.NUM, T = window.T;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function md(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>"); }
  function barajar(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ent(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function de(lista) { return lista[Math.floor(Math.random() * lista.length)]; }
  var f = N.fmt, fu = N.fmtU;

  // ---------- Diagramas para preguntas de «señalar» ----------
  function sinTexto(s) { return s.replace(/<text[^>]*>[^<]*<\/text>/g, ""); }
  var DIAGRAMAS = {
    placa: function () { return sinTexto(window.FIG.placaZonas()); },
    puertos: function () { var z = [["usba", 10, 25, 90, 90], ["usbc", 115, 25, 90, 90], ["hdmi", 220, 25, 100, 90], ["dp", 335, 25, 95, 90], ["rj45", 440, 20, 65, 95], ["jack", 515, 20, 75, 95]]; return sinTexto(window.FIG.puertos()).replace("</svg>", z.map(function (x) { return '<rect class="zona" data-z="' + x[0] + '" x="' + x[1] + '" y="' + x[2] + '" width="' + x[3] + '" height="' + x[4] + '" rx="8"/>'; }).join("") + "</svg>"); },
    cpu: function () { var z = [["control", 40, 60, 160, 60], ["alu", 220, 60, 160, 60], ["registros", 40, 140, 160, 60], ["cache", 220, 140, 160, 60], ["ram", 460, 80, 120, 90]]; return sinTexto(window.FIG.cpu()).replace("</svg>", z.map(function (x) { return '<rect class="zona" data-z="' + x[0] + '" x="' + x[1] + '" y="' + x[2] + '" width="' + x[3] + '" height="' + x[4] + '" rx="8"/>'; }).join("") + "</svg>"); }
  };

  // ---------- Generadores de preguntas con valores aleatorios ----------
  function bin(n, a) { var s = n.toString(2); while (s.length < (a || 8)) s = "0" + s; return s; }
  var GEN = {
    dec2bin: function () { var n = ent(5, 250); return { t: "txt", p: "Escribe el número " + n + " en binario (8 bits).", r: bin(n), e: n + " = " + bin(n).split("").map(function (b, i) { return b === "1" ? Math.pow(2, 7 - i) : null; }).filter(function (x) { return x !== null; }).join(" + ") + " → " + bin(n) + "." }; },
    bin2dec: function () { var n = ent(3, 255); return { t: "num", p: "¿Qué número decimal es " + bin(n) + " en binario?", r: n, tol: 0, e: "Suma los valores de los unos: " + bin(n).split("").map(function (b, i) { return b === "1" ? Math.pow(2, 7 - i) : null; }).filter(function (x) { return x !== null; }).join(" + ") + " = " + n + "." }; },
    hex2dec: function () { var n = ent(16, 255), h = n.toString(16).toUpperCase(); return { t: "num", p: "¿Qué número decimal es el hexadecimal " + h + "?", r: n, tol: 0, e: h + " = " + parseInt(h[0], 16) + " × 16 + " + parseInt(h[1], 16) + " = " + n + "." }; },
    dec2hex: function () { var n = ent(16, 255), h = n.toString(16).toUpperCase(); return { t: "txt", p: "Escribe " + n + " en hexadecimal.", r: h, e: n + " ÷ 16 = " + Math.floor(n / 16) + " y sobran " + (n % 16) + " → " + h + "." }; },
    combinaciones: function () { var b = ent(2, 10); return { t: "num", p: "¿Cuántos valores distintos se pueden representar con " + b + " bits?", r: Math.pow(2, b), tol: 0, e: "Con n bits hay 2ⁿ combinaciones: 2^" + b + " = " + Math.pow(2, b) + "." }; },
    bytesBits: function () { var m = de([2, 5, 8, 10, 25, 100]); return { t: "num", p: "¿Cuántos bits hay en " + m + " bytes?", r: m * 8, tol: 0, e: "Cada byte tiene 8 bits: " + m + " × 8 = " + m * 8 + " bits." }; },
    gib: function () { var t = de([1, 2, 4, 8]); return { t: "num", p: "Un disco se vende como " + t + " TB (decimales). ¿Cuántos «GB» binarios (GiB) mostrará aproximadamente el sistema? (redondea a enteros)", r: Math.round(t * 1e12 / Math.pow(1024, 3)), tol: 0.01, e: t + " × 10¹² bytes ÷ 1 073 741 824 ≈ " + f(t * 1e12 / Math.pow(1024, 3), 0) + " GiB." }; },
    descarga: function () { var m = de([50, 100, 200, 400, 800]), g = de([1, 2, 5, 10]); var s = g * 8000 / m; return { t: "num", p: "Con una conexión de " + m + " Mbps, ¿cuántos segundos tarda en bajar un archivo de " + g + " GB en el caso ideal?", r: s, e: g + " GB = " + g * 8000 + " megabits; " + g * 8000 + " ÷ " + m + " = " + f(s) + " s." }; },
    mbps: function () { var m = de([16, 40, 80, 100, 200, 500, 1000]); return { t: "num", p: "Una conexión de " + m + " Mbps, ¿a cuántos MB/s equivale como máximo?", r: m / 8, e: "Se divide entre 8 porque un byte tiene 8 bits: " + m + " ÷ 8 = " + f(m / 8) + " MB/s." }; },
    imagen: function () { var a = de([800, 1280, 1920, 4000]), b = de([600, 720, 1080, 3000]); var mb = a * b * 3 / 1e6; return { t: "num", p: "¿Cuántos MB ocupa sin comprimir una imagen de " + a + " × " + b + " píxeles a 24 bits por píxel? (1 MB = 1 000 000 bytes)", r: mb, e: a + " × " + b + " × 3 bytes = " + f(a * b * 3) + " bytes ≈ " + f(mb) + " MB." }; },
    pixeles: function () { var r = de([[1280, 720], [1920, 1080], [2560, 1440], [3840, 2160]]); return { t: "num", p: "¿Cuántos píxeles tiene una pantalla de " + r[0] + " × " + r[1] + "?", r: r[0] * r[1], tol: 0, e: r[0] + " × " + r[1] + " = " + f(r[0] * r[1]) + " píxeles." }; },
    ghz: function () { var g = de([2, 3, 3.5, 4, 5]); return { t: "num", p: "Un procesador de " + f(g) + " GHz, ¿cuántos millones de ciclos de reloj da por segundo?", r: g * 1000, tol: 0, e: "1 GHz = 1000 millones de ciclos por segundo: " + f(g) + " × 1000 = " + f(g * 1000) + " millones." }; },
    watts: function () { var c = de([65, 105, 125]), g = de([0, 150, 200, 300]); var t = c + g + 100; return { t: "num", p: "Un procesador de " + c + " W y una tarjeta gráfica de " + g + " W, más unos 100 W del resto de piezas. ¿Cuántos watts consume el equipo aproximadamente?", r: t, tol: 0, e: c + " + " + g + " + 100 = " + t + " W. Con un margen del 30–40 % se elige la fuente." }; },
    kwh: function () { var w = de([60, 150, 300, 450]), h = de([2, 4, 6, 8]); var k = w * h * 30 / 1000; return { t: "num", p: "Una computadora de " + w + " W se usa " + h + " horas al día durante 30 días. ¿Cuántos kWh consume?", r: k, e: "kWh = " + w + " × " + h + " × 30 ÷ 1000 = " + f(k) + " kWh." }; },
    and: function () { var a = ent(0, 1), b = ent(0, 1), g = de(["AND", "OR", "XOR", "NAND"]); var o = g === "AND" ? a & b : g === "OR" ? a | b : g === "XOR" ? a ^ b : (a & b) ? 0 : 1; return { t: "num", p: "En una puerta " + g + ", si A = " + a + " y B = " + b + ", ¿cuánto vale la salida (0 o 1)?", r: o, tol: 0, e: g + "(" + a + ", " + b + ") = " + o + "." }; }
  };

  // ---------- Comprobación ----------
  function comprobarNum(q, txt) {
    var u = q.uTexto ? "" : (q.u || ""); var v = N.parse(String(txt).replace(q.uTexto || "§§", ""), u);
    if (isNaN(v)) return null;
    var tol = q.tol === undefined ? 0.02 : q.tol;
    return N.cerca(v, q.r, tol);
  }
  function normTxt(s) { return String(s).toUpperCase().replace(/\s+/g, "").replace(/^0+(?=.)/, ""); }
  function comprobarTxt(q, txt) { if (!String(txt).trim()) return null; var acept = [q.r].concat(q.alt || []); return acept.some(function (r) { return normTxt(r) === normTxt(txt); }); }
  function textoRespuesta(q) {
    if (q.t === "txt") return q.r;
    if (q.t === "om") return q.o[q.c];
    if (q.t === "vf") return q.c ? T.quiz.verdadero : T.quiz.falso;
    if (q.t === "num") return q.uTexto ? f(q.r) + " " + q.uTexto : (q.u ? fu(q.r, q.u) : f(q.r));
    if (q.t === "ord") return q.o.map(function (x, i) { return (i + 1) + ". " + x; }).join(" · ");
    if (q.t === "diag") return q.cTexto || "la zona indicada";
    return "";
  }

  // Prepara una copia lista para mostrar (baraja opciones de «om»).
  function preparar(q, barajarOpciones) {
    var c = JSON.parse(JSON.stringify(q));
    if (c.t === "om" && barajarOpciones !== false) {
      var idx = c.o.map(function (_, i) { return i; }), b = barajar(idx);
      // opciones del tipo «Todas las anteriores» no se mueven
      if (c.o.some(function (o) { return /anteriores/i.test(o); })) b = idx;
      c.o = b.map(function (i) { return q.o[i]; }); c.c = b.indexOf(q.c);
    }
    if (c.t === "ord") c.mezcla = barajar(c.o.map(function (_, i) { return i; }));
    return c;
  }

  // ---------- Renderizado de una pregunta ----------
  function htmlPregunta(q, k) {
    var h = '<div class="q" data-k="' + k + '"><p class="enun">' + (k + 1) + ". " + md(q.p) + (q.crit ? '<span class="critica">' + T.quiz.critica + "</span>" : "") + "</p>";
    if (q.t === "om") h += '<div class="opciones">' + q.o.map(function (o, i) { return '<button type="button" class="opcion" data-i="' + i + '"><b>' + "abcdef"[i] + ")</b> <span>" + md(o) + "</span></button>"; }).join("") + "</div>";
    else if (q.t === "vf") h += '<div class="opciones"><button type="button" class="opcion" data-i="1">' + T.quiz.verdadero + '</button><button type="button" class="opcion" data-i="0">' + T.quiz.falso + "</button></div>";
    else if (q.t === "num") h += '<div class="entrada-num"><label class="sr" for="num-' + k + '" style="margin:0">Respuesta' + (q.uTexto || q.u ? " (" + esc(q.uTexto || q.u) + ")" : "") + ':</label><input id="num-' + k + '" type="text" inputmode="decimal" autocomplete="off"><button type="button" class="btn sec comprobar">' + T.btn.comprobar + '</button></div><p class="sim-nota">' + T.quiz.numAyuda + "</p>";
    else if (q.t === "txt") h += '<div class="entrada-num"><label class="sr" for="txt-' + k + '" style="margin:0">Respuesta:</label><input id="txt-' + k + '" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false"><button type="button" class="btn sec comprobar">' + T.btn.comprobar + '</button></div><p class="sim-nota">' + T.quiz.txtAyuda + "</p>";
    else if (q.t === "ord") h += '<ol class="orden-lista">' + q.mezcla.map(function (i) { return '<li data-i="' + i + '"><span>' + md(q.o[i]) + '</span><button type="button" class="iconbtn" data-m="-1" aria-label="' + T.btn.subir + '">↑</button><button type="button" class="iconbtn" data-m="1" aria-label="' + T.btn.bajar + '">↓</button></li>'; }).join("") + '</ol><button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    else if (q.t === "diag") h += '<div class="diag">' + (DIAGRAMAS[q.dia] ? DIAGRAMAS[q.dia]() : "") + '</div><p class="sim-nota">Toca la parte correcta del diagrama.</p>';
    return h + '<div class="retro" hidden aria-live="polite"></div></div>';
  }

  // opciones: {id, preguntas, modo:"inmediato"|"final", aprobar, criticas, alTerminar(pct, aprobado), titulo, enlaceLeccion(fn)}
  function montar(cont, opts) {
    var qs = opts.preguntas, resp = new Array(qs.length), ok = new Array(qs.length);
    var div = document.createElement("div"); div.className = "quiz"; div.setAttribute("data-quiz", opts.id);
    div.innerHTML = (opts.titulo ? "<h3>" + esc(opts.titulo) + "</h3>" : "") + qs.map(htmlPregunta).join("") + '<div class="pie-quiz"></div>';
    cont.appendChild(div);
    var inmediato = opts.modo !== "final";

    function retro(k) {
      var q = qs[k], el = div.querySelector('.q[data-k="' + k + '"]'), r = el.querySelector(".retro");
      r.hidden = false; r.className = "retro " + (ok[k] ? "bien" : "mal");
      var enlace = opts.enlaceLeccion && q._lec ? ' <a href="#/leccion/' + q._lec + '">' + T.quiz.repasa + " lección " + q._lec.replace("-", ".") + "</a>" : "";
      r.innerHTML = "<b>" + (ok[k] ? T.quiz.correcto : T.quiz.incorrecto) + "</b> " + (ok[k] ? "" : T.quiz.laRespuesta + " <b>" + md(textoRespuesta(q)) + "</b>. ") + md(q.e || "") + (ok[k] ? "" : enlace);
      el.querySelectorAll(".opcion").forEach(function (b) { b.disabled = true; var i = +b.getAttribute("data-i"); var correcta = q.t === "om" ? i === q.c : (i === 1) === !!q.c; if (correcta) b.classList.add("correcta"); else if (resp[k] === i) b.classList.add("incorrecta"); });
      el.querySelectorAll(".zona").forEach(function (z) { var zz = z.getAttribute("data-z"); if (zz === q.c) z.classList.add("correcta"); else if (zz === resp[k]) z.classList.add("incorrecta"); });
      el.querySelectorAll("input,.comprobar,.orden-lista button").forEach(function (x) { x.disabled = true; });
    }
    function registrar(k, valor, correcto) {
      if (resp[k] !== undefined && inmediato) return;
      resp[k] = valor; ok[k] = correcto;
      if (inmediato) retro(k);
      else { var el = div.querySelector('.q[data-k="' + k + '"]'); el.querySelectorAll(".opcion").forEach(function (b) { b.classList.toggle("correcta", false); b.style.outline = (+b.getAttribute("data-i") === valor) ? "3px solid var(--accent)" : ""; }); el.querySelectorAll(".zona").forEach(function (z) { z.style.fill = z.getAttribute("data-z") === valor ? "var(--accent-soft)" : ""; z.style.fillOpacity = z.getAttribute("data-z") === valor ? ".7" : ""; }); }
      revisar();
    }
    function revisar() {
      var pie = div.querySelector(".pie-quiz"), n = resp.filter(function (x) { return x !== undefined; }).length;
      if (inmediato) { if (n === qs.length) terminar(); }
      else pie.innerHTML = '<p class="estado">Respondidas: ' + n + " de " + qs.length + '</p><button type="button" class="btn calificar"' + (n < qs.length ? " disabled" : "") + ">" + T.btn.calificar + "</button>";
    }
    function terminar() {
      var buenas = ok.filter(Boolean).length, pct = Math.round(buenas * 100 / qs.length);
      var critFallo = qs.some(function (q, k) { return q.crit && !ok[k]; });
      var aprobado = pct >= (opts.aprobar || 0) && !(opts.criticas && critFallo);
      var pie = div.querySelector(".pie-quiz");
      var temas = {}; qs.forEach(function (q, k) { if (!ok[k] && q._lec) temas[q._lec] = q._lecT || q._lec; });
      var listaTemas = Object.keys(temas).map(function (l) { return '<li><a href="#/leccion/' + l + '">Lección ' + l.replace("-", ".") + " " + esc(temas[l]) + "</a></li>"; }).join("");
      pie.innerHTML = '<div class="recuadro ' + (aprobado || !opts.aprobar ? "bien" : "aviso") + '"><p class="resultado-quiz"><b>Resultado: ' + buenas + " de " + qs.length + " (" + pct + " %)</b>" + (opts.aprobar ? " · " + (aprobado ? T.quiz.aprobado : T.quiz.noAprobado) : "") + "</p>" +
        (opts.criticas && critFallo ? "<p><b>Fallaste al menos una pregunta crítica de seguridad.</b> Para aprobar este módulo debes acertarlas todas.</p>" : "") +
        (listaTemas ? "<p>Temas para repasar:</p><ul>" + listaTemas + "</ul>" : "") + '<div class="botones"><button type="button" class="btn sec reintentar">' + T.btn.reintentar + "</button></div></div>";
      if (opts.alTerminar) opts.alTerminar(pct, aprobado, resp);
    }
    div.addEventListener("click", function (e) {
      var b = e.target.closest("button, .zona"); if (!b) return;
      var qd = b.closest(".q"); var k = qd ? +qd.getAttribute("data-k") : -1, q = qs[k];
      if (b.classList.contains("reintentar")) { div.remove(); var n = opts.regenerar ? opts.regenerar() : opts; montar(cont, n); return; }
      if (b.classList.contains("calificar")) { qs.forEach(function (_, i) { retro(i); }); terminar(); return; }
      if (!q) return;
      if (b.classList.contains("opcion")) { var i = +b.getAttribute("data-i"); registrar(k, i, q.t === "om" ? i === q.c : (i === 1) === !!q.c); }
      else if (b.classList.contains("zona")) { var z = b.getAttribute("data-z"); registrar(k, z, z === q.c); }
      else if (b.getAttribute("data-m")) { var li = b.closest("li"), m = +b.getAttribute("data-m"); if (m < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (m > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); b.focus(); }
      else if (b.classList.contains("comprobar")) {
        if (q.t === "num") { var inp = qd.querySelector("input"), c = comprobarNum(q, inp.value); if (c === null) { var r = qd.querySelector(".retro"); r.hidden = false; r.className = "retro mal"; r.textContent = "No entiendo ese número. " + T.quiz.numAyuda; return; } registrar(k, inp.value, c); }
        if (q.t === "txt") { var it = qd.querySelector("input"), ct = comprobarTxt(q, it.value); if (ct === null) { var rr = qd.querySelector(".retro"); rr.hidden = false; rr.className = "retro mal"; rr.textContent = T.quiz.txtAyuda; return; } registrar(k, it.value, ct); }
        if (q.t === "ord") { var orden = Array.prototype.map.call(qd.querySelectorAll(".orden-lista li"), function (x) { return +x.getAttribute("data-i"); }); registrar(k, orden.join(","), orden.every(function (v, i) { return v === i; })); }
      }
    });
    div.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.matches(".entrada-num input")) { e.preventDefault(); e.target.parentNode.querySelector(".comprobar").click(); } });
    // las zonas del diagrama se pueden activar con teclado
    div.querySelectorAll(".zona").forEach(function (z) { z.setAttribute("tabindex", "0"); z.setAttribute("role", "button"); z.setAttribute("aria-label", "Zona del diagrama"); z.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); z.dispatchEvent(new MouseEvent("click", { bubbles: true })); } }); });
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
  function generar(lista, lec) { return (lista || []).map(function (g) { var q = GEN[g](); q._lec = lec || null; q._gen = g; return q; }); }
  function quizModulo(m) {
    var n = m.quizN || 15, banco = m.soloExtra ? bancoModulo({ lecciones: [], extra: m.extra }) : bancoModulo(m), gens = generar(m.gen, null);
    // Solo en los módulos con preguntas críticas obligatorias se garantizan (hasta 8 por intento).
    var crit = m.criticas ? barajar(banco.filter(function (q) { return q.crit; })).slice(0, 8) : [];
    var resto = barajar(banco.filter(function (q) { return m.criticas ? !q.crit : true; }));
    var nGen = Math.min(gens.length, Math.ceil(n / 4), Math.max(0, n - crit.length));
    var sel = crit.concat(gens.slice(0, nGen));
    for (var i = 0; sel.length < n && i < resto.length; i++) sel.push(resto[i]);
    return barajar(sel).map(function (q) { return preparar(q); });
  }
  function examenFinal() {
    var mods = window.CURSO.modulos.filter(function (m) { return m.n >= 1 && m.n <= 17; }), sel = [];
    mods.forEach(function (m) { var b = barajar(bancoModulo(m)); sel = sel.concat(b.slice(0, 2)); });
    var gens = barajar(Object.keys(GEN)).slice(0, 40 - sel.length); sel = sel.concat(generar(gens));
    return barajar(sel).slice(0, 40).map(function (q) { return preparar(q); });
  }

  window.QUIZ = { montar: montar, preparar: preparar, quizModulo: quizModulo, examenFinal: examenFinal, bancoModulo: bancoModulo, GEN: GEN, DIAGRAMAS: DIAGRAMAS, comprobarNum: comprobarNum, comprobarTxt: comprobarTxt, textoRespuesta: textoRespuesta, barajar: barajar, md: md };
})();
