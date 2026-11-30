// Pruebas de cálculos: calculadoras, libro de órdenes, evaluación de órdenes, indicadores, generadores de preguntas y simulador.
// Los valores esperados se calculan de forma independiente con fórmulas directas.
// Ejecutar: node pruebas/pruebas-calculos.js
"use strict";
const { cargar } = require("./cargar");
const { ctx } = cargar();
const C = ctx.CALC, BE = ctx.BolsaEscuela, I = ctx.Graficas.IND, Q = ctx.QZ;
let fallos = 0, ok = 0;
function prueba(cond, msg) { if (cond) ok++; else { fallos++; console.log("✗ " + msg); } }
function cerca(a, b, tol, msg) { tol = tol == null ? 0.01 : tol; prueba(typeof a === "number" && Math.abs(a - b) <= tol, msg + ": esperado " + b + ", obtenido " + a); }

// ---------- C1 Rendimiento total y anualizado ----------
let r = C.rendimiento(100, 120, 5, 2);
cerca(r.total, 25, 1e-9, "C1 rendimiento total");
cerca(r.anual, (Math.sqrt(1.25) - 1) * 100, 1e-6, "C1 rendimiento anualizado");
prueba(C.rendimiento(0, 10, 0, 1).error, "C1 debe rechazar un precio inicial de cero");

// ---------- C2 Interés compuesto con aportaciones (capitalización mensual) ----------
r = C.compuesto(10000, 1000, 8, 10);
const i = 0.08 / 12, nM = 120, fv = 10000 * Math.pow(1 + i, nM) + 1000 * (Math.pow(1 + i, nM) - 1) / i;
cerca(r.final, fv, 0.01, "C2 valor final");
cerca(r.aportado, 130000, 1e-9, "C2 total aportado");
cerca(r.intereses, fv - 130000, 0.01, "C2 intereses");

// ---------- C3 Comisión más IVA ----------
r = C.comision(20000, 0.25, 0, 16);
cerca(r.comision, 50, 1e-9, "C3 comisión"); cerca(r.iva, 8, 1e-9, "C3 IVA"); cerca(r.total, 58, 1e-9, "C3 total");
r = C.comision(1000, 0.25, 20, 16);
cerca(r.comision, 20, 1e-9, "C3 aplica la comisión mínima");

// ---------- C4 ISR ----------
r = C.isr(10000, 12000, 50, 300, 10, 10);
cerca(r.ganancia, 1950, 1e-9, "C4 ganancia"); cerca(r.impuestoGanancia, 195, 1e-9, "C4 ISR ganancia"); cerca(r.impuestoDividendos, 30, 1e-9, "C4 ISR dividendos");
r = C.isr(12000, 10000, 0, 0, 10, 10);
cerca(r.impuestoGanancia, 0, 1e-9, "C4 sin impuesto cuando hay pérdida"); cerca(r.perdida, 2000, 1e-9, "C4 pérdida compensable");

// ---------- C5 Rendimiento real ----------
r = C.real(12, 5);
cerca(r.real, (1.12 / 1.05 - 1) * 100, 1e-6, "C5 real exacto"); cerca(r.aprox, 7, 1e-9, "C5 aproximación");

// ---------- C6 Rendimiento por dividendo ----------
r = C.dividendo(3, 60, 100);
cerca(r.rendimiento, 5, 1e-9, "C6 rendimiento por dividendo"); cerca(r.cobro, 300, 1e-9, "C6 cobro");

// ---------- C7 UPA y PER ----------
r = C.per(1600, 400, 50);
cerca(r.upa, 4, 1e-9, "C7 UPA"); cerca(r.per, 12.5, 1e-9, "C7 PER"); cerca(r.rendUtilidad, 8, 1e-9, "C7 rendimiento de utilidades");

