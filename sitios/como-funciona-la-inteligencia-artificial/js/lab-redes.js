// Laboratorios L11–L14: perceptrón, patio de redes neuronales, filtros de convolución y reconocedor de dígitos.
(function () {
  "use strict";
  var LABS = window.LABS, IA = window.IA, U = window.LABUTIL;
  var f = U.f, css = U.css, q = U.q, rango = U.rango;

  // ---------- Modelos puros ----------
  IA.tablas = { AND: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]], OR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]], XOR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]] };
  IA.perceptron = function () { return { w: [0, 0], b: 0 }; };
  IA.predPerceptron = function (p, x) { return p.w[0] * x[0] + p.w[1] * x[1] + p.b >= 0 ? 1 : 0; };
  IA.pasoPerceptron = function (p, x, y, tasa) { var e = y - IA.predPerceptron(p, x); p.w[0] += tasa * e * x[0]; p.w[1] += tasa * e * x[1]; p.b += tasa * e; return e; };
  IA.epocaPerceptron = function (p, tabla, tasa) { var err = 0; tabla.forEach(function (r) { if (IA.pasoPerceptron(p, [r[0], r[1]], r[2], tasa)) err++; }); return err; };

  // Red de dos capas: 2 entradas → H neuronas tanh → 1 salida sigmoide.
  IA.crearRed = function (H, seed) { var r = IA.rnd(seed || 1), g = function () { return (r() * 2 - 1) * 1.2; }; var w1 = [], b1 = [], w2 = []; for (var i = 0; i < H; i++) { w1.push([g(), g()]); b1.push(g() * 0.5); w2.push(g()); } return { H: H, w1: w1, b1: b1, w2: w2, b2: 0 }; };
  function sig(z) { return 1 / (1 + Math.exp(-z)); }
  IA.adelante = function (red, x) { var h = []; for (var i = 0; i < red.H; i++) h.push(Math.tanh(red.w1[i][0] * x[0] + red.w1[i][1] * x[1] + red.b1[i])); var z = red.b2; for (var j = 0; j < red.H; j++) z += red.w2[j] * h[j]; return { h: h, y: sig(z) }; };
  IA.entrenarRed = function (red, datos, tasa, iter) {
    var perdida = 0;
    for (var it = 0; it < iter; it++) {
      var gw1 = red.w1.map(function () { return [0, 0]; }), gb1 = red.b1.map(function () { return 0; }), gw2 = red.w2.map(function () { return 0; }), gb2 = 0; perdida = 0;
      datos.forEach(function (d) {
        var a = IA.adelante(red, d.x), y = d.y, p = Math.min(1 - 1e-7, Math.max(1e-7, a.y));
        perdida += -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
        var dz = a.y - y; gb2 += dz; // retropropagación: el error de la salida se reparte hacia atrás
        for (var i = 0; i < red.H; i++) { gw2[i] += dz * a.h[i]; var dh = dz * red.w2[i] * (1 - a.h[i] * a.h[i]); gw1[i][0] += dh * d.x[0]; gw1[i][1] += dh * d.x[1]; gb1[i] += dh; }
      });
      var n = datos.length;
      for (var i2 = 0; i2 < red.H; i2++) { red.w2[i2] -= tasa * gw2[i2] / n; red.w1[i2][0] -= tasa * gw1[i2][0] / n; red.w1[i2][1] -= tasa * gw1[i2][1] / n; red.b1[i2] -= tasa * gb1[i2] / n; }
      red.b2 -= tasa * gb2 / n; perdida /= n;
    }
    return perdida;
  };
  IA.datosRed = function (tipo, seed) {
    var r = IA.rnd(seed || 9), d = [];
    for (var i = 0; i < 160; i++) {
      var x = r() * 2 - 1, y = r() * 2 - 1, c;
      if (tipo === "circulo") c = x * x + y * y < 0.42 ? 1 : 0;
      else if (tipo === "xor") c = (x > 0) !== (y > 0) ? 1 : 0;
      else if (tipo === "espiral") { var a = Math.atan2(y, x), rr = Math.sqrt(x * x + y * y); c = Math.sin(3 * rr * Math.PI + a) > 0 ? 1 : 0; }
      else c = x + y * 0.6 > 0.1 ? 1 : 0;
      d.push({ x: [x, y], y: c });
    }
    return d;
  };
  IA.convolucion = function (img, W, H, k) {
    var out = new Array(W * H);
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var s = 0; for (var j = -1; j <= 1; j++) for (var i = -1; i <= 1; i++) { var xx = Math.min(W - 1, Math.max(0, x + i)), yy = Math.min(H - 1, Math.max(0, y + j)); s += img[yy * W + xx] * k[(j + 1) * 3 + (i + 1)]; } out[y * W + x] = s; }
    return out;
  };
  IA.filtros = {
    bordesV: { t: "Bordes verticales", k: [-1, 0, 1, -2, 0, 2, -1, 0, 1] },
    bordesH: { t: "Bordes horizontales", k: [-1, -2, -1, 0, 0, 0, 1, 2, 1] },
    contorno: { t: "Contorno (todos los bordes)", k: [-1, -1, -1, -1, 8, -1, -1, -1, -1] },
    desenfoque: { t: "Desenfoque", k: [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9] },
    nitidez: { t: "Nitidez", k: [0, -1, 0, -1, 5, -1, 0, -1, 0] }
  };
  // Clasificador lineal con softmax (regresión logística multiclase), entrenado con descenso del gradiente estocástico.
  IA.softmax = function (z) { var m = Math.max.apply(null, z), e = z.map(function (v) { return Math.exp(v - m); }), s = e.reduce(function (a, b) { return a + b; }, 0); return e.map(function (v) { return v / s; }); };
  IA.crearSoftmax = function (nEnt, nCl) { var W = []; for (var c = 0; c < nCl; c++) { W.push(new Array(nEnt + 1).fill(0)); } return { W: W, n: nEnt, k: nCl }; };
  IA.probSoftmax = function (m, x) { return IA.softmax(m.W.map(function (w) { var s = w[m.n]; for (var i = 0; i < m.n; i++) s += w[i] * x[i]; return s; })); };
  IA.entrenarSoftmax = function (m, X, Y, epocas, tasa, seed) {
    var r = IA.rnd(seed || 3), idx = X.map(function (_, i) { return i; });
    for (var e = 0; e < epocas; e++) {
      for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      idx.forEach(function (n) { var p = IA.probSoftmax(m, X[n]); for (var c = 0; c < m.k; c++) { var g = p[c] - (Y[n] === c ? 1 : 0); if (!g) continue; var w = m.W[c]; for (var k = 0; k < m.n; k++) if (X[n][k]) w[k] -= tasa * g * X[n][k]; w[m.n] -= tasa * g; } });
    }
    return m;
  };

  // ---------- L11 Perceptrón ----------
  LABS.L11 = { montar: function (el) {
    var p = IA.perceptron(), i = 0, ep = 0;
    el.innerHTML = '<p>Una neurona con dos entradas (0 o 1), dos <b>pesos</b> y un <b>sesgo</b>. Si w₁·x₁ + w₂·x₂ + b ≥ 0 responde 1. Cuando se equivoca, ajusta: <b>w ← w + tasa × error × x</b>.</p><div class="controles"><label>Tabla que debe aprender<select id="tb"><option>AND</option><option>OR</option><option>XOR</option></select></label>' + rango("ta", "Tasa", 0.1, 1, 0.1, 0.5) + '</div><div class="botones"><button class="btn" id="un">Un ejemplo</button><button class="btn sec" id="ep">Una época (4 ejemplos)</button><button class="btn sec" id="rei">Reiniciar</button></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = U.lienzo(q(el, ".cv"), 520, 260, "Puntos de la tabla y línea de decisión del perceptrón");
    function tabla() { return IA.tablas[q(el, "#tb").value]; }
    function dib(msg) {
      q(el, "#ta-v").textContent = q(el, "#ta").value;
      var E = U.ejes(L, -0.5, 1.5, -0.5, 1.5, "x₁", "x₂"), c = L.ctx;
      for (var gx = 0; gx < 40; gx++) for (var gy = 0; gy < 40; gy++) { var x = -0.5 + gx / 20, y = -0.5 + gy / 20; c.fillStyle = IA.predPerceptron(p, [x, y]) ? "rgba(91,63,214,.12)" : "rgba(224,104,43,.08)"; c.fillRect(E.px(x), E.py(y + 0.05), E.px(0.05) - E.px(0) + 1, E.py(0) - E.py(0.05) + 1); }
      tabla().forEach(function (r) { U.punto(c, E.px(r[0]), E.py(r[1]), 10, r[2] ? css("--c1") : css("--c2"), IA.predPerceptron(p, [r[0], r[1]]) === r[2] ? css("--ok") : css("--no")); });
      var filas = tabla().map(function (r) { var pr = IA.predPerceptron(p, [r[0], r[1]]); return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + pr + "</td><td>" + (pr === r[2] ? "✓" : "✗") + "</td></tr>"; }).join("");
      var bien = tabla().every(function (r) { return IA.predPerceptron(p, [r[0], r[1]]) === r[2]; });
      q(el, ".salida").innerHTML = (msg ? msg + "<br>" : "") + "w₁ = " + f(p.w[0]) + " · w₂ = " + f(p.w[1]) + " · b = " + f(p.b) + " · épocas: " + ep + '<div class="tabla"><table><thead><tr><th>x₁</th><th>x₂</th><th>Correcto</th><th>Neurona</th><th></th></tr></thead><tbody>' + filas + "</tbody></table></div>" + (bien ? "<b>✓ Aprendió la tabla.</b>" : ep >= 12 && q(el, "#tb").value === "XOR" ? "<b>No lo logra:</b> XOR no se puede separar con una sola línea recta. Hacen falta dos capas de neuronas (lección 6.5)." : "");
    }
    q(el, "#un").onclick = function () { var r = tabla()[i % 4]; var e = IA.pasoPerceptron(p, [r[0], r[1]], r[2], +q(el, "#ta").value); i++; if (i % 4 === 0) ep++; dib("Ejemplo (" + r[0] + ", " + r[1] + ") → " + (e ? "error " + e + ", ajusta pesos" : "acertó, no cambia nada")); };
    q(el, "#ep").onclick = function () { var e = IA.epocaPerceptron(p, tabla(), +q(el, "#ta").value); ep++; dib("Época con " + e + " errores."); };
    function rei() { p = IA.perceptron(); i = 0; ep = 0; dib(); }
    q(el, "#rei").onclick = rei; q(el, "#tb").onchange = rei; q(el, "#ta").oninput = function () { dib(); };
    U.alTema(dib); dib();
  } };

  // ---------- L12 Patio de redes ----------
  LABS.L12 = { montar: function (el) {
    var red, datos, corriendo = false, iter = 0, perd = 0;
    el.innerHTML = '<p>Una red con una capa oculta aprende a separar puntos morados (1) y naranjas (0). El fondo muestra lo que la red cree en cada lugar. Pulsa «Entrenar» y observa.</p><div class="controles"><label>Datos<select id="ds"><option value="lineal">Separables con una recta</option><option value="circulo" selected>Círculo</option><option value="xor">XOR (cuadrantes)</option><option value="espiral">Espiral (difícil)</option></select></label>' + rango("h", "Neuronas ocultas", 1, 10, 1, 4) + rango("ta", "Tasa de aprendizaje", 0.05, 3, 0.05, 0.5) + '</div><div class="botones"><button class="btn" id="go">Entrenar</button><button class="btn sec" id="rei">Reiniciar pesos</button></div><div class="cv"></div><div class="salida" aria-live="polite"></div>';
    var L = U.lienzo(q(el, ".cv"), 420, 420, "Mapa de decisión de la red neuronal");
    function rei() { red = IA.crearRed(+q(el, "#h").value, Math.floor(Math.random() * 1e6)); datos = IA.datosRed(q(el, "#ds").value, 9); iter = 0; perd = IA.entrenarRed(red, datos, 0, 1); dib(); }
    function dib() {
      ["h", "ta"].forEach(function (k) { q(el, "#" + k + "-v").textContent = q(el, "#" + k).value; });
      var c = L.ctx, N = 42, s = L.w / N;
      for (var gx = 0; gx < N; gx++) for (var gy = 0; gy < N; gy++) { var x = -1 + (gx + 0.5) * 2 / N, y = 1 - (gy + 0.5) * 2 / N, v = IA.adelante(red, [x, y]).y; c.fillStyle = "rgba(" + Math.round(224 - 133 * v) + "," + Math.round(104 - 41 * v) + "," + Math.round(43 + 171 * v) + ",.35)"; c.fillRect(gx * s, gy * s, s + 1, s + 1); }
      datos.forEach(function (d) { U.punto(c, (d.x[0] + 1) / 2 * L.w, (1 - d.x[1]) / 2 * L.h, 4, d.y ? css("--c1") : css("--c2"), css("--panel")); });
      var ok = datos.filter(function (d) { return (IA.adelante(red, d.x).y >= 0.5 ? 1 : 0) === d.y; }).length;
      q(el, ".salida").innerHTML = "Iteraciones: " + iter + " · pérdida: <b>" + f(perd, 3) + "</b> · aciertos: <b>" + Math.round(ok * 100 / datos.length) + " %</b> · parámetros de la red: " + (red.H * 4 + 1) + '<br><span class="nota">' + (red.H === 1 && q(el, "#ds").value !== "lineal" ? "Con 1 neurona oculta solo puede trazar una frontera casi recta." : "Cada neurona oculta aporta una «línea»; la salida las combina en formas curvas.") + "</span>";
    }
    function bucle() { if (!corriendo) return; perd = IA.entrenarRed(red, datos, +q(el, "#ta").value, 6); iter += 6; dib(); if (iter > 6000) { corriendo = false; q(el, "#go").textContent = "Entrenar"; return; } requestAnimationFrame(bucle); }
    q(el, "#go").onclick = function () { corriendo = !corriendo; this.textContent = corriendo ? "Pausar" : "Entrenar"; if (corriendo) bucle(); };
    q(el, "#rei").onclick = rei; q(el, "#ds").onchange = rei; q(el, "#h").oninput = rei; q(el, "#ta").oninput = dib;
    U.alTema(dib); rei();
  } };

  // ---------- L13 Convolución ----------
  LABS.L13 = { montar: function (el) {
    var N = 24, img = new Array(N * N).fill(0), pinta = false;
    el.innerHTML = '<p>Dibuja a la izquierda. Un <b>filtro</b> de 3×3 números recorre la imagen: en cada lugar multiplica y suma. Así detectan bordes y formas las primeras capas de una red convolucional.</p><div class="controles"><label>Filtro<select id="fi">' + Object.keys(IA.filtros).map(function (k) { return '<option value="' + k + '">' + IA.filtros[k].t + "</option>"; }).join("") + '</select></label></div><div class="botones"><button class="btn sec" id="cas">Dibujar una casa</button><button class="btn sec" id="lim">Limpiar</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem"><div><p class="nota">Entrada (tu dibujo)</p><div class="a"></div></div><div><p class="nota">Salida del filtro</p><div class="b"></div></div></div><div class="salida mono" aria-live="polite"></div>';
    var A = U.lienzo(q(el, ".a"), 240, 240, "Dibujo de entrada"), Bc = U.lienzo(q(el, ".b"), 240, 240, "Resultado del filtro");
    function pintarRej(Lz, v, abs) { var c = Lz.ctx, s = 240 / N; for (var i = 0; i < N * N; i++) { var x = v[i]; if (abs) x = Math.min(1, Math.abs(x) / 3); var g = Math.round(255 * Math.max(0, Math.min(1, x))); c.fillStyle = "rgb(" + g + "," + g + "," + g + ")"; c.fillRect((i % N) * s, Math.floor(i / N) * s, s, s); } }
    function dib() { var k = IA.filtros[q(el, "#fi").value].k; pintarRej(A, img, false); var out = IA.convolucion(img, N, N, k); pintarRej(Bc, out, q(el, "#fi").value !== "desenfoque"); q(el, ".salida").textContent = "Filtro:\n" + [0, 1, 2].map(function (r) { return k.slice(r * 3, r * 3 + 3).map(function (x) { return (x >= 0 ? " " : "") + f(x, 2); }).join("  "); }).join("\n") + "\nEn una red real los números del filtro no se escriben a mano: se aprenden con el entrenamiento."; }
    function tocar(e) { var p = A.punto(e), x = Math.floor(p[0] / 240 * N), y = Math.floor(p[1] / 240 * N); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (d) { var xx = x + d[0], yy = y + d[1]; if (xx < N && yy < N && xx >= 0 && yy >= 0) img[yy * N + xx] = 1; }); dib(); }
    A.cv.addEventListener("pointerdown", function (e) { pinta = true; tocar(e); }); A.cv.addEventListener("pointermove", function (e) { if (pinta) tocar(e); }); window.addEventListener("pointerup", function () { pinta = false; });
    q(el, "#lim").onclick = function () { img.fill(0); dib(); };
    q(el, "#cas").onclick = function () { img.fill(0); for (var y = 12; y < 21; y++) for (var x = 5; x < 19; x++) if (y === 12 || y === 20 || x === 5 || x === 18) img[y * N + x] = 1; for (var i = 0; i < 7; i++) { img[(11 - i) * N + 5 + i] = 1; img[(11 - i) * N + 18 - i] = 1; } for (var y2 = 15; y2 < 21; y2++) { img[y2 * N + 10] = 1; img[y2 * N + 13] = 1; } img[15 * N + 11] = img[15 * N + 12] = 1; dib(); };
    q(el, "#fi").onchange = dib; q(el, "#cas").onclick();
  } };

  // ---------- L14 Reconocedor de dígitos ----------
  var modeloDigitos = null;
  function aRejilla(srcCanvas) { // recorta la tinta, la centra y la reduce a 16×16
    var S = srcCanvas.width, c = srcCanvas.getContext("2d"), d = c.getImageData(0, 0, S, S).data, x0 = S, y0 = S, x1 = -1, y1 = -1;
    for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) { var i = (y * S + x) * 4; if (d[i] < 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    if (x1 < 0) return null;
    var w = x1 - x0 + 1, h = y1 - y0 + 1, lado = Math.max(w, h), esc = 12 / lado;
    var t = document.createElement("canvas"); t.width = t.height = 16; var tc = t.getContext("2d"); tc.fillStyle = "#fff"; tc.fillRect(0, 0, 16, 16); tc.imageSmoothingEnabled = true;
    tc.drawImage(srcCanvas, x0, y0, w, h, 8 - w * esc / 2, 8 - h * esc / 2, w * esc, h * esc);
    var td = tc.getImageData(0, 0, 16, 16).data, v = []; for (var k = 0; k < 256; k++) v.push(1 - td[k * 4] / 255);
    return v;
  }
  function entrenarDigitos() {
    var X = [], Y = [], fuentes = ["sans-serif", "serif", "monospace", "bold sans-serif", "bold serif", "italic serif", "cursive", "bold monospace"];
    var cv = document.createElement("canvas"); cv.width = cv.height = 64; var c = cv.getContext("2d");
    for (var dgt = 0; dgt < 10; dgt++) fuentes.forEach(function (fu, fi) { [0, 1, 2].forEach(function (var2) {
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 64); c.translate(32, 34); c.rotate((var2 - 1) * 0.12); c.fillStyle = "#000"; c.strokeStyle = "#000"; c.lineWidth = 2 + var2 * 2; c.textAlign = "center"; c.textBaseline = "middle";
      var partes = fu.split(" "), fam = partes.pop(), estilo = partes.join(" "); c.font = (estilo ? estilo + " " : "") + "46px " + fam; c.fillText(String(dgt), 0, 0); if (var2) c.strokeText(String(dgt), 0, 0);
      var v = aRejilla(cv); if (v) { X.push(v); Y.push(dgt); }
    }); });
    var m = IA.crearSoftmax(256, 10); IA.entrenarSoftmax(m, X, Y, 40, 0.15, 5); m.nEj = X.length; return m;
  }
  LABS.L14 = { montar: function (el) {
    el.innerHTML = '<p>Dibuja un dígito grande (0 a 9). Al abrir esta página, un <b>clasificador lineal con softmax</b> se entrenó en tu navegador con números escritos en varias tipografías. Es mucho más simple que una red convolucional real, por eso a veces se equivoca con letra a mano.</p><div class="cv" style="max-width:280px"></div><div class="botones"><button class="btn" id="rec">Reconocer</button><button class="btn sec" id="lim">Borrar</button></div><div class="salida" aria-live="polite"></div>';
    var L = U.lienzo(q(el, ".cv"), 200, 200, "Área para dibujar un dígito"), c = L.ctx, pinta = false, ult = null;
    var raw = document.createElement("canvas"); raw.width = raw.height = 200; var rc = raw.getContext("2d");
    function limpiar() { rc.fillStyle = "#fff"; rc.fillRect(0, 0, 200, 200); c.fillStyle = "#fff"; c.fillRect(0, 0, 200, 200); q(el, ".salida").textContent = "Dibuja un dígito y pulsa «Reconocer»."; }
    function trazo(p) { [c, rc].forEach(function (x) { x.strokeStyle = "#111"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.moveTo(ult[0], ult[1]); x.lineTo(p[0], p[1]); x.stroke(); }); ult = p; }
    L.cv.addEventListener("pointerdown", function (e) { pinta = true; ult = L.punto(e); trazo([ult[0] + 0.1, ult[1]]); });
    L.cv.addEventListener("pointermove", function (e) { if (pinta) trazo(L.punto(e)); });
    window.addEventListener("pointerup", function () { pinta = false; });
    q(el, "#lim").onclick = limpiar;
    q(el, "#rec").onclick = function () {
      if (!modeloDigitos) { q(el, ".salida").textContent = "Entrenando…"; modeloDigitos = entrenarDigitos(); }
      var v = aRejilla(raw); if (!v) { q(el, ".salida").textContent = "No veo ningún trazo."; return; }
      var p = IA.probSoftmax(modeloDigitos, v), orden = p.map(function (x, i) { return [i, x]; }).sort(function (a, b) { return b[1] - a[1]; });
      q(el, ".salida").innerHTML = "Creo que es un <b style=\"font-size:1.6rem\">" + orden[0][0] + "</b> (" + Math.round(orden[0][1] * 100) + " % de confianza).<br>" + orden.slice(0, 5).map(function (o) { return o[0] + ': <span class="barra" style="display:inline-block;width:120px;vertical-align:middle"><i style="width:' + Math.round(o[1] * 100) + '%"></i></span> ' + Math.round(o[1] * 100) + " %"; }).join("<br>") + '<br><span class="nota">Entrenado con ' + modeloDigitos.nEj + " ejemplos; la imagen se reduce a 16×16 = 256 números.</span>";
    };
    limpiar();
  } };
})();
