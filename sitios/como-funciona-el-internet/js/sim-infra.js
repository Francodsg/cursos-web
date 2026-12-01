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
  // ---------- S12. Cobertura wifi en una casa ----------
  S.S12 = function (c) {
    var W = 16, H = 10, T = 30, router = { x: 2, y: 1 };
    // Muros: [x1, y1, x2, y2, pérdida en dB a 2,4 GHz, nombre]
    var MUROS = [[8, 0, 8, 3, 8, "ladrillo"], [8, 4, 8, 5, 8, "ladrillo"], [8, 4, 16, 4, 8, "ladrillo"], [0, 5, 7, 5, 8, "ladrillo"], [6, 5, 6, 10, 8, "ladrillo"], [9, 5, 9, 10, 12, "concreto"], [6, 5, 9, 5, 12, "concreto"], [14, 1, 14, 3, 20, "refrigerador (metal)"]];
    var CUARTOS = [["Sala", 0, 0, 8, 5], ["Cocina", 8, 0, 16, 4], ["Recámara 1", 0, 5, 6, 10], ["Baño", 6, 5, 9, 10], ["Recámara 2", 9, 4, 16, 10]];
    var BANDA = { "2.4": [2400, 1], "5": [5200, 1.5], "6": [6200, 1.8] };
    var dib = U.el("div"); c.appendChild(dib);
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var banda = U.seleccion(ctrl, "s12-b", "Banda", [["2.4", "2,4 GHz (más alcance)"], ["5", "5 GHz (más velocidad)"], ["6", "6 GHz (wifi 6E/7)"]], "2.4", pintar);
    var pos = U.seleccion(ctrl, "s12-p", "Ubicación del router (o toca un cuadro)", [["2,1", "Esquina de la sala (junto a la ventana)"], ["7,4", "Centro de la casa (pasillo)"], ["15,1", "Cocina, detrás del refrigerador"], ["12,7", "Recámara 2"]], "2,1", function (v) { var q = v.split(","); router = { x: +q[0], y: +q[1] }; pintar(); });
    var lec = U.lectura(c);
    function cruza(a, b, m) { function o(p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); } var p1 = [m[0], m[1]], p2 = [m[2], m[3]]; return o(a, b, p1) * o(a, b, p2) < 0 && o(p1, p2, a) * o(p1, p2, b) < 0; }
    function senal(cx, cy) {
      var f = BANDA[banda.value], a = [router.x + 0.5, router.y + 0.5], b = [cx + 0.5, cy + 0.5], d = Math.max(0.5, Math.hypot(a[0] - b[0], a[1] - b[1]));
      var pl = 20 * Math.log10(f[0]) + 30 * Math.log10(d) - 27.55, muros = 0;
      MUROS.forEach(function (m) { if (cruza(a, b, m)) muros += m[4] * f[1]; });
      return 20 - pl - muros;
    }
    function color(r) { return r > -55 ? "var(--ok)" : r > -67 ? "#65a30d" : r > -75 ? "var(--warn-line)" : "var(--no)"; }
    function pintar() {
      var sv = U.svg("0 0 " + W * T + " " + (H * T + 40), "Plano de una casa con la intensidad del wifi en cada punto"), prom = {};
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var r = senal(x, y); sv += '<rect data-x="' + x + '" data-y="' + y + '" x="' + x * T + '" y="' + y * T + '" width="' + T + '" height="' + T + '" fill="' + color(r) + '" fill-opacity=".45" stroke="var(--line)" stroke-width=".5" style="cursor:pointer"/>';
        CUARTOS.forEach(function (q) { if (x >= q[1] && x < q[3] && y >= q[2] && y < q[4]) { (prom[q[0]] = prom[q[0]] || []).push(r); } });
      }
      MUROS.forEach(function (m) { sv += '<line x1="' + m[0] * T + '" y1="' + m[1] * T + '" x2="' + m[2] * T + '" y2="' + m[3] * T + '" stroke="' + (m[5].indexOf("metal") >= 0 ? "var(--muted)" : "currentColor") + '" stroke-width="' + (m[5] === "concreto" ? 7 : m[5].indexOf("metal") >= 0 ? 9 : 4) + '"/>'; });
      CUARTOS.forEach(function (q) { sv += '<text x="' + ((q[1] + q[3]) / 2 * T) + '" y="' + ((q[2] + q[4]) / 2 * T) + '" text-anchor="middle" font-size="12" font-weight="700">' + q[0] + "</text>"; });
      sv += '<circle cx="' + (router.x + 0.5) * T + '" cy="' + (router.y + 0.5) * T + '" r="10" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/><text x="' + (router.x + 0.5) * T + '" y="' + ((router.y + 0.5) * T + 4) + '" text-anchor="middle" font-size="10" fill="var(--accent-ink)">R</text>';
      [["excelente", "var(--ok)"], ["buena", "#65a30d"], ["regular", "var(--warn-line)"], ["mala", "var(--no)"]].forEach(function (l, i) { sv += '<rect x="' + (10 + i * 115) + '" y="' + (H * T + 14) + '" width="14" height="14" fill="' + l[1] + '" fill-opacity=".6"/><text x="' + (30 + i * 115) + '" y="' + (H * T + 26) + '" font-size="12">' + l[0] + "</text>"; });
      dib.innerHTML = sv + "</svg>";
      dib.querySelectorAll("rect[data-x]").forEach(function (r) { r.addEventListener("click", function () { router = { x: +r.getAttribute("data-x"), y: +r.getAttribute("data-y") }; pintar(); }); });
      lec.textContent = "Señal promedio por cuarto (dBm; más cerca de 0 es mejor; −67 basta para video):\n" + CUARTOS.map(function (q) { var v = prom[q[0]], m = v.reduce(function (a, b) { return a + b; }, 0) / v.length; return "• " + q[0] + ": " + U.fmt(m, 0) + " dBm" + (m > -67 ? " ✓" : m > -75 ? " (regular)" : " ✗ zona débil"); }).join("\n") + "\nMuros: ladrillo (delgado), concreto (grueso) y el refrigerador (metal).";
    }
    pintar();
  };

  // ---------- S13. Celdas y traspaso (4G y 5G) ----------
  S.S13 = function (c) {
    var MODOS = { "4g": ["4G (banda baja y media)", 230, 60], "5gm": ["5G en banda media", 150, 400], "5gmm": ["5G en ondas milimétricas", 55, 1500] };
    var dib = U.el("div"); c.appendChild(dib); var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var modo = U.seleccion(ctrl, "s13-m", "Red", Object.keys(MODOS).map(function (k) { return [k, MODOS[k][0]]; }), "4g", function () { celda = -1; reg = []; pintar(); });
    var pos = U.rango(ctrl, "s13-x", "Posición del celular en la calle", 0, 500, 1, 20, function (v) { return U.fmt(v * 4) + " m"; }, function () { pintar(); });
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var lec = U.lectura(c);
    var celda = -1, reg = [];
    function antenas() { var r = MODOS[modo.value][1], sep = r * 1.4, a = []; for (var x = 30; x <= 520; x += sep) a.push(x); return a; }
    function pintar() {
      var m = MODOS[modo.value], r = m[1], ant = antenas(), x = pos.valor(), mejor = -1, md = 1e9;
      ant.forEach(function (ax, i) { var d = Math.abs(ax - x); if (d < md) { md = d; mejor = i; } });
      var cubierto = md <= r;
      if (cubierto && mejor !== celda) { if (celda >= 0) reg.push("Traspaso: de la antena " + (celda + 1) + " a la " + (mejor + 1) + " (en " + U.fmt(x * 4) + " m)"); celda = mejor; }
      if (!cubierto && celda !== -2) { reg.push("Sin cobertura en " + U.fmt(x * 4) + " m"); celda = -2; }
      var sv = U.svg("0 0 520 190", "Calle con antenas celulares y un celular que se mueve");
      ant.forEach(function (ax, i) { sv += '<circle cx="' + ax + '" cy="110" r="' + r + '" fill="' + (i === mejor && cubierto ? "var(--senal-soft)" : "var(--accent-soft)") + '" fill-opacity=".5" stroke="var(--accent)" stroke-dasharray="4 3"/><path d="M' + ax + " 110 l-6 30 h12 z" + '" fill="currentColor"/><circle cx="' + ax + '" cy="106" r="4" fill="var(--paq)"/><text x="' + ax + '" y="158" text-anchor="middle" font-size="10">antena ' + (i + 1) + "</text>"; });
      sv += '<line x1="0" y1="140" x2="520" y2="140" stroke="var(--line)" stroke-width="3"/><rect x="' + (x - 6) + '" y="124" width="12" height="18" rx="2" fill="var(--ink)"/>' + (cubierto ? '<line x1="' + x + '" y1="124" x2="' + ant[mejor] + '" y2="106" stroke="var(--senal)" stroke-width="2"/>' : "");
      dib.innerHTML = sv + "</svg>";
      var vel = cubierto ? m[2] * Math.max(0.15, 1 - md / r) : 0;
      lec.textContent = (cubierto ? "Conectado a la antena " + (mejor + 1) + " · velocidad estimada ≈ " + U.fmt(vel, 0) + " Mbps" : "✗ Sin cobertura: demasiado lejos de las antenas.") + "\nAntenas necesarias para esta calle de 2 km: " + ant.length + " (radio ≈ " + U.fmt(r * 4) + " m).\n" + reg.slice(-4).join("\n");
    }
    U.boton(bt, "Caminar por la calle", function () { var id = U.cada(function () { var v = pos.valor() + 4; if (v > 500) { U.parar(id); return; } pos.poner(v); }, 60); });
    pintar(); lec.textContent += "\nMueve el celular o pulsa «Caminar».";
  };
  // ---------- S14. Balanceador de carga ----------
  S.S14 = function (c) {
    var CAP = 500, n = 2, demanda = 300, auto = false, dib = U.el("div"); c.appendChild(dib);
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var dem = U.rango(ctrl, "s14-d", "Usuarios que llegan por segundo", 100, 60000, 100, 300, function (v) { return U.fmt(v); }, function (v) { demanda = v; pintar(); });
    var sel = U.seleccion(ctrl, "s14-a", "Escalado automático", [["no", "Desactivado (tú agregas servidores)"], ["si", "Activado (la nube agrega servidores sola)"]], "no", function (v) { auto = v === "si"; });
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var lec = U.lectura(c);
    function pintar() {
      var cap = n * CAP, carga = demanda / cap, rech = Math.max(0, demanda - cap), resp = carga < 0.7 ? 80 : carga < 1 ? 80 + 600 * (carga - 0.7) : 2000 + 3000 * Math.min(1, carga - 1);
      var vis = Math.min(n, 40), sv = U.svg("0 0 520 170", "Balanceador repartiendo usuarios entre servidores");
      sv += '<rect x="10" y="60" width="90" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="55" y="80" text-anchor="middle" font-size="11" font-weight="700">Balanceador</text><text x="55" y="96" text-anchor="middle" font-size="10">' + U.fmt(demanda) + "/s</text>";
      var w = Math.min(22, 400 / vis - 2);
      for (var i = 0; i < vis; i++) { var x = 115 + i * (w + 2), h = 110 * Math.min(1, carga), col = carga < 0.7 ? "var(--ok)" : carga < 1 ? "var(--warn-line)" : "var(--no)"; sv += '<rect x="' + x + '" y="20" width="' + w + '" height="110" fill="var(--panel2)" stroke="var(--line)"/><rect x="' + x + '" y="' + (130 - h) + '" width="' + w + '" height="' + h + '" fill="' + col + '"/>'; }
      sv += '<text x="115" y="150" font-size="11">' + n + " servidor(es)" + (n > vis ? " (se muestran " + vis + ")" : "") + " · capacidad " + U.fmt(cap) + " peticiones/s</text></svg>";
      dib.innerHTML = sv;
      lec.textContent = "Carga de cada servidor: " + U.fmt(Math.min(carga, 9.99) * 100, 0) + " %\nTiempo de respuesta ≈ " + U.fmt(resp, 0) + " ms" + (rech ? "\n✗ Se rechazan ≈ " + U.fmt(rech) + " peticiones por segundo (" + U.fmt(rech / demanda * 100, 0) + " %): la página «se cae» para muchos." : carga > 0.7 ? "\n⚠ Cerca del límite: conviene agregar servidores." : "\n✓ Todo bien: los usuarios reciben respuesta rápida.");
    }
    U.boton(bt, "+ 1 servidor", function () { n = Math.min(200, n + 1); pintar(); });
    U.boton(bt, "+ 10 servidores", function () { n = Math.min(200, n + 10); pintar(); }, true);
    U.boton(bt, "− 1 servidor", function () { n = Math.max(1, n - 1); pintar(); }, true);
    U.boton(bt, "Simular la venta de boletos", function () {
      var t = 0; var id = U.cada(function () {
        t++; var v = t < 20 ? 300 + t * t * 140 : t < 40 ? 56000 : Math.max(300, 56000 - (t - 40) * 3000); dem.poner(Math.min(60000, Math.round(v / 100) * 100));
        if (auto && t % 3 === 0 && demanda > n * CAP * 0.7) n = Math.min(200, n + Math.ceil((demanda / (CAP * 0.7) - n) / 2));
        if (auto && demanda < n * CAP * 0.3 && n > 2) n--;
        pintar(); if (t > 60) U.parar(id);
      }, 250);
    }, true);
    pintar();
  };
  // ---------- S15. Centro de datos: energía, temperatura y fallas ----------
  S.S15 = function (c) {
    var st, dib = U.el("div"); c.appendChild(dib);
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var dis = U.seleccion(ctrl, "s15-d", "Diseño", [["t1", "Tier I: sin UPS ni generador, un solo aire"], ["t3", "Tier III: UPS, generador y aire N+1"]], "t3", reiniciar);
    var carga = U.rango(ctrl, "s15-c", "Carga de los servidores", 10, 100, 5, 60, function (v) { return v + " %"; });
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var lec = U.lectura(c); var reg = U.el("div", { "class": "registro", "aria-live": "polite" }); c.appendChild(reg);
    function reiniciar() { st = { red: true, ups: 100, gen: false, genT: 0, aires: dis.value === "t3" ? 3 : 1, temp: 24, on: true, t: 0, log: ["Todo normal."] }; }
    function log(m) { st.log.push("[" + st.t + " s] " + m); }
    function paso() {
      st.t += 5; var t3 = dis.value === "t3";
      // Energía
      var energia = st.red;
      if (!st.red) {
        if (t3) { if (!st.gen) { st.genT += 5; st.ups = Math.max(0, st.ups - 12); if (st.genT >= 15) { st.gen = true; log("El generador arrancó y alimenta todo; el UPS se recarga."); } } else st.ups = Math.min(100, st.ups + 5); energia = st.gen || st.ups > 0; }
        else energia = false;
      } else if (st.ups < 100) st.ups = Math.min(100, st.ups + 5);
      if (!energia && st.on) { st.on = false; log("✗ Sin energía: los servidores se apagaron de golpe. Servicio caído."); }
      if (energia && !st.on && st.temp < 40) { st.on = true; log("Los servidores vuelven a encender (tardan minutos en recuperar todos los servicios)."); }
      // Temperatura
      var calor = st.on ? carga.valor() / 100 : 0, capFrio = (t3 ? st.aires / 2 : st.aires) * (energia ? 1 : 0);
      var objetivo = 22 + 30 * Math.max(0, calor - capFrio * 0.9);
      st.temp += (objetivo - st.temp) * 0.25;
      if (st.temp > 40 && st.on) { st.on = false; log("✗ Sobrecalentamiento: los servidores se apagaron para protegerse."); }
      pintar();
    }
    function pintar() {
      var sv = U.svg("0 0 520 170", "Panel del centro de datos"), temp = st.temp, col = temp < 30 ? "var(--ok)" : temp < 37 ? "var(--warn-line)" : "var(--no)";
      function caja(x, t, v, c2) { return '<rect x="' + x + '" y="20" width="115" height="70" rx="8" fill="var(--panel)" stroke="' + c2 + '" stroke-width="2"/><text x="' + (x + 57) + '" y="44" text-anchor="middle" font-size="11">' + t + '</text><text x="' + (x + 57) + '" y="72" text-anchor="middle" font-size="16" font-weight="700">' + v + "</text>"; }
      sv += caja(5, "Red eléctrica", st.red ? "✓ sí" : "✗ cortada", st.red ? "var(--ok)" : "var(--no)");
      sv += caja(132, "UPS (baterías)", dis.value === "t3" ? U.fmt(st.ups, 0) + " %" : "no hay", dis.value === "t3" ? "var(--accent)" : "var(--muted)");
      sv += caja(259, "Generador", dis.value === "t3" ? (st.gen ? "✓ encendido" : st.red ? "en espera" : "arrancando…") : "no hay", st.gen ? "var(--ok)" : "var(--muted)");
      sv += caja(386, "Aires acondicionados", st.aires + (dis.value === "t3" ? " de 3" : " de 1"), st.aires ? "var(--senal)" : "var(--no)");
      sv += '<rect x="5" y="110" width="510" height="22" rx="6" fill="var(--panel2)"/><rect x="5" y="110" width="' + Math.min(510, Math.max(5, (temp - 15) / 35 * 510)).toFixed(0) + '" height="22" rx="6" fill="' + col + '"/><text x="12" y="126" font-size="12" font-weight="700">Temperatura del pasillo frío: ' + U.fmt(temp, 1) + " °C</text>";
      sv += '<text x="5" y="155" font-size="13" font-weight="700" fill="' + (st.on ? "var(--ok)" : "var(--no)") + '">' + (st.on ? "● Servicio funcionando" : "● Servicio caído") + "</text></svg>";
      dib.innerHTML = sv; reg.textContent = st.log.slice(-6).join("\n");
      lec.textContent = "Tiempo simulado: " + st.t + " s (cada paso = 5 s).";
    }
    U.boton(bt, "Cortar la luz de la red", function () { if (st.red) { st.red = false; log("Se cortó la luz de la red." + (dis.value === "t3" ? " El UPS entrega energía sin interrupción." : "")); } });
    U.boton(bt, "Falla un aire acondicionado", function () { if (st.aires > 0) { st.aires--; log("Falló un aire acondicionado. Quedan " + st.aires + "."); } }, true);
    U.boton(bt, "Volver la luz", function () { if (!st.red) { st.red = true; st.gen = false; st.genT = 0; log("Regresó la luz de la red; el generador se apaga."); } }, true);
    U.boton(bt, "Reiniciar", function () { reiniciar(); pintar(); }, true);
    reiniciar(); pintar(); U.cada(paso, 700);
  };
  // ---------- S16. Sincronización y conflictos ----------
  S.S16 = function (c) {
    var nube = { txt: "Lista de compras: pan, leche", v: 1, borrado: false }, ap = {}, log = [];
    ["Laptop", "Celular"].forEach(function (n) { ap[n] = { txt: nube.txt, base: 1, cambio: false, con: true }; });
    var vista = U.el("div", { "class": "sim-controles" }); c.appendChild(vista);
    var reg = U.el("div", { "class": "registro", "aria-live": "polite" }); c.appendChild(reg);
    function anota(m) { log.push(m); reg.textContent = log.slice(-7).join("\n"); }
    function subir(n) {
      var a = ap[n]; if (!a.con || !a.cambio) return;
      if (nube.borrado) { anota("☁ El archivo fue borrado en otro aparato; el cambio de " + n + " se guarda como archivo nuevo."); nube.borrado = false; }
      if (a.base === nube.v) { nube.txt = a.txt; nube.v++; a.base = nube.v; a.cambio = false; anota("⬆ " + n + " subió su cambio (versión " + nube.v + ")."); }
      else { anota("⚠ CONFLICTO: " + n + " editó la versión " + a.base + ", pero la nube ya tiene la " + nube.v + ". Se guarda «lista (copia en conflicto de " + n + ").txt» y hay que unirlas a mano."); a.base = nube.v; a.cambio = false; a.txt = nube.txt; }
    }
    function bajar(n) { var a = ap[n]; if (!a.con || a.cambio) return; if (nube.borrado) { if (a.txt !== null) { a.txt = null; anota("⬇ " + n + " recibió el BORRADO: el archivo también desapareció aquí."); } return; } if (a.base !== nube.v) { a.txt = nube.txt; a.base = nube.v; anota("⬇ " + n + " descargó la versión " + nube.v + "."); } }
    function sinc() { Object.keys(ap).forEach(subir); Object.keys(ap).forEach(bajar); pintar(); }
    function pintar() {
      vista.innerHTML = Object.keys(ap).map(function (n) { var a = ap[n]; return '<div class="panel" style="margin:.3rem 0"><b>' + n + "</b> " + (a.con ? '<span class="hecho">● en línea</span>' : '<span class="estado">○ sin conexión</span>') + (a.cambio ? ' <span class="etq">cambios sin subir</span>' : "") + '<label for="s16-' + n + '">Contenido del archivo</label>' + (a.txt === null ? '<p class="estado">(archivo borrado)</p>' : '<input id="s16-' + n + '" type="text" data-n="' + n + '" value="' + esc(a.txt) + '">') + '<div class="botones"><button type="button" class="btn sec" data-con="' + n + '">' + (a.con ? "Quitar conexión" : "Reconectar") + '</button>' + (a.txt === null ? "" : '<button type="button" class="btn sec" data-del="' + n + '">Borrar archivo</button>') + "</div></div>"; }).join("") + '<div class="panel" style="margin:.3rem 0"><b>☁ Nube</b> · versión ' + nube.v + '<p class="mono">' + (nube.borrado ? "(borrado; en la papelera 30 días)" : esc(nube.txt)) + '</p>' + (nube.borrado ? '<button type="button" class="btn sec" data-res="1">Restaurar de la papelera</button>' : "") + "</div>";
    }
    vista.addEventListener("change", function (e) { var n = e.target.getAttribute("data-n"); if (!n) return; ap[n].txt = e.target.value; ap[n].cambio = true; anota("✎ Editaste en " + n + "."); sinc(); });
    vista.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var n = b.getAttribute("data-con"); if (n) { ap[n].con = !ap[n].con; anota(ap[n].con ? "↻ " + n + " se reconectó." : "✈ " + n + " quedó sin conexión."); sinc(); return; }
      n = b.getAttribute("data-del"); if (n) { ap[n].txt = null; ap[n].cambio = false; if (ap[n].con) { nube.borrado = true; nube.v++; ap[n].base = nube.v; anota("🗑 Borraste el archivo en " + n + "; el borrado se sincroniza."); } else anota("🗑 Borraste el archivo en " + n + " (sin conexión)."); sinc(); return; }
      if (b.getAttribute("data-res")) { nube.borrado = false; nube.v++; Object.keys(ap).forEach(function (k) { if (ap[k].txt === null) { ap[k].txt = nube.txt; ap[k].base = nube.v; } }); anota("♻ Restauraste el archivo desde la papelera de la nube."); sinc(); }
    });
    pintar(); anota("Prueba: quita la conexión de los dos, edita en ambos y reconecta. Luego borra el archivo en uno.");
  };
  // ---------- S17. ¿Quién administra qué? (IaaS, PaaS, SaaS) ----------
  S.S17 = function (c) {
    var CAPAS = ["Aplicación (funciones y configuración)", "Datos y usuarios", "Programas de ejecución (lenguajes, bibliotecas)", "Sistema operativo", "Virtualización", "Servidores físicos", "Almacenamiento físico", "Red del centro de datos"];
    // Cuántas capas (de arriba hacia abajo) administra el cliente; los datos y usuarios siempre son del cliente
    var MOD = { propio: ["Servidores propios", 8], iaas: ["IaaS", 4], paas: ["PaaS", 2], saas: ["SaaS", 0], faas: ["Sin servidor (funciones)", 1] };
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var mod = U.seleccion(ctrl, "s17-m", "Modelo", Object.keys(MOD).map(function (k) { return [k, MOD[k][0]]; }), "iaas", pintar);
    var vista = U.el("div"); c.appendChild(vista);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var lec = U.lectura(c);
    function correcto(i) { var n = MOD[mod.value][1]; if (i === 1) return "tu"; if (mod.value === "saas" && i === 0) return "prov"; return i < n ? "tu" : "prov"; }
    function pintar() {
      vista.innerHTML = '<p class="sim-nota">Para cada capa, elige quién la administra en <b>' + MOD[mod.value][0] + "</b>.</p>" + CAPAS.map(function (k, i) { return '<div class="rel-fila"><label for="s17-' + i + '">' + (i + 1) + ". " + esc(k) + '</label><select id="s17-' + i + '" data-i="' + i + '"><option value="">— elige —</option><option value="tu">Tú (el cliente)</option><option value="prov">El proveedor</option></select></div>'; }).join("");
      lec.textContent = "Pista: cuanto más «listo» es el servicio, menos administras tú. Pero tus datos y usuarios siempre son tu responsabilidad.";
    }
    U.boton(bt, "Comprobar", function () {
      var bien = 0, falta = 0, err = [];
      vista.querySelectorAll("select").forEach(function (s) { var i = +s.getAttribute("data-i"); if (!s.value) { falta++; return; } if (s.value === correcto(i)) { bien++; s.style.borderColor = "var(--ok)"; } else { s.style.borderColor = "var(--no)"; err.push(CAPAS[i]); } });
      lec.textContent = falta ? "Te faltan " + falta + " capas por elegir." : bien === CAPAS.length ? "✓ ¡Perfecto! En " + MOD[mod.value][0] + " administras " + CAPAS.filter(function (_, i) { return correcto(i) === "tu"; }).length + " de 8 capas." : "Aciertos: " + bien + " de 8. Revisa: " + err.join("; ") + ".";
    });
    U.boton(bt, "Ver la respuesta", function () { vista.querySelectorAll("select").forEach(function (s) { s.value = correcto(+s.getAttribute("data-i")); s.style.borderColor = ""; }); lec.textContent = MOD[mod.value][0] + ": tú administras " + CAPAS.filter(function (_, i) { return correcto(i) === "tu"; }).join(", ") + "."; }, true);
    pintar();
  };

  // ---------- S30. Órbitas: GEO contra LEO ----------
  S.S30 = function (c) {
    var R = 6371, MU = 398600, C = 299792;
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var orb = U.seleccion(ctrl, "s30-o", "Órbita", [["550", "Órbita baja (LEO) · 550 km"], ["1200", "Órbita baja alta · 1 200 km"], ["8000", "Órbita media (MEO) · 8 000 km"], ["20200", "Navegación GPS · 20 200 km"], ["35786", "Geoestacionaria (GEO) · 35 786 km"]], "550", reiniciar);
    var elev = U.rango(ctrl, "s30-e", "Ángulo mínimo sobre el horizonte", 10, 50, 5, 25, function (v) { return v + "°"; }, calcular);
    var dib = U.el("div"); c.appendChild(dib); var lec = U.lectura(c);
    var ang = 0, id = null;
    function datos() {
      var h = +orb.value, e = elev.valor() * Math.PI / 180;
      var lam = Math.acos(R / (R + h) * Math.cos(e)) - e;              // ángulo central de cobertura
      var frac = (1 - Math.cos(lam)) / 2;                                // fracción de la superficie cubierta
      var T = 2 * Math.PI * Math.sqrt(Math.pow(R + h, 3) / MU) / 60;    // periodo en minutos
      var dist = Math.sqrt(Math.pow(R + h, 2) - Math.pow(R * Math.cos(e), 2)) - R * Math.sin(e); // distancia oblicua en el borde
      var lat = 4 * h / C * 1000, latBorde = 4 * dist / C * 1000;
      var n = h > 35000 ? 3 : Math.ceil(1 / frac * 1.6);
      return { h: h, lam: lam, frac: frac, T: T, lat: lat, latBorde: latBorde, n: n, geo: h > 35000 };
    }
    function calcular() {
      var d = datos();
      var cx = 260, cy = 150, er = 60, rOrb = Math.min(140, er + Math.max(14, Math.log10(1 + d.h / 100) * 34));
      var sv = U.svg("0 0 520 300", "La Tierra con un satélite en su órbita y la zona que cubre");
      sv += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rOrb + '" fill="none" stroke="var(--line)" stroke-dasharray="4 4"/>';
      var a = d.geo ? -Math.PI / 2 : ang - Math.PI / 2, sx = cx + rOrb * Math.cos(a), sy = cy + rOrb * Math.sin(a);
      var l = d.lam, p1 = [cx + er * Math.cos(a - l), cy + er * Math.sin(a - l)], p2 = [cx + er * Math.cos(a + l), cy + er * Math.sin(a + l)];
      sv += '<path d="M' + sx.toFixed(1) + "," + sy.toFixed(1) + " L" + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + " A" + er + "," + er + " 0 0,1 " + p2[0].toFixed(1) + "," + p2[1].toFixed(1) + ' Z" fill="var(--senal)" fill-opacity=".18" stroke="var(--senal)"/>';
      sv += '<circle cx="' + cx + '" cy="' + cy + '" r="' + er + '" fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)"/><text x="' + cx + '" y="' + (cy + 4) + '" font-size="11" text-anchor="middle">Tierra</text>';
      sv += '<rect x="' + (sx - 6).toFixed(1) + '" y="' + (sy - 4).toFixed(1) + '" width="12" height="8" fill="var(--warn-line)" stroke="currentColor"/>';
      sv += '<text x="8" y="18" font-size="11">Altura: ' + U.fmt(d.h, 0) + " km (escala comprimida)</text><text x=\"8\" y=\"34\" font-size=\"11\">Cubre ≈ " + U.fmt(d.frac * 100, d.frac < 0.05 ? 2 : 1) + " % de la superficie</text>";
      dib.innerHTML = sv + "</svg>";
      lec.textContent = "Latencia mínima solo de propagación (subir y bajar, ida y vuelta, satélite justo encima): ≈ " + U.fmt(d.lat, 0) + " ms\n" +
        "En el borde de la cobertura (satélite bajo en el horizonte): ≈ " + U.fmt(d.latBorde, 0) + " ms\n" +
        "Una vuelta a la Tierra: " + (d.geo ? "24 horas (gira junto con la Tierra: parece quieto)" : U.fmt(d.T, 0) + " min (pasa sobre ti y se va)") + "\n" +
        "Satélites necesarios para cubrir casi toda la Tierra: ≈ " + U.fmt(d.n, 0) + (d.geo ? " (más algunos de reserva; no cubren bien los polos)" : " como mínimo (las constelaciones reales usan muchos más para tener capacidad)") + "\n" +
        (d.geo ? "Una antena fija apunta siempre al mismo punto, pero cada consulta tarda medio segundo o más." : "Latencia baja como la de una conexión terrestre, pero hacen falta muchos satélites y una antena que los siga.") + "\nCompruébalo con la herramienta H5. (Valores mínimos: en la práctica se suman equipos, estaciones en tierra y fibra.)";
    }
    function reiniciar() { if (id) { U.parar(id); id = null; } ang = 0; calcular(); var d = datos(); if (!d.geo) id = U.cada(function () { ang += 2 * Math.PI / 120; calcular(); }, 100); }
    reiniciar();
  };
})();
