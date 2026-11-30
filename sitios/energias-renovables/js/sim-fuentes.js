// Simulaciones de otras fuentes y del almacenamiento: S8, S9, S10, S11, S14.
(function () {
  "use strict";
  var U = window.SIMU, N = window.NUM, f = N.fmt, fu = N.fmtU, reducido = U.reducido;

  // ---------- S8 Aerogenerador ----------
  SIMS.S8 = function (cont) {
    var v = 9, d = 120, ang = 0;
    var M = U.marco(cont, "0 0 560 300", "Aerogenerador y su curva de potencia");
    U.rango(M.ctr, { et: "Velocidad del viento", min: 0, max: 28, paso: 0.5, val: v, fmt: function (x) { return f(x, 1) + " m/s (" + f(x * 3.6, 0) + " km/h)"; }, cambio: function (x) { v = x; } });
    U.rango(M.ctr, { et: "Diámetro del rotor", min: 20, max: 170, paso: 5, val: d, fmt: function (x) { return x + " m"; }, cambio: function (x) { d = x; } });
    function pot(v, d) { var A = Math.PI * d * d / 4, nom = 4.2e6 * Math.pow(d / 120, 2), pv = 0.5 * 1.225 * A * v * v * v; if (v < 3 || v > 25) return { p: 0, pv: pv, nom: nom }; return { p: Math.min(nom, pv * 0.45), pv: pv, nom: nom }; }
    U.bucle(M.svg, function (dt) {
      var r = pot(v, d), rpm = r.p > 0 ? Math.min(16, 4 + v) * 120 / d * 1.2 : 0; if (!reducido) ang += rpm * 6 * dt;
      var s = '<line x1="120" y1="270" x2="120" y2="110" stroke="currentColor" stroke-width="7"/><rect x="104" y="98" width="40" height="20" rx="5" style="fill:var(--panel2)" stroke="currentColor"/>', L = 40 + d / 3;
      for (var k = 0; k < 3; k++) { var a = (ang + k * 120) * Math.PI / 180; s += '<line x1="120" y1="106" x2="' + (120 + L * Math.cos(a)).toFixed(1) + '" y2="' + (106 + L * Math.sin(a)).toFixed(1) + '" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'; }
      s += '<circle cx="120" cy="106" r="7" style="fill:var(--accent)"/>';
      var pc = []; for (var x = 0; x <= 28; x += 0.25) pc.push([x, pot(x, d).p / 1e6]);
      var ymax = Math.ceil(pot(25, d).nom / 1e6 + 0.5);
      var g = U.grafica(300, 30, 230, 200, { x0: 0, x1: 28, y0: 0, y1: ymax }, [{ p: pc, c: "var(--accent)" }], { xt: [0, 5, 10, 15, 20, 25], yt: [0, ymax], x: "Viento (m/s)", y: "Potencia (MW)" });
      s += g.svg + '<circle cx="' + g.X(v).toFixed(1) + '" cy="' + g.Y(r.p / 1e6).toFixed(1) + '" r="6" style="fill:#f59e0b"/>';
      M.svg.innerHTML = s;
      M.lec.textContent = "Potencia del viento que cruza el rotor: " + fu(r.pv, "W") + " · Potencia generada: " + fu(r.p, "W") + " (nominal " + fu(r.nom, "W") + ")\n" +
        (v < 3 ? "Por debajo de unos 3 m/s (velocidad de arranque) el rotor no gira: no hay suficiente energía." : v > 25 ? "Por arriba de 25 m/s (velocidad de corte) el aerogenerador se frena y pone las aspas «en bandera» para protegerse." : r.p >= r.nom - 1 ? "Ya llegó a su potencia nominal: el control de paso gira las aspas para no pasarse." : "Zona de crecimiento: la potencia sube con el cubo de la velocidad (doble viento ≈ 8 veces la potencia).");
    });
  };

  // ---------- S9 Central hidroeléctrica ----------
  SIMS.S9 = function (cont) {
    var Q = 50, H = 100, t0 = 0;
    var M = U.marco(cont, "0 0 560 290", "Presa, tubería forzada, turbina y generador");
    U.rango(M.ctr, { et: "Caudal de agua", min: 1, max: 400, val: Q, fmt: function (x) { return x + " m³/s"; }, cambio: function (x) { Q = x; } });
    U.rango(M.ctr, { et: "Altura del salto", min: 5, max: 400, val: H, fmt: function (x) { return x + " m"; }, cambio: function (x) { H = x; } });
    U.bucle(M.svg, function (dt, t) {
      var P = 1000 * 9.81 * Q * H * 0.88, nivel = 40 + (400 - H) / 400 * 90, tur = H > 250 && Q < 60 ? "Pelton (gran altura, poco caudal)" : H < 30 ? "Kaplan (poca altura, mucho caudal)" : "Francis (alturas y caudales medios)";
      var s = '<path d="M10 ' + nivel + ' H170 V250 H10 Z" style="fill:#0ea5e9" opacity=".55"/><path d="M170 30 L200 30 L230 260 L170 260 Z" style="fill:var(--panel2)" stroke="currentColor"/>' + U.texto(20, nivel - 6, "Embalse", { t: 12 });
      s += '<path d="M175 ' + (nivel + 30) + ' L380 230" style="stroke:#0369a1" stroke-width="' + (4 + Math.min(14, Q / 25)) + '" fill="none"/>' + U.texto(260, 180, "Tubería forzada", { t: 12 });
      var g = (reducido ? 0 : t * (Q / 50 + H / 100) * 60) % 360;
      s += '<circle cx="400" cy="240" r="22" fill="none" stroke="currentColor" stroke-width="3"/>'; for (var k = 0; k < 6; k++) { var a = (g + k * 60) * Math.PI / 180; s += '<line x1="400" y1="240" x2="' + (400 + 20 * Math.cos(a)).toFixed(1) + '" y2="' + (240 + 20 * Math.sin(a)).toFixed(1) + '" stroke="currentColor" stroke-width="2"/>'; }
      s += '<line x1="400" y1="218" x2="400" y2="150" stroke="currentColor" stroke-width="4"/><rect x="375" y="110" width="50" height="40" rx="6" style="fill:var(--accent)"/>' + U.texto(400, 135, "G", { a: "middle", t: 16, b: true }) + U.texto(400, 100, "Generador", { a: "middle", t: 12 }) + U.texto(440, 245, "Turbina", { t: 12 }) + '<path d="M422 245 H550" style="stroke:#0ea5e9" stroke-width="6" opacity=".6"/>' + U.texto(470, 270, "Río abajo", { t: 11 });
      s += '<path d="M425 125 H540" stroke="currentColor" stroke-width="2"/>' + U.texto(445, 118, fu(P, "W"), { t: 13, b: true });
      M.svg.innerHTML = s;
      M.lec.textContent = "P = ρ·g·Q·H·η = 1000 × 9,81 × " + Q + " × " + H + " × 0,88 = " + fu(P, "W") + "\nTurbina recomendada: " + tur + ". Al duplicar la altura o el caudal se duplica la potencia.";
    });
  };

  // ---------- S10 Planta geotérmica flash ----------
  SIMS.S10 = function (cont) {
    var T = 250, m = 150;
    var M = U.marco(cont, "0 0 560 290", "Planta geotérmica de vapor flash con reinyección");
    U.rango(M.ctr, { et: "Temperatura del yacimiento", min: 120, max: 350, paso: 5, val: T, fmt: function (x) { return x + " °C"; }, cambio: function (x) { T = x; } });
    U.rango(M.ctr, { et: "Fluido extraído de los pozos", min: 20, max: 400, paso: 10, val: m, fmt: function (x) { return x + " kg/s"; }, cambio: function (x) { m = x; } });
    U.bucle(M.svg, function (dt, t) {
      var x = Math.max(0, 4.2 * (T - 160) / 2080), vap = m * x, binario = T < 180, P = binario ? m * 4.2 * (T - 80) * 0.11 / 1000 : vap * 0.45;
      var s = '<rect x="0" y="210" width="560" height="80" style="fill:#78350f" opacity=".35"/>' + U.texto(10, 280, "Yacimiento a " + T + " °C (1 a 3 km de profundidad)", { t: 12 });
      s += '<line x1="70" y1="280" x2="70" y2="120" style="stroke:#dc2626" stroke-width="7"/>' + U.texto(78, 200, "Pozo productor", { t: 11 });
      s += '<rect x="45" y="80" width="70" height="40" rx="8" style="fill:var(--panel2)" stroke="currentColor"/>' + U.texto(80, 105, binario ? "Intercambiador" : "Separador", { a: "middle", t: 11 });
      s += '<path d="M115 95 H220" style="stroke:#e5e7eb" stroke-width="' + (2 + Math.min(10, vap / 6)) + '" opacity=".9"/>' + U.texto(140, 85, binario ? "Fluido orgánico" : "Vapor", { t: 11 });
      var g = (reducido ? 0 : t * (P + 1) * 25) % 360; s += '<polygon points="220,70 280,55 280,135 220,120" style="fill:var(--accent)" opacity=".85"/>' + U.texto(250, 150, "Turbina", { a: "middle", t: 11 }) + '<line x1="280" y1="95" x2="320" y2="95" stroke="currentColor" stroke-width="4"/><circle cx="345" cy="95" r="24" style="fill:var(--panel2)" stroke="currentColor"/>' + U.texto(345, 100, "G", { a: "middle", t: 15, b: true });
      s += '<line x1="345" y1="95" x2="' + (345 + 18 * Math.cos(g * Math.PI / 180)).toFixed(1) + '" y2="' + (95 + 18 * Math.sin(g * Math.PI / 180)).toFixed(1) + '" stroke="currentColor" stroke-width="2"/>';
      s += '<rect x="230" y="160" width="90" height="34" rx="6" style="fill:var(--panel2)" stroke="currentColor"/>' + U.texto(275, 182, "Condensador", { a: "middle", t: 11 }) + '<path d="M250 135 V160" stroke="currentColor" stroke-width="2"/>';
      s += '<path d="M420 40 Q440 120 470 200 H520 Q500 120 520 40 Z" style="fill:var(--panel2)" stroke="currentColor"/>' + U.texto(470, 30, "Torre de enfriamiento", { a: "middle", t: 11 }) + '<path d="M320 177 H440" stroke="currentColor" stroke-width="2"/>';
      s += '<path d="M80 120 V140 H180 V280" style="stroke:#2563eb" stroke-width="5" fill="none"/>' + U.texto(186, 240, "Pozo de reinyección", { t: 11 });
      M.svg.innerHTML = s;
      M.lec.textContent = (binario ? "A menos de unos 180 °C conviene un ciclo binario: el agua caliente calienta un fluido que hierve a baja temperatura y ese vapor mueve la turbina." : "Al bajar la presión en el separador, " + f(x * 100, 0) + " % del fluido se convierte en vapor (" + f(vap, 0) + " kg/s).") +
        "\nPotencia aproximada: " + f(P, 1) + " MW. El agua condensada y la salmuera se reinyectan para no agotar el yacimiento.";
    });
  };

  // ---------- S11 Batería día y noche ----------
  SIMS.S11 = function (cont) {
    var kwp = 3, bat = 10, hora = 20;
    var M = U.marco(cont, "0 0 560 300", "Estado de carga de una batería durante 24 horas");
    U.rango(M.ctr, { et: "Paneles", min: 0.5, max: 8, paso: 0.5, val: kwp, fmt: function (x) { return f(x, 1) + " kWp"; }, cambio: function (x) { kwp = x; pintar(); } });
    U.rango(M.ctr, { et: "Capacidad de la batería", min: 2, max: 30, val: bat, fmt: function (x) { return x + " kWh"; }, cambio: function (x) { bat = x; pintar(); } });
    U.rango(M.ctr, { et: "Ver la hora", min: 0, max: 23, val: hora, fmt: function (x) { return x + ":00"; }, cambio: function (x) { hora = x; pintar(); } });
    var PS = U.perfilSolar(), PC = U.perfilCasa(), CONS = 10;
    function pintar() {
      var soc = bat * 0.5, minS = bat * 0.1, pts = [[0, 50]], falta = 0, sobra = 0, socH = [];
      for (var d = 0; d < 2; d++) for (var h = 0; h < 24; h++) {
        var neto = kwp * 5.5 * 0.8 * PS[h] - CONS * PC[h];
        if (neto > 0) { var ent = neto * 0.95; var lib = bat - soc; if (ent > lib) { sobra += d ? ent - lib : 0; soc = bat; } else soc += ent; }
        else { var nec = -neto / 0.95, disp = soc - minS; if (nec > disp) { falta += d ? (nec - disp) * 0.95 : 0; soc = minS; } else soc -= nec; }
        if (d) { pts.push([h + 1, soc / bat * 100]); socH[h] = soc / bat * 100; }
      }
      pts[0] = [0, pts[pts.length - 1][1]];
      var g = U.grafica(60, 20, 460, 200, { x0: 0, x1: 24, y0: 0, y1: 100 }, [{ p: pts, c: "var(--accent)", area: true }], { xt: [0, 6, 12, 18, 24], yt: [0, 50, 100], x: "Hora", y: "Estado de carga (%)" });
      var s = g.svg + '<line x1="' + g.X(hora + 1) + '" y1="20" x2="' + g.X(hora + 1) + '" y2="220" style="stroke:#f59e0b" stroke-width="2"/>' + U.texto(60, 270, "A las " + hora + ":00 la batería está al " + f(socH[hora], 0) + " %", { t: 14, b: true });
      M.svg.innerHTML = s;
      M.lec.textContent = "Consumo de la casa: " + CONS + " kWh al día · Producción: " + f(kwp * 5.5 * 0.8, 1) + " kWh al día · Se reserva un 10 % para cuidar la batería.\n" +
        (falta > 0.05 ? "Faltan " + f(falta, 1) + " kWh al día: de noche se acabaría la energía (en un sistema interconectado la red los cubre)." : "La batería alcanza para toda la noche.") + (sobra > 0.05 ? " Sobran " + f(sobra, 1) + " kWh al día que no caben en la batería." : "");
    }
    pintar();
  };

  // ---------- S14 Electrolizador de hidrógeno ----------
  SIMS.S14 = function (cont) {
    var P = 10, ef = 65, bur = [];
    var M = U.marco(cont, "0 0 560 280", "Electrolizador que separa el agua en hidrógeno y oxígeno");
    U.rango(M.ctr, { et: "Potencia eléctrica renovable", min: 1, max: 100, val: P, fmt: function (x) { return x + " MW"; }, cambio: function (x) { P = x; } });
    U.rango(M.ctr, { et: "Eficiencia del electrolizador", min: 50, max: 80, val: ef, fmt: function (x) { return x + " %"; }, cambio: function (x) { ef = x; } });
    U.bucle(M.svg, function (dt) {
      var kgH = P * 1000 * ef / 100 / 33.3, kwhKg = 33.3 / (ef / 100);
      if (Math.random() < dt * (5 + P / 4)) { bur.push({ x: 150 + Math.random() * 60, y: 230, h: 1 }); if (Math.random() < 0.5) bur.push({ x: 330 + Math.random() * 60, y: 230, h: 0 }); }
      bur.forEach(function (b) { b.y -= dt * 70; }); bur = bur.filter(function (b) { return b.y > 70; });
      var s = '<rect x="120" y="70" width="300" height="180" rx="10" style="fill:#0ea5e9" opacity=".25" stroke="currentColor"/><line x1="270" y1="70" x2="270" y2="250" stroke="currentColor" stroke-dasharray="4 4"/>' + U.texto(270, 265, "Membrana", { a: "middle", t: 11 });
      s += '<rect x="170" y="90" width="12" height="150" style="fill:#64748b"/><rect x="360" y="90" width="12" height="150" style="fill:#64748b"/>' + U.texto(176, 60, "Cátodo (−): H₂", { a: "middle", t: 12 }) + U.texto(366, 60, "Ánodo (+): O₂", { a: "middle", t: 12 });
      s += U.sol(50, 60, 14) + '<path d="M60 90 V150 H170" fill="none" stroke="currentColor" stroke-width="2"/><path d="M372 160 H480 V90" fill="none" stroke="currentColor" stroke-width="2"/>' + U.texto(20, 120, "Electricidad", { t: 11 }) + U.texto(20, 134, "solar o eólica", { t: 11 });
      bur.forEach(function (b) { s += '<circle cx="' + b.x.toFixed(1) + '" cy="' + b.y.toFixed(1) + '" r="' + (b.h ? 4 : 6) + '" style="fill:' + (b.h ? "#e0f2fe" : "#fecaca") + '" stroke="currentColor" stroke-width=".7"/>'; });
      M.svg.innerHTML = s;
      M.lec.textContent = "Producción: " + f(kgH, 0) + " kg de hidrógeno por hora (" + f(kgH * 24 / 1000, 1) + " toneladas al día) · Consumo: " + f(kwhKg, 1) + " kWh por kg · Agua: unos " + f(kgH * 9, 0) + " litros por hora.\n" +
        "2 H₂O → 2 H₂ + O₂. Es «verde» solo si la electricidad es renovable; un kg de hidrógeno guarda 33,3 kWh.";
    });
  };
})();