// ---------- C8 Razones financieras ----------
r = C.razones({ ventas: 1000, utilidadBruta: 400, utilidadOperativa: 150, utilidadNeta: 90, capital: 600, activos: 1200, ebitda: 200, deuda: 500, efectivo: 100, intereses: 30, pasivoCirculante: 250, activoCirculante: 400 });
cerca(r.margenBruto, 40, 1e-9, "C8 margen bruto"); cerca(r.margenOperativo, 15, 1e-9, "C8 margen operativo"); cerca(r.margenNeto, 9, 1e-9, "C8 margen neto");
cerca(r.roe, 15, 1e-9, "C8 ROE"); cerca(r.roa, 7.5, 1e-9, "C8 ROA"); cerca(r.deudaNetaEbitda, 2, 1e-9, "C8 deuda neta/EBITDA");
cerca(r.coberturaIntereses, 5, 1e-9, "C8 cobertura"); cerca(r.razonCirculante, 1.6, 1e-9, "C8 razón circulante");

// ---------- C9 Flujos descontados ----------
r = C.dcf(500, 8, 5, 12, 3, 200, 800, 30);
let vp = 0, f = 500;
for (let a = 1; a <= 5; a++) { f *= 1.08; vp += f / Math.pow(1.12, a); }
const term = f * 1.03 / (0.12 - 0.03) / Math.pow(1.12, 5);
cerca(r.vpFlujos, vp, 0.01, "C9 valor presente de flujos");
cerca(r.vpTerminal, term, 0.01, "C9 valor terminal descontado");
cerca(r.porAccion, (vp + term - 800) / 200, 0.01, "C9 valor por acción");
cerca(r.precioMaximo, (vp + term - 800) / 200 * 0.7, 0.01, "C9 precio con margen de seguridad");

// ---------- C10 Bono y CETE ----------
r = C.bono(1000, 8, 10, 5, 2);
const pb = 40 * (1 - Math.pow(1.05, -10)) / 0.05 + 1000 / Math.pow(1.05, 10);
cerca(r.precio, pb, 0.01, "C10 precio del bono"); prueba(r.sobreBajoPar === "bajo la par", "C10 bono bajo la par");
r = C.cete(10, 28, 10, 10000);
cerca(r.precio, 10 / (1 + 0.10 * 28 / 360), 1e-6, "C10 precio del CETE");

// ---------- C11 Volatilidad ----------
r = C.volatilidad("100 102 101 105 103", 252);
const pr = [100, 102, 101, 105, 103], rs = pr.slice(1).map((x, k) => x / pr[k] - 1), med = rs.reduce((a, b) => a + b) / rs.length;
const de = Math.sqrt(rs.reduce((a, b) => a + (b - med) * (b - med), 0) / (rs.length - 1));
cerca(r.desviacion, de * 100, 0.001, "C11 desviación estándar");
cerca(r.anualizada, de * Math.sqrt(252) * 100, 0.01, "C11 volatilidad anualizada");

// ---------- C12 Valor de mercado ----------
r = C.valorMercado(50, 400, 2000);
cerca(r.valorMercado, 20000, 1e-9, "C12 valor de mercado"); cerca(r.valorEmpresa, 22000, 1e-9, "C12 valor de empresa");

// ---------- C13 Tamaño de posición ----------
r = C.posicion(100000, 1, 40, 36);
cerca(r.riesgoMaximo, 1000, 1e-9, "C13 riesgo máximo"); cerca(r.acciones, 250, 1e-9, "C13 acciones"); cerca(r.monto, 10000, 1e-9, "C13 monto");

// ---------- C14 Rebalanceo ----------
r = C.rebalanceo([72000, 18000, 21000], [60, 20, 20], 0);
cerca(r.total, 111000, 1e-9, "C14 total");
cerca(r.filas[0].ajuste, -5400, 1e-6, "C14 vender ETF"); cerca(r.filas[1].ajuste, 4200, 1e-6, "C14 comprar CETES"); cerca(r.filas[2].ajuste, 1200, 1e-6, "C14 comprar acciones");
cerca(r.filas.reduce((a, x) => a + x.ajuste, 0), 0, 1e-6, "C14 las ventas cubren las compras");

// ---------- C15 Aportaciones periódicas ----------
r = C.aportaciones(1000, "50 40 32 38 45 52");
const precios = [50, 40, 32, 38, 45, 52], titulos = precios.reduce((a, p) => a + 1000 / p, 0);
cerca(r.acciones, titulos, 1e-6, "C15 títulos acumulados"); cerca(r.costoPromedio, 6000 / titulos, 1e-6, "C15 costo promedio");
cerca(r.valorFinal, titulos * 52, 1e-6, "C15 valor final");
prueba(r.costoPromedio < r.precioPromedio, "C15 el costo promedio debe ser menor que el precio promedio");

