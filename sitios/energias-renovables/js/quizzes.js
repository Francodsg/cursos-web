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
  function caja(x, y, w, h, t) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4) + '" text-anchor="middle" font-size="12" fill="currentColor">' + t + "</text>"; }
  function zona(z, x, y, w, h) { return '<rect class="zona" data-z="' + z + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>'; }
  var DIAGRAMAS = {
    sistemafv: function () {
      return '<svg viewBox="0 0 420 250" role="img" aria-label="Sistema fotovoltaico interconectado con sus partes numeradas"><path d="M20 70 L80 30 H150 L90 70 Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="85" y="95" text-anchor="middle" font-size="12" fill="currentColor">1</text>' +
        '<line x1="115" y1="60" x2="160" y2="140" stroke="currentColor" stroke-width="2"/>' + caja(150, 140, 70, 40, "2") + '<line x1="220" y1="160" x2="250" y2="160" stroke="currentColor" stroke-width="2"/>' + caja(250, 140, 60, 40, "3") + '<line x1="310" y1="160" x2="340" y2="160" stroke="currentColor" stroke-width="2"/><circle cx="365" cy="160" r="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="365" y="165" text-anchor="middle" font-size="12" fill="currentColor">4</text><line x1="365" y1="138" x2="365" y2="40" stroke="currentColor" stroke-width="2"/><path d="M345 40 H385 M355 25 H375" stroke="currentColor" stroke-width="2"/><text x="398" y="40" font-size="12" fill="currentColor">5</text>' +
        zona("panel", 15, 20, 140, 85) + zona("inversor", 145, 135, 80, 50) + zona("tablero", 245, 135, 70, 50) + zona("medidor", 340, 135, 50, 50) + zona("red", 335, 10, 80, 50) + "</svg>";
    },
    aerogenerador: function () {
      return '<svg viewBox="0 0 320 300" role="img" aria-label="Aerogenerador con sus partes numeradas"><line x1="160" y1="290" x2="160" y2="110" stroke="currentColor" stroke-width="8"/><rect x="140" y="85" width="80" height="28" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="135" cy="99" r="9" fill="none" stroke="currentColor" stroke-width="2"/><line x1="135" y1="90" x2="105" y2="10" stroke="currentColor" stroke-width="5"/><line x1="135" y1="108" x2="60" y2="150" stroke="currentColor" stroke-width="5"/><line x1="135" y1="108" x2="135" y2="200" stroke="currentColor" stroke-width="5" opacity=".0"/>' +
        '<text x="80" y="30" font-size="13" fill="currentColor">1</text><text x="118" y="125" font-size="13" fill="currentColor">2</text><text x="230" y="104" font-size="13" fill="currentColor">3</text><text x="172" y="210" font-size="13" fill="currentColor">4</text><rect x="120" y="280" width="80" height="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="210" y="292" font-size="13" fill="currentColor">5</text>' +
        zona("aspa", 70, 5, 50, 80) + zona("buje", 120, 84, 30, 30) + zona("gondola", 152, 80, 90, 36) + zona("torre", 145, 150, 40, 120) + zona("cimentacion", 110, 275, 100, 24) + "</svg>";
    },
    hidro: function () {
      return '<svg viewBox="0 0 400 240" role="img" aria-label="Central hidroeléctrica con sus partes numeradas"><path d="M10 60 H120 V200 H10 Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="130" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M120 30 L150 30 L170 210 L120 210 Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="140" y="120" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M150 100 L280 190" stroke="currentColor" stroke-width="5"/><text x="215" y="135" font-size="13" fill="currentColor">3</text><circle cx="300" cy="200" r="18" fill="none" stroke="currentColor" stroke-width="2"/><text x="330" y="205" font-size="13" fill="currentColor">4</text><line x1="300" y1="182" x2="300" y2="120" stroke="currentColor" stroke-width="3"/>' + caja(275, 80, 50, 40, "5") +
        zona("embalse", 5, 55, 115, 150) + zona("presa", 120, 25, 50, 190) + zona("tuberia", 175, 110, 90, 70) + zona("turbina", 278, 180, 70, 45) + zona("generador", 270, 75, 60, 50) + "</svg>";
    }
  };

  // ---------- Generadores de preguntas numéricas con valores aleatorios ----------
  var GEN = {
    kwhAparato: function () { var W = de([60, 100, 150, 500, 900, 1200, 1500]), h = de([0.5, 1, 2, 4, 8]), d = 60, k = W * h * d / 1000; return { t: "num", p: "Un aparato de " + W + " W se usa " + f(h) + " h al día durante un bimestre (60 días). ¿Cuántos kWh consume?", r: k, u: "kWh", e: "kWh = W × h × días ÷ 1000 = " + W + " × " + f(h) + " × 60 ÷ 1000 = " + f(k) + " kWh." }; },
    costoEnergia: function () { var k = de([150, 280, 400, 600]), p = de([1.1, 1.34, 2.5, 3.92]); return { t: "num", p: "Si pagas " + f(p) + " pesos por kWh, ¿cuánto cuestan " + k + " kWh (sin IVA)?", r: k * p, u: "", e: "Costo = " + k + " × " + f(p) + " = " + f(k * p) + " pesos." }; },
    dimension: function () { var b = de([300, 450, 600, 800, 1000]), h = de([5, 5.5, 6]), k = b * 6 / (h * 365 * 0.8); return { t: "num", p: "Una casa consume " + b + " kWh por bimestre en un lugar con " + f(h) + " horas solares pico. Con un rendimiento (PR) de 0,8, ¿cuántos kWp necesita para cubrir el 100 %?", r: k, u: "kWp", tol: 0.03, e: "kWp = (" + b + " × 6) ÷ (" + f(h) + " × 365 × 0,8) = " + f(k) + " kWp." }; },
    paneles: function () { var k = de([2.4, 3.1, 4.6, 5.2, 7.3]), w = de([450, 500, 550, 600]), n = Math.ceil(k * 1000 / w); return { t: "num", p: "Necesitas " + f(k) + " kWp. ¿Cuántos paneles de " + w + " W debes instalar como mínimo?", r: n, u: "", tol: 0, e: f(k * 1000) + " W ÷ " + w + " W = " + f(k * 1000 / w) + " → se redondea hacia arriba: " + n + " paneles." }; },
    produccion: function () { var k = de([2, 3, 4, 5, 10]), h = de([5, 5.5, 6]), e = k * h * 365 * 0.8; return { t: "num", p: "¿Cuántos kWh al año produce un sistema de " + k + " kWp con " + f(h) + " HSP y PR = 0,8?", r: e, u: "kWh", e: "E = " + k + " × " + f(h) + " × 365 × 0,8 = " + f(e) + " kWh al año." }; },
    eolica: function () { var d = de([40, 80, 100, 120]), v = de([6, 8, 10]), A = Math.PI * d * d / 4, P = 0.5 * 1.225 * A * v * v * v * 0.4 / 1000; return { t: "num", p: "Un rotor de " + d + " m de diámetro recibe viento de " + v + " m/s. Con ρ = 1,225 kg/m³ y Cp = 0,4, ¿qué potencia produce (en kW)?", r: P, u: "kW", tol: 0.03, e: "A = π × " + d + "² ÷ 4 = " + f(A) + " m²; P = 0,5 × 1,225 × " + f(A) + " × " + v + "³ × 0,4 = " + f(P) + " kW." }; },
    cubo: function () { var a = de([4, 5, 6]), k = de([2, 1.5, 3]), b = a * k; return { t: "num", p: "Si el viento pasa de " + f(a) + " m/s a " + f(b) + " m/s, ¿por cuánto se multiplica su potencia?", r: k * k * k, u: "", e: "La potencia depende de v³: (" + f(b) + " ÷ " + f(a) + ")³ = " + f(k) + "³ = " + f(k * k * k) + "." }; },
    hidro: function () { var Q = de([10, 20, 50, 100]), H = de([20, 50, 100, 150]), P = 1000 * 9.81 * Q * H * 0.9 / 1e6; return { t: "num", p: "Una central tiene un caudal de " + Q + " m³/s y un salto de " + H + " m con eficiencia de 0,9. ¿Qué potencia tiene en MW?", r: P, u: "MW", e: "P = 1000 × 9,81 × " + Q + " × " + H + " × 0,9 = " + f(P * 1e6) + " W = " + f(P) + " MW." }; },
    bateria: function () { var k = de([3, 5, 8, 10]), d = de([0.5, 0.8, 0.9]), n = k / d; return { t: "num", p: "Necesitas " + k + " kWh útiles cada noche. Si la batería solo debe descargarse al " + f(d * 100) + " %, ¿qué capacidad nominal necesita (sin contar pérdidas)?", r: n, u: "kWh", e: "Nominal = útil ÷ profundidad de descarga = " + k + " ÷ " + f(d) + " = " + f(n) + " kWh." }; },
    autonomia: function () { var k = de([5, 10, 13.5]), W = de([250, 500, 1000]), h = k * 0.9 * 1000 / W; return { t: "num", p: "Una batería de " + f(k) + " kWh (usable al 90 %) alimenta cargas de " + W + " W. ¿Cuántas horas dura, sin contar otras pérdidas?", r: h, u: "h", e: "h = " + f(k) + " × 0,9 × 1000 ÷ " + W + " = " + f(h) + " h." }; },
    ah: function () { var k = de([2.4, 4.8, 9.6, 10]), V = de([12, 24, 48]), a = k * 1000 / V; return { t: "num", p: "¿Cuántos amperios-hora (Ah) tiene una batería de " + f(k) + " kWh a " + V + " V?", r: a, u: "Ah", e: "Ah = kWh × 1000 ÷ V = " + f(k) + " × 1000 ÷ " + V + " = " + f(a) + " Ah." }; },
    payback: function () { var i = de([60000, 90000, 120000, 150000]), a = de([15000, 20000, 25000, 30000]); return { t: "num", p: "Un sistema cuesta " + f(i) + " pesos y ahorra " + f(a) + " pesos al año. ¿En cuántos años se recupera (cálculo simple)?", r: i / a, u: "años", e: "Recuperación = inversión ÷ ahorro = " + f(i) + " ÷ " + f(a) + " = " + f(i / a) + " años." }; },
    huella: function () { var k = de([1200, 2400, 3600, 6000]), c = k * 0.44; return { t: "num", p: "Con un factor de emisión de 0,44 kg de CO₂ por kWh, ¿cuántos kg de CO₂ corresponden a " + f(k) + " kWh al año?", r: c, u: "kg", e: "CO₂ = " + f(k) + " × 0,44 = " + f(c) + " kg (" + f(c / 1000) + " t)." }; },
    factorPlanta: function () { var P = de([10, 50, 100]), fp = de([0.2, 0.25, 0.35, 0.8]), E = P * 8760 * fp; return { t: "num", p: "Una central de " + P + " MW produjo " + f(E) + " MWh en un año. ¿Cuál es su factor de planta (%)?", r: fp * 100, u: "%", e: "FP = " + f(E) + " ÷ (" + P + " × 8 760) = " + f(fp) + " = " + f(fp * 100) + " %." }; },
    conversion: function () { var m = de([1.5, 2, 3.5, 12]); return { t: "num", p: "¿Cuántos kWh son " + f(m) + " MWh?", r: m * 1000, u: "kWh", e: "1 MWh = 1 000 kWh → " + f(m) + " × 1 000 = " + f(m * 1000) + " kWh." }; },
    calentador: function () { var p = de([3, 4, 5, 6]), l = de([40, 50]); return { t: "num", p: "Una familia de " + p + " personas usa " + l + " litros de agua caliente por persona al día. ¿Cuántos litros necesita al día?", r: p * l, u: "L", e: p + " × " + l + " = " + (p * l) + " litros al día." }; },
    hidrogeno: function () { var k = de([1000, 5000, 10000]), e = de([50, 55, 60]); return { t: "num", p: "Un electrolizador gasta " + e + " kWh por kg de hidrógeno. ¿Cuántos kg produce con " + f(k) + " kWh?", r: k / e, u: "kg", e: "kg = " + f(k) + " ÷ " + e + " = " + f(k / e) + " kg." }; }
  };

  // ---------- Comprobación ----------
  function comprobarNum(q, txt) {
    var u = q.uTexto ? "" : (q.u || ""); var v = N.parse(String(txt).replace(q.uTexto || "§§", ""), u);
    if (isNaN(v)) return null;
    var tol = q.tol === undefined ? 0.02 : q.tol;
    return N.cerca(v, q.r, tol);
  }
  function textoRespuesta(q) {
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
    var n = m.quizN || 15, banco = bancoModulo(m), gens = generar(m.gen, null);
    // Solo en los módulos con preguntas críticas obligatorias se garantizan (hasta 8 por intento).
    var crit = m.criticas ? barajar(banco.filter(function (q) { return q.crit; })).slice(0, 8) : [];
    var resto = barajar(banco.filter(function (q) { return m.criticas ? !q.crit : true; }));
    var nGen = Math.min(gens.length, Math.ceil(n / 4), Math.max(0, n - crit.length));
    var sel = crit.concat(gens.slice(0, nGen));
    for (var i = 0; sel.length < n && i < resto.length; i++) sel.push(resto[i]);
    return barajar(sel).map(function (q) { return preparar(q); });
  }
  function examenFinal() {
    var mods = window.CURSO.modulos.filter(function (m) { return m.n > 0; }), sel = [];
    mods.forEach(function (m) { var b = barajar(bancoModulo(m)); sel = sel.concat(b.slice(0, 2)); });
    var gens = barajar(Object.keys(GEN)).slice(0, Math.max(0, 40 - sel.length)); sel = sel.concat(generar(gens));
    return barajar(sel).slice(0, 40).map(function (q) { return preparar(q); });
  }

  window.QUIZ = { montar: montar, preparar: preparar, quizModulo: quizModulo, examenFinal: examenFinal, bancoModulo: bancoModulo, GEN: GEN, DIAGRAMAS: DIAGRAMAS, comprobarNum: comprobarNum, textoRespuesta: textoRespuesta, barajar: barajar, md: md };
})();
