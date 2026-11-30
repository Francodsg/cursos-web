// Utilidades comunes de los simuladores y simuladores de información:
// S1 Interruptores binarios, S2 Texto a binario, S3 Mezclador RGB y píxeles, S18 Compresión RLE.
(function () {
  "use strict";
  var reducido = false; try { reducido = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var U = window.SIMU = {
    reducido: reducido, esc: esc,
    el: function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; },
    rango: function (cont, o) {
      var id = "r" + Math.random().toString(36).slice(2, 8), w = U.el("div", "ctrl");
      w.innerHTML = '<label for="' + id + '">' + o.et + ': <span class="val"></span></label><input id="' + id + '" type="range" min="' + o.min + '" max="' + o.max + '" step="' + (o.paso || 1) + '" value="' + o.val + '">';
      var inp = w.querySelector("input"), v = w.querySelector(".val");
      function act() { v.textContent = o.fmt ? o.fmt(+inp.value) : inp.value; }
      inp.addEventListener("input", function () { act(); if (o.cambio) o.cambio(+inp.value); }); act(); cont.appendChild(w);
      inp.poner = function (x) { inp.value = x; act(); };
      return inp;
    },
    chips: function (cont, et, ops, val, cambio) {
      var w = U.el("div", "ctrl"); w.innerHTML = '<p class="estado" style="margin:.2rem 0">' + et + '</p><div class="chip-grupo" role="group" aria-label="' + et + '">' + ops.map(function (o) { return '<button type="button" class="chip' + (o[0] === val ? " on" : "") + '" data-v="' + o[0] + '" aria-pressed="' + (o[0] === val) + '">' + o[1] + "</button>"; }).join("") + "</div>";
      w.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; w.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); }); cambio(b.getAttribute("data-v")); });
      cont.appendChild(w); return w;
    },
    boton: function (cont, txt, fn, cls) { var b = U.el("button", "btn" + (cls === undefined ? " sec" : cls ? " " + cls : ""), txt); b.type = "button"; b.addEventListener("click", fn); cont.appendChild(b); return b; },
    marco: function (cont, vb, etiqueta) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", vb); s.setAttribute("class", "sim-lienzo"); s.setAttribute("role", "img"); s.setAttribute("aria-label", etiqueta || "Simulador");
      cont.appendChild(s); var ctr = U.el("div", "sim-controles"); cont.appendChild(ctr); var lec = U.el("div", "sim-lectura"); lec.setAttribute("aria-live", "polite"); cont.appendChild(lec);
      return { svg: s, ctr: ctr, lec: lec };
    },
    bucle: function (el, fn) {
      var ant = null;
      function paso(t) { if (!document.body.contains(el)) return; var dt = ant === null ? 16 : Math.min(60, t - ant); ant = t; fn(dt / 1000, t / 1000); requestAnimationFrame(paso); }
      requestAnimationFrame(paso);
    },
    // Funciones puras usadas por los simuladores (se prueban en node)
    aBin: function (n, ancho) { var s = (n >>> 0).toString(2); while (s.length < (ancho || 8)) s = "0" + s; return s; },
    aHex: function (n, ancho) { var s = (n >>> 0).toString(16).toUpperCase(); while (s.length < (ancho || 2)) s = "0" + s; return s; },
    utf8: function (txt) { var out = []; for (var i = 0; i < txt.length; i++) { var c = txt.codePointAt(i); if (c > 0xffff) i++; if (c < 0x80) out.push([String.fromCodePoint(c), c, [c]]); else if (c < 0x800) out.push([String.fromCodePoint(c), c, [0xc0 | (c >> 6), 0x80 | (c & 63)]]); else if (c < 0x10000) out.push([String.fromCodePoint(c), c, [0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)]]); else out.push([String.fromCodePoint(c), c, [0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)]]); } return out; },
    rle: function (arr) { var r = []; for (var i = 0; i < arr.length; i++) { if (r.length && r[r.length - 1][1] === arr[i]) r[r.length - 1][0]++; else r.push([1, arr[i]]); } return r; }
  };
  var SIMS = window.SIMS = window.SIMS || {};

  // ---------- S1 Interruptores binarios ----------
  SIMS.S1 = function (cont) {
    var bits = [0, 1, 0, 0, 0, 0, 0, 1], reto = null;
    var w = U.el("div", "", '<div class="bits" role="group" aria-label="Ocho bits"></div><div class="sim-controles"></div><div class="sim-lectura" aria-live="polite"></div>');
    cont.appendChild(w);
    var bx = w.querySelector(".bits"), ctr = w.querySelector(".sim-controles"), lec = w.querySelector(".sim-lectura");
    function valor() { return bits.reduce(function (s, b) { return s * 2 + b; }, 0); }
    function pintar() {
      bx.innerHTML = bits.map(function (b, i) { return '<button type="button" class="bit' + (b ? " on" : "") + '" data-i="' + i + '" aria-pressed="' + !!b + '" aria-label="Bit de valor ' + Math.pow(2, 7 - i) + '"><b>' + b + "</b><small>" + Math.pow(2, 7 - i) + "</small></button>"; }).join("");
      var v = valor(), suma = bits.map(function (b, i) { return b ? Math.pow(2, 7 - i) : null; }).filter(function (x) { return x !== null; });
      lec.textContent = "Binario: " + bits.join("") + "\nDecimal: " + (suma.length ? suma.join(" + ") + " = " : "") + v + "\nHexadecimal: " + U.aHex(v) + "\nComo letra ASCII: " + (v >= 32 && v < 127 ? "«" + String.fromCharCode(v) + "»" : "(no es una letra imprimible)") + (reto !== null ? "\nReto: forma el número " + reto + (v === reto ? " ✓ ¡Lo lograste!" : "") : "");
    }
    bx.addEventListener("click", function (e) { var b = e.target.closest(".bit"); if (!b) return; var i = +b.getAttribute("data-i"); bits[i] = 1 - bits[i]; pintar(); });
    var id = "s1n" + Math.random().toString(36).slice(2, 7), f = U.el("div", "ctrl", '<label for="' + id + '">Escribe un número del 0 al 255</label><div class="entrada-num"><input id="' + id + '" type="text" inputmode="numeric" value="65"><button type="button" class="btn sec">Convertir</button></div>');
    ctr.appendChild(f);
    f.querySelector("button").onclick = function () { var n = parseInt(f.querySelector("input").value, 10); if (isNaN(n) || n < 0 || n > 255) { lec.textContent = "Escribe un número entero entre 0 y 255."; return; } bits = U.aBin(n).split("").map(Number); pintar(); };
    var bb = U.el("div", "botones"); ctr.appendChild(bb);
    U.boton(bb, "Todo a cero", function () { bits = [0, 0, 0, 0, 0, 0, 0, 0]; pintar(); });
    U.boton(bb, "Nuevo reto", function () { reto = Math.floor(Math.random() * 256); pintar(); });
    pintar();
  };

  // ---------- S2 Texto a binario ----------
  SIMS.S2 = function (cont) {
    var id = "s2t" + Math.random().toString(36).slice(2, 7);
    var w = U.el("div", "", '<label for="' + id + '">Escribe una palabra (prueba con acentos, «ñ» o un emoji)</label><input id="' + id + '" type="text" value="Hola ñ" style="width:100%;max-width:28rem"><div class="tabla"><table><thead><tr><th>Carácter</th><th>Código</th><th>Bytes en UTF-8 (binario)</th><th>Hex</th></tr></thead><tbody></tbody></table></div><div class="sim-lectura" aria-live="polite"></div>');
    cont.appendChild(w);
    var inp = w.querySelector("input"), tb = w.querySelector("tbody"), lec = w.querySelector(".sim-lectura");
    function pintar() {
      var r = U.utf8(inp.value.slice(0, 40)), total = 0;
      tb.innerHTML = r.map(function (x) { total += x[2].length; return "<tr><td>" + (x[0] === " " ? "(espacio)" : esc(x[0])) + "</td><td>" + x[1] + "</td><td class=\"mono\">" + x[2].map(function (b) { return U.aBin(b); }).join(" ") + '</td><td class="mono">' + x[2].map(function (b) { return U.aHex(b); }).join(" ") + "</td></tr>"; }).join("");
      lec.textContent = r.length + " caracteres ocupan " + total + " bytes (" + total * 8 + " bits). Las letras sin acento usan 1 byte; «ñ» y las vocales con acento usan 2; muchos emojis usan 4.";
    }
    inp.addEventListener("input", pintar); pintar();
  };

  // ---------- S3 Mezclador RGB y píxeles ----------
  SIMS.S3 = function (cont) {
    var R = 230, G = 120, B = 20, N = 8, celdas = [];
    for (var i = 0; i < N * N; i++) celdas.push("#ffffff");
    var w = U.el("div", "", '<div class="rgb-fila"><div class="muestra" aria-hidden="true"></div><div class="rejilla-pix" role="grid" aria-label="Cuadrícula de 8 por 8 píxeles: toca para pintar"></div></div><div class="sim-controles"></div><div class="sim-lectura" aria-live="polite"></div>');
    cont.appendChild(w);
    var mu = w.querySelector(".muestra"), rj = w.querySelector(".rejilla-pix"), ctr = w.querySelector(".sim-controles"), lec = w.querySelector(".sim-lectura");
    function hex() { return "#" + U.aHex(R) + U.aHex(G) + U.aHex(B); }
    function pintar() {
      mu.style.background = hex();
      rj.innerHTML = celdas.map(function (c, k) { return '<button type="button" data-k="' + k + '" style="background:' + c + '" aria-label="Píxel ' + (k + 1) + '"></button>'; }).join("");
      var distintos = {}; celdas.forEach(function (c) { distintos[c] = 1; });
      lec.textContent = "Color: rojo " + R + ", verde " + G + ", azul " + B + " → " + hex() + "\nEn binario: " + U.aBin(R) + " " + U.aBin(G) + " " + U.aBin(B) + " (24 bits)\nTu dibujo: " + N * N + " píxeles × 3 bytes = " + N * N * 3 + " bytes · colores distintos: " + Object.keys(distintos).length + "\nUna foto de 12 megapíxeles sin comprimir: 12 000 000 × 3 = 36 000 000 bytes (36 MB).";
    }
    U.rango(ctr, { et: "Rojo (R)", min: 0, max: 255, val: R, cambio: function (x) { R = x; pintar(); } });
    U.rango(ctr, { et: "Verde (G)", min: 0, max: 255, val: G, cambio: function (x) { G = x; pintar(); } });
    U.rango(ctr, { et: "Azul (B)", min: 0, max: 255, val: B, cambio: function (x) { B = x; pintar(); } });
    var bb = U.el("div", "botones"); ctr.appendChild(bb);
    U.boton(bb, "Borrar dibujo", function () { celdas = celdas.map(function () { return "#ffffff"; }); pintar(); });
    rj.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; celdas[+b.getAttribute("data-k")] = hex(); pintar(); });
    pintar();
  };

  // ---------- S18 Compresión RLE ----------
  SIMS.S18 = function (cont) {
    var COL = { B: ["#ffffff", "blanco"], N: ["#111111", "negro"], R: ["#e11d48", "rojo"] }, orden = ["B", "N", "R"];
    var fila = "BBBBBBBBNNNNBBBBBBBBRRRR".split("");
    var w = U.el("div", "", '<p class="sim-nota">Toca un píxel para cambiar su color. La compresión RLE guarda «cuántas veces se repite cada color» en lugar de cada píxel.</p><div class="fila-pix"></div><div class="botones"></div><div class="sim-lectura" aria-live="polite"></div>');
    cont.appendChild(w);
    var fp = w.querySelector(".fila-pix"), lec = w.querySelector(".sim-lectura"), bb = w.querySelector(".botones");
    function pintar() {
      fp.innerHTML = fila.map(function (c, k) { return '<button type="button" data-k="' + k + '" style="background:' + COL[c][0] + '" aria-label="Píxel ' + (k + 1) + ": " + COL[c][1] + '"></button>'; }).join("");
      var r = U.rle(fila), orig = fila.length, comp = r.length * 2;
      lec.textContent = "Original: " + fila.join("") + " (" + orig + " datos)\nRLE: " + r.map(function (x) { return x[0] + x[1]; }).join(" ") + " (" + comp + " datos)\n" + (comp < orig ? "Ahorro: " + Math.round((1 - comp / orig) * 100) + " % del espacio." : "¡Aquí la compresión ocupa más! RLE solo sirve cuando hay muchas repeticiones.") + "\nEs compresión SIN pérdida: al descomprimir se recupera exactamente la fila original.";
    }
    fp.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var k = +b.getAttribute("data-k"); fila[k] = orden[(orden.indexOf(fila[k]) + 1) % 3]; pintar(); });
    U.boton(bb, "Muchas repeticiones", function () { fila = "BBBBBBBBBBBBNNNNNNNNNNNN".split(""); pintar(); });
    U.boton(bb, "Ninguna repetición", function () { fila = "BNRBNRBNRBNRBNRBNRBNRBNR".split(""); pintar(); });
    pintar();
  };
})();
