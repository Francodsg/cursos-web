// Simuladores de inventario: S4 (bodega PEPS), S5 (reabasto), S6 (clasificador ABC), S16 (sistema contra real).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, $ = function (n) { return window.NUM.pesos(n); }, f = function (n, d) { return window.NUM.fmt(n, d); };
  function ent(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kpis(items) { return '<div class="kpis">' + items.map(function (k) { return '<div class="kpi"><small>' + U.esc(k[0]) + "</small><b>" + U.esc(k[1]) + "</b></div>"; }).join("") + "</div>"; }

  // ---------- S4. Bodega PEPS ----------
  // Lotes de yogur: cada lote tiene piezas y días para caducar. Los clientes toman del frente.
  S.S4 = function (c) {
    var lotes, dia, merma, vendidas, faltante, costo = 31;
    function reiniciar() {
      dia = 1; merma = 0; vendidas = 0; faltante = 0;
      lotes = [{ id: "C", q: 12, cad: 9 }, { id: "A", q: 10, cad: 3 }, { id: "B", q: 12, cad: 6 }]; // el repartidor dejó el lote nuevo adelante
      pintar("Llegó el lote C (12 piezas, caduca en 9 días) y el repartidor lo dejó al frente. Acomoda el anaquel: el primer lote de la lista es el que está al frente.");
    }
    function pintar(msg) {
      c.innerHTML = '<p class="estado">Día ' + Math.min(dia, 14) + " de 14 · Yogur 1 L (costo " + $(costo) + ")</p>" + kpis([["Vendidas", f(vendidas, 0)], ["Merma (caducadas)", f(merma, 0) + " pzas · " + $(merma * costo)], ["Clientes sin producto", f(faltante, 0)]]) +
        '<p><b>Anaquel (frente → atrás):</b></p><ol class="orden-lista s4-l">' + lotes.map(function (l, i) { return '<li><span class="lote ' + (l.cad <= 1 ? "cad" : l.cad <= 3 ? "pronto" : "") + '">Lote ' + l.id + " · " + l.q + " pzas · caduca en " + l.cad + " día" + (l.cad === 1 ? "" : "s") + '</span><button type="button" class="iconbtn" data-i="' + i + '" data-m="-1" aria-label="Mover al frente">↑</button><button type="button" class="iconbtn" data-i="' + i + '" data-m="1" aria-label="Mover atrás">↓</button></li>'; }).join("") + "</ol>" +
        '<div class="botones s4-b"></div><div class="sim-lectura" aria-live="polite">' + (msg || "") + "</div>";
      c.querySelector(".s4-l").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var i = +b.getAttribute("data-i"), m = +b.getAttribute("data-m"), j = i + m; if (j < 0 || j >= lotes.length) return; var t = lotes[i]; lotes[i] = lotes[j]; lotes[j] = t; pintar("Movido. Recuerda: lo que caduca primero va al frente."); });
      var b = c.querySelector(".s4-b");
      if (dia <= 14) { U.boton(b, "Acomodar con PEPS automáticamente", function () { lotes.sort(function (a, z) { return a.cad - z.cad; }); pintar("Ordenado por fecha de caducidad (primero caduca, primero sale)."); }, true); U.boton(b, "Pasar al siguiente día", avanzar); }
      else U.boton(b, "Repetir", reiniciar);
    }
    function avanzar() {
      var dem = ent(3, 6), q = dem;
      for (var i = 0; i < lotes.length && q > 0; i++) { var t = Math.min(q, lotes[i].q); lotes[i].q -= t; q -= t; vendidas += t; }
      faltante += q;
      lotes.forEach(function (l) { l.cad--; });
      var cad = lotes.filter(function (l) { return l.cad <= 0; }).reduce(function (s, l) { return s + l.q; }, 0);
      merma += cad; lotes = lotes.filter(function (l) { return l.cad > 0 && l.q > 0; });
      var msg = "Día " + dia + ": vendiste " + (dem - q) + " piezas" + (cad ? " y caducaron " + cad + " (merma)." : ".");
      dia++;
      if (dia % 4 === 0 && dia <= 14) { var nl = { id: String.fromCharCode(64 + 3 + dia / 4), q: 12, cad: 9 }; lotes.unshift(nl); msg += " Llegó el lote " + nl.id + " y el repartidor lo dejó al frente: ¡acomódalo!"; }
      if (dia > 14) msg += " Fin: merma total " + merma + " piezas (" + $(merma * costo) + "). " + (merma <= 2 ? "¡Excelente PEPS!" : "Con PEPS desde el primer día la merma habría sido menor.");
      pintar(msg);
    }
    reiniciar();
  };

  // ---------- S5. Reabasto con venta variable ----------
  S.S5 = function (c) {
    var f1 = U.el("div", { "class": "campos" }); c.appendChild(f1);
    var dProm = U.rango(f1, "s5-d", "Venta promedio por día", 4, 30, 1, 12, function (v) { return v + " pzas"; });
    var lead = U.rango(f1, "s5-l", "Días de entrega del proveedor", 1, 7, 1, 3, function (v) { return v + " días"; });
    var var_ = U.rango(f1, "s5-v", "Variación de la venta diaria", 0, 60, 5, 30, function (v) { return "±" + v + " %"; });
    var rop = U.rango(f1, "s5-r", "Tu punto de reorden", 0, 200, 1, 46, function (v) { return v + " pzas"; });
    var lote = U.rango(f1, "s5-q", "Cantidad que pides cada vez", 10, 300, 5, 60, function (v) { return v + " pzas"; });
    var out = U.lectura(c), barras = U.el("div", { "class": "grafica-barras", "aria-hidden": "true" }); c.appendChild(barras);
    var bx = U.el("div", { "class": "botones" }); c.appendChild(bx);
    function simular() {
      var d = dProm.valor(), L = lead.valor(), v = var_.valor() / 100, R = rop.valor(), Q = lote.valor();
      var inv = R + Q, pedidos = [], falt = 0, vend = 0, sumaInv = 0, hist = [], np = 0;
      for (var dia = 1; dia <= 30; dia++) {
        pedidos = pedidos.filter(function (p) { if (p.llega === dia) { inv += p.q; return false; } return true; });
        var dem = Math.max(0, Math.round(d * (1 + (Math.random() * 2 - 1) * v)));
        var venta = Math.min(dem, inv); inv -= venta; vend += venta; falt += dem - venta;
        if (inv <= R && !pedidos.length) { pedidos.push({ llega: dia + L, q: Q }); np++; }
        sumaInv += inv; hist.push(inv);
      }
      var sug = Math.ceil(d * L + (d * (1 + v) - d) * L);
      var mx = Math.max.apply(null, hist.concat([1]));
      barras.innerHTML = hist.map(function (h) { return '<i style="height:' + (h / mx * 100) + '%" class="' + (h === 0 ? "neg" : "") + '"></i>'; }).join("");
      out.innerHTML = kpis([["Piezas vendidas", f(vend, 0)], ["Ventas perdidas", f(falt, 0) + " pzas"], ["Inventario promedio", f(sumaInv / 30, 0) + " pzas"], ["Pedidos hechos", np]]) +
        "<p>Punto de reorden sugerido con la fórmula: demanda × días + seguridad ≈ <b>" + sug + "</b> piezas (seguridad con la venta máxima).</p><p>" + (falt > 0 ? "Hubo faltantes: sube el punto de reorden o pide antes." : sumaInv / 30 > d * 7 ? "No faltó producto, pero tienes mucho inventario detenido: prueba un punto de reorden o lote menor." : "Buen equilibrio entre disponibilidad e inventario.") + "</p>";
    }
    U.boton(bx, "Simular 30 días", simular); U.boton(bx, "Usar el punto de reorden sugerido", function () { var d = dProm.valor(), L = lead.valor(), v = var_.valor() / 100; rop.poner(Math.ceil(d * L + d * v * L)); simular(); }, true);
    simular();
  };

  // ---------- S6. Clasificador ABC ----------
  var PRODS = [["Refresco 600 ml", 18500], ["Cerveza lata", 15200], ["Cigarros", 9800], ["Leche 1 L", 9100], ["Tortilla kg", 7400], ["Pan de caja", 5200], ["Huevo kg", 4800], ["Papas fritas", 3900], ["Agua 1 L", 2100], ["Aceite 1 L", 1900], ["Azúcar kg", 1700], ["Papel higiénico", 1500], ["Detergente", 1200], ["Atún lata", 950], ["Jabón de barra", 900], ["Galletas", 800], ["Veladoras", 400], ["Foco", 300], ["Pilas AA", 260], ["Agujas", 120]];
  S.S6 = function (c) {
    var tot = PRODS.reduce(function (s, p) { return s + p[1]; }, 0), acum = 0;
    var real = PRODS.map(function (p) { var antes = acum / tot * 100; acum += p[1]; return antes < 80 ? "A" : antes < 95 ? "B" : "C"; });
    var orden = barajar(PRODS.map(function (_, i) { return i; }));
    c.innerHTML = '<p class="sim-nota">Ventas del mes de 20 productos ficticios (total ' + $(tot) + "). Clasifica cada uno en A (≈80 % de la venta), B (siguiente 15 %) o C (último 5 %).</p>" +
      '<div class="tabla"><table class="mini-tabla"><thead><tr><th>Producto</th><th>Venta del mes</th><th>Clase</th></tr></thead><tbody>' +
      orden.map(function (i) { return "<tr><td>" + PRODS[i][0] + "</td><td>" + $(PRODS[i][1]) + '</td><td><select data-i="' + i + '" aria-label="Clase de ' + PRODS[i][0] + '"><option value="">—</option><option>A</option><option>B</option><option>C</option></select></td></tr>'; }).join("") + "</tbody></table></div>";
    var b = U.el("div", { "class": "botones" }); c.appendChild(b); var out = U.lectura(c);
    U.boton(b, "Comprobar", function () {
      var ok = 0, err = [];
      c.querySelectorAll("select[data-i]").forEach(function (s) { var i = +s.getAttribute("data-i"); if (s.value === real[i]) ok++; else err.push(PRODS[i][0] + " es " + real[i]); });
      var acu = 0;
      out.innerHTML = "<p><b>" + ok + " de 20 correctos.</b> " + (err.length ? "Revisa: " + U.esc(err.join(", ")) + "." : "¡Perfecto!") + "</p><p>Curva ABC: " + PRODS.map(function (p, i) { acu += p[1]; return real[i] + " " + f(acu / tot * 100, 0) + " %"; }).join(" · ") + "</p><p>" + real.filter(function (x) { return x === "A"; }).length + " productos (de 20) hacen cerca del 80 % de la venta: esos nunca deben faltar.</p>";
    });
    U.boton(b, "Ver la solución", function () { c.querySelectorAll("select[data-i]").forEach(function (s) { s.value = real[+s.getAttribute("data-i")]; }); out.textContent = "Solución aplicada. Observa cuántos productos son A."; }, true);
  };

  // ---------- S16. Inventario del sistema contra el real ----------
  var CAUSAS16 = [["ok", "Sin diferencia"], ["recepcion", "Recepción capturada de más"], ["codigo", "Venta cobrada con el código de otra presentación"], ["merma", "Merma no registrada (caducado o dañado)"], ["robo", "Robo probable (producto pequeño y caro)"], ["consumo", "Consumo familiar sin anotar"]];
  S.S16 = function (c) {
    var casos;
    function nuevo() {
      var base = [
        ["Leche 1 L", 22.5, "recepcion", -12], ["Refresco 600 ml", 16.4, "codigo", -6], ["Refresco 2 L", 32, "codigo", 6], ["Yogur 1 L", 31, "merma", -3],
        ["Pilas AA", 34, "robo", -2], ["Rastrillos", 85, "robo", -3], ["Café soluble", 58, "consumo", -1], ["Aceite 1 L", 38, "ok", 0], ["Azúcar kg", 28, "ok", 0], ["Papel higiénico", 30, "ok", 0]
      ];
      casos = barajar(base).map(function (b) { var sis = ent(12, 60); return { n: b[0], costo: b[1], causa: b[2], sis: sis, con: sis + b[3] }; });
      // El par de presentaciones debe compensarse: se ajusta para que tengan el mismo tamaño
      pintar();
    }
    function pintar() {
      c.innerHTML = '<p class="sim-nota">Hiciste un conteo cíclico de 10 productos. Compara el sistema con el conteo y elige la causa más probable de cada diferencia (pista: un faltante en una presentación y un sobrante igual en otra parecida suelen ser el mismo error).</p>' +
        '<div class="tabla"><table class="mini-tabla"><thead><tr><th>Producto</th><th>Sistema</th><th>Conteo</th><th>Diferencia</th><th>Causa</th></tr></thead><tbody>' +
        casos.map(function (k, i) { var d = k.con - k.sis; return "<tr><td>" + k.n + "</td><td>" + k.sis + "</td><td>" + k.con + "</td><td>" + (d > 0 ? "+" : "") + d + '</td><td><select data-i="' + i + '" aria-label="Causa en ' + k.n + '">' + CAUSAS16.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + "</option>"; }).join("") + "</select></td></tr>"; }).join("") + "</tbody></table></div>";
      var b = U.el("div", { "class": "botones" }); c.appendChild(b); var out = U.lectura(c);
      U.boton(b, "Comprobar y ajustar", function () {
        var ok = 0, neta = 0, abs = 0, sinDif = 0, fb = [];
        c.querySelectorAll("select[data-i]").forEach(function (s) { var k = casos[+s.getAttribute("data-i")], d = k.con - k.sis; if (s.value === k.causa) ok++; else fb.push(k.n + ": " + CAUSAS16.filter(function (x) { return x[0] === k.causa; })[0][1].toLowerCase()); neta += d * k.costo; abs += Math.abs(d) * k.costo; if (!d) sinDif++; });
        out.innerHTML = "<p><b>" + ok + " de 10 causas correctas.</b> " + (fb.length ? "Revisa: " + U.esc(fb.join("; ")) + "." : "") + "</p>" + kpis([["Precisión del inventario", f(sinDif / 10 * 100, 0) + " %"], ["Diferencia neta a costo", $(neta)], ["Diferencia absoluta", $(abs)]]) + "<p>Acciones: capturar bien las recepciones, escanear cada producto, registrar mermas, cigarros y productos caros detrás del mostrador, y anotar el consumo familiar.</p>";
      });
      U.boton(b, "Nuevo conteo", nuevo, true);
    }
    nuevo();
  };
})();
