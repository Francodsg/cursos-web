// Simulaciones de redes: S1 (red de redes), S2 (bits), S3 (ancho de banda y latencia), S4 (viaje de un paquete),
// S5 (paquetes perdidos y desordenados), S6 (capas), S7 (TCP contra UDP), S8 (DHCP y NAT), S9 (DNS), S13 (celdas).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;

  // Dibuja un grafo de nodos y enlaces; los enlaces se pueden cortar con un clic o con el teclado.
  function grafo(cont, nodos, enlaces, opc) {
    var w = opc.ancho || 520, h = opc.alto || 300;
    var dib = U.el("div");
    cont.appendChild(dib);
    function pintar(resaltar, posPaq) {
      var s = U.svg("0 0 " + w + " " + h, opc.etq);
      enlaces.forEach(function (e, i) {
        var a = nodos.filter(function (n) { return n.id === e.a; })[0], b = nodos.filter(function (n) { return n.id === e.b; })[0];
        var usado = resaltar && resaltar.some(function (x, k) { return k > 0 && ((resaltar[k - 1] === e.a && x === e.b) || (resaltar[k - 1] === e.b && x === e.a)); });
        s += '<line class="enl' + (e.roto ? " roto" : usado ? " usado" : "") + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>';
        if (opc.cortable) s += '<line data-e="' + i + '" tabindex="0" role="button" aria-label="Enlace ' + esc(a.t) + " – " + esc(b.t) + (e.roto ? " (cortado)" : "") + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="transparent" stroke-width="18" style="cursor:pointer"/>';
      });
      nodos.forEach(function (n) {
        var act = resaltar && resaltar.indexOf(n.id) >= 0;
        s += '<circle class="nodo' + (act ? " activo" : "") + '" cx="' + n.x + '" cy="' + n.y + '" r="' + (n.r || 22) + '"/><text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="600">' + esc(n.c || n.id) + '</text><text x="' + n.x + '" y="' + (n.y + (n.r || 22) + 14) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + esc(n.t) + "</text>";
      });
      if (posPaq) s += '<circle class="paquete" cx="' + posPaq[0] + '" cy="' + posPaq[1] + '" r="8"/>';
      dib.innerHTML = s + "</svg>";
      if (opc.cortable) dib.querySelectorAll("[data-e]").forEach(function (l) {
        function tog() { var e = enlaces[+l.getAttribute("data-e")]; e.roto = !e.roto; pintar(); if (opc.alCortar) opc.alCortar(); }
        l.addEventListener("click", tog); l.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); tog(); } });
      });
    }
    function nodo(id) { return nodos.filter(function (n) { return n.id === id; })[0]; }
    // Anima un punto por la ruta; llama fin() al terminar.
    function animar(ruta, msPorSalto, fin, alSalto) {
      var k = 0, t = 0, paso = 30;
      var id = U.cada(function () {
        if (k >= ruta.length - 1) { U.parar(id); pintar(ruta); if (fin) fin(); return; }
        var a = nodo(ruta[k]), b = nodo(ruta[k + 1]); t += paso / msPorSalto;
        if (t >= 1) { t = 0; k++; if (alSalto) alSalto(k); pintar(ruta.slice(0, k + 1)); return; }
        pintar(ruta.slice(0, k + 1), [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t]);
      }, paso);
      return id;
    }
    pintar();
    return { pintar: pintar, animar: animar, nodo: nodo };
  }
  S._grafo = grafo;

  // ---------- S1. Red de redes ----------
  S.S1 = function (c) {
    var nodos = [
      { id: "A", c: "Casa", t: "red de tu casa", x: 60, y: 150 }, { id: "B", c: "ISP 1", t: "tu proveedor", x: 170, y: 70 }, { id: "C", c: "ISP 2", t: "otro proveedor", x: 170, y: 230 },
      { id: "D", c: "IXP", t: "punto de intercambio", x: 290, y: 150, r: 26 }, { id: "E", c: "Tránsito", t: "red internacional", x: 400, y: 70 }, { id: "F", c: "Univ.", t: "red universitaria", x: 400, y: 230 }, { id: "G", c: "Video", t: "centro de datos", x: 480, y: 150 }
    ];
    var enlaces = [{ a: "A", b: "B" }, { a: "A", b: "C" }, { a: "B", b: "D" }, { a: "C", b: "D" }, { a: "B", b: "E" }, { a: "D", b: "E" }, { a: "D", b: "F" }, { a: "E", b: "G" }, { a: "F", b: "G" }, { a: "C", b: "F" }];
    var lec, g = grafo(c, nodos, enlaces, { etq: "Siete redes independientes unidas por enlaces", cortable: true, alCortar: function () { lec.textContent = "Enlaces cortados: " + enlaces.filter(function (e) { return e.roto; }).length + ". Envía el mensaje para ver qué camino toma."; } });
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    U.boton(bt, "Enviar un mensaje de tu casa al centro de datos", function () {
      g.pintar(); var r = U.camino(nodos, enlaces, "A", "G");
      if (!r) { lec.textContent = "✗ No hay ningún camino: cortaste todas las rutas posibles. Tu casa quedó aislada del centro de datos."; return; }
      lec.textContent = "Enviando…";
      g.animar(r, 500, function () { lec.textContent = "✓ Llegó en " + (r.length - 1) + " saltos: " + r.map(function (x) { return g.nodo(x).c; }).join(" → ") + ". Cada red tiene un dueño distinto, pero todas hablan TCP/IP."; });
    });
    U.boton(bt, "Reparar todos los enlaces", function () { enlaces.forEach(function (e) { e.roto = false; }); g.pintar(); lec.textContent = "Todos los enlaces funcionan."; }, true);
    lec = U.lectura(c); lec.textContent = "Toca una línea para cortar o reparar un enlace. Luego envía el mensaje.";
  };
  // ---------- S2. Texto e imagen a bits ----------
  function utf8(ch) { var cp = ch.codePointAt(0), b = []; if (cp < 0x80) b = [cp]; else if (cp < 0x800) b = [0xc0 | cp >> 6, 0x80 | cp & 63]; else if (cp < 0x10000) b = [0xe0 | cp >> 12, 0x80 | cp >> 6 & 63, 0x80 | cp & 63]; else b = [0xf0 | cp >> 18, 0x80 | cp >> 12 & 63, 0x80 | cp >> 6 & 63, 0x80 | cp & 63]; return { cp: cp, bytes: b }; }
  S._utf8 = utf8;
  S.S2 = function (c) {
    var d = U.el("div"); c.appendChild(d);
    d.innerHTML = '<label for="s2-t">Escribe un texto (prueba con tu nombre, una ñ o un emoji)</label><input id="s2-t" type="text" value="Hola, ñandú 🙂" maxlength="40" style="width:100%"><div class="tabla"><table><thead><tr><th>Carácter</th><th>Unicode</th><th>Bytes en UTF-8 (binario)</th></tr></thead><tbody id="s2-tb"></tbody></table></div><div class="sim-lectura" id="s2-r" aria-live="polite"></div><h4>Una imagen de 8 × 8 píxeles en blanco y negro</h4><p class="sim-nota">Toca los cuadros para pintarlos. Cada píxel es 1 bit (negro = 1, blanco = 0).</p><div class="pixeles" id="s2-p" role="group" aria-label="Cuadrícula de 8 por 8 píxeles"></div><div class="bits" id="s2-b"></div>';
    var inp = d.querySelector("#s2-t"), px = d.querySelector("#s2-p"), cara = [0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0];
    function texto() {
      var filas = "", tot = 0; Array.from(inp.value).forEach(function (ch) { var u = utf8(ch); tot += u.bytes.length; filas += "<tr><td>" + (ch === " " ? "(espacio)" : esc(ch)) + "</td><td>U+" + u.cp.toString(16).toUpperCase().padStart(4, "0") + " (" + u.cp + ")</td><td class=\"mono\">" + u.bytes.map(function (b) { return ("0000000" + b.toString(2)).slice(-8); }).join(" ") + "</td></tr>"; });
      d.querySelector("#s2-tb").innerHTML = filas;
      d.querySelector("#s2-r").textContent = Array.from(inp.value).length + " caracteres → " + tot + " bytes → " + tot * 8 + " bits. Las letras básicas usan 1 byte; la ñ y los acentos, 2; los emojis, 4.";
    }
    function imagen() {
      px.innerHTML = cara.map(function (v, i) { return '<button type="button" data-i="' + i + '" class="' + (v ? "on" : "") + '" aria-label="Píxel ' + (i + 1) + (v ? " negro" : " blanco") + '" aria-pressed="' + (v ? "true" : "false") + '"></button>'; }).join("");
      var filas = []; for (var r = 0; r < 8; r++) filas.push(cara.slice(r * 8, r * 8 + 8).join(""));
      d.querySelector("#s2-b").textContent = filas.join(" ") + "\n= 64 bits = 8 bytes. Con color RGB (3 bytes por píxel) serían 192 bytes = 1 536 bits.";
    }
    inp.addEventListener("input", texto);
    px.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var i = +b.getAttribute("data-i"); cara[i] = cara[i] ? 0 : 1; imagen(); px.querySelector('[data-i="' + i + '"]').focus(); });
    texto(); imagen();
  };

  // ---------- S3. Ancho de banda y latencia ----------
  S.S3 = function (c) {
    var ctrl = U.el("div", { "class": "sim-controles" }), dib = U.el("div"), lec;
    c.appendChild(dib); c.appendChild(ctrl);
    var bw = U.rango(ctrl, "s3-bw", "Ancho de banda (carriles)", 1, 1000, 1, 100, function (v) { return v + " Mbps"; }, act);
    var km = U.rango(ctrl, "s3-km", "Distancia al servidor", 10, 20000, 10, 2000, function (v) { return U.fmt(v) + " km"; }, act);
    var tam = U.seleccion(ctrl, "s3-tam", "Qué descargas", [["0.1", "Una página web (≈ 100 kB)"], ["5", "Una foto grande (5 MB)"], ["50", "Una app (50 MB)"], ["4000", "Una película (4 GB)"]], "0.1", act);
    lec = U.lectura(c);
    function act() {
      var b = bw.valor(), d = km.valor(), mb = +tam.value;
      var rtt = 2 * d / 200 + 10;            // ms: fibra a 200 000 km/s + 10 ms de equipos
      var inicio = 3 * rtt;                  // DNS + conexión + cifrado ≈ 3 viajes de ida y vuelta
      var trans = mb * 8 / b * 1000;         // ms
      var tot = inicio + trans, wI = Math.max(2, 460 * inicio / tot), wT = Math.max(2, 460 * trans / tot);
      var carriles = Math.min(10, Math.max(1, Math.round(Math.log10(b) * 3.3)));
      var s = U.svg("0 0 520 170", "Carretera con carriles y distancia");
      for (var i = 0; i < carriles; i++) s += '<rect x="30" y="' + (20 + i * 7) + '" width="' + (60 + 400 * Math.min(1, d / 20000)) + '" height="5" rx="2" fill="var(--panel2)" stroke="var(--line)"/>';
      s += '<text x="30" y="14" font-size="11">' + carriles + " carril(es) ≈ ancho de banda · largo ≈ distancia</text>";
      s += '<text x="30" y="112" font-size="12" font-weight="600">Tiempo total: ' + window.NUM.duracion(tot / 1000) + "</text>";
      s += '<rect x="30" y="122" width="' + wI.toFixed(1) + '" height="22" fill="var(--paq)"/><rect x="' + (30 + wI).toFixed(1) + '" y="122" width="' + wT.toFixed(1) + '" height="22" fill="var(--accent)"/>';
      s += '<text x="30" y="162" font-size="11" fill="var(--paq)">■ esperar respuestas (latencia)</text><text x="260" y="162" font-size="11" fill="var(--accent)">■ transferir los datos (ancho de banda)</text></svg>';
      dib.innerHTML = s;
      lec.textContent = "Ping estimado: " + U.fmt(rtt, 0) + " ms · inicio de la conexión (≈ 3 idas y vueltas): " + U.fmt(inicio, 0) + " ms · transferencia: " + window.NUM.duracion(trans / 1000) + ".\n" + (inicio > trans ? "Aquí manda la LATENCIA: aunque pongas más carriles, casi no mejora. Acercar el servidor (CDN) ayuda más." : "Aquí manda el ANCHO DE BANDA: más carriles reducen el tiempo; la distancia casi no importa.");
    }
    act();
  };
  // ---------- S4. Viaje de un paquete (TTL y traceroute) ----------
  S.S4 = function (c) {
    var nodos = [
      { id: "PC", c: "Tú", t: "192.168.1.23", x: 40, y: 150, r: 20 }, { id: "R1", c: "R1", t: "tu router", x: 120, y: 150, r: 18 }, { id: "R2", c: "R2", t: "proveedor", x: 200, y: 80, r: 18 },
      { id: "R3", c: "R3", t: "proveedor", x: 200, y: 220, r: 18 }, { id: "R4", c: "R4", t: "salida intl.", x: 300, y: 80, r: 18 }, { id: "R5", c: "R5", t: "tránsito", x: 300, y: 220, r: 18 },
      { id: "R6", c: "R6", t: "destino", x: 400, y: 150, r: 18 }, { id: "SV", c: "Serv.", t: "198.51.100.7", x: 480, y: 150, r: 20 }
    ];
    var enlaces = [{ a: "PC", b: "R1" }, { a: "R1", b: "R2" }, { a: "R1", b: "R3" }, { a: "R2", b: "R4" }, { a: "R3", b: "R5" }, { a: "R2", b: "R3" }, { a: "R4", b: "R6" }, { a: "R5", b: "R6" }, { a: "R4", b: "R5" }, { a: "R6", b: "SV" }];
    var lec, ttl, g = grafo(c, nodos, enlaces, { etq: "Red de routers entre tu equipo y un servidor", cortable: true, alCortar: function () { lec.textContent = "Enlace cambiado. Vuelve a enviar."; } });
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    ttl = U.rango(ctrl, "s4-ttl", "TTL inicial del paquete", 1, 10, 1, 8, null);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    U.boton(bt, "Enviar paquete", function () {
      g.pintar(); var r = U.camino(nodos, enlaces, "PC", "SV"); if (!r) { lec.textContent = "✗ No hay camino: el paquete no puede salir. (Repara algún enlace.)"; return; }
      var t0 = ttl.valor(), max = Math.min(r.length - 1, t0), ruta = r.slice(0, max + 1), lleg = r.length - 1 <= t0;
      var log = ["Origen 192.168.1.23 → destino 198.51.100.7 · TTL inicial " + t0];
      g.animar(ruta, 420, function () {
        log.push(lleg ? "✓ Llegó al servidor con TTL " + (t0 - (r.length - 2)) + " (" + (r.length - 1) + " saltos)." : "✗ El TTL llegó a 0 en " + g.nodo(ruta[ruta.length - 1]).c + ": el router descartó el paquete y avisó al origen («tiempo excedido»).");
        lec.textContent = log.join("\n");
      }, function (k) { if (k < ruta.length - 1 || !lleg) { var n = ruta[k]; if (n !== "SV") log.push("Salto " + k + ": " + g.nodo(n).c + " (" + g.nodo(n).t + ") resta 1 → TTL " + (t0 - k)); } lec.textContent = log.join("\n"); });
    });
    U.boton(bt, "Hacer un traceroute", function () {
      g.pintar(); var r = U.camino(nodos, enlaces, "PC", "SV"); if (!r) { lec.textContent = "✗ No hay camino."; return; }
      var filas = ["Traza hacia 198.51.100.7 (máximo 10 saltos):"], acum = 0;
      r.slice(1).forEach(function (id, k) { acum += id === "R4" || id === "R5" ? U.azar(25, 40) : U.azar(1, 6); var mudo = id === "R5" && Math.random() < 0.6; filas.push(" " + (k + 1) + "  " + (mudo ? "*      *      *     (este router no responde, pero sí reenvía)" : [0, 1, 2].map(function () { return (acum + U.azar(-1, 1)).toFixed(0) + " ms"; }).join("  ") + "   " + g.nodo(id).c + " " + g.nodo(id).t)); });
      filas.push("Se envió un paquete con TTL 1, luego 2, 3… Cada router que lo dejó en 0 respondió y así se descubrió el camino.");
      g.pintar(r); lec.textContent = filas.join("\n");
    }, true);
    lec = U.lectura(c); lec.textContent = "Elige el TTL y envía el paquete. Prueba con TTL 3: ¿llega? Toca una línea para cortar un enlace.";
  };

  // ---------- S5. Paquetes perdidos y desordenados ----------
  S.S5 = function (c) {
    var MSJ = "EL INTERNET DIVIDE CADA MENSAJE EN PAQUETES", T = 4, paqs = [], recibidos = {}, envios = 0;
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var perd = U.rango(ctrl, "s5-p", "Probabilidad de perder un paquete", 0, 50, 5, 20, function (v) { return v + " %"; });
    var des = U.seleccion(ctrl, "s5-d", "¿Llegan en desorden?", [["si", "Sí, por caminos distintos"], ["no", "No, en orden"]], "si");
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var vista = U.el("div"); c.appendChild(vista); var lec = U.lectura(c);
    for (var i = 0; i < MSJ.length; i += T) paqs.push({ n: paqs.length + 1, d: MSJ.slice(i, i + T) });
    function pintar(llegados) {
      vista.innerHTML = '<p class="sim-nota">Paquetes en el orden en que llegaron:</p><div class="chip-grupo">' + llegados.map(function (x) { return '<span class="chip' + (x.perdido ? "" : " on") + '" title="Paquete ' + x.n + '">' + (x.perdido ? "✗ #" + x.n + " perdido" : "#" + x.n + " «" + esc(x.d) + "»") + "</span>"; }).join("") + '</div><p class="sim-nota">Mensaje armado por el destino (en orden por número):</p><div class="bits">' + paqs.map(function (x) { return recibidos[x.n] ? esc(x.d) : "▢▢▢▢"; }).join("") + "</div>";
    }
    function enviar(cuales) {
      envios++; var lista = cuales.map(function (x) { return { n: x.n, d: x.d, perdido: Math.random() * 100 < perd.valor() }; });
      if (des.value === "si") lista = window.QUIZ ? window.QUIZ.barajar(lista) : lista;
      lista.forEach(function (x) { if (!x.perdido) recibidos[x.n] = true; });
      pintar(lista);
      var falta = paqs.filter(function (x) { return !recibidos[x.n]; });
      lec.textContent = "Envío " + envios + ": llegaron " + lista.filter(function (x) { return !x.perdido; }).length + " de " + lista.length + ". " + (falta.length ? "Faltan los paquetes " + falta.map(function (x) { return "#" + x.n; }).join(", ") + ". El destino (TCP) pide que se reenvíen solo esos." : "✓ Mensaje completo: «" + MSJ + "». Se necesitaron " + envios + " envío(s).");
      btPedir.disabled = !falta.length;
    }
    U.boton(bt, "Enviar el mensaje", function () { recibidos = {}; envios = 0; enviar(paqs); });
    var btPedir = U.boton(bt, "Pedir los que faltan", function () { enviar(paqs.filter(function (x) { return !recibidos[x.n]; })); }, true); btPedir.disabled = true;
    lec.textContent = "El mensaje se divide en " + paqs.length + " paquetes de " + T + " letras, cada uno con su número. Pulsa «Enviar el mensaje».";
    pintar([]);
  };

  // ---------- S8. Router de casa: DHCP y NAT ----------
  S.S8 = function (c) {
    var PUB = "203.0.113.7", apar = [], nat = [], sigIP = 100, sigPuerto = 40000;
    var tipos = ["Celular", "Laptop", "Tele", "Consola", "Tableta", "Bocina"], destinos = [["198.51.100.7", 443, "página web"], ["192.0.2.80", 993, "correo"], ["203.0.113.200", 3074, "juego en línea"]];
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var vista = U.el("div"); c.appendChild(vista); var lec = U.lectura(c);
    function mac() { var h = "0123456789ABCDEF", s = []; for (var i = 0; i < 6; i++) s.push(h[Math.floor(Math.random() * 16)] + h[Math.floor(Math.random() * 16)]); return s.join(":"); }
    function pintar() {
      var sv = U.svg("0 0 520 " + (70 + Math.max(1, apar.length) * 34), "Router de casa con aparatos conectados");
      sv += '<rect x="20" y="20" width="110" height="46" rx="8" fill="var(--panel)" stroke="var(--senal)" stroke-width="2"/><text x="75" y="40" text-anchor="middle" font-size="12" font-weight="600">Internet</text><text x="75" y="56" text-anchor="middle" font-size="10">' + PUB + '</text><line x1="130" y1="43" x2="200" y2="43" class="enl"/><rect x="200" y="20" width="110" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="255" y="40" text-anchor="middle" font-size="12" font-weight="600">Router</text><text x="255" y="56" text-anchor="middle" font-size="10">192.168.1.1</text>';
      apar.forEach(function (a, i) { var y = 80 + i * 34; sv += '<line x1="310" y1="43" x2="360" y2="' + (y + 10) + '" class="enl"/><rect x="360" y="' + y + '" width="150" height="26" rx="6" fill="var(--panel)" stroke="var(--nodo)"/><text x="368" y="' + (y + 17) + '" font-size="11">' + esc(a.n) + " · " + a.ip + "</text>"; });
      vista.innerHTML = sv + "</svg>" + (nat.length ? '<div class="tabla"><table><thead><tr><th>Aparato (privado)</th><th>Sale como (público)</th><th>Destino</th></tr></thead><tbody>' + nat.map(function (r) { return "<tr><td>" + r.priv + "</td><td><b>" + r.pub + "</b></td><td>" + r.dst + "</td></tr>"; }).join("") + "</tbody></table></div>" : "");
    }
    U.boton(bt, "Conectar un aparato", function () {
      if (apar.length >= 6) { lec.textContent = "Este router de ejemplo admite 6 aparatos en la simulación."; return; }
      var a = { n: tipos[apar.length], mac: mac(), ip: "192.168.1." + (sigIP++) }; apar.push(a); pintar();
      lec.textContent = "DHCP en 4 pasos:\n1. " + a.n + " (MAC " + a.mac + "): «¿Hay algún servidor DHCP?» (Descubrir)\n2. Router: «Te ofrezco 192.168.1." + (sigIP - 1) + "» (Oferta)\n3. " + a.n + ": «La acepto» (Solicitud)\n4. Router: «Confirmado por 24 h; tu puerta de enlace es 192.168.1.1 y tu DNS es 192.168.1.1» (Confirmación)";
    });
    U.boton(bt, "Un aparato abre algo en internet", function () {
      if (!apar.length) { lec.textContent = "Primero conecta un aparato."; return; }
      var a = apar[Math.floor(Math.random() * apar.length)], d = destinos[Math.floor(Math.random() * destinos.length)], po = 50000 + Math.floor(Math.random() * 9000), pp = sigPuerto++;
      nat.push({ priv: a.ip + ":" + po + " (" + a.n + ")", pub: PUB + ":" + pp, dst: d[0] + ":" + d[1] + " (" + d[2] + ")" }); pintar();
      lec.textContent = "Sale del " + a.n + ":  origen " + a.ip + ":" + po + " → destino " + d[0] + ":" + d[1] + "\nEl router lo traduce:  origen " + PUB + ":" + pp + " → destino " + d[0] + ":" + d[1] + "\nLa respuesta llega a " + PUB + ":" + pp + "; el router busca ese puerto en su tabla y se la entrega al " + a.n + ".";
    }, true);
    U.boton(bt, "Alguien de afuera intenta entrar", function () { lec.textContent = "Llega una conexión no solicitada a " + PUB + ":8080. No hay ninguna fila en la tabla NAT ni regla de reenvío para ese puerto → el router la descarta. Por eso el NAT da cierta protección."; }, true);
    lec.textContent = "Tu casa tiene una sola IP pública (" + PUB + "). Conecta aparatos y luego haz que abran cosas en internet."; pintar();
  };
  // ---------- S6. Encapsular por capas ----------
  S.S6 = function (c) {
    var CAPAS = [
      { n: "Aplicación (HTTP)", h: function (m) { return "GET /" + m + " HTTP/1.1 · Host: www.ejemplo.com"; }, col: "var(--accent)" },
      { n: "Transporte (TCP)", h: function () { return "Puerto origen 51734 → destino 443 · orden n.º 1001"; }, col: "var(--senal)" },
      { n: "Internet (IP)", h: function () { return "IP origen 192.168.1.23 → destino 198.51.100.7 · TTL 64"; }, col: "var(--paq)" },
      { n: "Acceso a la red (wifi)", h: function () { return "MAC origen 3C:22:FB:1A:9E:04 → router A4:91:B1:00:2C:7F"; }, col: "var(--muted)" }
    ];
    var d = U.el("div"); c.appendChild(d);
    d.innerHTML = '<label for="s6-m">Página que pides</label><input id="s6-m" type="text" value="recetas.html" maxlength="30">';
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var vista = U.el("div", { "class": "cajas" }); c.appendChild(vista); var lec = U.lectura(c);
    var nivel = 0, modo = "enviar";
    function pintar() {
      var m = U.esc(d.querySelector("#s6-m").value || "index.html"), html = '<div class="caja-capa" style="border-color:var(--ink);background:var(--panel)">Datos: «' + m + '»</div>';
      for (var i = 0; i < nivel; i++) html = '<div class="caja-capa" style="border-color:' + CAPAS[i].col + '"><b>' + CAPAS[i].n + ":</b> " + U.esc(CAPAS[i].h(m)) + html + "</div>";
      vista.innerHTML = html;
    }
    U.boton(bt, "Bajar una capa (enviar)", function () {
      if (modo !== "enviar") { modo = "enviar"; nivel = 0; }
      if (nivel < 4) { nivel++; pintar(); lec.textContent = "La capa «" + CAPAS[nivel - 1].n + "» envolvió lo que le dio la capa de arriba con su propio encabezado." + (nivel === 4 ? "\nListo: la trama sale por el aire hacia el router como bits (ondas de radio)." : ""); }
    });
    U.boton(bt, "Subir una capa (recibir)", function () {
      if (nivel === 0) { lec.textContent = "Primero envía: baja las cuatro capas."; return; }
      modo = "recibir"; nivel--; pintar(); lec.textContent = "En el destino, la capa «" + CAPAS[nivel].n + "» leyó y quitó su encabezado, y pasó el resto hacia arriba." + (nivel === 0 ? "\nEl servidor web recibe solo la petición HTTP, sin saber nada de wifi ni de rutas." : "");
    }, true);
    d.querySelector("#s6-m").addEventListener("input", pintar);
    pintar(); lec.textContent = "Pulsa «Bajar una capa» cuatro veces para ver cómo se envuelven los datos.";
  };

  // ---------- S7. TCP contra UDP ----------
  S.S7 = function (c) {
    var N = 20, ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var perd = U.rango(ctrl, "s7-p", "Pérdida de paquetes en la red", 0, 50, 5, 20, function (v) { return v + " %"; });
    var rtt = U.rango(ctrl, "s7-r", "Latencia (ida y vuelta)", 10, 300, 10, 80, function (v) { return v + " ms"; });
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var vista = U.el("div"); c.appendChild(vista); var lec = U.lectura(c);
    function fila(et, celdas) { return '<p class="sim-nota" style="margin:.4rem 0 .2rem"><b>' + et + '</b></p><div style="display:grid;grid-template-columns:repeat(' + N + ',1fr);gap:2px">' + celdas.map(function (x, i) { return '<span title="Paquete ' + (i + 1) + '" style="aspect-ratio:1;border-radius:3px;display:grid;place-items:center;font-size:.6rem;background:' + (x === 1 ? "var(--ok-bg)" : x === 2 ? "var(--warn-bg)" : "var(--no-bg)") + ';border:1px solid ' + (x === 1 ? "var(--ok)" : x === 2 ? "var(--warn-line)" : "var(--no)") + '">' + (i + 1) + "</span>"; }).join("") + "</div>"; }
    U.boton(bt, "Enviar 20 paquetes con cada protocolo", function () {
      var p = perd.valor() / 100, r = rtt.valor(), ms = 5;
      var udp = [], tcp = [], rondas = 0, faltan = [];
      for (var i = 0; i < N; i++) { udp.push(Math.random() < p ? 0 : 1); var ok = Math.random() >= p; tcp.push(ok ? 1 : 0); if (!ok) faltan.push(i); }
      var tUdp = N * ms + r / 2, tTcp = r + N * ms + r / 2;
      while (faltan.length && rondas < 20) { rondas++; tTcp += r; faltan = faltan.filter(function (i) { if (Math.random() >= p) { tcp[i] = 2; return false; } return true; }); }
      var llegUdp = udp.filter(Boolean).length;
      vista.innerHTML = fila("UDP: envía y no mira atrás", udp) + fila("TCP: saludo, acuses y reenvíos", tcp) + '<p class="sim-nota">Verde: llegó · amarillo: llegó en un reenvío · rojo: perdido.</p>';
      lec.textContent = "UDP: llegaron " + llegUdp + " de " + N + " en ≈ " + Math.round(tUdp) + " ms. Lo perdido se perdió.\nTCP: llegaron los " + N + " (con " + rondas + " ronda(s) de reenvío) en ≈ " + Math.round(tTcp) + " ms, contando el saludo de tres vías.\n" + (p ? "Para una videollamada, UDP es mejor: lo nuevo importa más que lo perdido. Para un archivo, TCP: no puede faltar nada." : "Sin pérdidas, TCP solo paga el costo del saludo inicial.");
    });
    lec.textContent = "Ajusta la pérdida y la latencia y envía los paquetes.";
  };
  // ---------- S9. Resolución DNS paso a paso ----------
  S.S9 = function (c) {
    var NOM = { "www.ejemplo.com": ["198.51.100.7", 3600], "correo.colegio.edu.ar": ["192.0.2.45", 1800], "tienda.ejemplo.mx": ["203.0.113.80", 300], "portal.sat.gob.mx": ["198.51.100.120", 7200] };
    var reloj = 0, cache = {}, d = U.el("div", { "class": "sim-controles" }); c.appendChild(d);
    var sel = U.seleccion(d, "s9-n", "Nombre que quieres resolver", Object.keys(NOM).map(function (k) { return [k, k]; }), "www.ejemplo.com");
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var lec = U.lectura(c); var reg = U.el("div", { "class": "registro", "aria-live": "polite" }); c.appendChild(reg);
    function cadena(n) {
      var e = n.split("."), pasos = [["Tu aparato → resolutor", "«¿Cuál es la IP de " + n + "?» (consulta recursiva)"], ["Resolutor → servidor raíz", "«¿" + n + "?»"]];
      for (var i = e.length - 1; i >= 1; i--) { var zona = e.slice(i).join("."), sig = e.slice(i - 1).join("."); pasos.push([i === e.length - 1 ? "Raíz responde" : "Servidor de " + zona + " responde", i === 1 ? "«Los servidores autoritativos de " + zona + " son ns1." + zona + " y ns2." + zona + "»" : "«No lo sé; los servidores de " + sig + " son estos»"]); if (i > 1) pasos.push(["Resolutor → servidor de " + sig, "«¿" + n + "?»"]); }
      pasos.push(["Resolutor → autoritativo de " + e.slice(1).join("."), "«¿" + n + "?»"]);
      pasos.push(["Autoritativo responde", "«" + n + " = " + NOM[n][0] + "; guárdalo " + NOM[n][1] + " s (TTL)»"]);
      pasos.push(["Resolutor → tu aparato", "«" + NOM[n][0] + "» (y lo guarda en su caché)"]);
      return pasos;
    }
    var ocup = false;
    U.boton(bt, "Resolver", function () {
      if (ocup) return; var n = sel.value, cc = cache[n];
      if (cc && cc.vence > reloj) { lec.textContent = "✓ En caché: el resolutor respondió " + NOM[n][0] + " en ≈ 2 ms. Le quedan " + (cc.vence - reloj) + " s de vida (TTL)."; reg.textContent = "Tu aparato → resolutor: «¿" + n + "?»\nResolutor (caché) → «" + NOM[n][0] + "»"; return; }
      var p = cadena(n), k = 0, ms = 0; reg.textContent = ""; ocup = true;
      (function sig() { if (k >= p.length) { cache[n] = { vence: reloj + NOM[n][1] }; lec.textContent = "✓ Resolución completa sin caché: " + (p.length) + " mensajes, ≈ " + ms + " ms. Vuelve a pulsar «Resolver»: ahora estará en caché."; ocup = false; return; } ms += Math.round(U.azar(8, 30)); reg.textContent += (k + 1) + ". " + p[k][0] + ": " + p[k][1] + "\n"; k++; reg.scrollTop = reg.scrollHeight; U.luego(sig, 450); })();
    });
    U.boton(bt, "Adelantar el reloj 1 hora", function () { reloj += 3600; var v = Object.keys(cache).filter(function (n) { return cache[n].vence <= reloj; }); lec.textContent = "Pasó 1 hora. " + (v.length ? "Vencieron en la caché: " + v.join(", ") + "." : "Nada venció todavía.") + " (Los TTL: www.ejemplo.com 1 h, correo.colegio.edu.ar 30 min, tienda.ejemplo.mx 5 min, portal.sat.gob.mx 2 h.)"; }, true);
    U.boton(bt, "Vaciar la caché", function () { cache = {}; lec.textContent = "Caché vacía: la siguiente consulta recorrerá toda la cadena."; }, true);
    lec.textContent = "Elige un nombre y pulsa «Resolver».";
  };
})();
