// Utilidades numéricas (formato de México: punto decimal y coma de miles) y las 17 calculadoras del curso (C1–C17).
// Las funciones de cálculo (F) son puras y se prueban con node en pruebas/pruebas-calculos.js.
(function (raiz) {
  "use strict";

  // ---------- Formato y lectura de números ----------
  // fmt(1250.5) → «1,250.5»; fmt(0.125, 3) → «0.125»
  function fmt(n, dec) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    if (!isFinite(n)) return n > 0 ? "∞" : "−∞";
    var a = Math.abs(n);
    if (dec === undefined) dec = a >= 1000 ? 0 : a >= 1 ? 2 : a >= 0.01 ? 3 : 4;
    var s = (Math.round(n * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    var p = s.split("."), ent = p[0], neg = ent[0] === "-"; if (neg) ent = ent.slice(1);
    ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (neg && /^[0,]*$/.test(ent) && !p[1]) neg = false;
    return (neg ? "−" : "") + ent + (p[1] ? "." + p[1] : "");
  }
  // Pesos con dos decimales: $1,250.50
  function pesos(n) {
    if (n === null || n === undefined || isNaN(n) || !isFinite(n)) return "—";
    var neg = n < 0 && Math.round(Math.abs(n) * 100) > 0, s = Math.abs(n).toFixed(2), p = s.split(".");
    return (neg ? "−" : "") + "$" + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + p[1];
  }
  function pct(n, dec) { return fmt(n, dec === undefined ? 1 : dec) + " %"; }
  // Lee un número escrito como «1,250.50», «1250,5», «12.5», «$ 3,000», «15 %».
  // Con coma y punto, el último signo es el decimal. Con una sola coma seguida de exactamente 3 cifras, es de miles.
  function parse(txt) {
    if (typeof txt === "number") return txt;
    var s = String(txt === undefined || txt === null ? "" : txt).trim().replace(/−/g, "-").replace(/[$\s%]/g, "");
    var m = s.match(/^[-+]?(?:\d[\d.,]*|[.,]\d+)/);
    if (!m) return NaN;
    var num = m[0].replace(/[.,]$/, ""), c = (num.match(/,/g) || []).length, p = (num.match(/\./g) || []).length;
    if (c && p) num = num.lastIndexOf(",") > num.lastIndexOf(".") ? num.replace(/\./g, "").replace(",", ".") : num.replace(/,/g, "");
    else if (c > 1) num = num.replace(/,/g, "");
    else if (c === 1) num = /,\d{3}$/.test(num) && !/^[-+]?0,/.test(num) ? num.replace(",", "") : num.replace(",", ".");
    else if (p > 1) num = num.replace(/\./g, "");
    var v = parseFloat(num);
    return isNaN(v) ? NaN : v;
  }
  function cerca(a, b, tol) { tol = tol === undefined ? 0.02 : tol; if (b === 0) return Math.abs(a) < 0.005; return Math.abs(a - b) <= Math.abs(b) * tol; }
  function r2(x) { return Math.round(x * 100) / 100; }
  var NUM = { fmt: fmt, pesos: pesos, pct: pct, parse: parse, cerca: cerca, r2: r2 };

  function req(c, msg) { if (!c) throw new Error(msg); }
  function pos(x, n) { req(isFinite(x) && x > 0, "«" + n + "» debe ser un número mayor que cero."); }
  function noNeg(x, n) { req(isFinite(x) && x >= 0, "«" + n + "» debe ser un número igual o mayor que cero."); }

  var F = {};

  // C1. Margen ↔ markup
  F.margenDesdeMarkup = function (k) { noNeg(k, "Markup"); return k / (100 + k) * 100; };
  F.markupDesdeMargen = function (m) { req(isFinite(m) && m >= 0 && m < 100, "El margen debe estar entre 0 y 99.9 %."); return m / (100 - m) * 100; };
  F.margenMarkup = function (costo, precio) {
    pos(costo, "Costo"); pos(precio, "Precio de venta");
    var u = precio - costo;
    return { utilidad: u, margen: u / precio * 100, markup: u / costo * 100 };
  };

  // C2. Precio de venta desde el costo y el margen meta (margen sobre el precio sin IVA)
  F.precioVenta = function (costo, margen, iva, redondeo) {
    pos(costo, "Costo"); req(isFinite(margen) && margen >= 0 && margen < 100, "El margen meta debe estar entre 0 y 99.9 %."); noNeg(iva, "IVA");
    var neto = costo / (1 - margen / 100), conIva = neto * (1 + iva / 100), fin = conIva;
    if (redondeo && redondeo > 0) fin = Math.ceil(conIva / redondeo - 1e-9) * redondeo;
    var netoFin = fin / (1 + iva / 100);
    return { neto: neto, conIva: conIva, final: fin, ivaPesos: fin - netoFin, margenReal: (netoFin - costo) / netoFin * 100, markup: (neto - costo) / costo * 100 };
  };

  // C3. Punto de reorden y existencia de seguridad
  F.reorden = function (dProm, dias, ss, dMax) {
    pos(dProm, "Demanda diaria promedio"); pos(dias, "Tiempo de entrega"); noNeg(ss || 0, "Existencia de seguridad");
    var seg = ss || 0, metodo = "manual";
    if (dMax && dMax > 0) { req(dMax >= dProm, "La demanda máxima no puede ser menor que la promedio."); seg = (dMax - dProm) * dias; metodo = "demanda máxima"; }
    return { ss: seg, durante: dProm * dias, rop: Math.ceil(dProm * dias + seg - 1e-9), metodo: metodo };
  };

  // C4. Merma (a costo): inventario inicial + compras − costo de lo vendido − inventario final
  F.merma = function (ii, compras, cv, ifinal, ventas) {
    noNeg(ii, "Inventario inicial"); noNeg(compras, "Compras"); noNeg(cv, "Costo de lo vendido"); noNeg(ifinal, "Inventario final");
    var esperado = ii + compras - cv, m = esperado - ifinal;
    var r = { esperado: esperado, merma: m, pctCosto: (ii + compras) > 0 ? m / (ii + compras) * 100 : 0 };
    if (ventas && ventas > 0) r.pctVentas = m / ventas * 100;
    return r;
  };
  F.mermaSimple = function (unidades, costoUnit, ventas) { noNeg(unidades, "Unidades"); noNeg(costoUnit, "Costo"); var m = unidades * costoUnit; return { merma: m, pctVentas: ventas > 0 ? m / ventas * 100 : null }; };

  // C5. Flujo de efectivo por periodos
  F.flujo = function (saldoInicial, entradas, salidas) {
    req(isFinite(saldoInicial), "«Saldo inicial» debe ser un número.");
    req(entradas.length === salidas.length && entradas.length > 0, "Debe haber entradas y salidas para cada periodo.");
    var s = saldoInicial, filas = [], min = Infinity, minP = 0;
    entradas.forEach(function (e, i) {
      noNeg(e, "Entradas"); noNeg(salidas[i], "Salidas");
      var ini = s; s = s + e - salidas[i]; filas.push({ p: i + 1, ini: ini, ent: e, sal: salidas[i], neto: e - salidas[i], fin: s });
      if (s < min) { min = s; minP = i + 1; }
    });
    return { filas: filas, final: s, minimo: min, periodoMin: minP, negativo: min < 0 };
  };

  // C6. Punto de equilibrio
  F.equilibrio = function (fijos, margen, ticket, dias) {
    pos(fijos, "Gastos fijos del mes"); req(isFinite(margen) && margen > 0 && margen < 100, "El margen bruto debe estar entre 0.1 y 99.9 %.");
    var ventas = fijos / (margen / 100), r = { ventas: ventas };
    if (ticket > 0) { r.tickets = ventas / ticket; if (dias > 0) { r.ventasDia = ventas / dias; r.clientesDia = Math.ceil(r.tickets / dias - 1e-9); } }
    return r;
  };

  // C7. Arqueo de caja
  F.DENOM = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5];
  F.arqueo = function (conteo, fondo, ventasEfectivo, retiros, gastos) {
    var contado = 0, det = [];
    F.DENOM.forEach(function (d) { var n = conteo[d] || 0; req(isFinite(n) && n >= 0 && Math.floor(n) === n, "Las piezas deben ser números enteros."); if (n) det.push({ d: d, n: n, t: d * n }); contado += d * n; });
    noNeg(fondo, "Fondo de caja"); noNeg(ventasEfectivo, "Ventas en efectivo"); noNeg(retiros || 0, "Retiros"); noNeg(gastos || 0, "Gastos pagados");
    var esperado = fondo + ventasEfectivo - (retiros || 0) - (gastos || 0), dif = r2(contado - esperado);
    return { contado: r2(contado), esperado: r2(esperado), diferencia: dif, estado: dif === 0 ? "cuadra" : dif > 0 ? "sobrante" : "faltante", detalle: det, aDepositar: r2(contado - fondo) };
  };

  // C8. Rotación y días de inventario
  F.rotacion = function (costoVentas, invInicial, invFinal, diasPeriodo) {
    pos(costoVentas, "Costo de lo vendido"); noNeg(invInicial, "Inventario inicial"); noNeg(invFinal, "Inventario final");
    var prom = (invInicial + invFinal) / 2; pos(prom, "Inventario promedio");
    var d = diasPeriodo || 365, rot = costoVentas / prom;
    return { promedio: prom, rotacion: rot, dias: d / rot };
  };

  // C9. Clasificación ABC (por valor de venta o de consumo)
  F.abc = function (items, cortes) {
    req(items.length >= 2, "Escribe al menos dos productos.");
    cortes = cortes || [80, 95];
    var tot = 0; items.forEach(function (x) { noNeg(x.v, "Valor de «" + x.n + "»"); tot += x.v; }); pos(tot, "Suma de valores");
    var ord = items.slice().sort(function (a, b) { return b.v - a.v; }), acum = 0, cuenta = { A: 0, B: 0, C: 0 }, valor = { A: 0, B: 0, C: 0 };
    var filas = ord.map(function (x) {
      var antes = acum; acum += x.v; var pa = acum / tot * 100, clase = antes / tot * 100 < cortes[0] ? "A" : antes / tot * 100 < cortes[1] ? "B" : "C";
      cuenta[clase]++; valor[clase] += x.v;
      return { n: x.n, v: x.v, pct: x.v / tot * 100, acum: pa, clase: clase };
    });
    return { filas: filas, total: tot, cuenta: cuenta, valor: valor };
  };
  F.leerLista = function (txt) {
    return String(txt).split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var m = l.match(/^(.*?)[;:=\t]\s*([^;:=\t]+)$/) || l.match(/^(.*\D)\s+([\d$.,]+)$/);
      req(m, "No entiendo la línea «" + l + "». Usa el formato: producto; valor");
      return { n: m[1].trim(), v: parse(m[2]) };
    });
  };

  // C10. ISR mensual en RESICO para personas físicas (tabla mensual 2026, art. 113-E de la LISR)
  F.RESICO_2026 = [[25000, 1.00], [50000, 1.10], [83333.33, 1.50], [208333.33, 2.00], [3500000, 2.50]];
  F.isrResico = function (ingreso, retenido) {
    noNeg(ingreso, "Ingresos cobrados en el mes"); noNeg(retenido || 0, "ISR retenido");
    var tasa = null; for (var i = 0; i < F.RESICO_2026.length; i++) if (ingreso <= F.RESICO_2026[i][0] + 1e-9) { tasa = F.RESICO_2026[i][1]; break; }
    req(tasa !== null, "Con más de $3,500,000 en el mes ya no aplica la tabla de RESICO de 2026.");
    var isr = r2(ingreso * tasa / 100);
    return { tasa: tasa, isr: isr, aPagar: Math.max(0, r2(isr - (retenido || 0))) };
  };

  // C11. Costo real de cobrar con terminal
  F.terminal = function (venta, comision, iva, fijo) {
    pos(venta, "Venta"); noNeg(comision, "Comisión"); noNeg(iva === undefined ? 16 : iva, "IVA"); noNeg(fijo || 0, "Cargo fijo");
    var c = venta * comision / 100 + (fijo || 0), i = c * (iva === undefined ? 16 : iva) / 100, tot = c + i;
    return { comision: r2(c), iva: r2(i), total: r2(tot), recibes: r2(venta - tot), pctReal: tot / venta * 100 };
  };

  // C12. Costo mensual de un empleado (estimación educativa; las cuotas del IMSS se capturan como porcentaje estimado)
  F.VACACIONES = function (anios) { // Días de vacaciones por año de servicio (LFT, reforma de 2023)
    if (anios <= 1) return 12; if (anios <= 5) return 12 + 2 * (anios - 1);
    return 20 + 2 * Math.floor((anios - 6) / 5 + 1);
  };
  F.costoEmpleado = function (salarioDiario, anios, pctImss, minimo) {
    pos(salarioDiario, "Salario diario"); noNeg(pctImss, "Cuotas estimadas"); anios = anios || 1;
    var min = minimo || 315.04;
    var mes = salarioDiario * 30.4, agui = salarioDiario * 15 / 12, vac = F.VACACIONES(anios), prima = salarioDiario * vac * 0.25 / 12;
    var base = mes + agui + prima, imss = mes * pctImss / 100;
    return { sueldoMes: mes, aguinaldoMes: agui, diasVacaciones: vac, primaMes: prima, cuotasMes: imss, total: base + imss, bajoMinimo: salarioDiario < min - 1e-9 };
  };

  // C13. ¿La promoción gana o pierde?
  F.promocion = function (precio, costo, descuento, unidades) {
    pos(precio, "Precio normal"); pos(costo, "Costo"); req(precio > costo, "El precio debe ser mayor que el costo."); req(isFinite(descuento) && descuento >= 0 && descuento < 100, "El descuento debe estar entre 0 y 99 %."); pos(unidades, "Unidades que vendes normalmente");
    var p2 = precio * (1 - descuento / 100), u0 = precio - costo, u1 = p2 - costo;
    var r = { precioPromo: p2, utilUnit: u0, utilUnitPromo: u1, utilNormal: u0 * unidades };
    if (u1 <= 0) { r.pierde = true; r.necesarias = Infinity; r.aumento = Infinity; }
    else { r.pierde = false; r.necesarias = Math.ceil(u0 * unidades / u1 - 1e-9); r.aumento = (r.necesarias / unidades - 1) * 100; }
    return r;
  };

  // C14. Recuperación de la inversión (tienda propia, franquicia o comisión)
  F.recuperacion = function (inversion, ventasMes, margen, fijos, regalia, publicidad) {
    pos(inversion, "Inversión inicial"); pos(ventasMes, "Ventas al mes"); req(isFinite(margen) && margen > 0 && margen < 100, "El margen bruto debe estar entre 0.1 y 99.9 %."); noNeg(fijos, "Gastos fijos");
    var bruta = ventasMes * margen / 100, pagos = ventasMes * ((regalia || 0) + (publicidad || 0)) / 100, util = bruta - fijos - pagos;
    return { bruta: bruta, pagos: pagos, utilidad: util, meses: util > 0 ? inversion / util : Infinity, rendimientoAnual: util * 12 / inversion * 100 };
  };

  // C15. Ticket promedio y productividad del local
  F.ticket = function (ventas, tickets, m2, dias) {
    pos(ventas, "Ventas"); pos(tickets, "Número de tickets");
    var r = { ticket: ventas / tickets };
    if (dias > 0) { r.clientesDia = tickets / dias; r.ventasDia = ventas / dias; }
    if (m2 > 0) r.porM2 = ventas / m2;
    return r;
  };

  // C16. Costo del fiado
  F.fiado = function (saldo, diasCobro, incobrable, tasaMensual) {
    noNeg(saldo, "Saldo fiado"); noNeg(diasCobro, "Días promedio para cobrar"); noNeg(incobrable, "Porcentaje que no se cobra"); noNeg(tasaMensual, "Costo del dinero al mes");
    var perdida = saldo * incobrable / 100, oportunidad = saldo * tasaMensual / 100 * diasCobro / 30;
    return { perdida: r2(perdida), oportunidad: r2(oportunidad), total: r2(perdida + oportunidad), pct: saldo > 0 ? (perdida + oportunidad) / saldo * 100 : 0 };
  };

  // C17. Cantidad a pedir (lote económico) y compra por volumen
  F.loteEconomico = function (demandaAnual, costoPedido, costoUnit, tasaMantener) {
    pos(demandaAnual, "Demanda al año"); pos(costoPedido, "Costo de hacer un pedido"); pos(costoUnit, "Costo unitario"); pos(tasaMantener, "Costo de mantener (% anual)");
    var H = costoUnit * tasaMantener / 100, q = Math.sqrt(2 * demandaAnual * costoPedido / H);
    return { H: H, q: q, pedidosAnio: demandaAnual / q, diasEntre: 365 / (demandaAnual / q), costoTotal: demandaAnual / q * costoPedido + q / 2 * H };
  };
  F.compraVolumen = function (costoUnit, descuento, unidades, demandaDiaria, tasaMensual) {
    pos(costoUnit, "Costo normal"); noNeg(descuento, "Descuento"); pos(unidades, "Unidades del volumen"); pos(demandaDiaria, "Venta diaria"); noNeg(tasaMensual, "Costo del dinero al mes");
    var ahorro = costoUnit * descuento / 100 * unidades, dias = unidades / demandaDiaria, invertido = costoUnit * (1 - descuento / 100) * unidades;
    var costoDinero = invertido / 2 * tasaMensual / 100 * dias / 30;
    return { ahorro: r2(ahorro), dias: dias, costoDinero: r2(costoDinero), neto: r2(ahorro - costoDinero), conviene: ahorro - costoDinero > 0 };
  };

  // ---------- Definición de las interfaces ----------
  var DEF = {};
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(tag, at, html) { var e = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); if (html) e.innerHTML = html; return e; }
  function campo(id, etq, val, extra) { return '<div class="campo"><label for="' + id + '">' + etq + '</label><input id="' + id + '" type="text" inputmode="decimal" value="' + escH(val) + '"' + (extra || "") + "></div>"; }
  function chips(id, vals, suf) { return '<div class="chip-grupo">' + vals.map(function (v) { return '<button type="button" class="chip" data-pon="' + id + '" data-v="' + v + '">' + v + (suf || "") + "</button>"; }).join("") + "</div>"; }
  var P = pesos;

  DEF.C1 = { html: '<h4>Con costo y precio</h4><div class="campos">' + campo("c1-c", "Costo de compra por pieza ($)", "20") + campo("c1-p", "Precio de venta por pieza ($)", "25") + '</div><h4>Convertir porcentajes</h4><div class="campos">' + campo("c1-k", "Markup (%)", "25") + campo("c1-m", "Margen (%)", "20") + "</div>",
    calc: function (q) {
      var r = F.margenMarkup(parse(q("c1-c")), parse(q("c1-p"))), k = parse(q("c1-k")), m = parse(q("c1-m"));
      return { sal: "Utilidad: " + P(r.utilidad) + " por pieza · margen " + pct(r.margen) + " · markup " + pct(r.markup),
        pasos: "Margen = (precio − costo) ÷ precio = " + P(r.utilidad) + " ÷ " + P(parse(q("c1-p"))) + " = " + pct(r.margen) + "\nMarkup = (precio − costo) ÷ costo = " + P(r.utilidad) + " ÷ " + P(parse(q("c1-c"))) + " = " + pct(r.markup) + "\n\nUn markup de " + pct(k) + " equivale a un margen de " + pct(F.margenDesdeMarkup(k)) + "\nUn margen de " + pct(m) + " necesita un markup de " + pct(F.markupDesdeMargen(m)),
        interp: "El margen siempre es menor que el markup porque se divide entre el precio (más grande) y no entre el costo. Si tu proveedor dice «le ganas 25 %» sobre el costo, en realidad tu margen es de 20 %." };
    } };

  DEF.C2 = { html: '<div class="campos">' + campo("c2-c", "Costo por pieza sin IVA ($)", "14") + campo("c2-m", "Margen meta sobre el precio sin IVA (%)", "22") + '<div class="campo"><label for="c2-i">IVA del producto</label><select id="c2-i"><option value="0">0 % (la mayoría de los alimentos, incluida la leche)</option><option value="16">16 % (refrescos, jugos, chicles, alimento para mascotas, limpieza e higiene)</option></select></div><div class="campo"><label for="c2-r">Redondear hacia arriba a</label><select id="c2-r"><option value="0">Sin redondeo</option><option value="0.5" selected>$0.50</option><option value="1">$1.00</option><option value="5">$5.00</option></select></div></div><p class="sim-nota">Si el producto paga IEPS (refrescos, cigarros, botanas y dulces de alta densidad calórica), lo paga el fabricante y ya viene incluido en el costo que te cobra el proveedor. Confirma la tasa de IVA de cada producto en su factura.</p>',
    calc: function (q) {
      var r = F.precioVenta(parse(q("c2-c")), parse(q("c2-m")), parse(q("c2-i")), parse(q("c2-r")));
      return { sal: "Precio al público: " + P(r.final) + " (margen real " + pct(r.margenReal) + ")",
        pasos: "1. Precio sin IVA = costo ÷ (1 − margen) = " + P(parse(q("c2-c"))) + " ÷ (1 − " + fmt(parse(q("c2-m")) / 100, 3) + ") = " + P(r.neto) + "\n2. Con IVA de " + q("c2-i") + " %: " + P(r.conIva) + "\n3. Redondeo: " + P(r.final) + "\n4. IVA incluido en el precio final: " + P(r.ivaPesos) + "\n5. Markup equivalente: " + pct(r.markup),
        interp: "Compara el resultado con el precio sugerido del fabricante y con el de la tienda de enfrente. Si tu precio queda muy arriba, revisa si puedes comprar más barato antes de bajar el margen. Recuerda: el precio que exhibes es el que debes cobrar (Profeco)." };
    } };

  DEF.C3 = { html: '<div class="campos">' + campo("c3-d", "Venta promedio por día (piezas)", "12") + campo("c3-l", "Días que tarda el proveedor en surtir", "3") + campo("c3-s", "Existencia de seguridad (piezas)", "10") + campo("c3-x", "Venta máxima por día (opcional: 0 para no usar)", "0") + "</div>",
    calc: function (q) {
      var r = F.reorden(parse(q("c3-d")), parse(q("c3-l")), parse(q("c3-s")), parse(q("c3-x") || "0"));
      return { sal: "Punto de reorden: pide cuando te queden " + fmt(r.rop) + " piezas",
        pasos: "Venta durante la espera = " + fmt(parse(q("c3-d"))) + " × " + fmt(parse(q("c3-l"))) + " días = " + fmt(r.durante) + " piezas\nExistencia de seguridad (" + r.metodo + ") = " + fmt(r.ss) + " piezas" + (r.metodo !== "manual" ? " = (venta máxima − promedio) × días" : "") + "\nPunto de reorden = " + fmt(r.durante) + " + " + fmt(r.ss) + " = " + fmt(r.rop) + " (redondeado hacia arriba)",
        interp: "Marca el anaquel o la bodega con esa cantidad: cuando el producto baje hasta ahí, pásalo a la lista de pedido. Usa existencia de seguridad más alta en los productos A (los que más vendes) y en los proveedores que fallan." };
    } };

  DEF.C4 = { html: '<p class="sim-nota">Todo a precio de costo. El «costo de lo vendido» lo da el punto de venta (o súmalo de tus notas).</p><div class="campos">' + campo("c4-ii", "Inventario inicial ($)", "85000") + campo("c4-c", "Compras del periodo ($)", "120000") + campo("c4-cv", "Costo de lo vendido ($)", "118000") + campo("c4-if", "Inventario final contado ($)", "84200") + campo("c4-v", "Ventas del periodo a precio de venta ($, opcional)", "150000") + "</div>",
    calc: function (q) {
      var r = F.merma(parse(q("c4-ii")), parse(q("c4-c")), parse(q("c4-cv")), parse(q("c4-if")), parse(q("c4-v") || "0"));
      return { sal: r.merma >= 0 ? "Merma: " + P(r.merma) + (r.pctVentas !== undefined ? " (" + pct(r.pctVentas, 2) + " de las ventas)" : "") : "Sobra mercancía por " + P(-r.merma) + ": revisa conteos y entradas",
        pasos: "Inventario que debería haber = inicial + compras − costo de lo vendido = " + P(r.esperado) + "\nInventario contado = " + P(parse(q("c4-if"))) + "\nMerma = " + P(r.esperado) + " − " + P(parse(q("c4-if"))) + " = " + P(r.merma) + "\nSobre lo disponible (inicial + compras): " + pct(r.pctCosto, 2),
        interp: r.merma < 0 ? "Un inventario mayor al esperado casi siempre es un error: compras sin registrar, ventas cobradas con otro código o un conteo duplicado." : "Como referencia, ANTAD reportó en 2019 un robo hormiga de alrededor de 1.6 % de las ventas en sus tiendas (dato de prensa). Si tu merma es mayor a 2 %, busca la causa por categoría: caducidad, daño, robo o errores de captura." };
    } };

  DEF.C5 = { html: '<div class="campos">' + campo("c5-s", "Efectivo al inicio ($)", "15000") + "</div><p class=\"sim-nota\">Entradas y salidas de cada semana, separadas por comas o espacios (por ejemplo «52000 48000 50000 61000»).</p><div class=\"campos\">" + campo("c5-e", "Entradas por semana ($)", "38000 36000 37000 45000") + campo("c5-x", "Salidas por semana ($)", "33000 41000 39000 36000") + "</div>",
    calc: function (q) {
      function lista(t) { return String(t).trim().split(/[\s;]+/).filter(Boolean).map(parse); }
      var r = F.flujo(parse(q("c5-s")), lista(q("c5-e")), lista(q("c5-x")));
      return { sal: "Efectivo al final: " + P(r.final) + " · punto más bajo: " + P(r.minimo) + " (semana " + r.periodoMin + ")",
        pasos: r.filas.map(function (f) { return "Semana " + f.p + ": " + P(f.ini) + " + " + P(f.ent) + " − " + P(f.sal) + " = " + P(f.fin); }).join("\n"),
        interp: r.negativo ? "En la semana " + r.periodoMin + " te faltaría efectivo. Opciones: negociar más días de crédito con el proveedor, mover una compra grande, cobrar el fiado o tener un fondo de emergencia." : "Tu efectivo no baja de cero. Aun así, procura que el punto más bajo cubra al menos una semana de gastos fijos." };
    } };

  DEF.C6 = { html: '<div class="campos">' + campo("c6-f", "Gastos fijos del mes: renta, luz, sueldos, internet ($)", "42000") + campo("c6-m", "Margen bruto promedio (%)", "22") + campo("c6-t", "Ticket promedio ($)", "95") + campo("c6-d", "Días abiertos al mes", "30") + "</div>",
    calc: function (q) {
      var r = F.equilibrio(parse(q("c6-f")), parse(q("c6-m")), parse(q("c6-t")), parse(q("c6-d")));
      return { sal: "Necesitas vender " + P(r.ventas) + " al mes" + (r.clientesDia ? " ≈ " + fmt(r.clientesDia) + " clientes al día" : ""),
        pasos: "Ventas de equilibrio = gastos fijos ÷ margen = " + P(parse(q("c6-f"))) + " ÷ " + fmt(parse(q("c6-m")) / 100, 3) + " = " + P(r.ventas) + (r.tickets ? "\nTickets al mes = " + P(r.ventas) + " ÷ " + P(parse(q("c6-t"))) + " = " + fmt(r.tickets, 0) : "") + (r.ventasDia ? "\nPor día: " + P(r.ventasDia) + " ≈ " + fmt(r.clientesDia) + " clientes" : ""),
        interp: "Con menos ventas que esas, la tienda pierde dinero aunque «se vea movimiento». Tu sueldo como dueño debe estar dentro de los gastos fijos; si no, la cuenta engaña." };
    } };

  DEF.C7 = { html: '<p class="sim-nota">Cuenta las piezas de cada billete y moneda.</p><div class="campos">' + F.DENOM.map(function (d) { return campo("c7-" + String(d).replace(".", "_"), (d >= 20 ? "Billetes de " : "Monedas de ") + P(d), d === 200 ? "8" : d === 100 ? "12" : d === 50 ? "10" : d === 20 ? "15" : d === 10 ? "20" : d === 5 ? "14" : d === 2 ? "10" : d === 1 ? "12" : "0"); }).join("") + "</div><div class=\"campos\">" + campo("c7-f", "Fondo de caja con el que abriste ($)", "1500") + campo("c7-v", "Ventas en efectivo según el sistema o las notas ($)", "2420") + campo("c7-r", "Retiros parciales ya guardados ($)", "0") + campo("c7-g", "Gastos pagados con dinero de la caja ($)", "0") + "</div>",
    calc: function (q) {
      var c = {}; F.DENOM.forEach(function (d) { c[d] = parse(q("c7-" + String(d).replace(".", "_")) || "0"); });
      var r = F.arqueo(c, parse(q("c7-f")), parse(q("c7-v")), parse(q("c7-r") || "0"), parse(q("c7-g") || "0"));
      return { sal: "Contado: " + P(r.contado) + " · esperado: " + P(r.esperado) + " · " + (r.estado === "cuadra" ? "¡la caja cuadra!" : r.estado + " de " + P(Math.abs(r.diferencia))),
        pasos: r.detalle.map(function (x) { return fmt(x.n) + " × " + P(x.d) + " = " + P(x.t); }).join("\n") + "\n\nEsperado = fondo + ventas en efectivo − retiros − gastos = " + P(r.esperado) + "\nDiferencia = " + P(r.diferencia) + "\nPara depositar o guardar (sin el fondo): " + P(r.aDepositar),
        interp: r.estado === "cuadra" ? "Anota el arqueo, fírmalo con la persona del turno y separa el fondo para mañana." : "Antes de culpar a alguien, revisa: cambio mal dado, ventas con tarjeta capturadas como efectivo, un retiro sin anotar o un billete pegado. Anota la diferencia aunque sea pequeña: las diferencias repetidas son una señal." };
    } };

  DEF.C8 = { html: '<div class="campos">' + campo("c8-cv", "Costo de lo vendido en el periodo ($)", "1416000") + campo("c8-ii", "Inventario al inicio ($)", "85000") + campo("c8-if", "Inventario al final ($)", "95000") + campo("c8-d", "Días del periodo", "365") + "</div>" + chips("c8-d", [30, 90, 365], " días"),
    calc: function (q) {
      var r = F.rotacion(parse(q("c8-cv")), parse(q("c8-ii")), parse(q("c8-if")), parse(q("c8-d")));
      return { sal: "Rotación: " + fmt(r.rotacion, 1) + " veces · días de inventario: " + fmt(r.dias, 1),
        pasos: "Inventario promedio = (inicial + final) ÷ 2 = " + P(r.promedio) + "\nRotación = costo de lo vendido ÷ inventario promedio = " + fmt(r.rotacion, 2) + "\nDías de inventario = " + fmt(parse(q("c8-d"))) + " ÷ " + fmt(r.rotacion, 2) + " = " + fmt(r.dias, 1),
        interp: "Días de inventario es cuánto tiempo tarda en venderse lo que tienes. Una tienda de abarrotes sana suele mover la mercancía en pocas semanas; si tienes 60 días o más, hay dinero detenido en productos «hueso»." };
    } };

  DEF.C9 = { html: '<div class="campo"><label for="c9-l">Productos y su venta del mes en pesos (uno por línea: producto; valor)</label><textarea id="c9-l" rows="10" style="width:100%">Refresco 600 ml; 18500\nCerveza lata; 15200\nCigarros cajetilla; 9800\nLeche 1 L; 9100\nTortillas kg; 7400\nPan de caja; 5200\nHuevo kg; 4800\nPapas fritas; 3900\nAgua 1 L; 2100\nAceite 1 L; 1900\nJabón de barra; 900\nVeladoras; 400\nFoco; 300\nAgujas; 120</textarea></div>' + campo("c9-a", "Corte de la clase A (% acumulado)", "80") + campo("c9-b", "Corte de la clase B (% acumulado)", "95"),
    calc: function (q) {
      var r = F.abc(F.leerLista(q("c9-l")), [parse(q("c9-a")), parse(q("c9-b"))]);
      return { sal: "A: " + r.cuenta.A + " productos (" + pct(r.valor.A / r.total * 100) + " de la venta) · B: " + r.cuenta.B + " · C: " + r.cuenta.C,
        pasos: r.filas.map(function (f) { return f.clase + " · " + f.n + ": " + P(f.v) + " (" + pct(f.pct) + ", acumulado " + pct(f.acum) + ")"; }).join("\n"),
        interp: "Cuida primero los productos A: que nunca falten, cuenta su inventario cada semana y negocia su precio. Los C se revisan menos y son candidatos a salir del surtido si además tienen poco margen." };
    } };

  DEF.C10 = { html: '<div class="recuadro aviso"><p>Educación general, no asesoría fiscal. Tabla mensual de RESICO para personas físicas vigente en 2026. Para 2027 el DOF del 13 de noviembre de 2026 publicó cambios (tope de $5 millones): confírmalos con tu contador y en sat.gob.mx.</p></div><div class="campos">' + campo("c10-i", "Ingresos cobrados en el mes, sin IVA ($)", "50000") + campo("c10-r", "ISR que te retuvieron personas morales (1.25 %) ($)", "0") + "</div>" + chips("c10-i", ["25000", "50000", "50001", "120000"]),
    calc: function (q) {
      var r = F.isrResico(parse(q("c10-i")), parse(q("c10-r") || "0"));
      return { sal: "Tasa: " + fmt(r.tasa, 2) + " % · ISR del mes: " + P(r.isr) + " · a pagar: " + P(r.aPagar),
        pasos: "Tabla mensual 2026:\n" + F.RESICO_2026.map(function (t) { return "• hasta " + P(t[0]) + " → " + fmt(t[1], 2) + " %"; }).join("\n") + "\nLa tasa se aplica a TODO el ingreso del mes (no por tramos).\nISR = " + P(parse(q("c10-i"))) + " × " + fmt(r.tasa, 2) + " % = " + P(r.isr) + "\nMenos retenciones: " + P(parse(q("c10-r") || "0")) + " → " + P(r.aPagar),
        interp: "En RESICO no se restan gastos: se paga sobre lo cobrado. Por eso conviene a tiendas con buen margen y pocos gastos facturados; si tus gastos son muy altos, compara con el régimen de actividad empresarial con un contador. El IVA y el IEPS se calculan aparte." };
    } };

  DEF.C11 = { html: '<div class="campos">' + campo("c11-v", "Venta cobrada con tarjeta ($)", "1000") + campo("c11-c", "Comisión de la terminal (%)", "3.5") + campo("c11-f", "Cargo fijo por cobro ($)", "0") + campo("c11-i", "IVA sobre la comisión (%)", "16") + "</div>" + chips("c11-c", ["2.5", "2.9", "3.5", "3.9"], " %"),
    calc: function (q) {
      var r = F.terminal(parse(q("c11-v")), parse(q("c11-c")), parse(q("c11-i")), parse(q("c11-f") || "0"));
      return { sal: "Te cobran " + P(r.total) + " (" + pct(r.pctReal, 2) + ") · recibes " + P(r.recibes),
        pasos: "Comisión = " + P(parse(q("c11-v"))) + " × " + fmt(parse(q("c11-c"))) + " %" + (parse(q("c11-f") || "0") ? " + " + P(parse(q("c11-f"))) : "") + " = " + P(r.comision) + "\nIVA de la comisión = " + P(r.iva) + "\nTotal = " + P(r.total) + " → porcentaje real " + pct(r.pctReal, 2),
        interp: "La comisión la paga la tienda: Profeco señala que no se puede cobrar un cargo extra al cliente por pagar con tarjeta. Por eso este costo debe estar en tu margen. En productos de margen bajo (cigarros, recargas), una comisión de 4 % puede comerse casi toda la ganancia." };
    } };

  DEF.C12 = { html: '<div class="recuadro aviso"><p>Estimación educativa. Las cuotas del IMSS, el Infonavit y el impuesto sobre nómina dependen del salario y del estado: escribe el porcentaje que te calcule tu contador o el simulador del IMSS. El 25 % de abajo es solo un ejemplo.</p></div><div class="campos">' + campo("c12-s", "Salario diario ($)", "315.04") + campo("c12-a", "Años de antigüedad", "1") + campo("c12-i", "Cuotas e impuestos estimados sobre el sueldo (%)", "25") + "</div>" + chips("c12-s", ["315.04", "350", "400", "440.87"]),
    calc: function (q) {
      var r = F.costoEmpleado(parse(q("c12-s")), parse(q("c12-a")), parse(q("c12-i")));
      return { sal: "Costo aproximado al mes: " + P(r.total) + (r.bajoMinimo ? " · ¡el salario está por debajo del mínimo general de 2026!" : ""),
        pasos: "Sueldo del mes = salario diario × 30.4 = " + P(r.sueldoMes) + "\nAguinaldo (15 días al año ÷ 12) = " + P(r.aguinaldoMes) + "\nVacaciones: " + r.diasVacaciones + " días; prima vacacional 25 % ÷ 12 = " + P(r.primaMes) + "\nCuotas estimadas = " + P(r.cuotasMes) + "\nTotal = " + P(r.total),
        interp: "Una persona que gana el salario mínimo le cuesta a la tienda bastante más que su sueldo. Por eso, antes de contratar, calcula cuántas ventas extra (con tu margen) se necesitan para pagarla, o cuánto tiempo libera para que tú compres mejor y atiendas." };
    } };

  DEF.C13 = { html: '<div class="campos">' + campo("c13-p", "Precio normal ($)", "30") + campo("c13-c", "Costo ($)", "22") + campo("c13-d", "Descuento de la promoción (%)", "15") + campo("c13-u", "Piezas que vendes normalmente en el periodo", "100") + "</div>" + chips("c13-d", ["10", "15", "20", "33.3", "50"], " %") + '<p class="sim-nota">Un 2×1 equivale a 50 % de descuento por pieza; un 3×2, a 33.3 %.</p>',
    calc: function (q) {
      var r = F.promocion(parse(q("c13-p")), parse(q("c13-c")), parse(q("c13-d")), parse(q("c13-u")));
      return { sal: r.pierde ? "Con ese descuento pierdes en cada pieza: la promoción no puede recuperarse con volumen" : "Necesitas vender " + fmt(r.necesarias) + " piezas (" + pct(r.aumento, 0) + " más) para ganar lo mismo",
        pasos: "Utilidad normal por pieza = " + P(r.utilUnit) + "\nPrecio con promoción = " + P(r.precioPromo) + " → utilidad " + P(r.utilUnitPromo) + "\nUtilidad normal del periodo = " + P(r.utilNormal) + (r.pierde ? "" : "\nPiezas necesarias = " + P(r.utilNormal) + " ÷ " + P(r.utilUnitPromo) + " = " + fmt(r.necesarias)),
        interp: "Una promoción conviene si el proveedor la paga, si atrae clientes que compran otros productos o si saca mercancía que se iba a caducar. Si solo baja el precio, casi siempre pierdes." };
    } };

  DEF.C14 = { html: '<div class="campos">' + campo("c14-i", "Inversión inicial ($)", "600000") + campo("c14-v", "Ventas al mes ($)", "450000") + campo("c14-m", "Margen bruto (%)", "24") + campo("c14-f", "Gastos fijos al mes: renta, luz, sueldos ($)", "80000") + campo("c14-r", "Regalía o pago a la marca (% de ventas)", "0") + campo("c14-p", "Fondo de publicidad (% de ventas)", "0") + '</div><p class="sim-nota">Valores de ejemplo, no de una marca real. Cambia los datos por los de la circular de oferta de franquicia o tu propio plan.</p>',
    calc: function (q) {
      var r = F.recuperacion(parse(q("c14-i")), parse(q("c14-v")), parse(q("c14-m")), parse(q("c14-f")), parse(q("c14-r") || "0"), parse(q("c14-p") || "0"));
      return { sal: r.utilidad > 0 ? "Utilidad al mes: " + P(r.utilidad) + " · recuperas la inversión en " + fmt(r.meses, 1) + " meses" : "Con estos números la tienda pierde " + P(-r.utilidad) + " al mes: nunca recupera la inversión",
        pasos: "Utilidad bruta = " + P(parse(q("c14-v"))) + " × " + fmt(parse(q("c14-m"))) + " % = " + P(r.bruta) + "\nPagos a la marca = " + P(r.pagos) + "\nUtilidad = bruta − fijos − pagos = " + P(r.utilidad) + (r.utilidad > 0 ? "\nMeses = inversión ÷ utilidad = " + fmt(r.meses, 1) + "\nRendimiento anual = " + pct(r.rendimientoAnual) : ""),
        interp: "Antes de firmar, prueba un escenario malo (ventas 20 % abajo) y uno bueno. Si en el malo la tienda pierde dinero, el riesgo es alto. Y no olvides pagarte un sueldo dentro de los gastos fijos." };
    } };

  DEF.C15 = { html: '<div class="campos">' + campo("c15-v", "Ventas del periodo ($)", "185000") + campo("c15-t", "Número de tickets (ventas)", "2100") + campo("c15-d", "Días del periodo", "30") + campo("c15-m", "Metros cuadrados de piso de venta", "40") + "</div>",
    calc: function (q) {
      var r = F.ticket(parse(q("c15-v")), parse(q("c15-t")), parse(q("c15-m")), parse(q("c15-d")));
      return { sal: "Ticket promedio: " + P(r.ticket) + (r.clientesDia ? " · " + fmt(r.clientesDia, 0) + " clientes al día" : ""),
        pasos: "Ticket = ventas ÷ tickets = " + P(r.ticket) + (r.ventasDia ? "\nVentas por día = " + P(r.ventasDia) : "") + (r.porM2 ? "\nVentas por m² en el periodo = " + P(r.porM2) : ""),
        interp: "Las ventas suben por dos caminos: más clientes o tickets más grandes. Para el ticket sirven los productos de impulso en caja, los combos y tener completo el surtido básico; para los clientes, el horario, el servicio y la ubicación." };
    } };

  DEF.C16 = { html: '<div class="campos">' + campo("c16-s", "Saldo total fiado ($)", "12000") + campo("c16-d", "Días promedio que tardas en cobrar", "20") + campo("c16-i", "Porcentaje que nunca se cobra (%)", "8") + campo("c16-t", "Costo del dinero al mes (%)", "3") + "</div>",
    calc: function (q) {
      var r = F.fiado(parse(q("c16-s")), parse(q("c16-d")), parse(q("c16-i")), parse(q("c16-t")));
      return { sal: "El fiado te cuesta " + P(r.total) + " (" + pct(r.pct) + " del saldo)",
        pasos: "Pérdida por lo que no se cobra = " + P(parse(q("c16-s"))) + " × " + fmt(parse(q("c16-i"))) + " % = " + P(r.perdida) + "\nCosto del dinero detenido = saldo × " + fmt(parse(q("c16-t"))) + " % × " + fmt(parse(q("c16-d"))) + " ÷ 30 = " + P(r.oportunidad) + "\nTotal = " + P(r.total),
        interp: "Compara ese porcentaje con tu margen: si tu margen promedio es de 20 % y el fiado cuesta 10 %, la mitad de tu ganancia en esas ventas se pierde. Pon límite por cliente, fecha de pago y anótalo siempre." };
    } };

  DEF.C17 = { html: '<h4>Lote económico</h4><div class="campos">' + campo("c17-d", "Piezas que vendes al año", "3600") + campo("c17-s", "Costo de hacer un pedido: tiempo, traslado ($)", "150") + campo("c17-c", "Costo por pieza ($)", "18") + campo("c17-h", "Costo de mantener el inventario (% anual)", "25") + '</div><h4>¿Conviene la oferta por volumen?</h4><div class="campos">' + campo("c17-vu", "Costo normal por pieza ($)", "18") + campo("c17-vd", "Descuento por volumen (%)", "6") + campo("c17-vn", "Piezas que tendrías que comprar", "600") + campo("c17-vv", "Piezas que vendes al día", "10") + campo("c17-vt", "Costo del dinero al mes (%)", "3") + "</div>",
    calc: function (q) {
      var r = F.loteEconomico(parse(q("c17-d")), parse(q("c17-s")), parse(q("c17-c")), parse(q("c17-h"))), v = F.compraVolumen(parse(q("c17-vu")), parse(q("c17-vd")), parse(q("c17-vn")), parse(q("c17-vv")), parse(q("c17-vt")));
      return { sal: "Pide unas " + fmt(Math.round(r.q)) + " piezas cada " + fmt(r.diasEntre, 0) + " días · oferta por volumen: " + (v.conviene ? "conviene (" + P(v.neto) + " a favor)" : "no conviene (" + P(v.neto) + ")"),
        pasos: "Costo de mantener una pieza al año H = " + P(parse(q("c17-c"))) + " × " + fmt(parse(q("c17-h"))) + " % = " + P(r.H) + "\nLote = √(2 × demanda × costo del pedido ÷ H) = " + fmt(r.q, 1) + " piezas\nPedidos al año = " + fmt(r.pedidosAnio, 1) + "\n\nVolumen: ahorro = " + P(v.ahorro) + "; tardas " + fmt(v.dias, 0) + " días en venderlo; costo del dinero detenido ≈ " + P(v.costoDinero) + "; resultado neto = " + P(v.neto),
        interp: "El lote económico es una guía: ajústalo a la presentación del proveedor (cajas, paquetes) y a la caducidad. Una oferta por volumen solo conviene si el producto no caduca antes de venderse, si tienes dónde guardarlo y si no te deja sin efectivo para lo demás." };
    } };

  function render(cont, id) {
    var d = DEF[id]; if (!d) { cont.innerHTML = "<p>Calculadora no encontrada.</p>"; return; }
    var f = el("form", { "class": "panel calc", novalidate: "" });
    f.innerHTML = d.html + '<div class="botones"><button class="btn" type="submit">Calcular</button></div><div class="salida" aria-live="polite"></div><div class="salida-pasos" hidden></div><p class="interp sim-nota"></p>';
    function q(k) { var e = f.querySelector("#" + k); return e ? e.value : ""; }
    function calcular(ev) {
      if (ev) ev.preventDefault();
      var sal = f.querySelector(".salida"), pas = f.querySelector(".salida-pasos"), it = f.querySelector(".interp");
      try { var r = d.calc(q); sal.className = "salida"; sal.textContent = r.sal; pas.hidden = false; pas.textContent = r.pasos; it.textContent = r.interp; }
      catch (e) { sal.className = "salida error-campo"; sal.textContent = e.message; pas.hidden = true; it.textContent = ""; }
    }
    f.addEventListener("submit", calcular);
    f.addEventListener("click", function (e) { var b = e.target.closest("[data-pon]"); if (b) { f.querySelector("#" + b.getAttribute("data-pon")).value = b.getAttribute("data-v"); calcular(); } });
    f.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") calcular(); });
    cont.appendChild(f); calcular();
  }

  var API = { F: F, NUM: NUM, DEF: DEF, render: render };
  raiz.NUM = NUM; raiz.HERR = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
