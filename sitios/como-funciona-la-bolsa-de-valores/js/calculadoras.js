// 16 calculadoras: funciones puras (CALC) y definición de su interfaz (CALCS). Fines educativos.
(function () {
  var C = {};
  function n(x) { return typeof x === "number" ? x : parseFloat(x); }

  // C1 Rendimiento total y anualizado
  C.rendimiento = function (inicial, final, dividendos, anios) {
    inicial = n(inicial); final = n(final); dividendos = n(dividendos) || 0; anios = n(anios);
    if (!(inicial > 0) || !(final >= 0) || !(anios > 0)) return { error: "El valor inicial y los años deben ser mayores que cero." };
    var total = (final + dividendos) / inicial - 1;
    var anual = Math.pow(1 + total, 1 / anios) - 1;
    return { total: total * 100, anual: anual * 100, ganancia: final + dividendos - inicial };
  };
  // C2 Interés compuesto con aportaciones mensuales (capitalización mensual)
  C.compuesto = function (inicial, mensual, tasaAnual, anios) {
    inicial = n(inicial) || 0; mensual = n(mensual) || 0; tasaAnual = n(tasaAnual); anios = n(anios);
    if (!(anios > 0) || isNaN(tasaAnual) || inicial < 0 || mensual < 0) return { error: "Revisa los datos: los años deben ser mayores que cero y los montos no pueden ser negativos." };
    var r = tasaAnual / 100 / 12, m = Math.round(anios * 12), saldo = inicial, serie = [inicial];
    for (var i = 1; i <= m; i++) { saldo = saldo * (1 + r) + mensual; if (i % 12 === 0) serie.push(saldo); }
    var aportado = inicial + mensual * m;
    return { final: saldo, aportado: aportado, intereses: saldo - aportado, serie: serie };
  };
  // C3 Comisión más IVA
  C.comision = function (monto, pct, minimo, iva) {
    monto = n(monto); pct = n(pct); minimo = n(minimo) || 0; iva = iva == null || iva === "" ? 16 : n(iva);
    if (!(monto > 0) || pct < 0 || isNaN(pct)) return { error: "El monto debe ser mayor que cero y la comisión no puede ser negativa." };
    var com = Math.max(monto * pct / 100, minimo), imp = com * iva / 100;
    return { comision: com, iva: imp, total: com + imp, pctEfectivo: (com + imp) / monto * 100 };
  };
  // C4 ISR sobre ganancia en bolsa mexicana y sobre dividendos (tasas editables)
  C.isr = function (compra, venta, comisiones, dividendos, tasaGan, tasaDiv) {
    compra = n(compra); venta = n(venta); comisiones = n(comisiones) || 0; dividendos = n(dividendos) || 0;
    tasaGan = tasaGan == null || tasaGan === "" ? 10 : n(tasaGan); tasaDiv = tasaDiv == null || tasaDiv === "" ? 10 : n(tasaDiv);
    if (!(compra >= 0) || !(venta >= 0)) return { error: "Los montos no pueden ser negativos." };
    var gan = venta - compra - comisiones;
    var impGan = gan > 0 ? gan * tasaGan / 100 : 0, impDiv = dividendos * tasaDiv / 100;
    return { ganancia: gan, impuestoGanancia: impGan, impuestoDividendos: impDiv, total: impGan + impDiv, neto: gan - impGan + dividendos - impDiv, perdida: gan < 0 ? -gan : 0 };
  };
  // C5 Rendimiento real (fórmula de Fisher)
  C.real = function (nominal, inflacion) {
    nominal = n(nominal); inflacion = n(inflacion);
    if (isNaN(nominal) || isNaN(inflacion) || inflacion <= -100) return { error: "Escribe el rendimiento y la inflación en %." };
    return { real: ((1 + nominal / 100) / (1 + inflacion / 100) - 1) * 100, aprox: nominal - inflacion };
  };
  // C6 Rendimiento por dividendo
  C.dividendo = function (dividendoAnual, precio, acciones) {
    dividendoAnual = n(dividendoAnual); precio = n(precio); acciones = n(acciones) || 0;
    if (!(precio > 0) || dividendoAnual < 0) return { error: "El precio debe ser mayor que cero." };
    return { rendimiento: dividendoAnual / precio * 100, cobro: dividendoAnual * acciones };
  };
  // C7 UPA y PER
  C.per = function (utilidadNeta, acciones, precio) {
    utilidadNeta = n(utilidadNeta); acciones = n(acciones); precio = n(precio);
    if (!(acciones > 0) || !(precio > 0)) return { error: "Las acciones y el precio deben ser mayores que cero." };
    if (!isFinite(utilidadNeta)) return { error: "Escribe la utilidad neta como número." };
    var upa = utilidadNeta / acciones;
    if (upa <= 0) return { upa: upa, per: null, rendUtilidad: upa / precio * 100, nota: "Con utilidad cero o negativa el PER no tiene sentido." };
    return { upa: upa, per: precio / upa, rendUtilidad: upa / precio * 100 };
  };
  // C8 Razones financieras
  C.razones = function (d) {
    var v = {}; for (var k in d) v[k] = n(d[k]);
    if (!(v.ventas > 0)) return { error: "Las ventas deben ser mayores que cero." };
    var r = {
      margenBruto: v.utilidadBruta / v.ventas * 100,
      margenOperativo: v.utilidadOperativa / v.ventas * 100,
      margenNeto: v.utilidadNeta / v.ventas * 100,
      roe: v.capital > 0 ? v.utilidadNeta / v.capital * 100 : null,
      roa: v.activos > 0 ? v.utilidadNeta / v.activos * 100 : null,
      deudaNetaEbitda: v.ebitda > 0 ? (v.deuda - v.efectivo) / v.ebitda : null,
      coberturaIntereses: v.intereses > 0 ? v.utilidadOperativa / v.intereses : null,
      razonCirculante: v.pasivoCirculante > 0 ? v.activoCirculante / v.pasivoCirculante : null
    };
    return r;
  };
  // C9 Flujos descontados sencillos + margen de seguridad
  C.dcf = function (flujo, crecimiento, anios, descuento, perpetuo, acciones, deudaNeta, margen) {
    flujo = n(flujo); crecimiento = n(crecimiento) / 100; anios = Math.round(n(anios)); descuento = n(descuento) / 100; perpetuo = n(perpetuo) / 100;
    acciones = n(acciones); deudaNeta = n(deudaNeta) || 0; margen = n(margen) / 100 || 0;
    if (!(anios >= 1) || !(acciones > 0)) return { error: "Revisa los años y el número de acciones." };
    if (!(descuento > perpetuo)) return { error: "La tasa de descuento debe ser mayor que el crecimiento perpetuo." };
    var vp = 0, f = flujo, filas = [];
    for (var t = 1; t <= anios; t++) { f = f * (1 + crecimiento); var d = f / Math.pow(1 + descuento, t); vp += d; filas.push([t, f, d]); }
    var terminal = f * (1 + perpetuo) / (descuento - perpetuo), vpTerminal = terminal / Math.pow(1 + descuento, anios);
    var empresa = vp + vpTerminal, capital = empresa - deudaNeta, porAccion = capital / acciones;
    return { vpFlujos: vp, vpTerminal: vpTerminal, valorEmpresa: empresa, valorCapital: capital, porAccion: porAccion, precioMaximo: porAccion * (1 - margen), filas: filas };
  };
  // C10 Precio de un bono con cupón y de un CETE
  C.bono = function (nominal, cuponAnual, tasaMercado, anios, pagosPorAnio) {
    nominal = n(nominal); cuponAnual = n(cuponAnual) / 100; tasaMercado = n(tasaMercado) / 100; anios = n(anios); pagosPorAnio = n(pagosPorAnio) || 1;
    if (!(nominal > 0) || !(anios > 0) || tasaMercado <= -1) return { error: "Revisa el valor nominal y el plazo." };
    var m = Math.round(anios * pagosPorAnio), y = tasaMercado / pagosPorAnio, c = nominal * cuponAnual / pagosPorAnio, p = 0;
    for (var t = 1; t <= m; t++) p += c / Math.pow(1 + y, t);
    p += nominal / Math.pow(1 + y, m);
    return { precio: p, cupon: c, sobreBajoPar: p > nominal + 1e-9 ? "sobre la par" : p < nominal - 1e-9 ? "bajo la par" : "a la par" };
  };
  C.cete = function (rendimientoAnual, dias, nominal, monto) {
    rendimientoAnual = n(rendimientoAnual) / 100; dias = n(dias); nominal = n(nominal) || 10; monto = n(monto) || 0;
    if (!(dias > 0) || rendimientoAnual < 0) return { error: "Revisa la tasa y el plazo." };
    var precio = nominal / (1 + rendimientoAnual * dias / 360), titulos = monto > 0 ? Math.floor(monto / precio) : 0;
    return { precio: precio, ganancia: nominal - precio, titulos: titulos, invertido: titulos * precio, cobro: titulos * nominal };
  };
  // C11 Volatilidad: desviación estándar muestral de rendimientos
  C.volatilidad = function (precios, periodosAnio) {
    if (typeof precios === "string") precios = precios.split(/[\s;]+/).map(function (x) { return parseFloat(x.replace(",", ".")); }).filter(isFinite);
    periodosAnio = n(periodosAnio) || 252;
    if (!precios || precios.length < 3 || precios.some(function (p) { return !(p > 0); })) return { error: "Escribe al menos 3 precios positivos separados por espacios." };
    var r = []; for (var i = 1; i < precios.length; i++) r.push(precios[i] / precios[i - 1] - 1);
    var m = r.reduce(function (a, b) { return a + b; }, 0) / r.length;
    var v = r.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (r.length - 1);
    var s = Math.sqrt(v);
    return { rendimientos: r, media: m * 100, desviacion: s * 100, anualizada: s * Math.sqrt(periodosAnio) * 100 };
  };
  // C12 Valor de mercado
  C.valorMercado = function (precio, acciones, deudaNeta) {
    precio = n(precio); acciones = n(acciones); deudaNeta = n(deudaNeta) || 0;
    if (!(precio > 0) || !(acciones > 0)) return { error: "El precio y las acciones deben ser mayores que cero." };
    var vm = precio * acciones; return { valorMercado: vm, valorEmpresa: vm + deudaNeta };
  };
  // C13 Tamaño de posición según riesgo máximo
  C.posicion = function (capital, riesgoPct, entrada, stop) {
    capital = n(capital); riesgoPct = n(riesgoPct); entrada = n(entrada); stop = n(stop);
    if (!(capital > 0) || !(entrada > 0) || !(riesgoPct > 0)) return { error: "Revisa el capital, el riesgo y el precio de entrada." };
    if (!(stop < entrada) || !(stop >= 0)) return { error: "El stop debe estar por debajo del precio de entrada." };
    var riesgo = capital * riesgoPct / 100, porAccion = entrada - stop;
    var acc = Math.floor(riesgo / porAccion), maxPorCapital = Math.floor(capital / entrada);
    var limitada = acc > maxPorCapital; if (limitada) acc = maxPorCapital;
    return { riesgoMaximo: riesgo, riesgoPorAccion: porAccion, acciones: acc, monto: acc * entrada, pctCapital: acc * entrada / capital * 100, limitada: limitada };
  };
  // C14 Rebalanceo
  C.rebalanceo = function (valores, objetivos, aportacion) {
    valores = valores.map(n); objetivos = objetivos.map(n); aportacion = n(aportacion) || 0;
    var sumaObj = objetivos.reduce(function (a, b) { return a + b; }, 0);
    if (Math.abs(sumaObj - 100) > 0.01) return { error: "Los porcentajes objetivo deben sumar 100 %." };
    if (valores.some(function (v) { return !(v >= 0); })) return { error: "Los valores no pueden ser negativos." };
    var total = valores.reduce(function (a, b) { return a + b; }, 0) + aportacion;
    if (!(total > 0)) return { error: "La cartera está vacía." };
    var filas = valores.map(function (v, i) {
      var meta = total * objetivos[i] / 100;
      return { actual: v, pctActual: v / (total - aportacion || 1) * 100, meta: meta, ajuste: meta - v };
    });
    return { total: total, filas: filas };
  };
  // C15 Aportaciones periódicas (promedio de costo)
  C.aportaciones = function (monto, precios) {
    monto = n(monto);
    if (typeof precios === "string") precios = precios.split(/[\s;]+/).map(function (x) { return parseFloat(x.replace(",", ".")); }).filter(isFinite);
    if (!(monto > 0) || !precios || !precios.length || precios.some(function (p) { return !(p > 0); })) return { error: "Escribe el monto y al menos un precio positivo." };
    var acc = 0; precios.forEach(function (p) { acc += monto / p; });
    var inv = monto * precios.length, prom = precios.reduce(function (a, b) { return a + b; }, 0) / precios.length;
    var ult = precios[precios.length - 1];
    return { acciones: acc, invertido: inv, costoPromedio: inv / acc, precioPromedio: prom, valorFinal: acc * ult, rendimiento: (acc * ult / inv - 1) * 100 };
  };
  // C16 Tipo de cambio y regla del 72
  C.tipoCambio = function (rendUsd, tcInicial, tcFinal) {
    rendUsd = n(rendUsd) / 100; tcInicial = n(tcInicial); tcFinal = n(tcFinal);
    if (!(tcInicial > 0) || !(tcFinal > 0)) return { error: "Los tipos de cambio deben ser mayores que cero." };
    var mxn = (1 + rendUsd) * (tcFinal / tcInicial) - 1;
    return { rendMxn: mxn * 100, efectoCambio: (tcFinal / tcInicial - 1) * 100 };
  };
  C.regla72 = function (tasa) {
    tasa = n(tasa); if (!(tasa > 0)) return { error: "La tasa debe ser mayor que cero." };
    return { aprox: 72 / tasa, exacto: Math.log(2) / Math.log(1 + tasa / 100) };
  };

  // Formatos
  function fmt(x, d) { if (x == null || !isFinite(x)) return "—"; d = d == null ? 2 : d; var s = Math.abs(x).toFixed(d).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return (x < 0 ? "-" : "") + s.join(d ? "." : ""); }
  function pesos(x) { return "$" + fmt(x); }
  function pct(x) { return fmt(x) + " %"; }

  // Definición de la interfaz: id, nombre, descripción, campos [id, etiqueta, valor por defecto], función que devuelve HTML
  var CALCS = [
    { id: "C1", t: "Rendimiento total y anualizado", d: "Cuánto ganaste en total y cuánto equivale por año.", l: "M6/3",
      campos: [["a", "Valor inicial ($)", "10000"], ["b", "Valor final ($)", "13500"], ["c", "Dividendos cobrados ($)", "500"], ["d", "Años", "3"]],
      f: function (v) { var r = C.rendimiento(v.a, v.b, v.c, v.d); if (r.error) return r;
        return { html: '<p class="grande">' + pct(r.total) + " en total</p><p>Equivale a <b>" + pct(r.anual) + " por año</b> (compuesto). Ganancia: " + pesos(r.ganancia) + ".</p><p>Pasos: (" + fmt(+v.b) + " + " + fmt(+v.c) + ") ÷ " + fmt(+v.a) + " − 1 = " + pct(r.total) + "; anual = (1 + total)^(1/" + v.d + ") − 1.</p><p>Interpretación: compara siempre el rendimiento anual, no el total, cuando los plazos son distintos.</p>" }; } },
    { id: "C2", t: "Interés compuesto con aportaciones", d: "Cuánto puede crecer un ahorro con aportaciones mensuales y una tasa supuesta.", l: "M6/4",
      campos: [["a", "Monto inicial ($)", "5000"], ["b", "Aportación mensual ($)", "1000"], ["c", "Tasa anual supuesta (%)", "8"], ["d", "Años", "20"]],
      f: function (v) { var r = C.compuesto(v.a, v.b, v.c, v.d); if (r.error) return r;
        return { html: '<p class="grande">' + pesos(r.final) + "</p><p>Aportaste " + pesos(r.aportado) + " y los intereses sumaron " + pesos(r.intereses) + " (" + pct(r.intereses / r.final * 100) + " del total).</p><p>La tasa es un supuesto: ninguna inversión con riesgo garantiza un rendimiento fijo.</p>", serie: r.serie }; } },
    { id: "C3", t: "Comisión más IVA", d: "El costo real de una operación de compra o venta.", l: "M6/5",
      campos: [["a", "Monto de la operación ($)", "20000"], ["b", "Comisión (%)", "0.25"], ["c", "Comisión mínima ($)", "0"], ["d", "IVA (%)", "16"]],
      f: function (v) { var r = C.comision(v.a, v.b, v.c, v.d); if (r.error) return r;
        return { html: '<p class="grande">' + pesos(r.total) + "</p><p>Comisión " + pesos(r.comision) + " + IVA " + pesos(r.iva) + ". Representa " + pct(r.pctEfectivo) + " del monto.</p><p>Recuerda que pagas comisión al comprar <b>y</b> al vender: en ida y vuelta el costo es aproximadamente el doble.</p>" }; } },
    { id: "C4", t: "ISR en la BMV y sobre dividendos", d: "Estimación educativa del impuesto sobre la ganancia y los dividendos. Tasas editables.", l: "M6/6",
      campos: [["a", "Costo de compra ($)", "30000"], ["b", "Precio de venta ($)", "36000"], ["c", "Comisiones con IVA ($)", "174"], ["d", "Dividendos cobrados ($)", "800"], ["e", "Tasa sobre la ganancia (%)", "10"], ["f", "Tasa adicional sobre dividendos (%)", "10"]],
      f: function (v) { var r = C.isr(v.a, v.b, v.c, v.d, v.e, v.f); if (r.error) return r;
        return { html: '<p class="grande">Impuesto estimado: ' + pesos(r.total) + "</p><p>Ganancia neta: " + pesos(r.ganancia) + " → impuesto " + pesos(r.impuestoGanancia) + ". Dividendos: impuesto " + pesos(r.impuestoDividendos) + ".</p>" + (r.perdida ? "<p>Tuviste una pérdida de " + pesos(r.perdida) + ": en general puede compensarse con ganancias del mismo tipo; confirma las reglas con el SAT.</p>" : "") + '<p class="aviso">⚠ Verifica: las tasas y reglas fiscales cambian. Esta cifra no sustituye tu constancia fiscal ni a un contador.</p>' }; } },
    { id: "C5", t: "Rendimiento real", d: "Cuánto ganaste de verdad después de la inflación.", l: "M6/8",
      campos: [["a", "Rendimiento nominal (%)", "10"], ["b", "Inflación del periodo (%)", "4.5"]],
      f: function (v) { var r = C.real(v.a, v.b); if (r.error) return r;
        return { html: '<p class="grande">' + pct(r.real) + " real</p><p>Aproximación por resta: " + pct(r.aprox) + ". La fórmula exacta es (1 + nominal) ÷ (1 + inflación) − 1.</p><p>" + (r.real < 0 ? "Tu poder de compra bajó aunque el saldo haya subido." : "Tu poder de compra aumentó.") + "</p>" }; } },
    { id: "C6", t: "Rendimiento por dividendo", d: "Qué porcentaje del precio te devuelve la empresa en dividendos.", l: "M6/2",
      campos: [["a", "Dividendo anual por acción ($)", "2.40"], ["b", "Precio de la acción ($)", "60"], ["c", "Acciones que tienes", "100"]],
      f: function (v) { var r = C.dividendo(v.a, v.b, v.c); if (r.error) return r;
        return { html: '<p class="grande">' + pct(r.rendimiento) + "</p><p>Con " + fmt(+v.c, 0) + " acciones cobrarías " + pesos(r.cobro) + " al año antes de impuestos.</p><p>Un rendimiento muy alto puede ser señal de que el mercado espera un recorte del dividendo.</p>" }; } },
    { id: "C7", t: "Utilidad por acción y PER", d: "Cuántas veces sus utilidades pagas por una acción.", l: "M8/2",
      campos: [["a", "Utilidad neta (millones $)", "1200"], ["b", "Acciones en circulación (millones)", "400"], ["c", "Precio de la acción ($)", "45"]],
      f: function (v) { var r = C.per(v.a, v.b, v.c); if (r.error) return r;
        return { html: "<p>UPA: <b>" + pesos(r.upa) + "</b></p>" + (r.per ? '<p class="grande">PER: ' + fmt(r.per, 1) + " veces</p>" : "<p>" + r.nota + "</p>") + "<p>Rendimiento de la utilidad (inverso del PER): " + pct(r.rendUtilidad) + ".</p><p>Compara el PER con el de empresas del mismo sector y con su propio historial, nunca aislado.</p>" }; } },
    { id: "C8", t: "Razones financieras", d: "Márgenes, rentabilidad, deuda y liquidez a partir de los estados financieros.", l: "M7/8",
      campos: [["ventas", "Ventas", "10000"], ["utilidadBruta", "Utilidad bruta", "4000"], ["utilidadOperativa", "Utilidad de operación", "1500"], ["utilidadNeta", "Utilidad neta", "900"], ["ebitda", "EBITDA", "2000"], ["intereses", "Gasto por intereses", "300"], ["activos", "Activos totales", "15000"], ["capital", "Capital contable", "6000"], ["deuda", "Deuda con costo", "5000"], ["efectivo", "Efectivo", "1000"], ["activoCirculante", "Activo circulante", "4000"], ["pasivoCirculante", "Pasivo circulante", "2500"]],
      f: function (v) { var r = C.razones(v); if (r.error) return r;
        return { html: "<div class='tabla'><table><tr><th>Razón</th><th>Resultado</th></tr><tr><td>Margen bruto</td><td>" + pct(r.margenBruto) + "</td></tr><tr><td>Margen operativo</td><td>" + pct(r.margenOperativo) + "</td></tr><tr><td>Margen neto</td><td>" + pct(r.margenNeto) + "</td></tr><tr><td>ROE</td><td>" + pct(r.roe) + "</td></tr><tr><td>ROA</td><td>" + pct(r.roa) + "</td></tr><tr><td>Deuda neta / EBITDA</td><td>" + fmt(r.deudaNetaEbitda) + " veces</td></tr><tr><td>Cobertura de intereses</td><td>" + fmt(r.coberturaIntereses) + " veces</td></tr><tr><td>Razón circulante</td><td>" + fmt(r.razonCirculante) + "</td></tr></table></div><p>Guía orientativa: deuda neta/EBITDA mayor a 3 veces y cobertura menor a 3 veces merecen revisarse con cuidado; depende del sector.</p>" }; } },
    { id: "C9", t: "Flujos descontados y margen de seguridad", d: "Estimación educativa del valor de una acción a partir de sus flujos futuros supuestos.", l: "M8/7",
      campos: [["a", "Flujo libre actual (millones $)", "500"], ["b", "Crecimiento anual estimado (%)", "8"], ["c", "Años de proyección", "5"], ["d", "Tasa de descuento (%)", "12"], ["e", "Crecimiento perpetuo (%)", "3"], ["f", "Acciones (millones)", "200"], ["g", "Deuda neta (millones $)", "800"], ["h", "Margen de seguridad (%)", "30"]],
      f: function (v) { var r = C.dcf(v.a, v.b, v.c, v.d, v.e, v.f, v.g, v.h); if (r.error) return r;
        return { html: '<p class="grande">Valor estimado: ' + pesos(r.porAccion) + " por acción</p><p>Con margen de seguridad de " + v.h + " %, precio máximo de compra: <b>" + pesos(r.precioMaximo) + "</b>.</p><p>Valor presente de los flujos: " + fmt(r.vpFlujos) + " · del valor terminal: " + fmt(r.vpTerminal) + " · valor de la empresa: " + fmt(r.valorEmpresa) + " · menos deuda neta: " + fmt(r.valorCapital) + " (millones).</p><p>El resultado es tan bueno como tus supuestos: cambia el crecimiento o la tasa 1 o 2 puntos y verás cuánto se mueve.</p>" }; } },
    { id: "C10", t: "Precio de un bono y de un CETE", d: "Cómo cambia el precio de un bono con la tasa de mercado y cuánto cuesta un CETE.", l: "M2/9",
      campos: [["a", "Valor nominal del bono ($)", "100"], ["b", "Cupón anual (%)", "8"], ["c", "Tasa de mercado (%)", "10"], ["d", "Años al vencimiento", "5"], ["e", "Pagos de cupón por año", "2"], ["f", "CETE: rendimiento anual (%)", "7"], ["g", "CETE: plazo en días", "28"], ["h", "CETE: monto a invertir ($)", "10000"]],
      f: function (v) { var b = C.bono(v.a, v.b, v.c, v.d, v.e); if (b.error) return b; var c = C.cete(v.f, v.g, 10, v.h); if (c.error) return c;
        return { html: '<p class="grande">Bono: ' + pesos(b.precio) + " (" + b.sobreBajoPar + ")</p><p>Cupón por periodo: " + pesos(b.cupon) + ". Si la tasa de mercado es mayor que el cupón, el bono cotiza bajo la par; si es menor, sobre la par.</p><p><b>CETE:</b> precio " + pesos(c.precio) + " por título de $10; con " + pesos(+v.h) + " compras " + fmt(c.titulos, 0) + " títulos (" + pesos(c.invertido) + ") y al vencimiento recibes " + pesos(c.cobro) + " antes de impuestos.</p>" }; } },
    { id: "C11", t: "Volatilidad", d: "Desviación estándar de los rendimientos de una serie de precios.", l: "M5/3",
      campos: [["a", "Precios separados por espacios", "100 102 99 104 103 107 105"], ["b", "Periodos por año (252 diario, 52 semanal, 12 mensual)", "252"]],
      f: function (v) { var r = C.volatilidad(v.a, v.b); if (r.error) return r;
        return { html: '<p class="grande">' + pct(r.desviacion) + " por periodo</p><p>Anualizada: <b>" + pct(r.anualizada) + "</b>. Rendimiento medio por periodo: " + pct(r.media) + ".</p><p>Rendimientos: " + r.rendimientos.map(function (x) { return pct(x * 100); }).join(", ") + ".</p><p>Más volatilidad significa precios que se alejan más de su promedio, en ambas direcciones.</p>" }; } },
    { id: "C12", t: "Valor de mercado", d: "Cuánto vale en bolsa una empresa completa.", l: "M5/1",
      campos: [["a", "Precio por acción ($)", "85"], ["b", "Acciones en circulación (millones)", "3000"], ["c", "Deuda neta (millones $)", "40000"]],
      f: function (v) { var r = C.valorMercado(v.a, v.b, v.c); if (r.error) return r;
        return { html: '<p class="grande">' + pesos(r.valorMercado) + " millones</p><p>Valor de la empresa (valor de mercado + deuda neta): " + pesos(r.valorEmpresa) + " millones.</p><p>Un precio por acción alto no significa que la empresa sea cara: importa el valor total frente a lo que gana.</p>" }; } },
    { id: "C13", t: "Tamaño de posición", d: "Cuántas acciones comprar para no arriesgar más de cierto porcentaje si se activa tu stop.", l: "M12/9",
      campos: [["a", "Capital total ($)", "50000"], ["b", "Riesgo máximo por idea (%)", "1"], ["c", "Precio de entrada ($)", "40"], ["d", "Precio del stop ($)", "36"]],
      f: function (v) { var r = C.posicion(v.a, v.b, v.c, v.d); if (r.error) return r;
        return { html: '<p class="grande">' + fmt(r.acciones, 0) + " acciones</p><p>Monto: " + pesos(r.monto) + " (" + pct(r.pctCapital) + " del capital). Riesgo máximo: " + pesos(r.riesgoMaximo) + "; riesgo por acción: " + pesos(r.riesgoPorAccion) + ".</p>" + (r.limitada ? "<p>Limitado por tu capital disponible.</p>" : "") + "<p>Un stop no garantiza el precio: si la acción abre con un hueco, puedes vender más abajo.</p>" }; } },
    { id: "C14", t: "Rebalanceo", d: "Cuánto comprar o vender para volver a tu reparto objetivo.", l: "M12/7",
      campos: [["a", "Valor en acciones ($)", "86000"], ["b", "Valor en renta fija ($)", "14000"], ["c", "Valor en efectivo ($)", "0"], ["d", "Objetivo acciones (%)", "80"], ["e", "Objetivo renta fija (%)", "20"], ["f", "Objetivo efectivo (%)", "0"], ["g", "Aportación nueva ($)", "0"]],
      f: function (v) { var r = C.rebalanceo([v.a, v.b, v.c], [v.d, v.e, v.f], v.g); if (r.error) return r; var nom = ["Acciones", "Renta fija", "Efectivo"];
        return { html: "<div class='tabla'><table><tr><th>Activo</th><th>Actual</th><th>Meta</th><th>Ajuste</th></tr>" + r.filas.map(function (f, i) { return "<tr><td>" + nom[i] + "</td><td>" + pesos(f.actual) + "</td><td>" + pesos(f.meta) + "</td><td class='" + (f.ajuste >= 0 ? "sube" : "baja") + "'>" + (f.ajuste >= 0 ? "Comprar " : "Vender ") + pesos(Math.abs(f.ajuste)) + "</td></tr>"; }).join("") + "</table></div><p>Total después de la aportación: " + pesos(r.total) + ". Usar aportaciones nuevas para rebalancear evita vender y pagar impuestos.</p>" }; } },
    { id: "C15", t: "Aportaciones periódicas", d: "Promedio de costo: invertir la misma cantidad cada periodo.", l: "M12/8",
      campos: [["a", "Monto por aportación ($)", "1000"], ["b", "Precios en cada aportación", "50 40 32 38 45 52"]],
      f: function (v) { var r = C.aportaciones(v.a, v.b); if (r.error) return r;
        return { html: '<p class="grande">Costo promedio: ' + pesos(r.costoPromedio) + "</p><p>Precio promedio: " + pesos(r.precioPromedio) + ". Acciones acumuladas: " + fmt(r.acciones, 3) + ". Invertido: " + pesos(r.invertido) + "; valor al último precio: " + pesos(r.valorFinal) + " (" + pct(r.rendimiento) + ").</p><p>Con monto fijo compras más acciones cuando el precio está bajo, por eso tu costo promedio queda por debajo del precio promedio.</p>" }; } },
    { id: "C16", t: "Tipo de cambio y regla del 72", d: "Cómo el dólar suma o resta a tu rendimiento y en cuánto tiempo se duplica una inversión.", l: "M6/9",
      campos: [["a", "Rendimiento en dólares (%)", "10"], ["b", "Tipo de cambio inicial (pesos por dólar)", "17.50"], ["c", "Tipo de cambio final", "19.00"], ["d", "Tasa para la regla del 72 (%)", "8"]],
      f: function (v) { var r = C.tipoCambio(v.a, v.b, v.c); if (r.error) return r; var q = C.regla72(v.d); if (q.error) return q;
        return { html: '<p class="grande">' + pct(r.rendMxn) + " en pesos</p><p>Efecto del tipo de cambio: " + pct(r.efectoCambio) + ". Fórmula: (1 + rendimiento en USD) × (TC final ÷ TC inicial) − 1.</p><p><b>Regla del 72:</b> a " + v.d + " % anual el dinero se duplica en unos " + fmt(q.aprox, 1) + " años (exacto: " + fmt(q.exacto, 1) + ").</p>" }; } }
  ];

  window.CALC = C; window.CALCS = CALCS; window.CALC_FMT = { fmt: fmt, pesos: pesos, pct: pct };
})();
