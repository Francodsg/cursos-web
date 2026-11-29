// Utilidades comunes de los laboratorios y laboratorios L1–L10 (aprendizaje automático y algoritmos clásicos).
// window.IA: modelos y fórmulas puras (se prueban en node). window.LABS: interfaz de cada laboratorio.
(function () {
  "use strict";
  var LABS = window.LABS = window.LABS || {};
  var IA = window.IA = window.IA || {};

  // ---------- Utilidades ----------
  function rnd(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function gauss(r) { var u = r() || 1e-9, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function f(x, d) { if (!isFinite(x)) return "—"; return Number(x).toLocaleString("es", { maximumFractionDigits: d === undefined ? 2 : d }); }
  function css(n) { try { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#888"; } catch (e) { return "#888"; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lienzo(el, w, h, etiqueta) {
    var cv = document.createElement("canvas"); var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = h * dpr; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", etiqueta || "Gráfica del laboratorio");
    el.appendChild(cv); var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    var fr = ctx.fillRect.bind(ctx); ctx.fillRect = function (x, y, w, h) { var x0 = Math.round(x), y0 = Math.round(y); fr(x0, y0, Math.round(x + w) - x0, Math.round(y + h) - y0); };
    return { cv: cv, ctx: ctx, w: w, h: h, punto: function (e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height]; } };
  }
  function ejes(L, x0, x1, y0, y1, ex, ey) {
    var c = L.ctx, m = 34; c.clearRect(0, 0, L.w, L.h);
    var px = function (x) { return m + (x - x0) / (x1 - x0) * (L.w - m - 10); }, py = function (y) { return L.h - m + 6 - (y - y0) / (y1 - y0) * (L.h - m - 6 - 8); };
    c.strokeStyle = css("--line"); c.lineWidth = 1; c.beginPath(); c.moveTo(m, 8); c.lineTo(m, L.h - m + 6); c.lineTo(L.w - 8, L.h - m + 6); c.stroke();
    c.fillStyle = css("--muted"); c.font = "11px system-ui, sans-serif";
    if (ex) { c.textAlign = "right"; c.fillText(ex, L.w - 10, L.h - 6); }
    if (ey) { c.save(); c.translate(11, 10); c.rotate(-Math.PI / 2); c.textAlign = "right"; c.fillText(ey, 0, 0); c.restore(); }
    c.textAlign = "center"; c.fillText(f(x0, 1), m, L.h - m + 20); c.fillText(f(x1, 1), L.w - 14, L.h - m + 20); c.textAlign = "right"; c.fillText(f(y0, 1), m - 4, L.h - m + 6); c.fillText(f(y1, 1), m - 4, 14);
    return { px: px, py: py, ix: function (p) { return x0 + (p - m) / (L.w - m - 10) * (x1 - x0); }, iy: function (p) { return y0 + (L.h - m + 6 - p) / (L.h - m - 14) * (y1 - y0); } };
  }
  function punto(c, x, y, r, color, borde) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = color; c.fill(); if (borde) { c.strokeStyle = borde; c.lineWidth = 2; c.stroke(); } }
  function rango(id, et, min, max, paso, val) { return '<label>' + et + ' <b id="' + id + '-v">' + val + '</b><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + paso + '" value="' + val + '"></label>'; }
  function q(el, s) { return el.querySelector(s); }
  function alTema(fn) { window.addEventListener("cambio-tema", function () { setTimeout(fn, 30); }); }
  window.LABUTIL = { rnd: rnd, gauss: gauss, f: f, css: css, esc: esc, lienzo: lienzo, ejes: ejes, punto: punto, rango: rango, q: q, alTema: alTema };

  // ---------- Modelos puros ----------
  IA.rnd = rnd;
  IA.media = function (a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; };
  IA.pearson = function (x, y) { var mx = IA.media(x), my = IA.media(y), sxy = 0, sx = 0, sy = 0; for (var i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) * (x[i] - mx); sy += (y[i] - my) * (y[i] - my); } return sxy / Math.sqrt(sx * sy); };
  IA.regresionLineal = function (pts) { var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0; pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; }); var d = n * sxx - sx * sx; var m = d ? (n * sxy - sx * sy) / d : 0; return { m: m, b: (sy - m * sx) / n }; };
  IA.correlacionParcial = function (x, y, z) { var rxy = IA.pearson(x, y), rxz = IA.pearson(x, z), ryz = IA.pearson(y, z); return (rxy - rxz * ryz) / Math.sqrt((1 - rxz * rxz) * (1 - ryz * ryz)); };
  IA.resolver = function (A, b) { // eliminación gaussiana con pivoteo
    var n = b.length, M = A.map(function (r, i) { return r.concat([b[i]]); });
    for (var c = 0; c < n; c++) { var p = c; for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; var t = M[c]; M[c] = M[p]; M[p] = t; if (Math.abs(M[c][c]) < 1e-12) continue; for (var r2 = 0; r2 < n; r2++) if (r2 !== c) { var k = M[r2][c] / M[c][c]; for (var j = c; j <= n; j++) M[r2][j] -= k * M[c][j]; } }
    return M.map(function (r, i) { return Math.abs(r[i]) < 1e-12 ? 0 : r[n] / r[i]; });
  };
  IA.ajustePolinomio = function (pts, g) { var A = [], b = []; for (var i = 0; i <= g; i++) { A.push([]); for (var j = 0; j <= g; j++) { var s = 0; pts.forEach(function (p) { s += Math.pow(p[0], i + j); }); A[i].push(s + (i === j ? 1e-9 : 0)); } var t = 0; pts.forEach(function (p) { t += p[1] * Math.pow(p[0], i); }); b.push(t); } return IA.resolver(A, b); };
  IA.evalPol = function (c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; };
  IA.mse = function (pts, fn) { return pts.reduce(function (s, p) { var e = fn(p[0]) - p[1]; return s + e * e; }, 0) / pts.length; };
  IA.confusion = function (datos, umbral) { var r = { vp: 0, fp: 0, fn: 0, vn: 0 }; datos.forEach(function (d) { var pred = d.s >= umbral; if (pred && d.y) r.vp++; else if (pred) r.fp++; else if (d.y) r.fn++; else r.vn++; }); return r; };
  IA.dist = function (a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += (a[i] - b[i]) * (a[i] - b[i]); return Math.sqrt(s); };
  IA.knn = function (datos, x, k) { var o = datos.map(function (d) { return { d: d, r: IA.dist(d.x, x) }; }).sort(function (a, b) { return a.r - b.r; }).slice(0, k); var votos = {}; o.forEach(function (v) { votos[v.d.y] = (votos[v.d.y] || 0) + 1; }); var mejor = null; Object.keys(votos).forEach(function (c) { if (mejor === null || votos[c] > votos[mejor]) mejor = c; }); return { clase: mejor, votos: votos, vecinos: o }; };
  IA.centroides = function (datos) { var g = {}; datos.forEach(function (d) { var c = g[d.y] || (g[d.y] = { s: d.x.map(function () { return 0; }), n: 0 }); d.x.forEach(function (v, i) { c.s[i] += v; }); c.n++; }); var r = {}; Object.keys(g).forEach(function (k) { r[k] = g[k].s.map(function (v) { return v / g[k].n; }); }); return r; };
  IA.centroideCercano = function (cen, x) { var mejor = null, md = Infinity; Object.keys(cen).forEach(function (k) { var dd = IA.dist(cen[k], x); if (dd < md) { md = dd; mejor = k; } }); return mejor; };
  IA.gini = function (ys) { if (!ys.length) return 0; var c = {}; ys.forEach(function (y) { c[y] = (c[y] || 0) + 1; }); var g = 1; Object.keys(c).forEach(function (k) { var p = c[k] / ys.length; g -= p * p; }); return g; };
  IA.arbol = function (datos, prof, min) {
    min = min || 2;
    function mayoria(ds) { var c = {}; ds.forEach(function (d) { c[d.y] = (c[d.y] || 0) + 1; }); var m = null; Object.keys(c).forEach(function (k) { if (m === null || c[k] > c[m]) m = k; }); return { hoja: true, clase: m, n: ds.length, conteo: c }; }
    function crecer(ds, p) {
      var ys = ds.map(function (d) { return d.y; });
      if (p === 0 || ds.length < min || IA.gini(ys) === 0) return mayoria(ds);
      var mejor = null, gBase = IA.gini(ys);
      for (var f2 = 0; f2 < ds[0].x.length; f2++) {
        var vals = ds.map(function (d) { return d.x[f2]; }).sort(function (a, b) { return a - b; });
        for (var i = 1; i < vals.length; i++) { if (vals[i] === vals[i - 1]) continue; var u = (vals[i] + vals[i - 1]) / 2;
          var iz = ds.filter(function (d) { return d.x[f2] <= u; }), de = ds.filter(function (d) { return d.x[f2] > u; });
          var g = (iz.length * IA.gini(iz.map(function (d) { return d.y; })) + de.length * IA.gini(de.map(function (d) { return d.y; }))) / ds.length;
          if (!mejor || g < mejor.g) mejor = { g: g, f: f2, u: u, iz: iz, de: de }; }
      }
      if (!mejor || mejor.g >= gBase - 1e-9) return mayoria(ds);
      return { hoja: false, f: mejor.f, u: mejor.u, n: ds.length, si: crecer(mejor.iz, p - 1), no: crecer(mejor.de, p - 1) };
    }
    return crecer(datos, prof);
  };
  IA.predArbol = function (n, x) { while (!n.hoja) n = x[n.f] <= n.u ? n.si : n.no; return n.clase; };
  IA.kmediasPaso = function (pts, cen) {
    var asig = pts.map(function (p) { var m = 0, md = Infinity; cen.forEach(function (c, i) { var d = IA.dist(p, c); if (d < md) { md = d; m = i; } }); return m; });
    var nuevos = cen.map(function (c, i) { var g = pts.filter(function (_, j) { return asig[j] === i; }); if (!g.length) return c.slice(); return c.map(function (_, d) { return IA.media(g.map(function (p) { return p[d]; })); }); });
    var inercia = 0; pts.forEach(function (p, j) { var d = IA.dist(p, nuevos[asig[j]]); inercia += d * d; });
    return { asig: asig, cen: nuevos, inercia: inercia };
  };
  IA.precisionModelo = function (datos, pred) { var ok = 0; datos.forEach(function (d) { if (String(pred(d.x)) === String(d.y)) ok++; }); return datos.length ? ok / datos.length : 0; };

  // ---------- Datos de ejemplo ----------
  function frutas(seed, n) { var r = rnd(seed), d = []; for (var i = 0; i < n; i++) { var nar = r() < 0.5; d.push({ x: [nar ? 7.5 + gauss(r) * 0.9 : 5.6 + gauss(r) * 0.8, nar ? 0.72 + gauss(r) * 0.12 : 0.38 + gauss(r) * 0.14], y: nar ? "naranja" : "limón" }); } return d; }
  IA.datosFrutas = frutas;

  // L1 ¿Reglas o aprendizaje?
  LABS.L1 = { montar: function (el) {
    var ent = frutas(11, 40), pru = frutas(99, 40);
    el.innerHTML = '<p>Cada punto es una fruta: <b>tamaño</b> (cm) y <b>color</b> (0 = verde, 1 = naranja). Primero escribe tu regla moviendo los controles. Después pulsa «Aprender de ejemplos».</p><div class="controles">' + rango("uc", "Regla: es naranja si color ≥", 0, 1, 0.01, 0.5) + rango("ut", "y tamaño ≥ (cm)", 3, 10, 0.1, 3) + '</div><div class="botones"><button class="btn" id="apr">Aprender de ejemplos</button><button class="btn sec" id="ver">Ver frutas de prueba</button></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 320, "Frutas por tamaño y color"), cen = null, verPrueba = false;
    function regla(x) { return x[1] >= +q(el, "#uc").value && x[0] >= +q(el, "#ut").value ? "naranja" : "limón"; }
    function dibujar() {
      q(el, "#uc-v").textContent = q(el, "#uc").value; q(el, "#ut-v").textContent = q(el, "#ut").value;
      var E = ejes(L, 3, 10, 0, 1.1, "tamaño (cm)", "color"), c = L.ctx;
      if (cen) { for (var gx = 0; gx < 70; gx++) for (var gy = 0; gy < 40; gy++) { var x = 3 + gx * 0.1, y = gy * 1.1 / 40; c.fillStyle = IA.centroideCercano(cen, [x, y]) === "naranja" ? "rgba(224,104,43,.13)" : "rgba(15,143,127,.13)"; c.fillRect(E.px(x), E.py(y + 1.1 / 40), E.px(x + 0.1) - E.px(x) , E.py(y) - E.py(y + 1.1 / 40)); } }
      c.strokeStyle = css("--accent"); c.setLineDash([6, 4]); c.lineWidth = 2; c.strokeRect(E.px(+q(el, "#ut").value), E.py(1.1), E.px(10) - E.px(+q(el, "#ut").value), E.py(+q(el, "#uc").value) - E.py(1.1)); c.setLineDash([]);
      (verPrueba ? pru : ent).forEach(function (d) { punto(c, E.px(d.x[0]), E.py(d.x[1]), 5, d.y === "naranja" ? css("--c2") : css("--c3"), verPrueba ? css("--ink") : null); });
      var aR = IA.precisionModelo(pru, regla), t = "Tu regla acierta en <b>" + Math.round(aR * 100) + " %</b> de las 40 frutas de prueba.";
      if (cen) t += " El modelo que aprendió de 40 ejemplos (centro de cada grupo) acierta en <b>" + Math.round(IA.precisionModelo(pru, function (x) { return IA.centroideCercano(cen, x); }) * 100) + " %</b>. Nadie le escribió la regla: la sacó de los datos (el fondo de color muestra su frontera).";
      q(el, ".salida").innerHTML = t + ' <span class="nota">Puntos naranjas = naranjas; verdes = limones.' + (verPrueba ? " Estás viendo las frutas de prueba, que el modelo nunca vio." : "") + "</span>";
    }
    el.addEventListener("input", dibujar);
    q(el, "#apr").onclick = function () { cen = IA.centroides(ent); dibujar(); };
    q(el, "#ver").onclick = function () { verPrueba = !verPrueba; this.textContent = verPrueba ? "Ver frutas de entrenamiento" : "Ver frutas de prueba"; dibujar(); };
    alTema(dibujar); dibujar();
  } };

  // L2 Una foto en números
  LABS.L2 = { montar: function (el) {
    var N = 12, px = new Array(N * N).fill(0), pinta = false, valor = 255;
    el.innerHTML = '<p>Dibuja con el dedo o el ratón. Cada cuadro es un <b>píxel</b> con un número de 0 (negro) a 255 (blanco). Así «ve» una computadora una foto en blanco y negro.</p><div class="controles"><label>Pincel<select id="pin"><option value="255">Blanco (255)</option><option value="128">Gris (128)</option><option value="0">Borrar (0)</option></select></label><label><span>Mostrar números</span><input type="checkbox" id="nums" checked></label></div><div class="rejilla" style="grid-template-columns:repeat(' + N + ',1fr);max-width:420px"></div><div class="botones"><button class="btn sec" id="lim">Limpiar</button><button class="btn sec" id="inv">Invertir</button><button class="btn sec" id="cara">Dibujar una cara</button></div><div class="salida mono" aria-live="polite"></div><h4>Y en color</h4><p>Cada píxel de una foto a color son <b>tres números</b>: rojo, verde y azul (RGB).</p><input type="color" id="col" value="#5b3fd6" aria-label="Elige un color"> <span id="rgb" class="mono"></span>';
    var rej = q(el, ".rejilla");
    for (var i = 0; i < N * N; i++) { var d = document.createElement("div"); d.setAttribute("data-i", i); rej.appendChild(d); }
    function pintar() { var mostrar = q(el, "#nums").checked; rej.childNodes.forEach(function (d, i) { var v = px[i]; d.style.background = "rgb(" + v + "," + v + "," + v + ")"; d.style.color = v > 128 ? "#000" : "#fff"; d.textContent = mostrar ? v : ""; });
      var on = px.filter(function (v) { return v > 0; }).length;
      q(el, ".salida").textContent = "La imagen es una lista de " + N * N + " números (" + on + " distintos de 0). Fila 1: [" + px.slice(0, N).join(", ") + "] …\nUna foto de 12 megapíxeles a color son ¡unos 36 millones de números!"; }
    function tocar(e) { var t = document.elementFromPoint(e.clientX, e.clientY); if (t && t.parentNode === rej) { px[+t.getAttribute("data-i")] = valor; pintar(); } }
    rej.addEventListener("pointerdown", function (e) { pinta = true; valor = +q(el, "#pin").value; tocar(e); });
    rej.addEventListener("pointermove", function (e) { if (pinta) tocar(e); });
    window.addEventListener("pointerup", function () { pinta = false; });
    q(el, "#nums").onchange = pintar;
    q(el, "#lim").onclick = function () { px.fill(0); pintar(); };
    q(el, "#inv").onclick = function () { px = px.map(function (v) { return 255 - v; }); pintar(); };
    q(el, "#cara").onclick = function () { px.fill(0); [[3, 3], [3, 8], [4, 3], [4, 8], [8, 2], [8, 9], [9, 3], [9, 4], [9, 5], [9, 6], [9, 7], [9, 8]].forEach(function (p) { px[p[0] * N + p[1]] = 255; }); px[6 * N + 5] = 128; px[6 * N + 6] = 128; pintar(); };
    function rgb() { var h = q(el, "#col").value; q(el, "#rgb").textContent = "→ R " + parseInt(h.slice(1, 3), 16) + " · G " + parseInt(h.slice(3, 5), 16) + " · B " + parseInt(h.slice(5, 7), 16); }
    q(el, "#col").oninput = rgb; rgb(); pintar();
  } };

  // L3 Correlación no es causalidad
  IA.datosCalor = function () { var r = rnd(7), d = []; for (var i = 0; i < 24; i++) { var t = 14 + 20 * r(); d.push({ temp: t, helados: Math.round(20 + t * 9 + gauss(r) * 25), golpes: Math.max(0, Math.round((t - 18) * 0.9 + gauss(r) * 2.2)) }); } return d; };
  LABS.L3 = { montar: function (el) {
    var d = IA.datosCalor();
    el.innerHTML = '<p>24 semanas de un pueblo: helados vendidos y casos de golpe de calor. ¿Los helados causan golpes de calor?</p><div class="botones"><button class="btn sec" id="tmp">Mostrar la temperatura</button></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 300, "Helados contra golpes de calor"), ver = false;
    function dib() {
      var E = ejes(L, 100, 360, 0, 18, "helados vendidos", "golpes de calor"), c = L.ctx;
      d.forEach(function (p) { var k = (p.temp - 14) / 20; punto(c, E.px(p.helados), E.py(p.golpes), 5, ver ? "rgb(" + Math.round(40 + 200 * k) + ",80," + Math.round(220 - 180 * k) + ")" : css("--accent")); });
      var h = d.map(function (p) { return p.helados; }), g = d.map(function (p) { return p.golpes; }), t = d.map(function (p) { return p.temp; });
      var r = IA.pearson(h, g), rp = IA.correlacionParcial(h, g, t);
      q(el, ".salida").innerHTML = "Correlación entre helados y golpes de calor: <b>r = " + f(r, 2) + "</b> (muy alta)." + (ver ? "<br>Los colores muestran la temperatura (azul = fresco, rojo = calor). Cuando se descuenta el efecto de la temperatura, la correlación baja a <b>r = " + f(rp, 2) + "</b>. La temperatura causa las dos cosas: es la <b>variable escondida</b>." : " Pulsa el botón para ver qué hay detrás.");
    }
    q(el, "#tmp").onclick = function () { ver = !ver; this.textContent = ver ? "Ocultar la temperatura" : "Mostrar la temperatura"; dib(); };
    alTema(dib); dib();
  } };

  // L4 Descenso del gradiente
  IA.funciones = {
    simple: { t: "Colina simple: (x − 3)²/2 + 1", f: function (x) { return (x - 3) * (x - 3) / 2 + 1; }, a: -2, b: 8 },
    valles: { t: "Dos valles: x⁴/20 − x² + x/2 + 6", f: function (x) { return x * x * x * x / 20 - x * x + x / 2 + 6; }, a: -4.5, b: 4.5 }
  };
  IA.gradiente = function (fn, x) { var h = 1e-4; return (fn(x + h) - fn(x - h)) / (2 * h); };
  IA.descenso = function (fn, x0, tasa, pasos) { var x = x0, r = [x]; for (var i = 0; i < pasos; i++) { x = x - tasa * IA.gradiente(fn, x); r.push(x); if (!isFinite(x) || Math.abs(x) > 1e6) break; } return r; };
  LABS.L4 = { montar: function (el) {
    el.innerHTML = '<p>La curva es el <b>error</b> del modelo según el valor de un parámetro <i>x</i>. El modelo empieza en un punto y baja en la dirección de la pendiente: <b>x nuevo = x − tasa × pendiente</b>.</p><div class="controles"><label>Función<select id="fn"><option value="simple">' + IA.funciones.simple.t + '</option><option value="valles">' + IA.funciones.valles.t + "</option></select></label>" + rango("ta", "Tasa de aprendizaje", 0.02, 2.2, 0.02, 0.3) + rango("x0", "Punto de inicio", -4, 7.5, 0.1, -1.5) + '</div><div class="botones"><button class="btn" id="paso">Dar un paso</button><button class="btn sec" id="diez">10 pasos</button><button class="btn sec" id="rei">Reiniciar</button></div><div class="cv"></div><div class="salida mono" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 300, "Curva de error y pasos del descenso"), camino = [];
    function F() { return IA.funciones[q(el, "#fn").value]; }
    function rei() { var Fn = F(); var x0 = Math.max(Fn.a, Math.min(Fn.b, +q(el, "#x0").value)); camino = [x0]; dib(); }
    function paso(n) { var Fn = F(), ta = +q(el, "#ta").value; for (var i = 0; i < n; i++) { var x = camino[camino.length - 1]; var nx = x - ta * IA.gradiente(Fn.f, x); if (!isFinite(nx) || Math.abs(nx) > 1e4) break; camino.push(nx); } dib(); }
    function dib() {
      ["ta", "x0"].forEach(function (k) { q(el, "#" + k + "-v").textContent = q(el, "#" + k).value; });
      var Fn = F(), ymin = Infinity, ymax = -Infinity; for (var x = Fn.a; x <= Fn.b; x += 0.05) { var y = Fn.f(x); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); }
      var E = ejes(L, Fn.a, Fn.b, Math.floor(ymin) - 0.5, Math.min(ymax, ymin + 14), "parámetro x", "error"), c = L.ctx;
      c.save(); c.beginPath(); c.rect(34, 0, L.w, L.h - 28); c.clip();
      c.strokeStyle = css("--ink"); c.lineWidth = 2; c.beginPath(); for (var x2 = Fn.a; x2 <= Fn.b; x2 += 0.03) { var p = [E.px(x2), E.py(Fn.f(x2))]; if (x2 === Fn.a) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); } c.stroke();
      c.strokeStyle = css("--c2"); c.lineWidth = 1.5; c.beginPath(); camino.forEach(function (x3, i) { var p = [E.px(x3), E.py(Fn.f(x3))]; if (!i) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); }); c.stroke();
      camino.forEach(function (x3, i) { punto(c, E.px(x3), E.py(Fn.f(x3)), i === camino.length - 1 ? 7 : 3.5, i === camino.length - 1 ? css("--accent") : css("--c2")); });
      c.restore();
      var xu = camino[camino.length - 1], g = IA.gradiente(Fn.f, xu), ta = +q(el, "#ta").value;
      var msg = "Paso " + (camino.length - 1) + ": x = " + f(xu, 3) + " · error = " + f(Fn.f(xu), 3) + " · pendiente = " + f(g, 3);
      if (camino.length > 3) { var d1 = Math.abs(camino[camino.length - 1] - camino[camino.length - 2]), d0 = Math.abs(camino[camino.length - 2] - camino[camino.length - 3]); if (d1 > d0 * 1.05 && d1 > 0.5) msg += "\n⚠ Los pasos crecen: la tasa es demasiado grande y el modelo «rebota» o se aleja."; else if (Math.abs(g) < 0.01) msg += "\n✓ La pendiente es casi 0: llegó al fondo de un valle." + (q(el, "#fn").value === "valles" && xu > 0 ? " ¿Es el más profundo? Prueba empezar en otro punto." : ""); }
      if (ta < 0.06 && camino.length > 8) msg += "\nCon una tasa tan pequeña avanza muy lento.";
      q(el, ".salida").textContent = msg;
    }
    q(el, "#paso").onclick = function () { paso(1); }; q(el, "#diez").onclick = function () { paso(10); }; q(el, "#rei").onclick = rei;
    q(el, "#fn").onchange = rei; q(el, "#x0").oninput = rei; q(el, "#ta").oninput = function () { q(el, "#ta-v").textContent = this.value; };
    alTema(dib); rei();
  } };

  // L5 Sobreajuste
  IA.datosCurva = function (seed, n) { var r = rnd(seed), d = []; for (var i = 0; i < n; i++) { var x = -1 + 2 * r(); d.push([x, Math.sin(2.6 * x) + gauss(r) * 0.22]); } return d; };
  LABS.L5 = { montar: function (el) {
    var ent = IA.datosCurva(5, 10), pru = IA.datosCurva(55, 30);
    el.innerHTML = '<p>Diez puntos de entrenamiento (morados) con ruido. El modelo es una curva de grado <i>g</i>: más grado = más flexible. Los puntos de prueba (huecos) no se usan para entrenar.</p><div class="controles">' + rango("g", "Grado de la curva", 1, 9, 1, 1) + '<label><span>Ver puntos de prueba</span><input type="checkbox" id="vp" checked></label></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 300, "Curva ajustada a los puntos");
    function dib() {
      var g = +q(el, "#g").value; q(el, "#g-v").textContent = g;
      var c0 = IA.ajustePolinomio(ent, g), fn = function (x) { return IA.evalPol(c0, x); };
      var E = ejes(L, -1, 1, -2, 2, "x", "y"), c = L.ctx;
      c.save(); c.beginPath(); c.rect(34, 0, L.w, L.h - 28); c.clip();
      c.strokeStyle = css("--c2"); c.lineWidth = 2.5; c.beginPath(); for (var x = -1; x <= 1.001; x += 0.01) { var y = Math.max(-3, Math.min(3, fn(x))); if (x === -1) c.moveTo(E.px(x), E.py(y)); else c.lineTo(E.px(x), E.py(y)); } c.stroke(); c.restore();
      if (q(el, "#vp").checked) pru.forEach(function (p) { c.beginPath(); c.arc(E.px(p[0]), E.py(p[1]), 4, 0, 7); c.strokeStyle = css("--muted"); c.lineWidth = 1.5; c.stroke(); });
      ent.forEach(function (p) { punto(c, E.px(p[0]), E.py(p[1]), 5.5, css("--accent")); });
      var me = IA.mse(ent, fn), mp = IA.mse(pru, fn);
      q(el, ".salida").innerHTML = "Error en entrenamiento: <b>" + f(me, 3) + "</b> · Error en prueba: <b>" + f(mp, 3) + "</b><br>" + (g <= 1 ? "Subajuste: una recta es demasiado simple para esta forma." : mp > me * 3 && g >= 6 ? "<b>Sobreajuste:</b> la curva pasa casi por todos los puntos de entrenamiento, pero falla con datos nuevos. Memorizó el ruido." : "Buen equilibrio: el error de prueba es bajo y parecido al de entrenamiento.");
    }
    el.addEventListener("input", dib); alTema(dib); dib();
  } };

  // L6 Matriz de confusión
  IA.datosSpam = function () { var r = rnd(21), d = []; for (var i = 0; i < 60; i++) { var y = r() < 0.3; var s = y ? 0.62 + gauss(r) * 0.17 : 0.32 + gauss(r) * 0.17; d.push({ s: Math.max(0, Math.min(1, s)), y: y }); } return d; };
  LABS.L6 = { montar: function (el) {
    var d = IA.datosSpam();
    el.innerHTML = '<p>Un filtro de spam da a cada uno de 60 correos una <b>puntuación</b> de 0 a 1. Tú eliges el <b>umbral</b>: por encima, va a la carpeta de spam.</p><div class="controles">' + rango("u", "Umbral", 0.05, 0.95, 0.01, 0.5) + '</div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 150, "Correos ordenados por puntuación");
    function dib() {
      var u = +q(el, "#u").value; q(el, "#u-v").textContent = u;
      var c = L.ctx; c.clearRect(0, 0, L.w, L.h); var W = L.w - 20;
      d.forEach(function (x, i) { var px = 10 + x.s * W, py = 30 + (i % 6) * 17; c.fillStyle = x.y ? css("--c4") : css("--c3"); c.fillRect(px - 5, py - 5, 10, 10); });
      c.strokeStyle = css("--ink"); c.lineWidth = 2; c.beginPath(); c.moveTo(10 + u * W, 10); c.lineTo(10 + u * W, 140); c.stroke();
      c.fillStyle = css("--muted"); c.font = "12px system-ui"; c.fillText("← bandeja de entrada", 12, 18); c.textAlign = "right"; c.fillText("carpeta de spam →", L.w - 12, 18); c.textAlign = "left";
      var m = IA.confusion(d, u), M = window.CALC.metricas(m.vp, m.fp, m.fn, m.vn), p = function (x) { return isFinite(x) ? Math.round(x * 100) + " %" : "—"; };
      q(el, ".salida").innerHTML = '<div class="tabla"><table><thead><tr><th></th><th>Es spam</th><th>No es spam</th></tr></thead><tbody><tr><th>Marcado como spam</th><td>VP = ' + m.vp + "</td><td>FP = " + m.fp + "</td></tr><tr><th>Dejado pasar</th><td>FN = " + m.fn + "</td><td>VN = " + m.vn + "</td></tr></tbody></table></div>Exactitud " + p(M.exactitud) + " · Precisión <b>" + p(M.precision) + "</b> · Exhaustividad <b>" + p(M.exhaustividad) + '</b><br><span class="nota">Rosa = spam real; verde = correo bueno. Umbral alto: casi no pierdes correos buenos, pero se cuela spam. Umbral bajo: atrapas todo el spam, pero también correos buenos.</span>';
    }
    el.addEventListener("input", dib); alTema(dib); dib();
  } };

  // L7 Regresión lineal
  LABS.L7 = { montar: function (el) {
    var pts = [[18, 32], [21, 41], [24, 50], [26, 58], [29, 61], [31, 72], [33, 80], [23, 44], [27, 55], [35, 83]];
    el.innerHTML = '<p>Temperatura del día (°C) contra refrescos vendidos en el abarrotes. <b>Toca la gráfica para agregar puntos.</b> La recta se recalcula con mínimos cuadrados.</p><div class="cv"></div><div class="controles"><label>Predecir para una temperatura de (°C)<input type="text" id="t" value="30"></label></div><div class="botones"><button class="btn sec" id="lim">Borrar puntos</button><button class="btn sec" id="atip">Agregar un dato atípico</button></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 300, "Temperatura contra refrescos vendidos"), E;
    function dib() {
      E = ejes(L, 10, 40, 0, 110, "temperatura °C", "refrescos"); var c = L.ctx;
      pts.forEach(function (p) { punto(c, E.px(p[0]), E.py(p[1]), 5, css("--accent")); });
      var t = parseFloat(String(q(el, "#t").value).replace(",", "."));
      if (pts.length >= 2) { var r = IA.regresionLineal(pts); c.strokeStyle = css("--c2"); c.lineWidth = 2.5; c.beginPath(); c.moveTo(E.px(10), E.py(r.m * 10 + r.b)); c.lineTo(E.px(40), E.py(r.m * 40 + r.b)); c.stroke();
        var pr = r.m * t + r.b; if (isFinite(pr)) punto(c, E.px(t), E.py(pr), 7, css("--c2"), css("--ink"));
        q(el, ".salida").innerHTML = "Recta: <b>refrescos ≈ " + f(r.m, 2) + " × temperatura " + (r.b < 0 ? "− " + f(-r.b, 1) : "+ " + f(r.b, 1)) + "</b><br>Para " + f(t, 1) + " °C el modelo predice <b>" + f(pr, 0) + " refrescos</b>. Cada grado más suma unos " + f(r.m, 1) + " refrescos. " + (t > 40 || t < 10 ? "⚠ Estás pidiendo una predicción fuera del rango de los datos: es poco confiable." : "");
      } else q(el, ".salida").textContent = "Agrega al menos dos puntos.";
    }
    L.cv.addEventListener("pointerdown", function (e) { var p = L.punto(e); pts.push([Math.round(E.ix(p[0]) * 10) / 10, Math.round(E.iy(p[1]))]); dib(); });
    q(el, "#t").oninput = dib; q(el, "#lim").onclick = function () { pts = []; dib(); }; q(el, "#atip").onclick = function () { pts.push([20, 105]); dib(); };
    alTema(dib); dib();
  } };

  // L8 k vecinos
  IA.datosDosClases = function (seed) { var r = rnd(seed), d = []; for (var i = 0; i < 46; i++) { var a = r() < 0.5; d.push({ x: [a ? 3 + gauss(r) * 1.3 : 6.5 + gauss(r) * 1.3, a ? 6.5 + gauss(r) * 1.3 : 3.5 + gauss(r) * 1.3], y: a ? "A" : "B" }); } return d; };
  LABS.L8 = { montar: function (el) {
    var d = IA.datosDosClases(3), qp = [5, 5];
    el.innerHTML = '<p>Clientes que <b>volvieron</b> (A, morado) o <b>no volvieron</b> (B, naranja), según dos características. <b>Toca la gráfica</b> para poner un cliente nuevo: sus <i>k</i> vecinos más cercanos votan.</p><div class="controles">' + rango("k", "k (número de vecinos)", 1, 15, 2, 3) + '<label><span>Pintar el mapa completo</span><input type="checkbox" id="mapa"></label></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 320, "Puntos de dos clases y punto nuevo"), E;
    function dib() {
      var k = +q(el, "#k").value; q(el, "#k-v").textContent = k;
      E = ejes(L, 0, 10, 0, 10, "visitas al mes", "compra promedio"); var c = L.ctx;
      if (q(el, "#mapa").checked) for (var gx = 0; gx < 40; gx++) for (var gy = 0; gy < 40; gy++) { var x = gx / 4 + 0.125, y = gy / 4 + 0.125; c.fillStyle = IA.knn(d, [x, y], k).clase === "A" ? "rgba(91,63,214,.13)" : "rgba(224,104,43,.13)"; c.fillRect(E.px(x - 0.125), E.py(y + 0.125), E.px(0.25) - E.px(0) , E.py(0) - E.py(0.25)); }
      var r = IA.knn(d, qp, k), rad = r.vecinos[r.vecinos.length - 1].r;
      c.beginPath(); c.ellipse(E.px(qp[0]), E.py(qp[1]), E.px(rad) - E.px(0), E.py(0) - E.py(rad), 0, 0, 7); c.strokeStyle = css("--muted"); c.setLineDash([4, 4]); c.stroke(); c.setLineDash([]);
      d.forEach(function (p) { punto(c, E.px(p.x[0]), E.py(p.x[1]), 5, p.y === "A" ? css("--c1") : css("--c2")); });
      r.vecinos.forEach(function (v) { c.beginPath(); c.arc(E.px(v.d.x[0]), E.py(v.d.x[1]), 8, 0, 7); c.strokeStyle = css("--ink"); c.lineWidth = 1.5; c.stroke(); });
      punto(c, E.px(qp[0]), E.py(qp[1]), 8, r.clase === "A" ? css("--c1") : css("--c2"), css("--ink"));
      q(el, ".salida").innerHTML = "Votos: A = " + (r.votos.A || 0) + ", B = " + (r.votos.B || 0) + " → el cliente nuevo se clasifica como <b>" + (r.clase === "A" ? "A (volverá)" : "B (no volverá)") + "</b>. " + (k === 1 ? "Con k = 1 basta un vecino raro para cambiar la decisión." : "Usa números impares para evitar empates.");
    }
    L.cv.addEventListener("pointerdown", function (e) { var p = L.punto(e); qp = [Math.max(0, Math.min(10, E.ix(p[0]))), Math.max(0, Math.min(10, E.iy(p[1])))]; dib(); });
    el.addEventListener("input", dib); alTema(dib); dib();
  } };

  // L9 Árbol de decisión
  IA.datosFiado = function (seed, n) { var r = rnd(seed), d = []; for (var i = 0; i < n; i++) { var meses = Math.round(r() * 36), tard = Math.round(r() * 8); var p = 0.15 + meses / 60 - tard / 10; d.push({ x: [meses, tard], y: r() < Math.max(0.05, Math.min(0.95, p + 0.3)) ? "paga" : "no paga" }); } return d; };
  LABS.L9 = { montar: function (el) {
    var ent = IA.datosFiado(8, 80), pru = IA.datosFiado(80, 80), nombres = ["meses como cliente", "pagos tardíos"];
    el.innerHTML = '<p>Historial de 80 clientes con fiado: cuántos <b>meses</b> llevan comprando y cuántos <b>pagos tardíos</b> tuvieron. El árbol aprende preguntas que separan a quienes pagan de quienes no.</p><div class="controles">' + rango("p", "Profundidad máxima del árbol", 1, 6, 1, 2) + '</div><div class="cv"></div><div class="salida mono" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 300, "Regiones del árbol de decisión");
    function texto(n, s) { if (n.hoja) return s + "→ " + n.clase.toUpperCase() + " (" + n.n + " clientes)\n"; return s + "¿" + nombres[n.f] + " ≤ " + f(n.u, 1) + "?\n" + texto(n.si, s + "  sí: ") + texto(n.no, s + "  no: "); }
    function dib() {
      var p = +q(el, "#p").value; q(el, "#p-v").textContent = p;
      var A = IA.arbol(ent, p), E = ejes(L, 0, 36, 0, 8, "meses como cliente", "pagos tardíos"), c = L.ctx;
      for (var gx = 0; gx < 72; gx++) for (var gy = 0; gy < 32; gy++) { var x = gx / 2, y = gy / 4; c.fillStyle = IA.predArbol(A, [x + 0.25, y + 0.125]) === "paga" ? "rgba(15,143,127,.16)" : "rgba(192,51,122,.16)"; c.fillRect(E.px(x), E.py(y + 0.25), E.px(0.5) - E.px(0) , E.py(0) - E.py(0.25)); }
      ent.forEach(function (d) { punto(c, E.px(d.x[0] + (d.x[1] % 2) * 0.2), E.py(d.x[1]), 4.5, d.y === "paga" ? css("--c3") : css("--c4")); });
      var ae = IA.precisionModelo(ent, function (x) { return IA.predArbol(A, x); }), ap = IA.precisionModelo(pru, function (x) { return IA.predArbol(A, x); });
      q(el, ".salida").textContent = texto(A, "") + "\nAcierto en entrenamiento: " + Math.round(ae * 100) + " % · en clientes nuevos: " + Math.round(ap * 100) + " %" + (p >= 5 && ae - ap > 0.1 ? "\n⚠ Muy profundo: aprende casos sueltos (sobreajuste)." : "");
    }
    el.addEventListener("input", dib); alTema(dib); dib();
  } };

  // L10 k-medias
  IA.datosClientes = function () { var r = rnd(4), d = [], g = [[4, 300], [20, 80], [12, 170]]; for (var i = 0; i < 60; i++) { var c = g[i % 3]; d.push([Math.max(1, c[0] + gauss(r) * 2.2), Math.max(20, c[1] + gauss(r) * 30)]); } return d; };
  LABS.L10 = { montar: function (el) {
    var pts = IA.datosClientes(), cen = [], asig = null, it = 0, ultimaIn = null;
    el.innerHTML = '<p>60 clientes del abarrotes según <b>visitas al mes</b> y <b>gasto por visita</b>. Nadie dice a qué grupo pertenece cada uno: k-medias encuentra los grupos solo.</p><div class="controles">' + rango("k", "Número de grupos (k)", 2, 5, 1, 3) + '</div><div class="botones"><button class="btn" id="paso">Un paso</button><button class="btn sec" id="ini">Nuevos centros al azar</button></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = lienzo(q(el, ".cv"), 520, 300, "Clientes agrupados"), cols = ["--c1", "--c2", "--c3", "--c4", "--c5"], semilla = 1;
    function ini() { var r = rnd(semilla++ * 31), k = +q(el, "#k").value; cen = []; for (var i = 0; i < k; i++) { var p = pts[Math.floor(r() * pts.length)]; cen.push([p[0] + 0.01 * i, p[1]]); } asig = null; it = 0; ultimaIn = null; dib(); }
    function paso() { var r = IA.kmediasPaso(pts, cen); asig = r.asig; cen = r.cen; it++; ultimaIn = r.inercia; dib(); }
    function dib() {
      q(el, "#k-v").textContent = q(el, "#k").value;
      var E = ejes(L, 0, 28, 0, 420, "visitas al mes", "gasto por visita ($)"), c = L.ctx;
      pts.forEach(function (p, i) { punto(c, E.px(p[0]), E.py(p[1]), 4.5, asig ? css(cols[asig[i]]) : css("--muted")); });
      cen.forEach(function (p, i) { c.fillStyle = css(cols[i]); c.strokeStyle = css("--ink"); c.lineWidth = 2; c.beginPath(); c.rect(E.px(p[0]) - 7, E.py(p[1]) - 7, 14, 14); c.fill(); c.stroke(); });
      var t = "Iteración " + it + (ultimaIn !== null ? " · suma de distancias² (inercia): " + f(ultimaIn, 0) : "") + ". Cada paso: 1) cada cliente se une al centro más cercano; 2) cada centro se mueve al promedio de su grupo.";
      if (asig) t += "<br>" + cen.map(function (p, i) { var n = asig.filter(function (a) { return a === i; }).length; return '<span style="color:' + css(cols[i]) + '">■</span> grupo ' + (i + 1) + ": " + n + " clientes, ~" + f(p[0], 0) + " visitas, $" + f(p[1], 0); }).join(" · ");
      q(el, ".salida").innerHTML = t;
    }
    q(el, "#paso").onclick = paso; q(el, "#ini").onclick = ini; q(el, "#k").oninput = ini;
    alTema(dib); ini();
  } };
})();
