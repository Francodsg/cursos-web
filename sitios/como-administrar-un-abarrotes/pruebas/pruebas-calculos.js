// Casos de control de las calculadoras C1–C17 y de las utilidades numéricas.
// Ejecutar: node pruebas/pruebas-calculos.js
"use strict";
const H = require("../js/calculadoras.js"), F = H.F, N = H.NUM;
let ok = 0, fallos = 0;
function igual(a, b, msg, tol) { const bien = typeof b === "number" ? (b === Infinity ? a === Infinity : Math.abs(a - b) <= (tol === undefined ? 1e-9 : tol) * Math.max(1, Math.abs(b))) : a === b; if (bien) ok++; else { fallos++; console.log("FALLO: " + msg + " → obtuve " + a + ", esperaba " + b); } }
function lanza(fn, msg) { try { fn(); fallos++; console.log("FALLO (no lanzó error): " + msg); } catch (e) { ok++; } }

// Utilidades
igual(N.parse("1,250.50"), 1250.5, "parse formato México"); igual(N.parse("12,5"), 12.5, "parse coma decimal"); igual(N.parse("12.5"), 12.5, "parse punto");
igual(N.parse("$ 3,000"), 3000, "parse pesos con miles"); igual(N.parse("1.250,75"), 1250.75, "parse formato europeo"); igual(N.parse("15 %"), 15, "parse porcentaje");
igual(N.parse("0,250"), 0.25, "0,250 es decimal"); igual(isNaN(N.parse("abc")), true, "texto inválido"); igual(N.parse("−2"), -2, "signo menos tipográfico"); igual(N.parse("1,000,000"), 1000000, "millón");
igual(N.fmt(1250.4), "1,250", "fmt miles sin decimales"); igual(N.fmt(1250.5, 1), "1,250.5", "fmt con decimal"); igual(N.pesos(1250.5), "$1,250.50", "pesos"); igual(N.pesos(-3), "−$3.00", "pesos negativos"); igual(N.pesos(0.004), "$0.00", "pesos cero");
// C1
igual(F.margenDesdeMarkup(25), 20, "markup 25 % = margen 20 %"); igual(F.markupDesdeMargen(20), 25, "margen 20 % = markup 25 %"); igual(F.markupDesdeMargen(50), 100, "keystone");
const mm = F.margenMarkup(20, 25); igual(mm.margen, 20, "margen 20/25"); igual(mm.markup, 25, "markup 20/25"); lanza(() => F.markupDesdeMargen(100), "margen 100 %");
// C2
const pv = F.precioVenta(14, 22, 0, 0); igual(pv.neto, 17.948717948717949, "precio sin IVA", 1e-9); igual(F.precioVenta(14, 22, 0, 0.5).final, 18, "redondeo a 0.50");
igual(F.precioVenta(10, 20, 16, 0).final, 14.5, "con IVA 16 %"); igual(F.precioVenta(10, 20, 16, 1).final, 15, "redondeo a $1"); lanza(() => F.precioVenta(0, 20, 0), "costo cero");
// C3
const ro = F.reorden(12, 3, 10); igual(ro.rop, 46, "12 × 3 + 10 = 46"); igual(F.reorden(10, 2, 0, 16).ss, 12, "SS con demanda máxima"); igual(F.reorden(10, 2, 0, 16).rop, 32, "ROP 32"); igual(F.reorden(2.5, 3, 1).rop, 9, "redondeo hacia arriba 8.5 → 9");
lanza(() => F.reorden(10, 2, 0, 5), "máxima menor que promedio");
// C4
const me = F.merma(85000, 120000, 118000, 84200, 150000); igual(me.merma, 2800, "merma 2,800"); igual(me.pctVentas, 2800 / 150000 * 100, "merma % ventas"); igual(F.merma(100, 0, 0, 110).merma, -10, "sobrante");
igual(F.mermaSimple(5, 20, 1000).pctVentas, 10, "merma simple");
// C5
const fl = F.flujo(15000, [38000, 36000, 37000, 45000], [33000, 41000, 39000, 36000]); igual(fl.final, 22000, "flujo final"); igual(fl.minimo, 13000, "mínimo"); igual(fl.periodoMin, 3, "semana del mínimo");
igual(F.flujo(1000, [0], [2000]).negativo, true, "flujo negativo"); lanza(() => F.flujo(0, [1, 2], [1]), "listas distintas");
// C6
const pe = F.equilibrio(42000, 20, 100, 30); igual(pe.ventas, 210000, "equilibrio 210,000"); igual(pe.tickets, 2100, "tickets"); igual(pe.clientesDia, 70, "70 clientes/día"); lanza(() => F.equilibrio(1000, 0), "margen 0");
// C7
const aq = F.arqueo({ 200: 8, 100: 12, 50: 10, 20: 15, 10: 20, 5: 14, 2: 10, 1: 12 }, 1500, 2420, 0, 0); igual(aq.contado, 3902, "contado"); igual(aq.esperado, 3920, "esperado"); igual(aq.diferencia, -18, "faltante 18"); igual(aq.estado, "faltante", "estado faltante");
igual(F.arqueo({ 500: 2, 0.5: 2 }, 500, 501).estado, "cuadra", "cuadra con monedas de 50 centavos"); lanza(() => F.arqueo({ 100: 1.5 }, 0, 0), "piezas no enteras");
// C8
const rt = F.rotacion(1416000, 85000, 95000, 365); igual(rt.promedio, 90000, "inventario promedio"); igual(rt.rotacion, 15.733333333333333, "rotación", 1e-9); igual(rt.dias, 365 / (1416000 / 90000), "días", 1e-9);
// C9
const ab = F.abc(F.leerLista("A; 70\nB; 15\nC; 10\nD; 5")); igual(ab.filas[0].clase, "A", "primero A"); igual(ab.filas[1].clase, "A", "segundo A (acumulado previo 70 %)"); igual(ab.filas[2].clase, "B", "tercero B (previo 85 %)"); igual(ab.filas[3].clase, "C", "cuarto C (previo 95 %)");
igual(F.leerLista("Leche 1 L; 9,100")[0].v, 9100, "lista con miles"); lanza(() => F.leerLista("sin valor"), "línea sin valor");
// C10
igual(F.isrResico(25000).tasa, 1, "25,000 → 1 %"); igual(F.isrResico(50000).tasa, 1.1, "50,000 → 1.10 %"); igual(F.isrResico(50001).tasa, 1.5, "50,001 → 1.50 %"); igual(F.isrResico(50000).isr, 550, "ISR 550");
igual(F.isrResico(120000).tasa, 2, "120,000 → 2 %"); igual(F.isrResico(300000).tasa, 2.5, "300,000 → 2.5 %"); igual(F.isrResico(100000, 1500).aPagar, 500, "con retención"); lanza(() => F.isrResico(4000000), "fuera de tabla");
// C11
const te = F.terminal(1000, 3.5, 16); igual(te.comision, 35, "comisión 35"); igual(te.iva, 5.6, "IVA 5.60"); igual(te.total, 40.6, "total 40.60"); igual(te.recibes, 959.4, "recibes");
// C12
igual(F.VACACIONES(1), 12, "vacaciones año 1"); igual(F.VACACIONES(5), 20, "año 5"); igual(F.VACACIONES(6), 22, "año 6"); igual(F.VACACIONES(11), 24, "año 11");
const ce = F.costoEmpleado(315.04, 1, 0); igual(ce.sueldoMes, 315.04 * 30.4, "sueldo mes", 1e-9); igual(ce.aguinaldoMes, 315.04 * 15 / 12, "aguinaldo", 1e-9); igual(ce.bajoMinimo, false, "no bajo mínimo"); igual(F.costoEmpleado(300, 1, 0).bajoMinimo, true, "bajo mínimo");
// C13
const pr = F.promocion(30, 22, 15, 100); igual(pr.precioPromo, 25.5, "precio promo"); igual(pr.necesarias, 229, "piezas necesarias: 800 ÷ 3.5 = 228.6 → 229"); igual(F.promocion(30, 22, 50, 100).pierde, true, "2×1 pierde");
// C14
const rc = F.recuperacion(600000, 450000, 24, 80000, 0, 0); igual(rc.utilidad, 28000, "utilidad 28,000"); igual(rc.meses, 600000 / 28000, "meses", 1e-9); igual(F.recuperacion(100, 1000, 10, 200).meses, Infinity, "nunca");
igual(F.recuperacion(600000, 450000, 24, 80000, 3, 1.5).pagos, 20250, "regalías 4.5 %");
// C15
igual(F.ticket(185000, 2100, 40, 30).ticket, 185000 / 2100, "ticket", 1e-9); igual(F.ticket(185000, 2100, 40, 30).clientesDia, 70, "clientes/día");
// C16
const fi = F.fiado(12000, 20, 8, 3); igual(fi.perdida, 960, "pérdida 960"); igual(fi.oportunidad, 240, "oportunidad 240"); igual(fi.total, 1200, "total 1,200"); igual(fi.pct, 10, "10 %");
// C17
const le = F.loteEconomico(3600, 150, 18, 25); igual(le.H, 4.5, "H"); igual(le.q, Math.sqrt(2 * 3600 * 150 / 4.5), "lote", 1e-9);
const cv = F.compraVolumen(18, 6, 600, 10, 3); igual(cv.ahorro, 648, "ahorro 648"); igual(cv.dias, 60, "60 días"); igual(cv.costoDinero, 304.56, "costo dinero"); igual(cv.conviene, true, "conviene");

