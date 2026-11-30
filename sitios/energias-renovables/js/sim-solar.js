// Utilidades compartidas de las simulaciones y simulaciones solares: S3, S4, S5, S6, S7, S12.
// Todo en SVG (se adapta al tamaño y al tema) y sin bibliotecas externas.
(function () {
  "use strict";
  var N = window.NUM, f = N.fmt, fu = N.fmtU;
  window.SIMS = window.SIMS || {};
  var reducido = false; try { reducido = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { }
  var U = window.SIMU = {
    reducido: reducido,
    el: function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; },
    rango: function (cont, o) {
      var id = "r" + Math.random().toString(36).slice(2, 8), w = U.el("div", "ctrl");
      w.innerHTML = '<label for="' + id + '">' + o.et + ': <span class="val"></span></label><input id="' + id + '" type="range" min="' + o.min + '" max="' + o.max + '" step="' + (o.paso || 1) + '" value="' + o.val + '">';
      var inp = w.querySelector("input"), v = w.querySelector(".val");
      function act() { v.textContent = o.fmt ? o.fmt(+inp.value) : inp.value; }
      inp.addEventListener("input", function () { act(); if (o.cambio) o.cambio(+inp.value); }); act(); cont.appendChild(w);
      return inp;
    },
    chips: function (cont, et, ops, val, cambio) {
      var w = U.el("div", "ctrl"); w.innerHTML = '<p class="estado" style="margin:.2rem 0">' + et + '</p><div class="chip-grupo" role="group" aria-label="' + et + '">' + ops.map(function (o) { return '<button type="button" class="chip' + (o[0] === val ? " on" : "") + '" data-v="' + o[0] + '" aria-pressed="' + (o[0] === val) + '">' + o[1] + "</button>"; }).join("") + "</div>";
      w.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; w.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); }); cambio(b.getAttribute("data-v")); });
      cont.appendChild(w); return w;
    },
    boton: function (cont, txt, fn, cls) { var b = U.el("button", "btn " + (cls || "sec"), txt); b.type = "button"; b.addEventListener("click", fn); cont.appendChild(b); return b; },
    marco: function (cont, vb, etiqueta) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", vb); s.setAttribute("class", "sim-lienzo"); s.setAttribute("role", "img"); s.setAttribute("aria-label", etiqueta || "Simulación");
      cont.appendChild(s); var ctr = U.el("div", "sim-controles"); cont.appendChild(ctr); var lec = U.el("div", "sim-lectura"); lec.setAttribute("aria-live", "polite"); cont.appendChild(lec);
      return { svg: s, ctr: ctr, lec: lec };
    },
    bucle: function (el, fn) {
      var ant = null;
      function paso(t) { if (!document.body.contains(el)) return; var dt = ant === null ? 16 : Math.min(60, t - ant); ant = t; fn(dt / 1000, t / 1000); requestAnimationFrame(paso); }
      requestAnimationFrame(paso);
    },
    flecha: function (x1, y1, x2, y2, color, ancho) { var a = Math.atan2(y2 - y1, x2 - x1), L = 9; return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" style="stroke:' + color + '" stroke-width="' + (ancho || 2.5) + '"/><path d="M' + x2.toFixed(1) + " " + y2.toFixed(1) + " L" + (x2 - L * Math.cos(a - 0.45)).toFixed(1) + " " + (y2 - L * Math.sin(a - 0.45)).toFixed(1) + " L" + (x2 - L * Math.cos(a + 0.45)).toFixed(1) + " " + (y2 - L * Math.sin(a + 0.45)).toFixed(1) + ' Z" style="fill:' + color + '"/>'; },
    texto: function (x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.t || 12) + '" text-anchor="' + (o.a || "start") + '"' + (o.b ? ' font-weight="700"' : "") + ' style="fill:' + (o.c || "currentColor") + '">' + t + "</text>"; },
    // Gráfica de líneas: series [{p:[[x,y]..], c:color, area:bool, ancho}], rangos {x0,x1,y0,y1}
    grafica: function (x, y, w, h, R, series, et) {
      et = et || {};
      function X(v) { return x + (v - R.x0) / (R.x1 - R.x0) * w; } function Y(v) { return y + h - (v - R.y0) / (R.y1 - R.y0) * h; }
      var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" style="stroke:var(--line)"/>';
      (et.xt || []).forEach(function (v) { s += '<line x1="' + X(v) + '" y1="' + (y + h) + '" x2="' + X(v) + '" y2="' + (y + h + 4) + '" stroke="currentColor"/>' + U.texto(X(v), y + h + 16, et.fx ? et.fx(v) : v, { a: "middle", t: 11 }); });
      (et.yt || []).forEach(function (v) { s += '<line x1="' + x + '" y1="' + Y(v) + '" x2="' + (x + w) + '" y2="' + Y(v) + '" style="stroke:var(--line)" stroke-dasharray="3 3"/>' + U.texto(x - 4, Y(v) + 4, et.fy ? et.fy(v) : v, { a: "end", t: 11 }); });
      series.forEach(function (se) {
        if (!se.p.length) return;
        var d = se.p.map(function (q, i) { return (i ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(Math.max(R.y0, Math.min(R.y1, q[1]))).toFixed(1); }).join(" ");
        if (se.area) s += '<path d="' + d + " L" + X(se.p[se.p.length - 1][0]).toFixed(1) + " " + Y(Math.max(R.y0, 0)) + " L" + X(se.p[0][0]).toFixed(1) + " " + Y(Math.max(R.y0, 0)) + ' Z" style="fill:' + se.c + '" opacity=".25"/>';
        s += '<path d="' + d + '" fill="none" style="stroke:' + se.c + '" stroke-width="' + (se.ancho || 2.5) + '"' + (se.guion ? ' stroke-dasharray="6 4"' : "") + "/>";
      });
      if (et.x) s += U.texto(x + w / 2, y + h + 32, et.x, { a: "middle", t: 12 });
      if (et.y) s += U.texto(x, y - 8, et.y, { t: 12 });
      s += "";
      return { svg: s, X: X, Y: Y };
    },
    sol: function (x, y, r) { var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:#facc15"/>'; for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += '<line x1="' + (x + Math.cos(a) * (r + 4)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 4)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 11)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 11)).toFixed(1) + '" style="stroke:#f59e0b" stroke-width="3"/>'; } return s; },
    // Perfil solar horario normalizado (suma = 1) entre 6 y 18 h
    perfilSolar: function () { var p = [], s = 0; for (var h = 0; h < 24; h++) { var v = h + 0.5 > 6 && h + 0.5 < 18 ? Math.pow(Math.sin(Math.PI * (h + 0.5 - 6) / 12), 1.5) : 0; p.push(v); s += v; } return p.map(function (v) { return v / s; }); },
    // Consumo doméstico horario normalizado (suma = 1)
    perfilCasa: function () { var b = [0.5, 0.45, 0.4, 0.4, 0.4, 0.5, 0.8, 1.0, 0.9, 0.8, 0.8, 0.9, 1.0, 1.0, 1.0, 1.0, 1.1, 1.3, 1.7, 2.0, 2.0, 1.8, 1.3, 0.8], s = b.reduce(function (a, x) { return a + x; }, 0); return b.map(function (v) { return v / s; }); }
  };

  // ---------- S3 Trayectoria del Sol ----------
  SIMS.S3 = function (cont) {
    var mes = 6, hora = 12, lat = 21, incl = 20, ori = "sur";
    var M = U.marco(cont, "0 0 560 300", "Trayectoria del Sol en el cielo y un panel inclinado");
    U.rango(M.ctr, { et: "Mes", min: 1, max: 12, val: mes, fmt: function (x) { return ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][x - 1]; }, cambio: function (x) { mes = x; pintar(); } });
    U.rango(M.ctr, { et: "Hora solar", min: 6, max: 18, paso: 0.5, val: hora, fmt: function (x) { return Math.floor(x) + ":" + (x % 1 ? "30" : "00"); }, cambio: function (x) { hora = x; pintar(); } });
    U.rango(M.ctr, { et: "Latitud norte", min: 14, max: 33, val: lat, fmt: function (x) { return x + "° (" + (x < 17 ? "Chiapas" : x < 20 ? "Oaxaca, Guerrero, CDMX" : x < 23 ? "Jalisco, Guanajuato, Yucatán" : x < 27 ? "Sinaloa, Nuevo León" : "Sonora, Chihuahua, Baja California") + ")"; }, cambio: function (x) { lat = x; pintar(); } });
    U.rango(M.ctr, { et: "Inclinación del panel", min: 0, max: 90, val: incl, fmt: function (x) { return x + "°"; }, cambio: function (x) { incl = x; pintar(); } });
    U.chips(M.ctr, "El panel mira hacia el", [["sur", "Sur"], ["este", "Este"], ["oeste", "Oeste"], ["norte", "Norte"]], ori, function (v) { ori = v; pintar(); });
    var R = Math.PI / 180;
    function sol(m, h) {
      var n = [17, 47, 75, 105, 135, 162, 198, 228, 258, 288, 318, 344][m - 1], d = 23.45 * Math.sin(R * 360 / 365 * (284 + n)), w = 15 * (h - 12);
      var sa = Math.sin(lat * R) * Math.sin(d * R) + Math.cos(lat * R) * Math.cos(d * R) * Math.cos(w * R), alt = Math.asin(sa) / R;
      var cz = (Math.sin(d * R) - Math.sin(alt * R) * Math.sin(lat * R)) / (Math.cos(alt * R) * Math.cos(lat * R)); var az = Math.acos(Math.max(-1, Math.min(1, cz))) / R; if (w > 0) az = 360 - az; // desde el norte, sentido horario
      return { alt: alt, az: az, dec: d };
    }
    function pintar() {
      var s = sol(mes, hora), s2 = "", azP = { sur: 180, este: 90, oeste: 270, norte: 0 }[ori];
      var cosT = Math.sin(s.alt * R) * Math.cos(incl * R) + Math.cos(s.alt * R) * Math.sin(incl * R) * Math.cos((s.az - azP) * R);
      var aire = s.alt > 0 ? Math.pow(0.7, Math.pow(1 / Math.max(0.05, Math.sin(s.alt * R)), 0.678)) : 0, G = s.alt > 0 ? Math.max(0, 1361 * aire * cosT) + 80 * (1 + Math.cos(incl * R)) / 2 * (s.alt > 0 ? 1 : 0) : 0;
      // cielo: arco de la trayectoria del día
      s2 += '<rect x="0" y="0" width="560" height="230" style="fill:var(--panel2)"/><line x1="0" y1="230" x2="560" y2="230" stroke="currentColor" stroke-width="2"/>';
      s2 += U.texto(20, 248, "Este", { t: 12 }) + U.texto(280, 248, "Sur", { a: "middle", t: 12 }) + U.texto(540, 248, "Oeste", { a: "end", t: 12 });
      var d = ""; for (var h = 5; h <= 19; h += 0.25) { var q = sol(mes, h); if (q.alt < 0) continue; var x = 280 + (q.az - 180) * 2.2, y = 230 - q.alt * 2.3; d += (d ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      s2 += '<path d="' + d + '" fill="none" style="stroke:#f59e0b" stroke-dasharray="5 4" stroke-width="2"/>';
      if (s.alt > 0) s2 += U.sol(280 + (s.az - 180) * 2.2, 230 - s.alt * 2.3, 12);
      // panel visto de lado
      var px = 430, py = 222, L = 70, a = -incl * R * (ori === "norte" ? -1 : 1);
      s2 += '<line x1="' + px + '" y1="' + py + '" x2="' + (px + L * Math.cos(a)).toFixed(1) + '" y2="' + (py + L * Math.sin(a)).toFixed(1) + '" style="stroke:#1e3a8a" stroke-width="8"/>';
      s2 += U.texto(20, 275, "Altura del Sol: " + f(Math.max(0, s.alt), 1) + "° · Declinación: " + f(s.dec, 1) + "°", { t: 13 }) + U.texto(20, 293, "Luz sobre el panel: " + f(G, 0) + " W/m²", { t: 13, b: true });
      M.svg.innerHTML = s2;
      M.lec.textContent = (s.alt <= 0 ? "El Sol está bajo el horizonte: no hay producción." : "Irradiancia sobre el panel ≈ " + f(G, 0) + " W/m² (" + f(G / 10, 0) + " % de la condición de prueba de 1000 W/m²).") +
        "\nEn México conviene orientar los paneles al sur con una inclinación parecida a la latitud (" + lat + "°) para producir más en el año." + (ori === "norte" ? " Mirando al norte pierdes mucha producción." : "");
    }
    pintar();
  };

  // ---------- S4 Efecto fotovoltaico ----------
  SIMS.S4 = function (cont) {
    var luz = 60, color = "azul", fot = [], elec = [], acum = 0;
    var M = U.marco(cont, "0 0 560 290", "Fotones que llegan a una celda solar y liberan electrones");
    U.rango(M.ctr, { et: "Intensidad de la luz", min: 0, max: 100, val: luz, fmt: function (x) { return x + " %"; }, cambio: function (x) { luz = x; } });
    var EN = { infrarrojo: [0.9, "#7f1d1d", "Infrarrojo lejano (1 400 nm)"], rojo: [1.8, "#ef4444", "Rojo (690 nm)"], verde: [2.3, "#22c55e", "Verde (540 nm)"], azul: [2.8, "#3b82f6", "Azul (440 nm)"] };
    U.chips(M.ctr, "Color de la luz", Object.keys(EN).map(function (k) { return [k, EN[k][2]]; }), color, function (v) { color = v; });
    U.bucle(M.svg, function (dt) {
      var E = EN[color][0], sirve = E >= 1.12;
      if (Math.random() < luz / 100 * dt * 18) fot.push({ x: 60 + Math.random() * 330, y: 0 });
      fot.forEach(function (p) { p.y += dt * 240; });
      fot = fot.filter(function (p) { if (p.y >= 120) { if (sirve) elec.push({ x: p.x, y: 130, t: 0 }); return false; } return true; });
      elec.forEach(function (e) { e.t += dt; e.y -= dt * 40; if (e.y < 100) { e.x += dt * 160; e.y = 100; } });
      elec = elec.filter(function (e) { return e.x < 470; });
      var I = sirve ? luz / 100 * 13.5 : 0; acum += (I - acum) * Math.min(1, dt * 3);
      var s = '<rect x="50" y="100" width="350" height="22" style="fill:#1e3a8a"/>' + U.texto(410, 115, "Silicio tipo N", { t: 11 }) + '<rect x="50" y="122" width="350" height="70" style="fill:#3b4f8a"/>' + U.texto(410, 160, "Silicio tipo P", { t: 11 }) + '<line x1="50" y1="122" x2="400" y2="122" style="stroke:#facc15" stroke-dasharray="4 3"/>' + U.texto(55, 210, "Unión PN: su campo eléctrico separa electrones (−) y huecos (+)", { t: 11 });
      for (var k = 0; k < 6; k++) s += '<rect x="' + (70 + k * 60) + '" y="96" width="6" height="6" fill="#ccc"/>';
      s += '<path d="M400 104 H470 V250 H30 V160 H50" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="470" cy="190" r="16" fill="none" stroke="currentColor" stroke-width="2"/>' + U.texto(470, 195, "A", { a: "middle", t: 13 });
      s += '<circle cx="250" cy="250" r="' + (8 + acum) + '" style="fill:#facc15" opacity="' + (0.2 + acum / 20) + '"/>' + U.texto(250, 278, "Foco", { a: "middle", t: 11 });
      fot.forEach(function (p) { s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" style="fill:' + EN[color][1] + '"/>'; });
      elec.forEach(function (e) { s += '<circle cx="' + e.x.toFixed(1) + '" cy="' + e.y.toFixed(1) + '" r="3.5" style="fill:var(--elec)"/>'; });
      M.svg.innerHTML = s;
      M.lec.textContent = "Energía de cada fotón: " + f(E, 1) + " eV · El silicio necesita al menos 1,12 eV.\n" + (sirve ? (luz ? "Los fotones liberan electrones; la unión PN los empuja al circuito: corriente ≈ " + f(I, 1) + " A (celda grande). Más luz = más corriente." : "Sin luz no hay corriente.") : "Este fotón no tiene energía suficiente: no libera electrones y solo calienta la celda.");
    });
  };

  // ---------- S5 Curva I–V ----------
  SIMS.S5 = function (cont) {
    var G = 1000, T = 25;
    var M = U.marco(cont, "0 0 560 320", "Curvas corriente–voltaje y potencia de un panel de 550 W");
    U.rango(M.ctr, { et: "Irradiancia", min: 100, max: 1100, paso: 50, val: G, fmt: function (x) { return x + " W/m²"; }, cambio: function (x) { G = x; pintar(); } });
    U.rango(M.ctr, { et: "Temperatura de la celda", min: 0, max: 80, val: T, fmt: function (x) { return x + " °C"; }, cambio: function (x) { T = x; pintar(); } });
    function modelo(G, T) { var isc = 13.9 * G / 1000 * (1 + 0.0005 * (T - 25)), voc = 49.5 * (1 - 0.0027 * (T - 25)) + 2.4 * Math.log(G / 1000), a = 2.2; return { isc: isc, voc: voc, I: function (v) { return Math.max(0, isc * (1 - Math.exp((v - voc) / a)) / (1 - Math.exp(-voc / a))); } }; }
    function pintar() {
      var m = modelo(G, T), pi = [], pp = [], best = { p: 0, v: 0, i: 0 };
      for (var v = 0; v <= m.voc; v += m.voc / 120) { var i = m.I(v), p = v * i; pi.push([v, i]); pp.push([v, p / 45]); if (p > best.p) best = { p: p, v: v, i: i }; }
      pi.push([m.voc, 0]);
      var g = U.grafica(60, 20, 440, 230, { x0: 0, x1: 55, y0: 0, y1: 15 }, [{ p: pi, c: "var(--accent)" }, { p: pp, c: "#f59e0b", guion: true }], { xt: [0, 10, 20, 30, 40, 50], yt: [0, 5, 10, 15], x: "Voltaje (V)", y: "Corriente (A) · línea punteada: potencia" });
      var s = g.svg + '<circle cx="' + g.X(best.v).toFixed(1) + '" cy="' + g.Y(best.i).toFixed(1) + '" r="6" style="fill:#f59e0b"/>' + U.texto(g.X(best.v) + 8, g.Y(best.i) - 8, "MPP", { t: 12, b: true });
      M.svg.innerHTML = s;
      M.lec.textContent = "Isc = " + f(m.isc, 2) + " A · Voc = " + f(m.voc, 1) + " V · Punto de máxima potencia: " + f(best.v, 1) + " V × " + f(best.i, 2) + " A = " + f(best.p, 0) + " W\n" +
        (T > 45 ? "El calor baja el voltaje y la potencia: un panel a " + T + " °C entrega menos que a 25 °C." : G < 400 ? "Con poca luz la corriente cae casi en proporción: nublado = menos corriente." : "El inversor busca siempre el punto MPP (seguimiento del punto de máxima potencia).");
    }
    pintar();
  };

  // ---------- S6 Sombras y diodos de derivación ----------
  SIMS.S6 = function (cont) {
    var n = 1, diodos = "si";
    var M = U.marco(cont, "0 0 560 260", "Panel de 60 celdas con tres grupos y diodos de derivación");
    U.rango(M.ctr, { et: "Celdas con sombra", min: 0, max: 6, val: n, cambio: function (x) { n = x; pintar(); } });
    U.chips(M.ctr, "Diodos de derivación", [["si", "Con diodos"], ["no", "Sin diodos"]], diodos, function (v) { diodos = v; pintar(); });
    function pintar() {
      var somb = {}, grupos = [0, 0, 0];
      for (var k = 0; k < n; k++) { var g = k % 3, c = g * 20 + 5 + Math.floor(k / 3) * 7; somb[c] = 1; grupos[g]++; }
      var afect = grupos.filter(function (x) { return x > 0; }).length, pct = n === 0 ? 100 : diodos === "si" ? Math.round((3 - afect) / 3 * 100) : 22;
      if (diodos === "si" && afect === 3) pct = 22;
      var s = "";
      for (var i = 0; i < 60; i++) { var col = Math.floor(i / 10), fila = i % 10, x = 30 + col * 50 + (fila % 2) * 0, y = 20 + fila * 18; s += '<rect x="' + (30 + col * 52) + '" y="' + (20 + fila * 17) + '" width="48" height="15" rx="2" style="fill:' + (somb[i] ? "#475569" : "#1e40af") + '"/>'; }
      for (var gg = 0; gg < 3; gg++) { var xg = 30 + gg * 104; s += '<rect x="' + (xg - 3) + '" y="16" width="106" height="176" fill="none" style="stroke:' + (grupos[gg] ? "var(--no)" : "var(--ok)") + '" stroke-width="2" rx="4"/>' + U.texto(xg + 50, 210, "Grupo " + (gg + 1) + (grupos[gg] && diodos === "si" ? " (derivado)" : ""), { a: "middle", t: 11 }); }
      s += '<rect x="370" y="40" width="160" height="22" rx="4" style="fill:var(--panel2)"/><rect x="370" y="40" width="' + (1.6 * pct) + '" height="22" rx="4" style="fill:var(--accent)"/>' + U.texto(450, 56, pct + " %", { a: "middle", t: 13, b: true }) + U.texto(370, 85, "Potencia del panel", { t: 12 }) + U.texto(370, 110, f(550 * pct / 100, 0) + " W de 550 W", { t: 14, b: true });
      M.svg.innerHTML = s;
      M.lec.textContent = (n === 0 ? "Sin sombra: el panel entrega toda su potencia." : diodos === "si" ? "Cada grupo con sombra se «salta» por su diodo: se pierde un tercio del panel por grupo afectado." : "Sin diodos, una sola celda sombreada limita la corriente de TODO el panel (como un tubo estrecho) y además se calienta: punto caliente.") +
        "\nPor eso una sombra pequeña (un cable, una antena o un tinaco) puede bajar mucho la producción.";
    }
    pintar();
  };

  // ---------- S7 Inversor ----------
  SIMS.S7 = function (cont) {
    var vcd = 380, modo = "pwm";
    var M = U.marco(cont, "0 0 560 280", "Conversión de corriente continua en alterna");
    U.rango(M.ctr, { et: "Voltaje de CD que llega de los paneles", min: 150, max: 550, paso: 10, val: vcd, fmt: function (x) { return x + " V"; }, cambio: function (x) { vcd = x; pintar(); } });
    U.chips(M.ctr, "Etapa", [["cd", "1. CD del panel"], ["cuadrada", "2. Puente de interruptores (onda cuadrada)"], ["pwm", "3. Modulación y filtro (senoidal)"]], modo, function (v) { modo = v; pintar(); });
    function pintar() {
      var pts = [], pts2 = [];
      for (var t = 0; t <= 2 / 60 + 1e-9; t += 1 / 60 / 120) {
        var sen = Math.sin(2 * Math.PI * 60 * t), y;
        if (modo === "cd") y = vcd; else if (modo === "cuadrada") y = sen >= 0 ? vcd : -vcd; else { var conm = Math.sin(2 * Math.PI * 60 * 20 * t) * 0.999 < sen ? 1 : -1; pts2.push([t * 1000, conm * vcd]); y = 180 * sen; }
        pts.push([t * 1000, y]);
      }
      var series = modo === "pwm" ? [{ p: pts2, c: "var(--muted)", ancho: 1 }, { p: pts, c: "var(--accent)", ancho: 3 }] : [{ p: pts, c: "var(--accent)", ancho: 3 }];
      var g = U.grafica(60, 20, 460, 200, { x0: 0, x1: 33.4, y0: -560, y1: 560 }, series, { xt: [0, 8.3, 16.7, 25, 33.3], yt: [-400, 0, 400], fx: function (v) { return f(v, 1); }, x: "Tiempo (milisegundos) · 60 Hz = 16,7 ms por ciclo", y: "Voltaje (V)" });
      M.svg.innerHTML = g.svg;
      M.lec.textContent = modo === "cd" ? "Los paneles entregan corriente continua: " + vcd + " V constantes. Los aparatos de la casa y la red de CFE usan corriente alterna." :
        modo === "cuadrada" ? "Cuatro interruptores electrónicos (transistores) invierten la polaridad 120 veces por segundo: sale una onda cuadrada de 60 Hz, todavía no apta para la red." :
        "Los transistores conmutan miles de veces por segundo con anchos variables (PWM) y un filtro suaviza: sale una senoidal de 127 V eficaces (180 V pico) a 60 Hz, sincronizada con la red." + (vcd < 200 ? " ⚠ Con tan poco voltaje de CD muchos inversores no arrancan." : "");
    }
    pintar();
  };

  // ---------- S12 Casa solar en 24 horas ----------
  SIMS.S12 = function (cont) {
    var kwp = 4, cons = 15, hsp = 5.6;
    var M = U.marco(cont, "0 0 560 300", "Generación solar contra consumo de una casa durante un día");
    U.rango(M.ctr, { et: "Tamaño del sistema", min: 1, max: 10, paso: 0.5, val: kwp, fmt: function (x) { return f(x, 1) + " kWp"; }, cambio: function (x) { kwp = x; pintar(); } });
    U.rango(M.ctr, { et: "Consumo de la casa al día", min: 5, max: 30, val: cons, fmt: function (x) { return x + " kWh"; }, cambio: function (x) { cons = x; pintar(); } });
    U.rango(M.ctr, { et: "Horas solares pico del lugar", min: 4.5, max: 6.5, paso: 0.1, val: hsp, fmt: function (x) { return f(x, 1); }, cambio: function (x) { hsp = x; pintar(); } });
    var PS = U.perfilSolar(), PC = U.perfilCasa();
    function pintar() {
      var gen = [], con = [], exp = 0, imp = 0, auto = 0, eg = kwp * hsp * 0.8;
      for (var h = 0; h < 24; h++) { var g = eg * PS[h], c = cons * PC[h]; gen.push([h + 0.5, g]); con.push([h + 0.5, c]); if (g > c) { exp += g - c; auto += c; } else { imp += c - g; auto += g; } }
      var ymax = Math.max(2, Math.ceil(Math.max.apply(null, gen.concat(con).map(function (p) { return p[1]; })) + 0.5));
      var gr = U.grafica(60, 20, 460, 200, { x0: 0, x1: 24, y0: 0, y1: ymax }, [{ p: gen, c: "#f59e0b", area: true }, { p: con, c: "var(--accent)" }], { xt: [0, 6, 12, 18, 24], yt: [0, ymax / 2, ymax], fy: function (v) { return f(v, 1); }, x: "Hora del día", y: "kWh por hora · naranja: paneles · verde: consumo" });
      var saldo = (eg - cons) * 60;
      M.svg.innerHTML = gr.svg + U.texto(60, 270, "Entregada a la red: " + f(exp, 1) + " kWh · Recibida de la red: " + f(imp, 1) + " kWh", { t: 13 }) + U.texto(60, 290, "Saldo del bimestre (60 días): " + (saldo >= 0 ? "+" : "") + f(saldo, 0) + " kWh", { t: 13, b: true });
      M.lec.textContent = "Generación diaria: " + f(eg, 1) + " kWh · Consumo: " + cons + " kWh · Autoconsumo directo: " + f(auto, 1) + " kWh.\n" +
        (saldo >= 0 ? "Con medición neta, lo que entregas de día compensa lo que tomas de noche: pagarías el mínimo y te quedaría saldo a favor de " + f(saldo, 0) + " kWh (vigencia del saldo según el contrato con CFE)." : "Faltan " + f(-saldo, 0) + " kWh por bimestre: se cobran con la tarifa normal, empezando por el escalón más bajo.");
    }
    pintar();
  };
})();
