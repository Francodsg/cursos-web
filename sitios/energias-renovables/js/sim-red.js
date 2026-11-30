// Simulaciones de clima y de la red: S1 (matriz energética), S2 (efecto invernadero), S13 (curva del pato).
(function () {
  "use strict";
  var U = window.SIMU, N = window.NUM, f = N.fmt, reducido = U.reducido;

  // Porcentajes APROXIMADOS y redondeados de la generación eléctrica por fuente (para aprender).
  // Fuentes de referencia: Ember e IEA (mundo); SENER, PRODESEN y CENACE (México). Verifica las cifras actuales.
  var FUENTES = [["Carbón", "#374151"], ["Gas natural", "#f97316"], ["Petróleo y combustóleo", "#7c2d12"], ["Nuclear", "#a855f7"], ["Hidroeléctrica", "#0ea5e9"], ["Eólica", "#22c55e"], ["Solar", "#facc15"], ["Geotermia, bioenergía y otras", "#14b8a6"]];
  var MATRIZ = {
    mundo: { 2010: [40, 22, 4.5, 13, 16, 1.6, 0.2, 2.7], 2015: [39, 22, 4, 10.6, 16, 3.5, 1.1, 3.8], 2020: [35, 23, 3, 10, 16.5, 6, 3.3, 3.2], 2024: [34, 22, 2.5, 9, 14.3, 8.1, 6.9, 3.2] },
    mexico: { 2010: [11, 50, 15, 2.3, 14, 0.5, 0, 7.2], 2015: [11, 54, 11, 3.7, 10, 2.8, 0.1, 7.4], 2020: [5, 59, 8, 3.4, 8.6, 6.3, 4.3, 5.4], 2024: [4, 60, 9, 3.5, 6.5, 5.5, 6, 5.5] }
  };
  window.MATRIZ_ENERGETICA = { fuentes: FUENTES, datos: MATRIZ, fecha: "noviembre de 2026", verificarEn: "Ember, IEA, SENER (PRODESEN) y CENACE" };
  SIMS.S1 = function (cont) {
    var zona = "mexico", anio = 3, ANIOS = [2010, 2015, 2020, 2024];
    var M = U.marco(cont, "0 0 560 300", "Generación de electricidad por fuente");
    U.rango(M.ctr, { et: "Año", min: 0, max: 3, val: anio, fmt: function (x) { return ANIOS[x]; }, cambio: function (x) { anio = x; pintar(); } });
    U.chips(M.ctr, "Comparar", [["mexico", "México"], ["mundo", "Mundo"], ["ambos", "Los dos"]], zona, function (v) { zona = v; pintar(); });
    function barra(y, d, et) {
      var x = 120, s = U.texto(10, y + 24, et, { t: 13, b: true });
      d.forEach(function (v, i) { var w = v * 4.2; s += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="36" style="fill:' + FUENTES[i][1] + '"><title>' + FUENTES[i][0] + ": " + f(v, 1) + ' %</title></rect>'; if (v >= 5) s += U.texto(x + w / 2, y + 23, f(v, 0) + "%", { a: "middle", t: 10, c: i === 6 ? "#111" : "#fff" }); x += w; });
      return s;
    }
    function ren(d) { return d[4] + d[5] + d[6] + d[7]; }
    function pintar() {
      var a = ANIOS[anio], mx = MATRIZ.mexico[a], mu = MATRIZ.mundo[a], s = "";
      if (zona !== "mundo") s += barra(30, mx, "México");
      if (zona !== "mexico") s += barra(zona === "ambos" ? 90 : 30, mu, "Mundo");
      var y0 = zona === "ambos" ? 150 : 100;
      FUENTES.forEach(function (q, i) { var c = i % 2, r = Math.floor(i / 2); s += '<rect x="' + (20 + c * 270) + '" y="' + (y0 + r * 26) + '" width="14" height="14" style="fill:' + q[1] + '"/>' + U.texto(40 + c * 270, y0 + 12 + r * 26, q[0], { t: 12 }); });
      M.svg.innerHTML = s;
      M.lec.textContent = "Año " + a + " (cifras aproximadas y redondeadas; verifica en Ember, IEA y SENER). " +
        (zona !== "mundo" ? "México: renovables (hidro, eólica, solar, geotermia y bio) ≈ " + f(ren(mx), 0) + " %; gas natural ≈ " + mx[1] + " %. " : "") +
        (zona !== "mexico" ? "Mundo: renovables ≈ " + f(ren(mu), 0) + " %; carbón ≈ " + mu[0] + " %." : "");
    }
    pintar();
  };

  // ---------- S2 Efecto invernadero ----------
  SIMS.S2 = function (cont) {
    var ppm = 420, t = 0;
    var M = U.marco(cont, "0 0 560 290", "Efecto invernadero: radiación solar e infrarroja");
    U.rango(M.ctr, { et: "CO₂ en la atmósfera", min: 280, max: 840, paso: 10, val: ppm, fmt: function (x) { return x + " ppm" + (x === 280 ? " (antes de la industria)" : x >= 415 && x <= 430 ? " (hoy, aprox.)" : ""); }, cambio: function (x) { ppm = x; } });
    U.bucle(M.svg, function (dt, tt) {
      var dT = 3 * Math.log(ppm / 280) / Math.LN2, atrap = Math.min(0.95, 0.55 + 0.12 * Math.log(ppm / 280) / Math.LN2);
      var s = '<rect x="0" y="0" width="560" height="290" style="fill:var(--panel2)"/>' + U.sol(50, 45, 18);
      s += '<path d="M0 95 Q280 ' + (70 - (ppm - 280) / 30) + ' 560 95" fill="none" style="stroke:#94a3b8" stroke-width="' + (6 + (ppm - 280) / 30) + '" opacity=".6"/>' + U.texto(400, 80, "Gases de efecto invernadero", { t: 12 });
      s += '<path d="M0 240 Q280 200 560 240 V290 H0 Z" style="fill:#16a34a" opacity=".7"/>';
      var fase = reducido ? 0.5 : (tt * 0.4) % 1;
      for (var k = 0; k < 4; k++) { var x = 120 + k * 90; s += U.flecha(x, 30, x + 30, 215, "#f59e0b", 2.5); }
      for (var j = 0; j < 6; j++) { var x2 = 110 + j * 70, sube = j / 6 < 1 - atrap; s += U.flecha(x2, 225, x2 + 15, sube ? 20 : 105, "#dc2626", 2); if (!sube) s += U.flecha(x2 + 15, 108, x2 + 30, 222, "#dc2626", 1.5); }
      s += U.texto(20, 275, "Calentamiento de equilibrio estimado: +" + f(dT, 1) + " °C respecto a la era preindustrial", { t: 13, b: true, c: "#052e16" });
      M.svg.innerHTML = s;
      M.lec.textContent = "Naranja: luz solar que entra. Rojo: calor (infrarrojo) que la Tierra emite; parte escapa y parte regresa por los gases.\n" +
        "Con " + ppm + " ppm de CO₂, el calentamiento a largo plazo sería de unos " + f(dT, 1) + " °C (estimación simple: unos 3 °C por cada duplicación del CO₂). Quemar combustibles fósiles para generar electricidad es una de las principales fuentes de CO₂.";
    });
  };

  // ---------- S13 Curva del pato ----------
  SIMS.S13 = function (cont) {
    var sol = 25, viento = 10, alm = 0;
    var M = U.marco(cont, "0 0 560 300", "Demanda total y demanda neta de una red durante el día");
    U.rango(M.ctr, { et: "Energía solar en la red", min: 0, max: 60, val: sol, fmt: function (x) { return x + " % de la energía del día"; }, cambio: function (x) { sol = x; pintar(); } });
    U.rango(M.ctr, { et: "Energía eólica", min: 0, max: 40, val: viento, fmt: function (x) { return x + " %"; }, cambio: function (x) { viento = x; pintar(); } });
    U.rango(M.ctr, { et: "Almacenamiento (baterías)", min: 0, max: 30, val: alm, fmt: function (x) { return x + " % de la energía del día"; }, cambio: function (x) { alm = x; pintar(); } });
    var DEM = [0.78, 0.74, 0.72, 0.71, 0.72, 0.76, 0.85, 0.92, 0.95, 0.97, 0.99, 1.0, 1.01, 1.02, 1.03, 1.04, 1.06, 1.12, 1.2, 1.22, 1.18, 1.08, 0.95, 0.85];
    var PS = U.perfilSolar(), tot = DEM.reduce(function (a, b) { return a + b; }, 0);
    function pintar() {
      var dem = [], net = [], netA = [], minN = 9, maxN = 0, rampa = 0, carga = 0, cap = alm / 100 * tot, exc = 0;
      var netos = DEM.map(function (d, h) { return d - sol / 100 * tot * PS[h] - viento / 100 * tot / 24 * (0.8 + 0.4 * Math.cos((h - 3) / 24 * 2 * Math.PI)); });
      var carga0 = 0; netos.forEach(function (n) { if (n < 0.75) carga0 += 0.75 - n; }); carga0 = Math.min(carga0, cap);
      var pico = netos.map(function (n, h) { return h >= 17 && h <= 22 ? n : 0; }), sumaP = pico.reduce(function (a, b) { return a + b; }, 0);
      var resto = carga0;
      netos.forEach(function (n, h) {
        var a = n;
        if (n < 0.75 && resto > 0) { var c = Math.min(0.75 - n, carga0); a = n + c; }
        if (h >= 17 && h <= 22 && sumaP > 0) a = n - carga0 * 0.9 * pico[h] / sumaP;
        dem.push([h + 0.5, DEM[h]]); net.push([h + 0.5, n]); netA.push([h + 0.5, a]);
        if (n < 0) exc -= n; minN = Math.min(minN, a); maxN = Math.max(maxN, a);
      });
      for (var h = 14; h < 19; h++) rampa = Math.max(rampa, netA[h + 1][1] - netA[h][1]);
      var series = [{ p: dem, c: "var(--muted)", guion: true }, { p: net, c: "#f59e0b" }]; if (alm > 0) series.push({ p: netA, c: "var(--accent)", ancho: 3 });
      var g = U.grafica(60, 20, 460, 210, { x0: 0, x1: 24, y0: -0.4, y1: 1.4 }, series, { xt: [0, 6, 12, 18, 24], yt: [0, 0.5, 1], fy: function (v) { return f(v * 100, 0) + "%"; }, x: "Hora del día", y: "Gris: demanda · naranja: demanda neta" + (alm > 0 ? " · verde: con baterías" : "") });
      M.svg.innerHTML = g.svg + '<line x1="60" y1="' + g.Y(0) + '" x2="520" y2="' + g.Y(0) + '" stroke="currentColor"/>';
      M.lec.textContent = "Demanda neta = demanda − solar − eólica: es lo que deben cubrir las centrales que se pueden controlar.\n" +
        "Mínimo al mediodía: " + f(minN * 100, 0) + " % · Pico de la noche: " + f(maxN * 100, 0) + " % · Rampa más fuerte en la tarde: " + f(rampa * 100, 0) + " % por hora." + (exc > 0.01 && alm === 0 ? " Hay excedentes al mediodía que se tendrían que recortar." : "") + (alm > 0 ? " Las baterías guardan energía del mediodía y la entregan en la noche: la curva se aplana." : "");
    }
    pintar();
  };
})();