// Interfaces: cada calculadora calcula con sus valores de ejemplo sin errores
const doc = { querySelector: () => null };
Object.keys(H.DEF).forEach(function (id) {
  const vals = {}; const html = H.DEF[id].html;
  html.replace(/<input id="([^"]+)"[^>]*?value="([^"]*)"/g, function (_, iid, v) { vals[iid] = v.replace(/&amp;/g, "&"); });
  // selects: primera opción seleccionada o la primera
  html.replace(/<select id="([^"]+)">([\s\S]*?)<\/select>/g, function (_, sid, ops) { const s = ops.match(/value="([^"]*)" selected/) || ops.match(/value="([^"]*)"/); vals[sid] = s ? s[1] : ""; });
  html.replace(/<textarea id="([^"]+)"[^>]*>([\s\S]*?)<\/textarea>/g, function (_, tid, t) { vals[tid] = t; });
  try { const r = H.DEF[id].calc(function (k) { return vals[k] || ""; }); if (r.sal && r.pasos && r.interp && !/NaN|undefined/.test(r.sal + r.pasos)) ok++; else { fallos++; console.log("FALLO: " + id + " salida incompleta: " + r.sal); } }
  catch (e) { fallos++; console.log("FALLO: " + id + " lanzó: " + e.message); }
});
igual(Object.keys(H.DEF).length, 17, "17 calculadoras");
console.log((fallos ? "✗ " : "✓ ") + ok + " comprobaciones correctas, " + fallos + " fallos.");
process.exit(fallos ? 1 : 0);
