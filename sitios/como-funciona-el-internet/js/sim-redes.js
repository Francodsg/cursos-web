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
})();
