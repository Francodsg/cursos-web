// Simulaciones de infraestructura: S10 (fibra óptica), S11 (cables submarinos), S12 (cobertura wifi),
// S13 (celdas 4G/5G), S14 (balanceador), S15 (centro de datos), S16 (sincronización), S17 (modelos de nube), S30 (órbitas).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;

  // ---------- S10. Fibra óptica: reflexión total interna ----------
  S.S10 = function (c) {
    var MAT = { fibra: ["Fibra: núcleo 1,48 / revestimiento 1,46", 1.48, 1.46], vidrio: ["Vidrio en el aire: 1,50 / 1,00", 1.5, 1.0], agua: ["Chorro de agua en el aire: 1,33 / 1,00", 1.33, 1.0] };
    var dib = U.el("div"); c.appendChild(dib); var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var mat = U.seleccion(ctrl, "s10-m", "Materiales", Object.keys(MAT).map(function (k) { return [k, MAT[k][0]]; }), "fibra", act);
    var ang = U.rango(ctrl, "s10-a", "Ángulo de la luz respecto a la perpendicular de la pared", 10, 89, 1, 84, function (v) { return v + "°"; }, act);
    var lec = U.lectura(c);
    function act() {
      var m = MAT[mat.value], crit = Math.asin(m[2] / m[1]) * 180 / Math.PI, t = ang.valor(), atrapada = t > crit;
      var y0 = 50, y1 = 110, h = y1 - y0, x = 10, y = (y0 + y1) / 2, sube = true, pts = [[x, y]], dx = h * Math.tan(t * Math.PI / 180), escape = null, rebotes = 0;
      var primero = (y - y0) * Math.tan(t * Math.PI / 180);
      x += primero; y = y0; pts.push([x, y]);
      if (!atrapada) { var r = Math.asin(Math.min(1, m[1] / m[2] * Math.sin(t * Math.PI / 180))); escape = [x + 40 * Math.tan(r), y - 40]; }
      else { while (x < 510) { sube = !sube; x += dx; y = sube ? y0 : y1; pts.push([Math.min(x, 515), y]); rebotes++; if (rebotes > 400) break; } }
      var s = U.svg("0 0 520 170", "Luz dentro de una fibra o un chorro de agua");
      s += '<rect x="0" y="20" width="520" height="120" fill="var(--panel2)"/><rect x="0" y="' + y0 + '" width="520" height="' + h + '" fill="var(--accent-soft)" stroke="var(--accent)"/>';
      s += '<text x="8" y="36" font-size="11" fill="var(--muted)">revestimiento / exterior (n = ' + U.fmt(m[2]) + ')</text><text x="8" y="' + (y1 - 6) + '" font-size="11" fill="var(--muted)">núcleo (n = ' + U.fmt(m[1]) + ")</text>";
      s += '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="none" stroke="var(--paq)" stroke-width="2.5"/>';
      if (escape) s += '<line x1="' + pts[1][0].toFixed(1) + '" y1="' + y0 + '" x2="' + escape[0].toFixed(1) + '" y2="' + escape[1] + '" stroke="var(--no)" stroke-width="2.5" stroke-dasharray="5 3"/><text x="' + Math.min(400, pts[1][0] + 10).toFixed(0) + '" y="30" font-size="12" fill="var(--no)">la luz escapa</text>';
      s += '<text x="10" y="160" font-size="12">' + (atrapada ? "✓ Reflexión total interna: la luz queda atrapada y avanza." : "✗ El ángulo es menor que el crítico: la luz se refracta y sale.") + "</text></svg>";
      dib.innerHTML = s;
      lec.textContent = "Ángulo crítico = arcoseno(" + U.fmt(m[2]) + " ÷ " + U.fmt(m[1]) + ") = " + U.fmt(crit, 1) + "°.\nTu ángulo: " + t + "° → " + (atrapada ? "mayor que el crítico: rebota por completo." : "menor que el crítico: parte de la luz se escapa.") + (mat.value === "fibra" ? "\nEn la fibra real la diferencia entre núcleo y revestimiento es pequeña, por eso la luz debe ir casi paralela al eje: entra por un extremo muy alineada." : "");
    }
    act();
  };

  // ---------- S11. Mapa esquemático de cables submarinos ----------
  S.S11 = function (c) {
    var nodos = [
      { id: "NA", c: "EUA", t: "Estados Unidos", x: 130, y: 50, r: 20 }, { id: "MX", c: "MX", t: "México", x: 60, y: 120, r: 17 }, { id: "CA", c: "CAR", t: "Caribe", x: 190, y: 130, r: 17 },
      { id: "CO", c: "CO", t: "Colombia", x: 160, y: 205, r: 17 }, { id: "CL", c: "CL", t: "Chile", x: 120, y: 280, r: 17 }, { id: "BR", c: "BR", t: "Brasil", x: 290, y: 230, r: 19 },
      { id: "AR", c: "AR", t: "Argentina y Uruguay", x: 220, y: 300, r: 17 }, { id: "EU", c: "EUR", t: "Portugal y España", x: 420, y: 60, r: 20 }, { id: "AF", c: "AFR", t: "África occidental", x: 420, y: 200, r: 18 },
      { id: "AS", c: "ASIA", t: "Asia", x: 30, y: 215, r: 18 }, { id: "IS", c: "ISLA", t: "isla del Pacífico", x: 40, y: 300, r: 18 }
    ];
    var enlaces = [{ a: "NA", b: "EU" }, { a: "NA", b: "MX" }, { a: "NA", b: "CA" }, { a: "MX", b: "CO" }, { a: "CA", b: "CO" }, { a: "NA", b: "CL" }, { a: "CO", b: "CL" }, { a: "NA", b: "BR" }, { a: "BR", b: "AR" }, { a: "CL", b: "AR" }, { a: "BR", b: "EU" }, { a: "EU", b: "AF" }, { a: "BR", b: "AF" }, { a: "MX", b: "AS" }, { a: "CL", b: "AS" }, { a: "AS", b: "IS" }];
    var g, lec, ctrl = U.el("div", { "class": "sim-controles" });
    g = S._grafo(c, nodos, enlaces, { etq: "Mapa esquemático (no a escala) de rutas submarinas entre regiones", ancho: 480, alto: 345, cortable: true, alCortar: revisar });
    c.appendChild(ctrl);
    var de = U.seleccion(ctrl, "s11-a", "Desde", nodos.map(function (n) { return [n.id, n.t]; }), "AR");
    var a = U.seleccion(ctrl, "s11-b", "Hasta", nodos.map(function (n) { return [n.id, n.t]; }), "EU");
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); lec = U.lectura(c);
    function rutas(id) { return enlaces.filter(function (e) { return !e.roto && (e.a === id || e.b === id); }).length; }
    function revisar() { var aisl = nodos.filter(function (n) { return !U.camino(nodos, enlaces, n.id, "NA"); }); lec.textContent = (aisl.length ? "⚠ Sin salida al resto del mundo: " + aisl.map(function (n) { return n.t; }).join(", ") + "." : "Todas las regiones siguen conectadas.") + "\nRutas que le quedan a cada región: " + nodos.map(function (n) { return n.t + ": " + rutas(n.id); }).join(" · "); }
    U.boton(bt, "Enviar datos", function () {
      g.pintar(); var r = U.camino(nodos, enlaces, de.value, a.value);
      if (!r) { lec.textContent = "✗ No hay ninguna ruta: esa región quedó aislada, como Tonga en 2022."; return; }
      var km = 0; for (var i = 1; i < r.length; i++) { var p = g.nodo(r[i - 1]), q = g.nodo(r[i]); km += Math.hypot(p.x - q.x, p.y - q.y) * 28; }
      g.animar(r, 380, function () { lec.textContent = "Ruta: " + r.map(function (x) { return g.nodo(x).t; }).join(" → ") + "\nDistancia aproximada: " + U.fmt(km, 0) + " km → latencia mínima de ida ≈ " + U.fmt(km / 200, 0) + " ms (luz en fibra).\nCorta alguno de estos cables y vuelve a enviar: la ruta cambia y suele alargarse."; });
    });
    U.boton(bt, "Reparar todos los cables", function () { enlaces.forEach(function (e) { e.roto = false; }); g.pintar(); revisar(); }, true);
    lec.textContent = "Cada línea es una ruta de cables submarinos (esquema simplificado, no a escala). Toca una línea para cortarla y mira qué regiones quedan más expuestas.";
  };
})();