// ---------- C16 Tipo de cambio y regla del 72 ----------
r = C.tipoCambio(10, 17, 18);
cerca(r.rendMxn, (1.10 * 18 / 17 - 1) * 100, 1e-6, "C16 rendimiento en pesos");
r = C.regla72(8);
cerca(r.aprox, 9, 1e-9, "C16 regla del 72"); cerca(r.exacto, Math.log(2) / Math.log(1.08), 1e-6, "C16 duplicación exacta");

// ---------- Libro de órdenes: prioridad precio-tiempo ----------
let L = BE.Libro.crear([{ precio: 9.9, cant: 100, id: "X" }], [{ precio: 10.1, cant: 100, id: "A" }, { precio: 10.0, cant: 50, id: "B" }, { precio: 10.0, cant: 70, id: "C" }]);
prueba(L.ventas[0].id === "B" && L.ventas[1].id === "C" && L.ventas[2].id === "A", "Libro: a igual precio, primero la orden más antigua");
let o = BE.Libro.colocar(L, { lado: "compra", tipo: "mercado", cant: 100 });
prueba(o.operaciones.length === 2 && o.operaciones[0].contraparte === "B" && o.operaciones[0].cant === 50 && o.operaciones[1].contraparte === "C" && o.operaciones[1].cant === 50, "Libro: la orden a mercado se cruza con B y luego con C");
cerca(o.promedio, 10, 1e-9, "Libro: precio promedio de la orden a mercado");
o = BE.Libro.colocar(L, { lado: "compra", tipo: "limitada", precio: 10.05, cant: 200 });
prueba(o.ejecutadas === 20 && o.resto === 180 && o.enLibro, "Libro: la limitada toma 20 a 10.00 y deja 180 en el libro");
cerca(BE.Libro.mejor(L).compra, 10.05, 1e-9, "Libro: nueva mejor postura de compra");
cerca(BE.Libro.mejor(L).venta, 10.1, 1e-9, "Libro: mejor postura de venta");
o = BE.Libro.colocar(L, { lado: "venta", tipo: "mercado", cant: 500 });
prueba(o.ejecutadas === 280 && o.cancelado === 220, "Libro: la orden a mercado sin suficiente contraparte cancela el resto");
prueba(BE.Libro.colocar(L, { lado: "compra", tipo: "limitada", precio: 0, cant: 10 }).error, "Libro: rechaza limitada sin precio");
prueba(BE.Libro.colocar(L, { lado: "compra", tipo: "mercado", cant: 0 }).error, "Libro: rechaza cantidad cero");

// ---------- Evaluación de órdenes sobre velas ----------
const tray = [{ a: 10, m: 10.5, b: 9.8, c: 10.2 }, { a: 9.5, m: 9.7, b: 9.3, c: 9.4 }, { a: 9.4, m: 9.9, b: 9.35, c: 9.8 }];
r = BE.evaluarOrden(tray, { tipo: "mercado", lado: "compra" });
prueba(r.ejecutada && r.precio === 10, "Orden a mercado: precio de apertura");
r = BE.evaluarOrden(tray, { tipo: "limitada", lado: "compra", precio: 9.9 });
prueba(r.ejecutada && r.i === 0 && r.precio === 9.9, "Orden limitada de compra: se ejecuta a su límite");
r = BE.evaluarOrden(tray, { tipo: "stop", lado: "venta", stop: 9.6 });
prueba(r.ejecutada && r.i === 1 && r.precio === 9.5, "Stop de venta con hueco: se ejecuta peor que el stop");
r = BE.evaluarOrden(tray, { tipo: "stoplim", lado: "venta", stop: 9.6, precio: 9.55 });
prueba(!r.ejecutada || r.precio >= 9.55, "Stop limitada: nunca vende por debajo del límite");
r = BE.evaluarOrden(tray, { tipo: "limitada", lado: "venta", precio: 11 });
prueba(!r.ejecutada, "Orden limitada fuera de alcance: no se ejecuta");

