// 10 simuladores (S1–S10) y herramientas (perfil, fraudes, comparador, plan, diario). Datos ficticios.
(function () {
  var F = function (x, d) { return window.CALC_FMT ? CALC_FMT.fmt(x, d) : String(x); };
  var $ = function (el, s) { return el.querySelector(s); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function num(v) { return QZ.leerNum(v); }

  var SIMS = [];
  function def(o) { SIMS.push(o); }

  // S1 Libro de órdenes
  def({ id: "S1", t: "Libro de órdenes", d: "Coloca órdenes de compra y venta y observa cómo se casan por precio y luego por tiempo.", l: "M4/3",
    render: function (el) {
      var L;
      function inicial() { L = BolsaEscuela.Libro.crear(
        [{ precio: 49.9, cant: 300 }, { precio: 49.8, cant: 500 }, { precio: 49.8, cant: 200, id: "Fondo" }, { precio: 49.7, cant: 800 }, { precio: 49.5, cant: 1000 }],
        [{ precio: 50.0, cant: 200 }, { precio: 50.1, cant: 400 }, { precio: 50.1, cant: 300, id: "Fondo" }, { precio: 50.2, cant: 600 }, { precio: 50.4, cant: 1200 }]); }
      inicial();
      el.innerHTML = '<p>Acción ficticia <b>TORTA</b> (Tortas del Bajío). Las posturas de compra están ordenadas de mayor a menor precio; las de venta, de menor a mayor. A igual precio, gana quien llegó primero.</p>' +
        '<div class="form"><label>Lado<select id="s1lado"><option value="compra">Comprar</option><option value="venta">Vender</option></select></label><label>Tipo<select id="s1tipo"><option value="limitada">Limitada</option><option value="mercado">A mercado</option></select></label><label>Precio límite ($)<input id="s1p" type="text" inputmode="decimal" value="50.10"></label><label>Cantidad (acciones)<input id="s1c" type="text" inputmode="numeric" value="500"></label></div>' +
        '<div class="btns"><button class="btn" id="s1ir">Enviar orden</button><button class="btn sec" id="s1otro">Llega otra orden al azar</button><button class="btn sec" id="s1rei">Reiniciar</button></div>' +
        '<div class="grid g2"><div><p>Último precio: <span class="precio-grande" id="s1u">—</span></p><p id="s1spread"></p></div><div class="log" id="s1log" aria-live="polite"></div></div><div class="libro" id="s1libro"></div>';
      function pintar() {
        var b = BolsaEscuela.Libro.mejor(L);
        $(el, "#s1u").textContent = L.ultimo != null ? "$" + F(L.ultimo) : "—";
        $(el, "#s1spread").textContent = b.compra != null && b.venta != null ? "Mejor compra $" + F(b.compra) + " · mejor venta $" + F(b.venta) + " · diferencial $" + F(b.venta - b.compra) + " (" + F((b.venta - b.compra) / b.venta * 100) + " %)" : "Un lado del libro está vacío.";
        function tabla(arr, cls, tit) { return '<div class="tabla"><table class="' + cls + '"><caption>' + tit + '</caption><tr><th>Precio</th><th>Cantidad</th><th>Quién</th></tr>' + arr.slice(0, 8).map(function (o) { return "<tr><td class='num'>$" + F(o.precio) + "</td><td class='num'>" + F(o.cant, 0) + "</td><td>" + esc(o.id) + "</td></tr>"; }).join("") + "</table></div>"; }
        $(el, "#s1libro").innerHTML = tabla(L.compras, "c", "Posturas de compra") + tabla(L.ventas, "v", "Posturas de venta");
      }
      function log(t) { var d = $(el, "#s1log"); d.innerHTML = "<p>" + t + "</p>" + d.innerHTML; }
      function enviar(o) {
        var r = BolsaEscuela.Libro.colocar(L, o);
        if (r.error) { log("⚠ " + r.error); return; }
        var t = (o.id || "Tú") + ": " + (o.lado === "compra" ? "compra " : "venta ") + (o.tipo === "mercado" ? "a mercado" : "limitada a $" + F(o.precio)) + " de " + F(o.cant, 0) + ". ";
        t += r.ejecutadas ? "Se ejecutaron " + F(r.ejecutadas, 0) + " a precio promedio $" + F(r.promedio, 3) + " (" + r.operaciones.map(function (x) { return F(x.cant, 0) + "@" + F(x.precio); }).join(", ") + "). " : "No se ejecutó nada. ";
        if (r.enLibro) t += "Quedan " + F(r.resto, 0) + " esperando en el libro.";
        if (r.cancelado) t += "No había suficientes posturas: " + F(r.cancelado, 0) + " se cancelaron.";
        log(t); pintar();
      }
      $(el, "#s1ir").onclick = function () { enviar({ lado: $(el, "#s1lado").value, tipo: $(el, "#s1tipo").value, precio: num($(el, "#s1p").value), cant: num($(el, "#s1c").value), id: "Tú" }); };
      $(el, "#s1otro").onclick = function () {
        var b = BolsaEscuela.Libro.mejor(L), lado = Math.random() < 0.5 ? "compra" : "venta", ref = L.ultimo || 50, tipo = Math.random() < 0.3 ? "mercado" : "limitada";
        var p = Math.round((ref + (lado === "compra" ? -1 : 1) * (Math.floor(Math.random() * 4) - 1) * 0.1) * 100) / 100;
        enviar({ lado: lado, tipo: tipo, precio: p, cant: (1 + Math.floor(Math.random() * 6)) * 100, id: "Otro participante" });
      };
      $(el, "#s1rei").onclick = function () { inicial(); $(el, "#s1log").innerHTML = ""; pintar(); };
      pintar();
    } });

  // S2 Tipos de órdenes
  def({ id: "S2", t: "Tipos de órdenes", d: "Prueba órdenes a mercado, limitadas, stop y stop limitada sobre una trayectoria de precios ficticia.", l: "M4/6",
    render: function (el) {
      var sem = 11, tray;
      el.innerHTML = '<div class="form"><label>Tipo<select id="s2t"><option value="mercado">A mercado</option><option value="limitada">Limitada</option><option value="stop">Stop (se vuelve a mercado)</option><option value="stoplim">Stop limitada</option></select></label><label>Lado<select id="s2l"><option value="venta">Vender</option><option value="compra">Comprar</option></select></label><label>Precio límite ($)<input id="s2p" type="text" inputmode="decimal" value="47"></label><label>Precio stop ($)<input id="s2s" type="text" inputmode="decimal" value="48"></label></div>' +
        '<div class="btns"><button class="btn" id="s2ir">Probar la orden</button><button class="btn sec" id="s2n">Otra trayectoria</button><button class="btn sec" id="s2h">Trayectoria con hueco a la baja</button></div><div class="lienzo" id="s2g"></div><div class="salida" id="s2r" aria-live="polite">Elige una orden y presiona «Probar la orden».</div>';
      function gen(hueco) {
        tray = BolsaEscuela.serie(sem, 30, 50, 0.45, 0);
        if (hueco) { var k = 12; for (var i = k; i < tray.length; i++) { ["a", "m", "b", "c"].forEach(function (c) { tray[i][c] = Math.round(tray[i][c] * 0.88 * 100) / 100; }); } }
        dibujar();
      }
      function dibujar(res) {
        var o = leer(), lineas = [];
        if (o.tipo !== "mercado") lineas.push({ v: tray.map(function () { return o.tipo === "limitada" || o.tipo === "stoplim" ? o.precio : null; }), cls: "sv-l2" });
        if (o.tipo === "stop" || o.tipo === "stoplim") lineas.push({ v: tray.map(function () { return o.stop; }), cls: "sv-l3" });
        var g = Graficas.velas(tray, { lineas: lineas, titulo: "Trayectoria ficticia de precios" });
        var s = g.svg;
        if (res && res.ejecutada) s = s.replace('<g class="capa-dibujo"></g>', '<g class="capa-dibujo"><circle cx="' + g.x(res.i) + '" cy="' + g.y(res.precio) + '" r="7" fill="none" stroke="currentColor" stroke-width="3"/></g>');
        $(el, "#s2g").innerHTML = s;
      }
      function leer() { return { tipo: $(el, "#s2t").value, lado: $(el, "#s2l").value, precio: num($(el, "#s2p").value), stop: num($(el, "#s2s").value) }; }
      $(el, "#s2ir").onclick = function () {
        var o = leer(), r = BolsaEscuela.evaluarOrden(tray, o);
        dibujar(r);
        $(el, "#s2r").innerHTML = (r.ejecutada ? "<p class='grande'>Ejecutada en el día " + (r.i + 1) + " a $" + F(r.precio) + "</p>" : "<p class='grande'>No ejecutada</p>") + "<p>" + r.motivo + "</p><p>Línea naranja: tu precio límite. Línea punteada: tu stop. El círculo marca la ejecución.</p>";
      };
      $(el, "#s2n").onclick = function () { sem++; gen(false); };
      $(el, "#s2h").onclick = function () { gen(true); };
      ["#s2t", "#s2l", "#s2p", "#s2s"].forEach(function (s) { $(el, s).onchange = function () { dibujar(); }; });
      gen(false);
    } });

  // S3 Oferta y demanda
  def({ id: "S3", t: "Oferta y demanda", d: "Mueve a compradores y vendedores y mira cómo cambia el precio de equilibrio.", l: "M4/1",
    render: function (el) {
      el.innerHTML = '<div class="form"><label>Interés de los compradores (noticias, resultados): <input id="s3d" type="range" min="-40" max="40" value="0"></label><label>Prisa de los vendedores: <input id="s3o" type="range" min="-40" max="40" value="0"></label></div><div class="lienzo" id="s3g"></div><div class="salida" id="s3r" aria-live="polite"></div>';
      function pintar() {
        var dd = +$(el, "#s3d").value, oo = +$(el, "#s3o").value, W = 640, H = 300;
        // Demanda: Q = 1000 + 10·dd − 15·P; Oferta: Q = −200 + 10·oo + 15·P  (P entre 20 y 80)
        var P = (1200 + 10 * dd - 10 * oo) / 30, Q = 1000 + 10 * dd - 15 * P;
        var x = function (q) { return 50 + q / 1600 * (W - 70); }, y = function (p) { return H - 30 - (p - 10) / 80 * (H - 50); };
        var dem = [], ofe = [];
        for (var p = 10; p <= 90; p += 5) { var qd = 1000 + 10 * dd - 15 * p, qo = -200 + 10 * oo + 15 * p; if (qd >= 0 && qd <= 1600) dem.push(x(qd) + "," + y(p)); if (qo >= 0 && qo <= 1600) ofe.push(x(qo) + "," + y(p)); }
        $(el, "#s3g").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Curvas de oferta y demanda"><line class="sv-eje" x1="50" y1="' + (H - 30) + '" x2="' + (W - 10) + '" y2="' + (H - 30) + '"/><line class="sv-eje" x1="50" y1="10" x2="50" y2="' + (H - 30) + '"/><text class="sv-txt" x="' + (W - 160) + '" y="' + (H - 10) + '">Acciones que se negocian</text><text class="sv-txt" x="4" y="20">Precio</text><polyline class="sv-linea" points="' + dem.join(" ") + '"/><polyline class="sv-l2" points="' + ofe.join(" ") + '"/><circle cx="' + x(Q) + '" cy="' + y(P) + '" r="6" fill="currentColor"/><text class="sv-txt" x="' + (x(Q) + 10) + '" y="' + (y(P) - 8) + '">$' + F(P) + '</text><text class="sv-txt" x="60" y="40" fill="currentColor">Azul: demanda · Naranja: oferta</text></svg>';
        $(el, "#s3r").innerHTML = "<p class='grande'>Precio de equilibrio: $" + F(P) + "</p><p>Se negocian unas " + F(Q, 0) + " acciones. " + (dd > oo ? "Hay más interés por comprar que prisa por vender: el precio sube." : dd < oo ? "Hay más prisa por vender que interés por comprar: el precio baja." : "Compradores y vendedores están equilibrados.") + "</p>";
      }
      $(el, "#s3d").oninput = pintar; $(el, "#s3o").oninput = pintar; pintar();
    } });

  // S4 Gráfica de velas con dibujo
  def({ id: "S4", t: "Gráfica de velas con herramientas de dibujo", d: "Toca dos puntos para trazar una línea de tendencia, un soporte o una resistencia, y compara con la solución.", l: "M9/6",
    render: function (el) {
      var semillas = [3, 21, 44, 87, 130], k = 0, tray, g, puntos = [], lineasU = [];
      el.innerHTML = '<div class="btns"><label>Serie <select id="s4s">' + semillas.map(function (s, i) { return "<option value='" + i + "'>Serie " + (i + 1) + "</option>"; }).join("") + '</select></label><button class="btn sec" id="s4sol">Mostrar solución</button><button class="btn sec" id="s4b">Borrar mis líneas</button></div><p class="muted">Toca o haz clic en dos puntos de la gráfica para trazar una línea.</p><div class="lienzo" id="s4g"></div><div class="salida" id="s4r" aria-live="polite"></div>';
      function gen() {
        var tend = [0.6, -0.5, 0, 0.9, -0.2][k];
        tray = BolsaEscuela.serie(semillas[k], 60, 40, 0.3, tend); puntos = []; lineasU = []; pintar(false);
      }
      function pintar(sol) {
        var ls = [];
        if (sol) {
          var mins = tray.map(function (d) { return d.b; }), maxs = tray.map(function (d) { return d.m; });
          var ult = tray.slice(-30), sop = Math.min.apply(null, ult.map(function (d) { return d.b; })), res = Math.max.apply(null, ult.map(function (d) { return d.m; }));
          ls.push({ v: tray.map(function (_, i) { return i >= 30 ? sop : null; }), cls: "sv-l3" }, { v: tray.map(function (_, i) { return i >= 30 ? res : null; }), cls: "sv-l3" });
          ls.push({ v: Graficas.IND.sma(tray.map(function (d) { return d.c; }), 20), cls: "sv-l2" });
          var ini = tray[0].c, fin = tray[tray.length - 1].c, cambio = (fin / ini - 1) * 100;
          $(el, "#s4r").innerHTML = "<p>Solución orientativa: en los últimos 30 días el soporte está cerca de $" + F(sop) + " y la resistencia cerca de $" + F(res) + " (líneas punteadas). La línea naranja es la media móvil de 20 días. En toda la serie el precio cambió " + F(cambio) + " %: " + (cambio > 8 ? "tendencia alcista." : cambio < -8 ? "tendencia bajista." : "más bien lateral.") + " Los soportes y resistencias son zonas, no líneas exactas.</p>";
        } else $(el, "#s4r").innerHTML = "";
        g = Graficas.velas(tray, { lineas: ls, vol: true, titulo: "Serie ficticia para practicar" });
        $(el, "#s4g").innerHTML = g.svg;
        var capa = $(el, "#s4g .capa-dibujo");
        capa.innerHTML = lineasU.map(function (l) { return '<line class="sv-dibujo" x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '"/>'; }).join("") + puntos.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" class="sv-dibujo" fill="none"/>'; }).join("");
        var svg = $(el, "#s4g svg");
        svg.addEventListener("pointerdown", function (ev) {
          var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * g.W, py = (ev.clientY - r.top) / r.height * g.H;
          puntos.push([Math.round(px), Math.round(py)]);
          if (puntos.length === 2) { lineasU.push([puntos[0][0], puntos[0][1], puntos[1][0], puntos[1][1]]); var p1 = g.inv(puntos[0][1]), p2 = g.inv(puntos[1][1]); $(el, "#s4r").innerHTML = "<p>Trazaste una línea de $" + F(p1) + " a $" + F(p2) + ". " + (Math.abs(p2 - p1) / p1 < 0.02 ? "Casi horizontal: soporte o resistencia." : p2 > p1 ? "Pendiente hacia arriba: línea de tendencia alcista (debe unir mínimos)." : "Pendiente hacia abajo: línea de tendencia bajista (debe unir máximos).") + "</p>"; puntos = []; }
          pintarCapa();
        });
        function pintarCapa() { capa.innerHTML = lineasU.map(function (l) { return '<line class="sv-dibujo" x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '"/>'; }).join("") + puntos.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" class="sv-dibujo" fill="none"/>'; }).join(""); }
      }
      $(el, "#s4s").onchange = function () { k = +this.value; gen(); };
      $(el, "#s4sol").onclick = function () { pintar(true); };
      $(el, "#s4b").onclick = function () { lineasU = []; puntos = []; pintar(false); };
      gen();
    } });

  // S5 Indicadores y probador de reglas
  def({ id: "S5", t: "Indicadores y probador de reglas", d: "Activa medias móviles, Bollinger, RSI y MACD, y prueba una regla de cruce de medias contra comprar y mantener.", l: "M10/8",
    render: function (el) {
      var sem = 5, tray;
      el.innerHTML = '<div class="btns"><label><input type="checkbox" id="s5a" checked> Media 20</label><label><input type="checkbox" id="s5b" checked> Media 50</label><label><input type="checkbox" id="s5c"> Bollinger</label><button class="btn sec" id="s5n">Otra serie</button></div><div class="lienzo" id="s5g"></div><h3>RSI (14)</h3><div class="lienzo" id="s5rsi"></div><h3>MACD (12, 26, 9)</h3><div class="lienzo" id="s5macd"></div>' +
        '<h3>Probador de reglas</h3><div class="form"><label>Media rápida<input id="s5f" type="text" inputmode="numeric" value="20"></label><label>Media lenta<input id="s5l" type="text" inputmode="numeric" value="50"></label><label>Comisión por operación (%, con IVA)<input id="s5k" type="text" inputmode="decimal" value="0.29"></label></div><div class="btns"><button class="btn" id="s5p">Probar regla</button></div><div class="salida" id="s5r" aria-live="polite"></div>';
      function pintar() {
        var c = tray.map(function (d) { return d.c; }), ls = [];
        if ($(el, "#s5a").checked) ls.push({ v: Graficas.IND.sma(c, 20), cls: "sv-l2" });
        if ($(el, "#s5b").checked) ls.push({ v: Graficas.IND.sma(c, 50), cls: "sv-linea" });
        if ($(el, "#s5c").checked) { var bb = Graficas.IND.bollinger(c, 20, 2); ls.push({ v: bb.sup, cls: "sv-l3" }, { v: bb.inf, cls: "sv-l3" }); }
        $(el, "#s5g").innerHTML = Graficas.velas(tray, { lineas: ls, titulo: "Serie ficticia con indicadores" }).svg;
        $(el, "#s5rsi").innerHTML = Graficas.lineas([{ v: Graficas.IND.rsi(c, 14) }], { alto: 140, min: 0, max: 100, refs: [30, 70], titulo: "RSI" });
        var m = Graficas.IND.macd(c); $(el, "#s5macd").innerHTML = Graficas.lineas([{ v: m.macd }, { v: m.senal, cls: "sv-l2" }], { alto: 140, refs: [0], fmt: function (x) { return x.toFixed(2); }, titulo: "MACD" });
      }
      function gen() { tray = BolsaEscuela.serie(sem, 250, 30, 0.32, function (i) { return Math.sin(i / 40) * 0.9; }); pintar(); }
      $(el, "#s5p").onclick = function () {
        var c = tray.map(function (d) { return d.c; }), fa = Math.round(num($(el, "#s5f").value)), sl = Math.round(num($(el, "#s5l").value)), k = num($(el, "#s5k").value) / 100;
        if (!(fa > 1 && sl > fa && sl < 200 && k >= 0)) { $(el, "#s5r").innerHTML = "<p class='aviso'>La media rápida debe ser menor que la lenta (y menor a 200 días).</p>"; return; }
        var r = probarRegla(c, fa, sl, k);
        $(el, "#s5r").innerHTML = "<p>Regla: comprar cuando la media de " + fa + " cruza hacia arriba la de " + sl + " y vender cuando cruza hacia abajo.</p><p class='grande'>Regla: " + F(r.regla) + " % · Comprar y mantener: " + F(r.bh) + " %</p><p>Operaciones: " + r.ops + ". Comisiones pagadas: " + F(r.costos) + " % del capital, aproximadamente.</p><p>Prueba otras series: una regla que gana en una serie suele fallar en otra. Eso es el <b>sobreajuste</b>.</p>";
      };
      $(el, "#s5n").onclick = function () { sem += 7; gen(); };
      ["#s5a", "#s5b", "#s5c"].forEach(function (s) { $(el, s).onchange = pintar; });
      gen();
    } });
  function probarRegla(c, fa, sl, k) {
    var a = Graficas.IND.sma(c, fa), b = Graficas.IND.sma(c, sl), cap = 1, dentro = false, ops = 0, costos = 0, ent = 0;
    for (var i = 1; i < c.length; i++) {
      if (a[i - 1] == null || b[i - 1] == null) continue;
      if (!dentro && a[i - 1] <= b[i - 1] && a[i] > b[i]) { dentro = true; ent = c[i]; cap *= 1 - k; costos += k; ops++; }
      else if (dentro && a[i - 1] >= b[i - 1] && a[i] < b[i]) { dentro = false; cap *= c[i] / ent * (1 - k); costos += k; ops++; }
    }
    if (dentro) cap *= c[c.length - 1] / ent;
    return { regla: (cap - 1) * 100, bh: (c[c.length - 1] / c[0] * (1 - k) * (1 - k) - 1) * 100, ops: ops, costos: costos * 100 };
  }

  // S6 Bono contra tasa
  def({ id: "S6", t: "Precio del bono contra la tasa", d: "Mueve la tasa de mercado y mira cómo cambia el precio de un bono de corto y de largo plazo.", l: "M2/9",
    render: function (el) {
      el.innerHTML = '<label>Tasa de mercado: <b id="s6v">8 %</b><input id="s6t" type="range" min="1" max="16" step="0.25" value="8" style="width:100%"></label><div class="lienzo" id="s6g"></div><div class="salida" id="s6r" aria-live="polite"></div>';
      function pintar() {
        var t = +$(el, "#s6t").value; $(el, "#s6v").textContent = t + " %";
        var corto = [], largo = [];
        for (var x = 1; x <= 16; x += 0.5) { corto.push(CALC.bono(100, 8, x, 2, 2).precio); largo.push(CALC.bono(100, 8, x, 20, 2).precio); }
        $(el, "#s6g").innerHTML = Graficas.lineas([{ v: corto, nombre: "Bono a 2 años" }, { v: largo, cls: "sv-l2", nombre: "Bono a 20 años" }], { refs: [100], etqX: ["tasa 1 %", "tasa 16 %"], titulo: "Precio del bono según la tasa" });
        var pc = CALC.bono(100, 8, t, 2, 2).precio, pl = CALC.bono(100, 8, t, 20, 2).precio;
        $(el, "#s6r").innerHTML = "<p>Ambos bonos pagan un cupón de 8 % anual y valen $100 al vencer.</p><p class='grande'>A 2 años: $" + F(pc) + " · A 20 años: $" + F(pl) + "</p><p>" + (t > 8 ? "La tasa de mercado está arriba del cupón: los bonos valen menos que $100, y el de largo plazo cae mucho más." : t < 8 ? "La tasa de mercado está abajo del cupón: los bonos valen más que $100, sobre todo el de largo plazo." : "La tasa es igual al cupón: los bonos valen $100 (a la par).") + "</p><p>Azul: 2 años. Naranja: 20 años. La línea punteada es $100.</p>";
      }
      $(el, "#s6t").oninput = pintar; pintar();
    } });

  // S7 Diversificación
  def({ id: "S7", t: "Diversificación", d: "Compara una cartera concentrada contra una diversificada en 1,000 escenarios ficticios.", l: "M12/5",
    render: function (el) {
      el.innerHTML = '<div class="form"><label>Número de empresas: <b id="s7kv">1</b><input id="s7k" type="range" min="1" max="30" value="1"></label><label>Años<select id="s7a"><option>1</option><option>5</option><option selected>10</option><option>20</option></select></label></div><div class="btns"><button class="btn" id="s7ir">Simular 1,000 escenarios</button></div><div class="salida" id="s7r" aria-live="polite"></div><div class="lienzo" id="s7g"></div>';
      $(el, "#s7k").oninput = function () { $(el, "#s7kv").textContent = this.value; };
      $(el, "#s7ir").onclick = function () {
        var k = +$(el, "#s7k").value, a = +$(el, "#s7a").value, r = BolsaEscuela.diversificacion(k, a, 1000, 42), uno = BolsaEscuela.diversificacion(1, a, 1000, 42);
        $(el, "#s7r").innerHTML = "<p>$100,000 repartidos en partes iguales entre " + k + " empresa(s) durante " + a + " años. Supuestos ficticios: mercado 7 % anual con 16 % de volatilidad, riesgo propio de cada empresa 30 % y 1 % de probabilidad de quiebra al año.</p><div class='tabla'><table><tr><th></th><th>Con " + k + "</th><th>Con 1</th></tr><tr><td>Peor 5 % de los casos</td><td>$" + F(r.p5 * 100000, 0) + "</td><td>$" + F(uno.p5 * 100000, 0) + "</td></tr><tr><td>Caso típico (mediana)</td><td>$" + F(r.mediana * 100000, 0) + "</td><td>$" + F(uno.mediana * 100000, 0) + "</td></tr><tr><td>Mejor 5 %</td><td>$" + F(r.p95 * 100000, 0) + "</td><td>$" + F(uno.p95 * 100000, 0) + "</td></tr><tr><td>Probabilidad de terminar con pérdida</td><td>" + F(r.probPerder * 100, 1) + " %</td><td>" + F(uno.probPerder * 100, 1) + " %</td></tr><tr><td>Probabilidad de perder más de la mitad</td><td>" + F(r.probPerderMitad * 100, 1) + " %</td><td>" + F(uno.probPerderMitad * 100, 1) + " %</td></tr></table></div><p>Diversificar reduce el riesgo de cada empresa, pero no el del mercado completo: incluso con 30 empresas hay años malos.</p>";
        var cubetas = [], n = 20, maxv = 4; for (var i = 0; i < n; i++) cubetas.push(0);
        r.valores.forEach(function (v) { cubetas[Math.min(n - 1, Math.floor(v / maxv * n))]++; });
        $(el, "#s7g").innerHTML = Graficas.lineas([{ v: cubetas, nombre: "Escenarios" }], { alto: 160, min: 0, etqX: ["$0", "$400,000 o más"], titulo: "Distribución de resultados" });
      };
    } });

  // S8 Ciclo emocional
  def({ id: "S8", t: "Ciclo emocional y caída simulada", d: "Vive mes a mes una caída ficticia del 35 % y decide qué hacer. Al final compara con haber mantenido.", l: "M14/2",
    render: function (el) {
      var camino = [100, 104, 109, 115, 112, 101, 90, 82, 74, 68, 65, 70, 76, 83, 88, 95, 101, 108, 112];
      var emociones = ["Optimismo", "Entusiasmo", "Emoción", "Euforia: «esto solo sube»", "Ansiedad", "Negación: «es temporal»", "Miedo", "Desesperación", "Pánico", "Capitulación: «vendo todo»", "Desánimo", "Desconfianza", "Esperanza", "Alivio", "Optimismo", "Optimismo", "Confianza", "Entusiasmo", "Calma"];
      var mes, acc, ef, hist;
      function ini() { mes = 0; acc = 1000; ef = 0; hist = []; pintar(); }
      el.innerHTML = '<div class="lienzo" id="s8g"></div><div class="salida" id="s8r" aria-live="polite"></div><div class="btns" id="s8b"><button class="btn sec" data-a="vender">Vender todo</button><button class="btn" data-a="mantener">Mantener</button><button class="btn sec" data-a="comprar">Comprar más con mi ahorro ($5,000)</button></div><div class="btns"><button class="btn sec" id="s8i">Empezar de nuevo</button></div>';
      function pintar(fin) {
        var p = camino[mes];
        $(el, "#s8g").innerHTML = Graficas.lineas([{ v: camino.slice(0, mes + 1) }], { min: 50, max: 125, refs: [100], titulo: "Precio del fondo ficticio" });
        var val = acc * p + ef;
        if (mes >= camino.length - 1) {
          var mant = 1000 * camino[mes];
          $(el, "#s8r").innerHTML = "<p class='grande'>Final: $" + F(val, 0) + "</p><p>Si solo hubieras mantenido: $" + F(mant, 0) + ". Tus decisiones: " + (hist.join(", ") || "ninguna") + ".</p><p>Las emociones más fuertes (pánico, capitulación) llegaron cerca del punto más bajo, justo cuando vender era más caro. Un plan escrito ayuda a no decidir con miedo.</p>";
          $(el, "#s8b").hidden = true; return;
        }
        $(el, "#s8b").hidden = false;
        $(el, "#s8r").innerHTML = "<p>Mes " + mes + ". Precio: $" + F(p) + " (" + F((p / 100 - 1) * 100) + " % desde el inicio). Tu cartera: $" + F(val, 0) + ".</p><p>Lo que muchos sienten ahora: <b>" + emociones[mes] + "</b>.</p>";
      }
      $(el, "#s8b").addEventListener("click", function (ev) {
        var b = ev.target.closest("button"); if (!b) return; var a = b.dataset.a, p = camino[mes];
        if (a === "vender" && acc > 0) { ef += acc * p; acc = 0; hist.push("vendiste en el mes " + mes); }
        if (a === "comprar") { acc += 5000 / p; ef -= 5000; hist.push("compraste en el mes " + mes); }
        mes++; if (a === "comprar") { ef += 0; }
        pintar();
      });
      $(el, "#s8i").onclick = ini; ini();
    } });

  // S9 App de broker simulada
  def({ id: "S9", t: "App de broker simulada", d: "Practica tu primera compra: cotización, posturas, tipos de orden, comisión, IVA y estado de cuenta.", l: "M11/9",
    render: function (el) {
      var ef = 10000, pos = 0, costo = 0, mov = [], precio = 42.0;
      el.innerHTML = '<div class="card"><p><b>TORTA</b> · Tortas del Bajío (ficticia) · <span class="etq">Bolsa Escuela</span></p><p class="precio-grande" id="s9p"></p><p id="s9pos" class="muted"></p></div>' +
        '<div class="form"><label>Operación<select id="s9l"><option value="compra">Comprar</option><option value="venta">Vender</option></select></label><label>Tipo de orden<select id="s9t"><option value="limitada">Limitada</option><option value="mercado">A mercado</option></select></label><label>Precio límite ($)<input id="s9lim" type="text" inputmode="decimal" value="42.00"></label><label>Número de acciones<input id="s9c" type="text" inputmode="numeric" value="20"></label></div>' +
        '<div class="salida" id="s9prev"></div><div class="btns"><button class="btn" id="s9ok">Confirmar orden</button><button class="btn sec" id="s9dia">Pasar al día siguiente</button></div><h3>Estado de cuenta</h3><div class="tabla" id="s9edo"></div>';
      var bid, ask;
      function cot() { bid = Math.round((precio - 0.05) * 100) / 100; ask = Math.round((precio + 0.05) * 100) / 100; }
      function pintar() {
        cot();
        $(el, "#s9p").innerHTML = "$" + F(precio) + ' <small class="muted">Compra (bid) $' + F(bid) + " · Venta (ask) $" + F(ask) + "</small>";
        $(el, "#s9pos").textContent = "Efectivo: $" + F(ef) + " · Acciones: " + pos + (pos ? " · Costo promedio: $" + F(costo / pos) + " · Valor: $" + F(pos * bid) : "");
        var l = $(el, "#s9l").value, t = $(el, "#s9t").value, c = Math.floor(num($(el, "#s9c").value)), lim = num($(el, "#s9lim").value);
        var p = t === "mercado" ? (l === "compra" ? ask : bid) : lim, m = p * c, com = m * 0.0025, iva = com * 0.16;
        $(el, "#s9prev").innerHTML = c > 0 && p > 0 ? "<p>Vista previa: " + (l === "compra" ? "comprar" : "vender") + " " + c + " acciones a $" + F(p) + " = $" + F(m) + ". Comisión (0.25 % supuesta): $" + F(com) + " + IVA: $" + F(iva) + ". Total " + (l === "compra" ? "a pagar" : "a recibir") + ": <b>$" + F(l === "compra" ? m + com + iva : m - com - iva) + "</b>.</p>" + (t === "limitada" && ((l === "compra" && lim < ask) || (l === "venta" && lim > bid)) ? "<p>Tu límite no alcanza la mejor postura contraria: la orden quedará pendiente hasta que el precio llegue.</p>" : "") : "<p class='aviso'>Escribe una cantidad y un precio válidos.</p>";
        $(el, "#s9edo").innerHTML = "<table><tr><th>Día</th><th>Movimiento</th><th>Importe</th><th>Comisión + IVA</th></tr>" + (mov.length ? mov.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + esc(x[1]) + "</td><td class='num'>$" + F(x[2]) + "</td><td class='num'>$" + F(x[3]) + "</td></tr>"; }).join("") : "<tr><td colspan='4'>Sin movimientos.</td></tr>") + "</table>";
      }
      var dia = 1, pendiente = null;
      function ejecutar(l, c, p) {
        var m = p * c, ci = m * 0.0025 * 1.16;
        if (l === "compra") { if (m + ci > ef) return "No te alcanza el efectivo."; ef -= m + ci; pos += c; costo += m + ci; mov.push([dia, "Compra " + c + " TORTA a $" + F(p), -m, ci]); }
        else { if (c > pos) return "No tienes tantas acciones."; ef += m - ci; costo -= costo / pos * c; pos -= c; mov.push([dia, "Venta " + c + " TORTA a $" + F(p), m, ci]); }
        return "";
      }
      $(el, "#s9ok").onclick = function () {
        var l = $(el, "#s9l").value, t = $(el, "#s9t").value, c = Math.floor(num($(el, "#s9c").value)), lim = num($(el, "#s9lim").value);
        if (!(c > 0) || (t === "limitada" && !(lim > 0))) { pintar(); return; }
        var err = "";
        if (t === "mercado") err = ejecutar(l, c, l === "compra" ? ask : bid);
        else if ((l === "compra" && lim >= ask) || (l === "venta" && lim <= bid)) err = ejecutar(l, c, l === "compra" ? ask : bid);
        else { pendiente = { l: l, c: c, lim: lim }; mov.push([dia, "Orden pendiente: " + (l === "compra" ? "compra" : "venta") + " " + c + " a $" + F(lim), 0, 0]); }
        pintar(); if (err) $(el, "#s9prev").innerHTML += "<p class='aviso'>" + err + "</p>";
      };
      $(el, "#s9dia").onclick = function () {
        dia++; precio = Math.max(1, Math.round(precio * (1 + (Math.random() - 0.5) * 0.06) * 100) / 100); cot();
        if (pendiente && ((pendiente.l === "compra" && ask <= pendiente.lim) || (pendiente.l === "venta" && bid >= pendiente.lim))) { ejecutar(pendiente.l, pendiente.c, pendiente.lim); pendiente = null; }
        pintar();
      };
      ["#s9l", "#s9t", "#s9lim", "#s9c"].forEach(function (s) { $(el, s).oninput = pintar; $(el, s).onchange = pintar; });
      pintar();
    } });

  // S10 Bolsa Escuela 12 meses
  def({ id: "S10", t: "Bolsa Escuela: 12 meses", d: "Administra $100,000 ficticios durante 12 meses con noticias, dividendos, comisiones e impuestos.", l: "M16/2",
    render: function (el) {
      var P = Progreso.datos().cartera;
      function nueva() { P = BolsaEscuela.nuevaPartida(Math.floor(Math.random() * 1e9)); guardar(); pintar(); }
      function guardar() { Progreso.poner("cartera", P); }
      function pintar() {
        if (!P) { el.innerHTML = "<p>Empiezas con $100,000 ficticios. Cada mes verás una noticia, podrás comprar o vender (comisión de 0.25 % + IVA) y luego avanzar. Cada 3 meses se pagan dividendos. Al final se estima el ISR sobre tu ganancia realizada.</p><div class='btns'><button class='btn' id='s10n'>Empezar partida</button></div>"; $(el, "#s10n").onclick = nueva; return; }
        var act = BolsaEscuela.activos(), mes = P.mes, pr = P.hist[mes], v = BolsaEscuela.valor(P);
        var h = "<p class='grande'>Mes " + mes + " de 12 · Valor de tu cartera: $" + F(v) + " (" + F((v / 100000 - 1) * 100) + " %)</p><p>Efectivo: $" + F(P.efectivo) + " · Comisiones pagadas: $" + F(P.comisiones) + " · Dividendos e intereses: $" + F(P.dividendos) + "</p>";
        if (mes > 0) h += "<div class='caja sit'><b>Noticia del mes " + mes + ":</b> " + esc(P.noticias[mes - 1]) + "</div>";
        if (mes < 12) h += "<div class='caja'><b>Lo que se rumora para el próximo mes:</b> nadie lo sabe. Decide con tu plan, no con la noticia.</div>";
        h += "<div class='tabla'><table><tr><th>Activo</th><th>Precio</th><th>Cambio desde el inicio</th><th>Tienes</th><th>Operar</th></tr>" + act.map(function (a) {
          var c = (pr[a.id] / P.hist[0][a.id] - 1) * 100;
          return "<tr><td><b>" + a.id + "</b><br><small>" + esc(a.nombre) + "</small></td><td class='num'>$" + F(pr[a.id]) + "</td><td class='num " + (c >= 0 ? "sube" : "baja") + "'>" + F(c) + " %</td><td class='num'>" + (P.pos[a.id] || 0) + "</td><td>" + (mes < 12 ? "<input type='text' inputmode='numeric' size='5' aria-label='Cantidad de " + a.id + "' data-c='" + a.id + "'> <button class='btn sec' data-o='compra' data-id='" + a.id + "'>Comprar</button> <button class='btn sec' data-o='venta' data-id='" + a.id + "'>Vender</button>" : "") + "</td></tr>";
        }).join("") + "</table></div><div id='s10msg' aria-live='polite'></div>";
        if (mes < 12) h += "<div class='btns'><button class='btn' id='s10a'>Avanzar al mes " + (mes + 1) + "</button><button class='btn sec' id='s10n'>Reiniciar partida</button></div>";
        else { var r = BolsaEscuela.resumenFinal(P); h += "<div class='card'><h3>Resultado final</h3><p class='grande'>$" + F(r.valor) + " (" + F(r.rendimiento) + " %)</p><p>El ETF del índice de la Bolsa Escuela rindió " + F(r.etf) + " % en el mismo periodo. Operaciones: " + r.operaciones + ". Comisiones: $" + F(r.comisiones) + ". Dividendos e intereses: $" + F(r.dividendos) + ". ISR estimado sobre ganancia realizada (10 % supuesto): $" + F(r.isrEstimado) + ".</p><p>Pregúntate: ¿seguiste tu plan? ¿Cuánto te costó operar mucho? ¿Le ganaste al índice?</p></div><div class='btns'><button class='btn' id='s10n'>Nueva partida</button></div>"; }
        el.innerHTML = h;
        if ($(el, "#s10a")) $(el, "#s10a").onclick = function () { BolsaEscuela.avanzar(P); guardar(); pintar(); };
        $(el, "#s10n").onclick = nueva;
        el.querySelectorAll("button[data-o]").forEach(function (b) { b.onclick = function () {
          var id = b.dataset.id, c = num(el.querySelector("input[data-c='" + id + "']").value), r = BolsaEscuela.operar(P, id, b.dataset.o, c);
          if (r.error) { $(el, "#s10msg").innerHTML = "<p class='aviso'>" + r.error + "</p>"; return; }
          guardar(); pintar(); $(el, "#s10msg").innerHTML = "<p>Operación hecha a $" + F(r.precio) + " con comisión e IVA de $" + F(r.comision) + ".</p>";
        }; });
      }
      pintar();
    } });

  // ---------- Herramientas ----------
  var HERR = [];
  HERR.push({ id: "perfil", t: "Cuestionario de perfil de riesgo", d: "10 preguntas para conocer tu tolerancia y tu capacidad de asumir riesgo. Orientativo.", l: "M12/3",
    render: function (el) {
      var P = [
        ["¿Cuándo necesitarás la mayor parte de este dinero?", ["En menos de 1 año", "En 1 a 3 años", "En 3 a 7 años", "En más de 7 años"]],
        ["¿Tienes un fondo de emergencia de al menos 3 meses de gastos?", ["No", "Parcialmente", "Sí, de 3 meses", "Sí, de 6 meses o más"]],
        ["¿Tienes deudas caras (tarjetas, préstamos personales)?", ["Sí, muchas", "Algunas", "Pocas y controladas", "Ninguna"]],
        ["Tu inversión cae 20 % en un mes. ¿Qué harías?", ["Vendo todo", "Vendo una parte", "No hago nada", "Compro más"]],
        ["¿Qué tan estable es tu ingreso?", ["Muy inestable", "Algo inestable", "Estable", "Muy estable y diversificado"]],
        ["¿Cuánta experiencia tienes invirtiendo?", ["Ninguna", "Solo ahorro o CETES", "Fondos o ETFs", "Acciones individuales por años"]],
        ["¿Qué prefieres?", ["No perder nunca, aunque gane poco", "Ganar un poco más con caídas pequeñas", "Ganar más aunque haya caídas medianas", "Máximo crecimiento aunque haya caídas grandes"]],
        ["¿Qué parte de tu patrimonio representa esta inversión?", ["Casi todo", "Más de la mitad", "Entre 20 % y 50 %", "Menos de 20 %"]],
        ["¿Cuántas personas dependen de tu ingreso?", ["Tres o más", "Dos", "Una", "Ninguna"]],
        ["Si pierdes 30 % temporalmente, ¿cómo afecta tu vida?", ["No podría pagar mis gastos", "Me afectaría mucho", "Me molestaría, pero sigo igual", "Casi no me afectaría"]]];
      el.innerHTML = "<form id='pf'>" + P.map(function (p, i) { return "<fieldset class='card'><legend><b>" + (i + 1) + ". " + p[0] + "</b></legend>" + p[1].map(function (o, j) { return "<label class='op' style='display:flex;gap:.5rem;min-height:44px;align-items:center'><input type='radio' name='p" + i + "' value='" + j + "'> " + o + "</label>"; }).join("") + "</fieldset>"; }).join("") + "<div class='btns'><button class='btn' type='submit'>Ver mi perfil</button></div></form><div class='salida' id='pfr' aria-live='polite'></div>";
      var prev = Progreso.datos().perfil; if (prev) mostrar(prev);
      function mostrar(r) { $(el, "#pfr").innerHTML = "<p class='grande'>Perfil " + r.perfil + " (" + r.pts + " de 30 puntos)</p><p>" + r.texto + "</p><p class='aviso'>Este resultado es orientativo y educativo. Una casa de bolsa regulada debe aplicarte su propio cuestionario de perfil antes de ofrecerte servicios de inversión.</p>"; }
      $(el, "#pf").onsubmit = function (ev) {
        ev.preventDefault(); var pts = 0, falt = 0;
        P.forEach(function (_, i) { var s = el.querySelector("input[name='p" + i + "']:checked"); if (s) pts += +s.value; else falt++; });
        if (falt) { $(el, "#pfr").innerHTML = "<p class='aviso'>Te faltan " + falt + " respuestas.</p>"; return; }
        var r = { pts: pts };
        var p1 = +el.querySelector("input[name='p0']:checked").value, p2 = +el.querySelector("input[name='p1']:checked").value;
        if (pts <= 10 || p1 === 0 || p2 === 0) { r.perfil = "conservador"; r.texto = "Prioriza la seguridad y la liquidez: fondo de emergencia, deuda gubernamental de corto plazo y, si acaso, una porción pequeña en renta variable. " + (p2 === 0 ? "Primero arma tu fondo de emergencia. " : "") + (p1 === 0 ? "Si necesitas el dinero en menos de un año, no conviene exponerlo a la bolsa." : ""); }
        else if (pts <= 20) { r.perfil = "moderado"; r.texto = "Puedes combinar renta fija y renta variable, por ejemplo con ETFs diversificados, aceptando caídas medianas a cambio de más crecimiento a largo plazo."; }
        else { r.perfil = "dinámico"; r.texto = "Tu horizonte y tu situación te permiten aceptar caídas grandes temporales. Aun así, diversifica y no inviertas dinero que vayas a necesitar pronto."; }
        Progreso.poner("perfil", r); mostrar(r);
      };
    } });
  var ANUNCIOS = [
    ["«Gana 5 % semanal garantizado con nuestro robot de trading. Cupo limitado.»", true, "Rendimiento garantizado y altísimo, urgencia y «robot» milagroso: señales clásicas de fraude."],
    ["«Casa de bolsa autorizada por la CNBV. Consulta nuestro registro en el padrón de entidades supervisadas.» (y el nombre aparece en el padrón)", false, "Invitar a verificar en el padrón oficial es buena señal. Aun así, verifica tú mismo el nombre exacto y la razón social."],
    ["«Invierte en nuestro fondo y recibe un bono por cada amigo que traigas.»", true, "Pagar por reclutar a otras personas es típico de esquemas piramidales o Ponzi."],
    ["«Mándanos tu dinero por transferencia a la cuenta personal de nuestro asesor.»", true, "Una institución regulada nunca te pide depositar a la cuenta personal de un empleado."],
    ["«Los rendimientos pasados no garantizan rendimientos futuros. Consulta el prospecto.»", false, "Es una advertencia normal y obligatoria en productos regulados."],
    ["«Solo hoy: compra esta criptomoneda nueva antes de que se multiplique por 100.»", true, "Urgencia, promesas exageradas y un activo desconocido: alta probabilidad de estafa."],
    ["«Te cobramos 0.25 % de comisión por operación más IVA. Consulta todas nuestras comisiones en nuestro sitio.»", false, "Comisiones claras y publicadas: buena señal."],
    ["«Somos un broker internacional; no necesitamos autorización en México.»", true, "Si capta clientes en México sin autorización, no tendrás a quién acudir. Verifica en CNBV y en el SIPRES de CONDUSEF."],
    ["«Mi mentor me enseñó a ganar 300 % en un mes. Únete a mi grupo VIP de Telegram por $999.»", true, "Vender «señales» o cursos con ganancias espectaculares suele ser engaño; casi nunca muestran pérdidas reales y verificables."],
    ["«Antes de abrir tu cuenta, responde el cuestionario de perfil de inversionista.»", false, "Las casas de bolsa reguladas deben evaluar tu perfil: es una buena señal."],
    ["«No te preocupes por el contrato, firma aquí y luego te lo mandamos.»", true, "Nunca firmes sin leer el contrato ni recibir copia."],
    ["«Tus valores quedan en custodia en Indeval a tu nombre.»", false, "La custodia en una institución central de valores es lo normal en México."],
    ["«Inversión sin riesgo y con rendimiento del 40 % anual.»", true, "No existe inversión sin riesgo con rendimientos muy superiores a los de la deuda gubernamental."],
    ["«Para retirar tus ganancias primero debes pagar un “impuesto de liberación”.»", true, "Pedir pagos para liberar tu dinero es una estafa común."],
    ["«Puedes presentar una queja ante CONDUSEF si no estás conforme con el servicio.»", false, "Informar sobre tus derechos y la CONDUSEF es buena señal."]];
  HERR.push({ id: "fraudes", t: "Detector de fraudes", d: "15 anuncios ficticios: decide si son fraude probable o parecen legítimos.", l: "M11/8",
    render: function (el) {
      el.innerHTML = ANUNCIOS.map(function (a, i) { return "<div class='card' data-i='" + i + "'><p>" + (i + 1) + ". " + esc(a[0]) + "</p><div class='btns'><button class='btn sec' data-r='1'>Fraude probable</button><button class='btn sec' data-r='0'>Parece legítimo</button></div><p class='fbk' aria-live='polite'></p></div>"; }).join("") + "<div class='salida' id='frr'></div>";
      var ok = 0, resp = 0;
      el.querySelectorAll(".card[data-i]").forEach(function (c) { c.addEventListener("click", function (ev) {
        var b = ev.target.closest("button"); if (!b || c.dataset.hecho) return; c.dataset.hecho = 1; var a = ANUNCIOS[+c.dataset.i], bien = (b.dataset.r === "1") === a[1]; resp++; if (bien) ok++;
        c.querySelector(".fbk").innerHTML = (bien ? "✔ " : "✘ ") + (a[1] ? "Fraude probable. " : "Parece legítimo. ") + a[2];
        $(el, "#frr").textContent = "Llevas " + ok + " de " + resp + " correctas.";
        if (resp === ANUNCIOS.length) Progreso.herr("fraudes", ok);
      }); });
    } });
  HERR.push({ id: "comparador", t: "Comparador de costos de brokers", d: "Captura las comisiones reales que encuentres en los sitios oficiales y compara el costo anual.", l: "M11/5",
    render: function (el) {
      var g = Progreso.herr("comparador") || { ops: 12, monto: 5000, filas: [["Broker A", "0.25", "0", "0", "sí"], ["Broker B", "0.10", "10", "0", "sí"], ["", "", "", "", ""], ["", "", "", "", ""]] };
      function pintar() {
        el.innerHTML = "<p>Escribe los datos que encuentres en el sitio oficial de cada intermediario (los de ejemplo son inventados). Verifica también que esté autorizado en el padrón de la CNBV.</p><div class='form'><label>Operaciones al año<input id='cmo' value='" + g.ops + "'></label><label>Monto por operación ($)<input id='cmm' value='" + g.monto + "'></label></div><div class='tabla'><table><tr><th>Nombre</th><th>Comisión %</th><th>Mínimo por operación $</th><th>Cuota mensual $</th><th>¿Autorizado?</th><th>Costo anual con IVA</th></tr>" + g.filas.map(function (f, i) {
          var c = 0, pct = num(f[1]), min = num(f[2]) || 0, cuota = num(f[3]) || 0;
          if (f[0] && isFinite(pct)) c = (Math.max(g.monto * pct / 100, min) * g.ops + cuota * 12) * 1.16;
          return "<tr>" + f.map(function (x, j) { return "<td><input data-f='" + i + "' data-j='" + j + "' value='" + esc(x) + "' aria-label='Dato " + (j + 1) + " del broker " + (i + 1) + "' size='8'></td>"; }).join("") + "<td class='num'>" + (f[0] ? "$" + F(c) : "") + "</td></tr>";
        }).join("") + "</table></div><div class='btns'><button class='btn' id='cmg'>Calcular y guardar</button></div><p class='aviso'>⚠ Verifica: las comisiones y cuotas cambian. Esta tabla no es una recomendación.</p>";
        $(el, "#cmg").onclick = function () { g.ops = num($(el, "#cmo").value) || 0; g.monto = num($(el, "#cmm").value) || 0; el.querySelectorAll("input[data-f]").forEach(function (i) { g.filas[+i.dataset.f][+i.dataset.j] = i.value; }); Progreso.herr("comparador", g); pintar(); };
      }
      pintar();
    } });
  HERR.push({ id: "plan", t: "Mi plan de inversión", d: "Escribe tu plan: metas, horizonte, perfil, reparto, reglas y fechas de revisión. Se guarda en tu navegador.", l: "M16/1",
    render: function (el) {
      var campos = [["meta", "Mi meta (qué, cuánto y para cuándo)"], ["horizonte", "Horizonte en años"], ["emergencia", "Mi fondo de emergencia (meses de gastos y dónde está)"], ["perfil", "Mi perfil de riesgo"], ["reparto", "Mi reparto objetivo (por ejemplo 70 % ETFs de acciones, 30 % deuda gubernamental)"], ["aporte", "Cuánto aportaré y cada cuándo"], ["instrumentos", "Instrumentos que usaré y por qué"], ["intermediario", "Intermediario (y cómo verifiqué que está regulado)"], ["reglas", "Mis reglas (qué haré si el mercado cae 20 %; cuándo vendo; qué no haré)"], ["rebalanceo", "Cuándo y cómo rebalancearé"], ["revision", "Fecha de mi revisión anual"]];
      var p = Progreso.datos().plan || {};
      el.innerHTML = "<p>Tu plan es educativo y personal. Puedes imprimirlo o exportarlo con tu progreso.</p>" + campos.map(function (c) { return "<label style='display:block;margin:.6rem 0'><b>" + c[1] + "</b><textarea data-k='" + c[0] + "'>" + esc(p[c[0]] || "") + "</textarea></label>"; }).join("") + "<div class='btns'><button class='btn' id='plg'>Guardar plan</button><button class='btn sec' onclick='window.print()'>Imprimir</button></div><p id='plm' aria-live='polite'></p>";
      $(el, "#plg").onclick = function () { var n = {}; el.querySelectorAll("textarea").forEach(function (t) { n[t.dataset.k] = t.value; }); Progreso.poner("plan", n); $(el, "#plm").textContent = "Plan guardado."; };
    } });
  HERR.push({ id: "diario", t: "Diario de inversión", d: "Anota cada decisión, su razón y tu emoción. Revisarlo te ayuda a detectar tus sesgos.", l: "M14/8",
    render: function (el) {
      function pintar() {
        var d = Progreso.datos().diario || [];
        el.innerHTML = "<div class='form'><label>Fecha<input type='date' id='dif'></label><label>Activo<input type='text' id='dia'></label><label>Decisión<select id='did'><option>Comprar</option><option>Vender</option><option>Mantener</option><option>No hacer nada</option></select></label><label>Emoción del momento<select id='die'><option>Calma</option><option>Miedo</option><option>Codicia</option><option>Euforia</option><option>Ansiedad</option><option>Aburrimiento</option></select></label></div><label style='display:block;margin:.6rem 0'>Razón (¿qué sé y qué supongo?)<textarea id='dir'></textarea></label><label style='display:block;margin:.6rem 0'>¿Qué tendría que pasar para cambiar de opinión?<textarea id='dic'></textarea></label><div class='btns'><button class='btn' id='dig'>Agregar al diario</button></div><h3>Mis entradas (" + d.length + ")</h3>" + (d.length ? d.slice().reverse().map(function (x, i) { return "<div class='card'><p><b>" + esc(x.f) + " · " + esc(x.d) + " " + esc(x.a) + "</b> <span class='etq'>" + esc(x.e) + "</span></p><p>" + esc(x.r) + "</p><p class='muted'>Cambiaría de opinión si: " + esc(x.c) + "</p><button class='btn sec' data-b='" + (d.length - 1 - i) + "'>Borrar</button></div>"; }).join("") : "<p class='muted'>Aún no hay entradas.</p>");
        $(el, "#dig").onclick = function () { var x = { f: $(el, "#dif").value || new Date().toISOString().slice(0, 10), a: $(el, "#dia").value, d: $(el, "#did").value, e: $(el, "#die").value, r: $(el, "#dir").value, c: $(el, "#dic").value }; if (!x.a && !x.r) return; d.push(x); Progreso.poner("diario", d); pintar(); };
        el.querySelectorAll("button[data-b]").forEach(function (b) { b.onclick = function () { d.splice(+b.dataset.b, 1); Progreso.poner("diario", d); pintar(); }; });
      }
      pintar();
    } });

  window.SIMS = SIMS; window.HERR = HERR; window.probarRegla = probarRegla;
})();
