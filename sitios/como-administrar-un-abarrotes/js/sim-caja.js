// Simuladores de caja y dinero: S1 (un día en la tienda), S2 (arqueo), S3 (mes de flujo), S8 (punto de venta de práctica).
// Todas las tiendas, personas y productos son ficticios.
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, $ = function (n) { return window.NUM.pesos(n); }, f = function (n, d) { return window.NUM.fmt(n, d); };
  function ent(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function de(l) { return l[Math.floor(Math.random() * l.length)]; }
  function kpis(items) { return '<div class="kpis">' + items.map(function (k) { return '<div class="kpi"><small>' + U.esc(k[0]) + "</small><b>" + U.esc(k[1]) + "</b>" + (k[2] ? "<small>" + U.esc(k[2]) + "</small>" : "") + "</div>"; }).join("") + "</div>"; }

  // ---------- S1. Un día en Abarrotes Doña Lupe ----------
  var EVENTOS = [
    { h: "7:00", t: "Abres la cortina. ¿Cómo empiezas?", o: [
      ["Cuento el fondo de caja de $800 y lo anoto", { orden: 2 }, "Bien: con fondo fijo el arqueo de la noche tendrá sentido."],
      ["Abro con lo que haya en el cajón", { orden: -2, dif: -60 }, "Sin fondo fijo no sabrás si sobra o falta dinero."]] },
    { h: "8:15", t: "Llega el repartidor de pan con prisa y te pide firmar.", o: [
      ["Cuento las piezas y reviso fechas antes de firmar", { merma: -40, orden: 1 }, "Encontraste 6 piezas de menos y las anotaste en la nota."],
      ["Firmo sin contar para no hacerlo esperar", { merma: 60 }, "Más tarde notas que faltaban 6 piezas: merma que pagas tú."]] },
    { h: "10:30", t: "Un vecino quiere que le fíes $650. Su límite es $500 y ya debe $300.", o: [
      ["Le fío solo hasta su límite y le recuerdo su fecha de pago", { fiado: 200, sat: 1 }, "Conservas al cliente sin pasar tu límite."],
      ["Le fío todo; es buen vecino", { fiado: 650, efectivo: -450 }, "Tu efectivo baja y el saldo del cliente queda sobre el límite."],
      ["No le fío nada", { sat: -2 }, "Pierdes la venta y quizá al cliente."]] },
    { h: "12:00", t: "La leche se agotó y tres clientes la piden.", o: [
      ["Hay en la bodega: surto el refrigerador de inmediato", { ventas: 180, sat: 1 }, "Vendes y cuidas a tus clientes. Revisa tu punto de reorden."],
      ["Les digo que no hay", { ventas: -320, sat: -2 }, "Los clientes se van… y compran el resto de su despensa en otra tienda."]] },
    { h: "14:30", t: "Un cliente te muestra en su celular la «transferencia» de $1,200 por una compra.", o: [
      ["Reviso en mi app del banco que el dinero llegó", { orden: 1 }, "El depósito sí llegó. Entregas la mercancía con tranquilidad."],
      ["Le entrego, se ve real", { fraude: 1 }, "En la noche descubres que no llegó: era un comprobante falso."]] },
    { h: "16:00", t: "El refresco subió $0.90 en la factura de hoy.", o: [
      ["Actualizo precio en sistema y etiqueta hoy", { margen: 0.4 }, "Mantienes tu margen en cada botella."],
      ["Lo cambio después", { margen: -0.4 }, "Cada botella vendida deja menos que antes."]] },
    { h: "18:00", t: "Hay $6,500 en el cajón y empieza la hora de más clientes.", o: [
      ["Hago un retiro parcial a la caja fuerte y lo anoto", { riesgo: -1, orden: 1 }, "Menos efectivo expuesto."],
      ["Lo dejo, después lo saco", { riesgo: 1 }, "Si algo pasa, todo el efectivo del día está a la vista."]] },
    { h: "21:00", t: "Cierras. ¿Cómo haces el corte?", o: [
      ["Corte Z, separo el fondo, cuento por denominación y firmo", { orden: 2 }, "Así sabes exactamente cómo terminó el día."],
      ["Cuento rápido todo junto", { orden: -1, dif: -40 }, "Sin método, una diferencia pequeña pasa desapercibida."]] }
  ];
  S.S1 = function (c) {
    var paso = 0, st;
    function reiniciar() { st = { ventas: 7200, margen: 22, merma: 0, fiado: 0, efectivo: 0, sat: 0, orden: 0, dif: 0, fraude: 0, riesgo: 0, log: [] }; paso = 0; pintar(); }
    function pintar() {
      if (paso >= EVENTOS.length) return final();
      var e = EVENTOS[paso];
      c.innerHTML = '<p class="estado">Paso ' + (paso + 1) + " de " + EVENTOS.length + " · " + e.h + "</p><p><b>" + U.esc(e.t) + '</b></p><div class="botones s1-ops"></div><div class="sim-lectura" aria-live="polite">' + (st.log.length ? U.esc(st.log[st.log.length - 1]) : "Elige una opción.") + "</div>";
      var box = c.querySelector(".s1-ops");
      e.o.forEach(function (o) { U.boton(box, o[0], function () { var ef = o[1]; Object.keys(ef).forEach(function (k) { st[k] += ef[k]; }); st.log.push(o[2]); paso++; pintar(); }, true); });
    }
    function final() {
      var ventas = st.ventas, util = ventas * st.margen / 100 - st.merma - st.fraude * 1200 + st.dif, fondo = 800;
      var esperado = fondo + ventas * 0.86 - 1350 - st.fiado, contado = esperado + st.dif - st.fraude * 1200;
      c.innerHTML = "<h4>Resultado del día</h4>" + kpis([["Ventas", $(ventas)], ["Utilidad bruta estimada", $(Math.max(0, util))], ["Merma del día", $(st.merma)], ["Fiado nuevo", $(st.fiado)], ["Efectivo esperado", $(esperado)], ["Diferencia de caja", $(contado - esperado)]]) +
        '<div class="sim-lectura"><p>' + (st.orden >= 6 ? "Excelente orden: tu caja y tus registros son confiables." : st.orden >= 3 ? "Buen día, pero hay pasos que puedes mejorar." : "El día quedó desordenado: revisa el módulo M4 (caja) y M12 (recepción).") + "</p>" +
        (st.fraude ? "<p>Perdiste $1,200 por un comprobante falso: verifica siempre en tu cuenta (lección 23.7).</p>" : "") + (st.riesgo > 0 ? "<p>Dejaste mucho efectivo en el cajón: usa retiros parciales (lección 4.5).</p>" : "") + (st.sat < 0 ? "<p>Algunos clientes se fueron insatisfechos: cuida la disponibilidad y el servicio.</p>" : "") + "</div>";
      U.boton(c, "Jugar otra vez", reiniciar);
    }
    reiniciar();
  };

  // ---------- S2. Arqueo de caja ----------
  var CAUSAS = [
    ["tarjeta", "Una venta con tarjeta se capturó como efectivo"],
    ["proveedor", "Un pago al proveedor se hizo de la caja sin anotarlo"],
    ["cambio", "Se dio cambio de más a un cliente"],
    ["servicio", "Se cobró un servicio y no se registró en el sistema"],
    ["transferencia", "Una «transferencia» no llegó a la cuenta (comprobante falso)"],
    ["cuadra", "La caja cuadra"]
  ];
  S.S2 = function (c) {
    var racha = 0, caso;
    function nuevo() {
      var fondo = de([500, 800, 1000]), vef = ent(28, 70) * 100 + de([0, 50]), serv = de([0, 600, 1350, 2100]), pago = de([0, 850, 1200]), retiro = de([0, 2000, 3000]);
      var causa = de(CAUSAS)[0], monto = 0;
      if (causa === "tarjeta") monto = -de([180, 245, 320]);
      if (causa === "proveedor") monto = -de([350, 480, 620]);
      if (causa === "cambio") monto = -de([20, 50, 100]);
      if (causa === "servicio") monto = de([215, 380, 450]);
      if (causa === "transferencia") monto = -de([600, 900, 1200]);
      var esperado = fondo + vef + serv - pago - retiro, contado = esperado + monto;
      // Descomponer lo contado en billetes y monedas
      var resto = contado, piezas = {};
      [500, 200, 100, 50, 20, 10, 5, 2, 1].forEach(function (d) { var n = Math.floor(resto / d); if (d >= 200) n = Math.min(n, ent(1, 6)); piezas[d] = n; resto -= n * d; });
      caso = { fondo: fondo, vef: vef, serv: serv, pago: pago, retiro: retiro, causa: causa, monto: monto, esperado: esperado, contado: contado, piezas: piezas };
      pintar();
    }
    function pintar() {
      var k = caso;
      c.innerHTML = '<p class="sim-nota">Racha de cajas cuadradas: <b>' + racha + "</b> (meta: 3 seguidas).</p>" +
        '<div class="tabla"><table class="mini-tabla"><tbody><tr><td>Fondo de caja</td><td>' + $(k.fondo) + "</td></tr><tr><td>Ventas en efectivo según el sistema</td><td>" + $(k.vef) + "</td></tr><tr><td>Cobros de servicios registrados</td><td>" + $(k.serv) + "</td></tr><tr><td>Pagos a proveedores con nota</td><td>" + $(k.pago) + "</td></tr><tr><td>Retiros parciales anotados</td><td>" + $(k.retiro) + "</td></tr></tbody></table></div>" +
        "<p><b>Lo que contaste en el cajón:</b></p><p>" + Object.keys(k.piezas).sort(function (a, b) { return b - a; }).filter(function (d) { return k.piezas[d]; }).map(function (d) { return k.piezas[d] + " × " + $(+d); }).join(" · ") + "</p>" +
        '<div class="campos"><div class="campo"><label for="s2-esp">Efectivo esperado (con fondo)</label><input id="s2-esp" inputmode="decimal"></div><div class="campo"><label for="s2-con">Total contado</label><input id="s2-con" inputmode="decimal"></div><div class="campo"><label for="s2-cau">Causa más probable</label><select id="s2-cau">' + CAUSAS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="botones s2-b"></div><div class="sim-lectura" aria-live="polite"></div>';
      var b = c.querySelector(".s2-b");
      U.boton(b, "Comprobar", comprobar); U.boton(b, "Nueva caja", nuevo, true);
    }
    function comprobar() {
      var k = caso, P = window.NUM.parse, esp = P(c.querySelector("#s2-esp").value), con = P(c.querySelector("#s2-con").value), cau = c.querySelector("#s2-cau").value, out = c.querySelector(".sim-lectura");
      var okE = Math.abs(esp - k.esperado) < 0.5, okC = Math.abs(con - k.contado) < 0.5, okK = cau === k.causa;
      var msg = (okE ? "✓ Esperado correcto: " : "✗ Esperado: ") + $(k.esperado) + " = fondo + ventas en efectivo + servicios − pagos − retiros.<br>" +
        (okC ? "✓ Contado correcto: " : "✗ Contado: ") + $(k.contado) + " (suma de piezas × denominación).<br>" +
        "Diferencia: " + $(k.contado - k.esperado) + ". " + (okK ? "✓ " : "✗ ") + "Causa: " + CAUSAS.filter(function (x) { return x[0] === k.causa; })[0][1] + ".";
      if (okE && okC && okK) { racha++; msg += "<br><b>¡Bien! Racha: " + racha + "</b>" + (racha >= 3 ? " · ¡Meta lograda!" : ""); } else racha = 0;
      out.innerHTML = msg;
    }
    nuevo();
  };

  // ---------- S3. Un mes de flujo de efectivo ----------
  S.S3 = function (c) {
    var sem, saldo, hist, fiado, pend;
    function reiniciar() { sem = 1; saldo = 12000; fiado = 9000; hist = []; pend = []; pintar(); }
    function pintar() {
      if (sem > 4) return final();
      var ventas = [41000, 36000, 38000, 47000][sem - 1], imprevisto = sem === 3 ? 4500 : 0;
      c.innerHTML = "<h4>Semana " + sem + " de 4</h4>" + kpis([["Efectivo al iniciar", $(saldo)], ["Ventas esperadas", $(ventas)], ["Fiado por cobrar", $(fiado)]]) +
        (imprevisto ? '<div class="recuadro aviso"><p>Imprevisto: se descompuso el congelador. Reparación: ' + $(imprevisto) + ".</p></div>" : "") +
        '<div class="campos">' +
        (pend.some(function (x) { return x.sem === sem; }) ? '<p class="sim-nota">Esta semana vence la mitad que pagaste a plazo: ' + $(pend.filter(function (x) { return x.sem === sem; }).reduce(function (s, x) { return s + x.monto; }, 0)) + ".</p>" : "") + '<div class="campo"><label for="s3-prov">Proveedor de abarrotes (' + $(sem === 2 ? 24000 : 16000) + ')</label><select id="s3-prov"><option value="pagar">Pagar completo esta semana</option><option value="plazo">Negociar pagar la mitad a 15 días</option></select></div>' +
        '<div class="campo"><label for="s3-of">Oferta de temporada por $9,000</label><select id="s3-of"><option value="no">No comprar</option><option value="si">Comprar de contado</option></select></div>' +
        '<div class="campo"><label for="s3-cob">Cobro de fiado</label><select id="s3-cob"><option value="0">No cobrar</option><option value="0.3">Cobrar con recordatorios (≈30 %)</option></select></div>' +
        '<div class="campo"><label for="s3-ret">Retiro para la casa</label><select id="s3-ret"><option value="3000">$3,000 (sueldo fijo)</option><option value="6000">$6,000</option></select></div>' +
        '</div><div class="botones s3-b"></div><div class="grafica-barras" aria-hidden="true">' + hist.map(function (h) { return '<i class="' + (h < 0 ? "neg" : "") + '" style="height:' + Math.min(100, Math.abs(h) / 400) + '%"></i>'; }).join("") + "</div>";
      U.boton(c.querySelector(".s3-b"), "Cerrar la semana", function () {
        var prov = sem === 2 ? 24000 : 16000, q = function (id) { return c.querySelector(id).value; };
        var pagoProv = q("#s3-prov") === "plazo" ? prov / 2 : prov, oferta = q("#s3-of") === "si" ? 9000 : 0, cobro = Math.round(fiado * +q("#s3-cob")), ret = +q("#s3-ret");
        var otros = 14500; // sueldos, luz, servicios, otros proveedores
        var vence = pend.filter(function (x) { return x.sem === sem; }).reduce(function (s, x) { return s + x.monto; }, 0);
        saldo = saldo + ventas + cobro - pagoProv - oferta - ret - otros - imprevisto - vence;
        fiado = fiado - cobro + 1500;
        if (q("#s3-prov") === "plazo") pend.push({ sem: sem + 2, monto: prov / 2 });
        hist.push(saldo); sem++;
        pintar();
      });
    }
    function final() {
      var min = Math.min.apply(null, hist);
      c.innerHTML = "<h4>Resultado del mes</h4>" + kpis([["Efectivo final", $(saldo)], ["Punto más bajo", $(min)], ["Fiado pendiente", $(fiado)], ["Pagos a plazo por vencer", $(pend.filter(function (x) { return x.sem > 4; }).reduce(function (s, x) { return s + x.monto; }, 0))]]) +
        '<div class="grafica-barras" aria-label="Efectivo al final de cada semana">' + hist.map(function (h) { return '<i class="' + (h < 0 ? "neg" : "") + '" style="height:' + Math.min(100, Math.abs(h) / 400) + '%" title="' + $(h) + '"></i>'; }).join("") + '</div><p class="sim-nota">Semanas: ' + hist.map($).join(" · ") + "</p>" +
        '<div class="sim-lectura">' + (min < 0 ? "Te quedaste sin efectivo en algún momento. Negocia plazos, evita compras de contado que no urgen, cobra el fiado y mantén un retiro fijo (lecciones 5.3 y 7.2)." : min < 10000 ? "No te quedaste sin efectivo, pero estuviste cerca. Un fondo de emergencia te daría tranquilidad (lección 5.6)." : "¡Muy bien! Mantuviste un colchón sano todo el mes.") + "</div>";
      U.boton(c, "Repetir el mes", reiniciar);
    }
    reiniciar();
  };

  // ---------- S8. Punto de venta de práctica ----------
  S.S8 = function (c) {
    var cat = [
      { cod: "1001", n: "Agua natural 1 L", costo: 7, precio: 12, iva: 16, exist: 24 },
      { cod: "1002", n: "Pan blanco", costo: 3, precio: 5, iva: 0, exist: 40 },
      { cod: "1003", n: "Jabón de barra", costo: 11, precio: 16, iva: 16, exist: 12 }
    ];
    var carrito = [], fondo = 200, tot = { ef: 0, tj: 0, dev: 0, canc: 0, ret: 0, tickets: 0 }, folio = 101, bit = [];
    function prod(cod) { return cat.filter(function (p) { return p.cod === cod; })[0]; }
    function pintar(msg) {
      var subtotal = carrito.reduce(function (s, r) { return s + r.p.precio * r.q; }, 0);
      c.innerHTML = '<p class="sim-nota">Sistema de práctica: nada sale de tu navegador. Clave de autorización de la encargada: <b>1234</b>.</p>' +
        "<h4>Catálogo</h4>" + '<div class="tabla"><table class="mini-tabla"><thead><tr><th>Código</th><th>Producto</th><th>Costo</th><th>Precio</th><th>IVA</th><th>Margen</th><th>Existencia</th></tr></thead><tbody>' +
        cat.map(function (p) { var neto = p.precio / (1 + p.iva / 100); return "<tr><td>" + p.cod + "</td><td>" + U.esc(p.n) + "</td><td>" + $(p.costo) + "</td><td>" + $(p.precio) + "</td><td>" + p.iva + " %</td><td>" + f((neto - p.costo) / neto * 100, 1) + " %</td><td>" + p.exist + "</td></tr>"; }).join("") + "</tbody></table></div>" +
        '<details><summary>Dar de alta un producto</summary><div class="campos"><div class="campo"><label for="s8-ac">Código</label><input id="s8-ac" value="10' + (cat.length + 1 < 10 ? "0" : "") + (cat.length + 1) + '"></div><div class="campo"><label for="s8-an">Descripción</label><input id="s8-an" value="Galletas 120 g"></div><div class="campo"><label for="s8-aco">Costo</label><input id="s8-aco" inputmode="decimal" value="9"></div><div class="campo"><label for="s8-ap">Precio al público</label><input id="s8-ap" inputmode="decimal" value="14"></div><div class="campo"><label for="s8-ai">IVA</label><select id="s8-ai"><option value="0">0 %</option><option value="16">16 %</option></select></div><div class="campo"><label for="s8-ae">Existencia inicial</label><input id="s8-ae" inputmode="numeric" value="20"></div></div><div class="botones s8-alta"></div></details>' +
        "<h4>Venta</h4>" + '<div class="campos"><div class="campo"><label for="s8-cod">Escanea o escribe el código</label><input id="s8-cod" list="s8-lista" autocomplete="off"><datalist id="s8-lista">' + cat.map(function (p) { return '<option value="' + p.cod + '">' + U.esc(p.n) + "</option>"; }).join("") + '</datalist></div><div class="campo"><label for="s8-q">Cantidad</label><input id="s8-q" inputmode="numeric" value="1"></div></div><div class="botones s8-venta"></div>' +
        (carrito.length ? '<div class="ticket">' + carrito.map(function (r, i) { return (i + 1) + ". " + r.p.n + " × " + r.q + "  " + $(r.p.precio * r.q); }).join("\n") + "\n──────────\nTOTAL " + $(subtotal) + "</div>" : '<p class="estado">Carrito vacío.</p>') +
        '<div class="botones s8-cobro"></div><h4>Caja</h4><div class="botones s8-caja"></div><div class="sim-lectura" aria-live="polite">' + (msg || "") + "</div>";
      U.boton(c.querySelector(".s8-alta"), "Guardar producto", function () {
        var q = function (id) { return c.querySelector(id).value.trim(); }, P = window.NUM.parse, cod = q("#s8-ac");
        if (!cod || prod(cod)) return pintar("✗ El código está vacío o ya existe.");
        var p = { cod: cod, n: q("#s8-an") || "Producto", costo: P(q("#s8-aco")), precio: P(q("#s8-ap")), iva: +q("#s8-ai"), exist: Math.max(0, Math.round(P(q("#s8-ae")))) };
        if (!(p.costo > 0) || !(p.precio > 0)) return pintar("✗ Captura costo y precio mayores que cero: un producto sin precio no se puede vender.");
        cat.push(p); bit.push("Alta: " + p.n); pintar("✓ Producto dado de alta. Recuerda pegar su etiqueta de precio.");
      }, true);
      var bv = c.querySelector(".s8-venta");
      U.boton(bv, "Agregar", function () { var p = prod(c.querySelector("#s8-cod").value.trim()), q = Math.round(window.NUM.parse(c.querySelector("#s8-q").value)); if (!p) return pintar("✗ Código no encontrado."); if (!(q > 0)) return pintar("✗ Cantidad inválida."); if (q > p.exist) return pintar("✗ Existencia insuficiente: el sistema dice " + p.exist + ". Si en el anaquel hay más, revisa recepciones sin capturar."); carrito.push({ p: p, q: q }); pintar(); });
      U.boton(bv, "Cancelar último renglón", function () { if (!carrito.length) return pintar("No hay renglones."); var k = prompt("Clave de autorización:"); if (k !== "1234") return pintar("✗ Cancelación no autorizada. En una tienda real queda registrada en la bitácora."); carrito.pop(); tot.canc++; bit.push("Cancelación de renglón autorizada"); pintar("✓ Renglón cancelado con autorización."); }, true);
      var bc = c.querySelector(".s8-cobro");
      function cobrar(forma) { if (!carrito.length) return pintar("Agrega productos."); var t = 0; carrito.forEach(function (r) { r.p.exist -= r.q; t += r.p.precio * r.q; }); tot[forma] += t; tot.tickets++; carrito = []; pintar("✓ Venta cobrada con " + (forma === "ef" ? "efectivo" : "tarjeta") + " por " + $(t) + ". El inventario bajó. Entrega el ticket al cliente."); }
      U.boton(bc, "Cobrar en efectivo", function () { cobrar("ef"); }); U.boton(bc, "Cobrar con tarjeta", function () { cobrar("tj"); }, true);
      var bk = c.querySelector(".s8-caja");
      U.boton(bk, "Devolución de 1 pieza", function () { var cod = prompt("Código del producto devuelto (con ticket):"); var p = prod((cod || "").trim()); if (!p) return pintar("✗ Código no encontrado."); if (prompt("Clave de autorización:") !== "1234") return pintar("✗ Devolución no autorizada."); p.exist += 1; tot.dev += p.precio; bit.push("Devolución " + p.n); pintar("✓ Devolución registrada: el producto regresó al inventario y salieron " + $(p.precio) + " de la caja."); }, true);
      U.boton(bk, "Retiro parcial de $100", function () { tot.ret += 100; bit.push("Retiro $100"); pintar("✓ Retiro registrado. Guárdalo en la caja fuerte."); }, true);
      U.boton(bk, "Corte X", function () { pintar(corte("X")); }, true);
      U.boton(bk, "Corte Z", function () { var r = corte("Z"); tot = { ef: 0, tj: 0, dev: 0, canc: 0, ret: 0, tickets: 0 }; folio++; bit = []; pintar(r + "<br><b>Acumulados reiniciados.</b> Guarda este corte Z con su folio."); }, true);
    }
    function corte(tipo) {
      var esperado = fondo + tot.ef - tot.dev - tot.ret;
      return "<b>Corte " + tipo + (tipo === "Z" ? " · folio " + folio : "") + "</b><br>Tickets: " + tot.tickets + " · Efectivo: " + $(tot.ef) + " · Tarjeta: " + $(tot.tj) + "<br>Devoluciones: " + $(tot.dev) + " · Cancelaciones de renglón: " + tot.canc + " · Retiros: " + $(tot.ret) + "<br>Efectivo esperado en caja (fondo " + $(fondo) + "): <b>" + $(esperado) + "</b>" + (bit.length ? "<br>Bitácora: " + U.esc(bit.join(" · ")) : "");
    }
    pintar();
  };
})();
