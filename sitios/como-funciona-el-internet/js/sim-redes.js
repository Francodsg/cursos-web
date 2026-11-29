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
})();