// ---------- Indicadores técnicos ----------
const sm = I.sma([1, 2, 3, 4, 5], 3);
prueba(sm[0] == null && sm[1] == null && sm[2] === 2 && sm[3] === 3 && sm[4] === 4, "SMA de 3 periodos");
const em = I.ema([1, 2, 3, 4, 5], 3);
cerca(em[2], 2, 1e-9, "EMA inicia con la media simple"); cerca(em[3], 2 + 0.5 * (4 - 2), 1e-9, "EMA con k = 2/(p+1)");
const rsi = I.rsi([1, 2, 3, 4, 5, 6], 3);
cerca(rsi[5], 100, 1e-9, "RSI de una serie solo alcista es 100");
const ob = I.obv([10, 11, 10.5, 10.5], [100, 200, 150, 120]);
prueba(ob.join() === "0,200,50,50", "OBV suma y resta el volumen según el cierre");
const bo = I.bollinger([5, 5, 5, 5, 5], 3, 2);
const ultimo = bo.media.length - 1;
cerca(bo.media[ultimo], 5, 1e-9, "Bollinger: media de una serie constante");
prueba(Object.keys(bo).some(k => k !== "media" && Array.isArray(bo[k]) && Math.abs(bo[k][ultimo] - 5) < 1e-9), "Bollinger: bandas iguales a la media sin volatilidad");
const mc = I.macd([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2, 4, 2);
prueba(Array.isArray(mc.macd) && Array.isArray(mc.senal) && Array.isArray(mc.hist), "MACD devuelve línea, señal e histograma");

// ---------- Generadores de preguntas y lectura de números ----------
for (const g of Object.keys(Q.GEN)) for (let k = 0; k < 30; k++) {
  const p = Q.GEN[g]();
  prueba(p && p.t === "num" && isFinite(p.r) && p.p && p.e, "Generador «" + g + "» produce una pregunta válida");
}
prueba(Q.leerNum("12,5") === 12.5 && Q.leerNum("12.5") === 12.5, "Lee decimales con punto o coma");
prueba(Q.leerNum("1,234.5") === 1234.5 && Q.leerNum("$1,000") === 1000, "Lee miles con coma y signo de pesos");
prueba(isNaN(Q.leerNum("abc")), "Rechaza texto no numérico");

// ---------- Simuladores con datos ficticios ----------
const s1 = BE.serie(42, 50, 100, 0.25, 0.05), s2 = BE.serie(42, 50, 100, 0.25, 0.05);
prueba(JSON.stringify(s1) === JSON.stringify(s2), "La serie con la misma semilla es reproducible");
const d1 = BE.diversificacion(1, 10, 400, 3), d30 = BE.diversificacion(30, 10, 400, 3);
prueba(d30.p95 - d30.p5 < d1.p95 - d1.p5, "Diversificar reduce la dispersión de resultados");
prueba(d30.probPerderMitad <= d1.probPerderMitad, "Diversificar reduce la probabilidad de perder la mitad");
const P = BE.nuevaPartida(12345);
prueba(P.efectivo === 100000 && P.mes === 0, "S10 empieza con $100,000 en el mes 0");
const act = BE.activos(), id = act[0].id, precio = P.hist[0][id];
const op = BE.operar(P, id, "compra", 10);
prueba(op.ok, "S10 permite comprar");
cerca(op.comision, 10 * precio * 0.0025 * 1.16, 0.02, "S10 cobra 0.25 % más IVA");
prueba(BE.operar(P, id, "venta", 1000).error, "S10 no permite vender más de lo que tienes");
for (let m = 0; m < 12; m++) BE.avanzar(P);
prueba(P.mes === 12, "S10 llega al mes 12");
const fin = BE.resumenFinal(P);
prueba(isFinite(fin.valor) && isFinite(fin.etf) && fin.operaciones === 1, "S10 entrega un resumen final completo");

console.log("\nPruebas de cálculos: " + ok + " correctas, " + fallos + " con error.");
process.exit(fallos ? 1 : 0);
