// Motor de quizzes: opción múltiple (om), verdadero/falso (vf), numérica (num), ordenar pasos (ord)
// y relacionar columnas (rel). Retroalimentación inmediata, enlaces a la lección y generadores con valores aleatorios.
(function () {
  "use strict";
  var N = window.NUM, T = window.T, f = N.fmt;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function md(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function de(l) { return l[Math.floor(Math.random() * l.length)]; }
  function ent(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  // ---------- Generadores de preguntas numéricas ----------
  var $ = N.pesos;
  var GEN = {
    margen: function () { var c = de([8, 10, 12, 15, 16, 20, 24, 30]), p = c + de([2, 3, 4, 5, 6]); var m = (p - c) / p * 100; return { t: "num", u: "%", p: "Compras un producto en **" + $(c) + "** y lo vendes en **" + $(p) + "**. ¿Cuál es tu **margen** sobre el precio de venta (%)?", r: m, e: "Margen = (precio − costo) ÷ precio = " + $(p - c) + " ÷ " + $(p) + " = " + f(m, 1) + " %." }; },
    markup: function () { var c = de([10, 12, 16, 20, 25, 40]), p = c + de([2, 3, 4, 5]); var k = (p - c) / c * 100; return { t: "num", u: "%", p: "Costo **" + $(c) + "**, precio **" + $(p) + "**. ¿Cuál es el **markup** (ganancia sobre el costo, %)?", r: k, e: "Markup = (precio − costo) ÷ costo = " + $(p - c) + " ÷ " + $(c) + " = " + f(k, 1) + " %." }; },
    markupAMargen: function () { var k = de([20, 25, 30, 40, 50, 100]); var m = k / (100 + k) * 100; return { t: "num", u: "%", p: "Si le pones a un producto un **markup de " + k + " %**, ¿qué **margen** sobre el precio obtienes?", r: m, e: "Margen = markup ÷ (100 + markup) = " + k + " ÷ " + (100 + k) + " = " + f(m, 1) + " %." }; },
    precio: function () { var c = de([10, 14, 18, 20, 24, 36]), m = de([15, 20, 25, 30]); var pv = c / (1 - m / 100); return { t: "num", u: "$", p: "Un producto te cuesta **" + $(c) + "** (sin IVA, tasa 0 %). Quieres un **margen de " + m + " %** sobre el precio. ¿A cuánto lo vendes (sin redondear)?", r: pv, e: "Precio = costo ÷ (1 − margen) = " + $(c) + " ÷ " + f(1 - m / 100, 2) + " = " + $(pv) + "." }; },
    reorden: function () { var d = de([4, 6, 8, 10, 12, 15, 20]), l = de([1, 2, 3, 4, 7]), ss = de([0, 5, 8, 10, 12]); return { t: "num", u: "piezas", p: "Vendes **" + d + " piezas al día**, el proveedor tarda **" + l + " días** en surtir y quieres **" + ss + " piezas** de existencia de seguridad. ¿Cuál es el **punto de reorden**?", r: d * l + ss, tol: 0, e: "Punto de reorden = venta diaria × días de entrega + seguridad = " + d + " × " + l + " + " + ss + " = " + (d * l + ss) + " piezas." }; },
    merma: function () { var ii = de([40000, 60000, 80000]), co = de([50000, 70000, 90000]), cv = co - de([1000, 2000, 3000]), m = de([600, 900, 1200, 1500, 1800]); var ifin = ii + co - cv - m; return { t: "num", u: "$", p: "Inventario inicial " + $(ii) + ", compras " + $(co) + ", costo de lo vendido " + $(cv) + " e inventario final contado " + $(ifin) + " (todo a costo). ¿Cuánto fue la **merma** en pesos?", r: m, tol: 0.001, e: "Merma = inicial + compras − costo de lo vendido − final = " + $(ii + co - cv) + " − " + $(ifin) + " = " + $(m) + "." }; },
    mermaPct: function () { var v = de([100000, 120000, 150000, 200000]), m = de([1500, 2400, 3000, 4500]); return { t: "num", u: "%", p: "Vendiste **" + $(v) + "** en el mes y tu merma fue de **" + $(m) + "**. ¿Qué porcentaje de las ventas representa?", r: m / v * 100, e: $(m) + " ÷ " + $(v) + " × 100 = " + f(m / v * 100, 2) + " %." }; },
    arqueo: function () { var fo = de([500, 1000, 1500]), ve = de([3200, 4850, 6120, 7300]), co = fo + ve - de([0, 20, 50, 100]); return { t: "num", u: "$", p: "Abriste con un fondo de **" + $(fo) + "**, las ventas en efectivo del sistema suman **" + $(ve) + "** y al contar hay **" + $(co) + "**. ¿De cuánto es el **faltante**? (escribe un número positivo)", r: fo + ve - co, tol: 0.001, e: "Esperado = fondo + ventas en efectivo = " + $(fo + ve) + "; faltante = " + $(fo + ve) + " − " + $(co) + " = " + $(fo + ve - co) + "." }; },
    equilibrio: function () { var g = de([30000, 40000, 45000, 60000]), m = de([15, 20, 25]); return { t: "num", u: "$", p: "Tus gastos fijos son de **" + $(g) + "** al mes y tu margen bruto promedio es de **" + m + " %**. ¿Cuánto necesitas vender al mes para no perder?", r: g / (m / 100), e: "Ventas de equilibrio = gastos fijos ÷ margen = " + $(g) + " ÷ " + f(m / 100, 2) + " = " + $(g / (m / 100)) + "." }; },
    rotacion: function () { var p = de([50000, 80000, 100000]), r = de([6, 8, 10, 12, 15]); return { t: "num", u: "veces", p: "El costo de lo vendido en el año fue **" + $(p * r) + "** y tu inventario promedio es de **" + $(p) + "**. ¿Cuántas veces **rotó** el inventario?", r: r, e: "Rotación = costo de lo vendido ÷ inventario promedio = " + $(p * r) + " ÷ " + $(p) + " = " + r + " veces (≈ " + f(365 / r, 0) + " días de inventario)." }; },
    ticket: function () { var t = de([1500, 2000, 2400, 3000]), tk = de([65, 80, 95, 110]); return { t: "num", u: "$", p: "En el mes vendiste **" + $(t * tk) + "** en **" + f(t, 0) + " tickets**. ¿Cuál es tu **ticket promedio**?", r: tk, e: "Ticket promedio = ventas ÷ tickets = " + $(t * tk) + " ÷ " + f(t, 0) + " = " + $(tk) + "." }; },
    terminal: function () { var v = de([500, 800, 1000, 2000]), c = de([2.9, 3.5, 3.9]); var tot = v * c / 100 * 1.16; return { t: "num", u: "$", p: "Cobras **" + $(v) + "** con una terminal que cobra **" + f(c, 1) + " % + IVA** de comisión. ¿Cuánto te descuentan en total?", r: tot, e: "Comisión = " + $(v * c / 100) + "; IVA (16 %) de la comisión = " + $(v * c / 100 * 0.16) + "; total = " + $(tot) + "." }; },
    resico: function () { var x = de([[20000, 1], [40000, 1.1], [60000, 1.5], [150000, 2], [300000, 2.5]]); return { t: "num", u: "$", p: "Con la tabla mensual de RESICO 2026 (personas físicas), ¿cuánto **ISR** pagas si cobraste **" + $(x[0]) + "** en el mes? (sin retenciones)", r: x[0] * x[1] / 100, e: "A " + $(x[0]) + " le toca la tasa de " + f(x[1], 2) + " % sobre todo el ingreso: " + $(x[0] * x[1] / 100) + "." }; },
    promo: function () { var p = de([20, 25, 30, 40]), c = p - de([5, 6, 8, 10]), d = de([10, 15, 20]), u = 100; var u1 = p * (1 - d / 100) - c; if (u1 <= 0) { d = 10; u1 = p * 0.9 - c; } var n = Math.ceil((p - c) * u / u1 - 1e-9); return { t: "num", u: "piezas", p: "Un producto cuesta " + $(c) + " y se vende en " + $(p) + "; vendes **" + u + " piezas** al mes. Si haces **" + d + " % de descuento**, ¿cuántas piezas necesitas vender para ganar lo mismo? (redondea hacia arriba)", r: n, tol: 0, e: "Utilidad normal: " + $(p - c) + " × " + u + " = " + $((p - c) * u) + ". Con descuento ganas " + $(u1) + " por pieza: " + $((p - c) * u) + " ÷ " + $(u1) + " → " + n + " piezas." }; },
    ivaPrecio: function () { var n = de([10, 15, 20, 25, 30]); return { t: "num", u: "$", p: "Una botana tiene un precio sin IVA de **" + $(n) + "**. ¿Cuál es el precio al público con **IVA de 16 %**?", r: n * 1.16, e: $(n) + " × 1.16 = " + $(n * 1.16) + "." }; },
    flujo: function () { var s = de([5000, 8000, 10000]), e = de([30000, 35000, 40000]), x = de([28000, 33000, 42000]); return { t: "num", u: "$", p: "Empiezas la semana con **" + $(s) + "** en efectivo, entran **" + $(e) + "** y salen **" + $(x) + "**. ¿Con cuánto efectivo terminas? (puede ser negativo)", r: s + e - x, tol: 0.001, e: s + " + " + e + " − " + x + " = " + $(s + e - x) + "." }; },
    costoEmpleado: function () { var s = de([315.04, 350, 400]); return { t: "num", u: "$", p: "Una persona gana **" + $(s) + " diarios**. ¿Cuánto es su aguinaldo mínimo de ley (15 días)?", r: s * 15, e: "15 × " + $(s) + " = " + $(s * 15) + "." }; },
    fiado: function () { var sa = de([5000, 8000, 10000, 15000]), p = de([5, 8, 10]); return { t: "num", u: "$", p: "Tienes **" + $(sa) + "** fiados y calculas que **" + p + " %** nunca se cobrará. ¿Cuánto pierdes?", r: sa * p / 100, e: $(sa) + " × " + p + " % = " + $(sa * p / 100) + "." }; }
  };

  function comprobarNum(q, txt) { var v = N.parse(txt); if (isNaN(v)) return null; return N.cerca(v, q.r, q.tol === undefined ? 0.02 : q.tol); }
  function etqVF(q) { return q.etq || [T.quiz.verdadero, T.quiz.falso]; }
  function textoRespuesta(q) {
    if (q.t === "om") return q.o[q.c];
    if (q.t === "vf") return q.c ? etqVF(q)[0] : etqVF(q)[1];
    if (q.t === "num") return q.u === "$" ? N.pesos(q.r) : f(q.r) + (q.u ? " " + q.u : "");
    if (q.t === "ord") return q.o.map(function (x, i) { return (i + 1) + ". " + x; }).join(" · ");
    if (q.t === "rel") return q.pares.map(function (p) { return p[0] + " → " + p[1]; }).join(" · ");
    return "";
  }
  function preparar(q) {
    var c = JSON.parse(JSON.stringify(q));
    if (c.t === "om") {
      var idx = c.o.map(function (_, i) { return i; }), b = barajar(idx);
      if (c.o.some(function (o) { return /anteriores|ninguna de las/i.test(o); }) || c.fijo) b = idx;
      c.o = b.map(function (i) { return q.o[i]; }); c.c = b.indexOf(q.c);
    }
    if (c.t === "ord") c.mezcla = barajar(c.o.map(function (_, i) { return i; }));
    if (c.t === "rel") c.der = barajar(c.pares.map(function (p) { return p[1]; }));
    return c;
  }

  function htmlPregunta(q, k) {
    var h = '<div class="q" data-k="' + k + '"><p class="enun">' + (k + 1) + ". " + md(q.p) + (q.crit ? '<span class="critica">' + T.quiz.critica + "</span>" : "") + "</p>";
    if (q.msj) h += '<div class="mensaje-ficticio">' + md(q.msj).replace(/\n/g, "<br>") + "</div>";
    if (q.t === "om") h += '<div class="opciones">' + q.o.map(function (o, i) { return '<button type="button" class="opcion" data-i="' + i + '"><b>' + "abcdef"[i] + ")</b> <span>" + md(o) + "</span></button>"; }).join("") + "</div>";
    else if (q.t === "vf") { var e = etqVF(q); h += '<div class="opciones dos"><button type="button" class="opcion" data-i="1">' + esc(e[0]) + '</button><button type="button" class="opcion" data-i="0">' + esc(e[1]) + "</button></div>"; }
    else if (q.t === "num") h += '<div class="entrada-num"><label class="sr" for="num-' + k + '">Respuesta' + (q.u ? " (" + esc(q.u) + ")" : "") + '</label><input id="num-' + k + '" type="text" inputmode="decimal" autocomplete="off">' + (q.u ? '<span class="unidad">' + esc(q.u) + "</span>" : "") + '<button type="button" class="btn sec comprobar">' + T.btn.comprobar + '</button></div><p class="sim-nota">' + T.quiz.numAyuda + "</p>";
    else if (q.t === "ord") h += '<ol class="orden-lista">' + q.mezcla.map(function (i) { return '<li data-i="' + i + '"><span>' + md(q.o[i]) + '</span><button type="button" class="iconbtn" data-m="-1" aria-label="' + T.btn.subir + '">↑</button><button type="button" class="iconbtn" data-m="1" aria-label="' + T.btn.bajar + '">↓</button></li>'; }).join("") + '</ol><button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    else if (q.t === "rel") h += '<div class="rel-lista">' + q.pares.map(function (p, i) { return '<div class="rel-fila"><label for="rel-' + k + "-" + i + '">' + md(p[0]) + '</label><select id="rel-' + k + "-" + i + '" data-i="' + i + '"><option value="">— elige —</option>' + q.der.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + "</option>"; }).join("") + "</select></div>"; }).join("") + '</div><button type="button" class="btn sec comprobar">' + T.btn.comprobar + "</button>";
    return h + '<div class="retro" hidden aria-live="polite"></div></div>';
  }

  // opciones: {id, preguntas, modo:"inmediato"|"final", aprobar, criticas, alTerminar(pct, aprobado), regenerar, enlaceLeccion}
  function montar(cont, opts) {
    var qs = opts.preguntas, resp = new Array(qs.length), ok = new Array(qs.length);
    var div = document.createElement("div"); div.className = "quiz"; div.setAttribute("data-quiz", opts.id);
    div.innerHTML = qs.map(htmlPregunta).join("") + '<div class="pie-quiz"></div>';
    cont.appendChild(div);
    var inmediato = opts.modo !== "final";
    function retro(k) {
      var q = qs[k], el = div.querySelector('.q[data-k="' + k + '"]'), r = el.querySelector(".retro");
      r.hidden = false; r.className = "retro " + (ok[k] ? "bien" : "mal");
      var enlace = opts.enlaceLeccion && q._lec ? ' <a href="#/leccion/' + q._lec + '">' + T.quiz.repasa + " lección " + q._lec.replace("-", ".") + "</a>" : "";
      r.innerHTML = "<b>" + (ok[k] ? T.quiz.correcto : T.quiz.incorrecto) + "</b> " + (ok[k] ? "" : T.quiz.laRespuesta + " <b>" + md(textoRespuesta(q)) + "</b>. ") + md(q.e || "") + (ok[k] ? "" : enlace);
      el.querySelectorAll(".opcion").forEach(function (b) { b.disabled = true; var i = +b.getAttribute("data-i"); var correcta = q.t === "om" ? i === q.c : (i === 1) === !!q.c; if (correcta) b.classList.add("correcta"); else if (resp[k] === i) b.classList.add("incorrecta"); b.style.outline = ""; });
      el.querySelectorAll("input,select,.comprobar,.orden-lista button").forEach(function (x) { x.disabled = true; });
    }
    function registrar(k, valor, correcto) {
      if (resp[k] !== undefined && inmediato) return;
      resp[k] = valor; ok[k] = correcto;
      if (inmediato) retro(k);
      else { var el = div.querySelector('.q[data-k="' + k + '"]'); el.querySelectorAll(".opcion").forEach(function (b) { b.style.outline = (+b.getAttribute("data-i") === valor) ? "3px solid var(--accent)" : ""; }); var c = el.querySelector(".comprobar"); if (c) c.textContent = "✓ Respuesta guardada (puedes cambiarla)"; }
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
      var pie = div.querySelector(".pie-quiz"), temas = {};
      qs.forEach(function (q, k) { if (!ok[k] && q._lec) temas[q._lec] = q._lecT || q._lec; });
      var lista = Object.keys(temas).map(function (l) { return '<li><a href="#/leccion/' + l + '">Lección ' + l.replace("-", ".") + " " + esc(temas[l]) + "</a></li>"; }).join("");
      pie.innerHTML = '<div class="recuadro ' + (aprobado || !opts.aprobar ? "bien" : "aviso") + '"><p class="resultado-quiz"><b>Resultado: ' + buenas + " de " + qs.length + " (" + pct + " %)</b>" + (opts.aprobar ? " · " + (aprobado ? T.quiz.aprobado : T.quiz.noAprobado) : "") + "</p>" +
        (opts.criticas && critFallo ? "<p><b>Fallaste al menos una pregunta crítica.</b> Para aprobar este módulo debes acertarlas todas: son situaciones en las que un error puede costarte dinero, una multa o poner en riesgo a las personas.</p>" : "") +
        (lista ? "<p>Temas para repasar:</p><ul>" + lista + "</ul>" : "") + '<div class="botones"><button type="button" class="btn sec reintentar">' + T.btn.reintentar + "</button></div></div>";
      if (opts.alTerminar) opts.alTerminar(pct, aprobado, resp);
    }
    div.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var qd = b.closest(".q"), k = qd ? +qd.getAttribute("data-k") : -1, q = qs[k];
      if (b.classList.contains("reintentar")) { div.remove(); montar(cont, opts.regenerar ? opts.regenerar() : opts); return; }
      if (b.classList.contains("calificar")) { qs.forEach(function (_, i) { retro(i); }); terminar(); return; }
      if (!q) return;
      if (b.classList.contains("opcion")) { var i = +b.getAttribute("data-i"); registrar(k, i, q.t === "om" ? i === q.c : (i === 1) === !!q.c); }
      else if (b.getAttribute("data-m")) { var li = b.closest("li"), m = +b.getAttribute("data-m"); if (m < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (m > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); b.focus(); }
      else if (b.classList.contains("comprobar")) {
        var r = qd.querySelector(".retro");
        if (q.t === "num") { var inp = qd.querySelector("input"), c = comprobarNum(q, inp.value); if (c === null) { r.hidden = false; r.className = "retro mal"; r.textContent = "No entiendo ese número. " + T.quiz.numAyuda; return; } registrar(k, inp.value, c); }
        if (q.t === "ord") { var orden = Array.prototype.map.call(qd.querySelectorAll(".orden-lista li"), function (x) { return +x.getAttribute("data-i"); }); registrar(k, orden.join(","), orden.every(function (v, i) { return v === i; })); }
        if (q.t === "rel") { var sels = qd.querySelectorAll("select"), falta = false, bien = true; sels.forEach(function (s) { if (!s.value) falta = true; if (s.value !== q.pares[+s.getAttribute("data-i")][1]) bien = false; }); if (falta) { r.hidden = false; r.className = "retro mal"; r.textContent = "Elige una opción para cada fila."; return; } registrar(k, "rel", bien); }
      }
    });
    div.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.matches(".entrada-num input")) { e.preventDefault(); e.target.parentNode.querySelector(".comprobar").click(); } });
    revisar();
    return div;
  }

  // ---------- Bancos ----------
  function conLeccion(q, l) { var c = JSON.parse(JSON.stringify(q)); c._lec = l ? l.id : null; c._lecT = l ? l.t : ""; return c; }
  function bancoModulo(m) {
    var b = [];
    m.lecciones.forEach(function (l) { (l.quiz || []).forEach(function (q) { b.push(conLeccion(q, l)); }); });
    (m.extra || []).forEach(function (q) { var l = q.lec ? m.lecciones.filter(function (x) { return x.id === q.lec; })[0] : null; b.push(conLeccion(q, l)); });
    return b;
  }
  function generar(lista) { return (lista || []).map(function (g) { var q = GEN[g](); q._gen = g; return q; }); }
  function seleccion(banco, n, gens, criticas) {
    var crit = criticas ? barajar(banco.filter(function (q) { return q.crit; })).slice(0, 8) : [];
    var resto = barajar(banco.filter(function (q) { return criticas ? !q.crit : true; }));
    var nGen = Math.min(gens.length, Math.ceil(n / 5), Math.max(0, n - crit.length));
    var sel = crit.concat(barajar(gens).slice(0, nGen));
    for (var i = 0; sel.length < n && i < resto.length; i++) sel.push(resto[i]);
    return barajar(sel).map(preparar);
  }
  function quizModulo(m) { return seleccion(bancoModulo(m), m.quizN || 15, generar(m.gen), !!m.criticas); }
  function examenNivel(n) {
    var mods = window.CURSO.modulos.filter(function (m) { return m.nivel === n; }), cfg = window.CURSO.examenes, sel = [], gens = [];
    var porMod = Math.ceil(cfg.n / Math.max(mods.length, 1)) + 1;
    mods.forEach(function (m) { sel = sel.concat(barajar(bancoModulo(m)).slice(0, porMod)); gens = gens.concat(m.gen || []); });
    sel = barajar(sel).slice(0, cfg.n - Math.min(3, gens.length)).concat(generar(barajar(gens).slice(0, 3)));
    return barajar(sel).map(preparar);
  }
  function examenFinal() {
    var mods = window.CURSO.modulos.filter(function (m) { return m.n > 0; }), sel = [];
    mods.forEach(function (m) { sel = sel.concat(barajar(bancoModulo(m)).slice(0, 2)); });
    sel = barajar(sel).slice(0, 44).concat(generar(barajar(Object.keys(GEN)).slice(0, 6)));
    return barajar(sel).slice(0, 50).map(preparar);
  }

  window.QUIZ = { montar: montar, preparar: preparar, quizModulo: quizModulo, examenNivel: examenNivel, examenFinal: examenFinal, bancoModulo: bancoModulo, GEN: GEN, comprobarNum: comprobarNum, textoRespuesta: textoRespuesta, barajar: barajar, md: md };
})();
