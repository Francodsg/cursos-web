// Pruebas de las funciones de cálculo con casos de control y casos límite.
// Ejecutar: node pruebas/pruebas-calculos.js
"use strict";
const { cargar } = require("./cargar");
const { ctx } = cargar();
const F = ctx.CALC.F, N = ctx.NUM, Q = ctx.QUIZ;
let ok = 0, fallos = 0;
function cerca(a, b, tol) { return Math.abs(a - b) <= Math.abs(b) * (tol || 0.005) + 1e-9; }
function check(c, m) { if (c) ok++; else { fallos++; console.log("FALLO: " + m); } }
function igual(a, b, m, tol) { check(cerca(a, b, tol), m + ": esperaba " + b + " y salió " + a); }
function lanza(fn, m) { let t = false; try { fn(); } catch (e) { t = true; } check(t, m + ": debería rechazar el dato"); }

// Formato y lectura de números
check(N.fmt(12.5) === "12,5", "fmt 12,5 → " + N.fmt(12.5)); check(N.fmt(1234.5) === "1235", "fmt redondea a entero sobre 1000 → " + N.fmt(1234.5));
check(N.fmt(12345) === "12 345", "fmt con separador de miles → " + N.fmt(12345));
check(N.fmtU(4500, "W") === "4,5 kW", "fmtU W → " + N.fmtU(4500, "W"));
check(N.fmtU(4500, "kWh") === "4500 kWh", "fmtU kWh sin prefijo → " + N.fmtU(4500, "kWh"));
igual(N.parse("4,5"), 4.5, "parse coma"); igual(N.parse("4.5"), 4.5, "parse punto");
igual(N.parse("4,5 kWh", "kWh"), 4.5, "parse con unidad"); igual(N.parse("20 %", "%"), 20, "parse %");
igual(N.parse("1.234,5"), 1234.5, "parse miles con punto y coma decimal");
igual(N.parse("$ 1500"), 1500, "parse con signo de pesos");
check(isNaN(N.parse("abc")), "parse de texto debe ser NaN");

// C1 Conversor
igual(F.convertir(4500, "kWh", "MWh"), 4.5, "kWh→MWh");
igual(F.convertir(1, "kWh", "J"), 3600000, "kWh→J");
igual(F.convertir(2.5, "MW", "kW"), 2500, "MW→kW");
lanza(() => F.convertir(1, "kWh", "kW"), "energía a potencia");

// C2 Consumo
igual(F.consumo(1300, 8, 60), 624, "aire acondicionado 1 300 W × 8 h × 60 d");
igual(F.aparatos([{ w: 100, h: 5 }, { w: 12, h: 24 }], 60).total, 47.28, "suma de aparatos");

// C3 Recibo por escalones
const r = F.recibo(400, [{ hasta: 150, precio: 1.10 }, { hasta: 280, precio: 1.34 }, { hasta: null, precio: 3.92 }], 0.16);
igual(r.subtotal, 809.6, "recibo 400 kWh tarifa 1 (subtotal)"); igual(r.total, 939.136, "recibo con IVA");
igual(F.recibo(100, [{ hasta: 150, precio: 1.1 }, { hasta: 280, precio: 1.34 }, { hasta: null, precio: 3.92 }], 0).subtotal, 110, "recibo solo básico");
igual(F.recibo(400, [{ hasta: 150, precio: 1.10 }, { hasta: 280, precio: 1.34 }, { hasta: null, precio: 3.92 }]).promedioMes, 200, "promedio mensual");

// C4 Huella
igual(F.huella(3000, 0.44).t, 1.32, "huella 3 000 kWh");
lanza(() => F.huella(3000, 0), "factor cero");

// C5 HSP
igual(F.hsp("Sonora"), 6.2, "HSP Sonora"); check(isNaN(F.hsp("Atlántida")), "estado inexistente");
igual(F.produccionKwp(5.5, 0.8), 1606, "producción por kWp con 5,5 HSP");

// C6 Dimensionamiento
const d = F.dimensionar(500, 5.7, 0.8, 550, 2.6, 1);
igual(d.anio, 3000, "consumo anual"); igual(d.kwp, 1.8024, "kWp Guanajuato", 0.002); check(d.n === 4, "4 paneles de 550 W (salió " + d.n + ")");
const d2 = F.dimensionar(900, 5.4, 0.8, 550, 2.6, 1); check(d2.n === 7, "Yucatán 900 kWh → 7 paneles (salió " + d2.n + ")");
lanza(() => F.dimensionar(0, 5, 0.8, 550, 2.6, 1), "consumo cero");

// C7 Techo
const t = F.techo(10, 6, 0.7, 2.28, 1.13, 550); check(t.n === 16, "techo 10×6 → 16 paneles (salió " + t.n + ")"); igual(t.kwp, 8.8, "kWp en el techo");

// C8 Cadena
const c = F.cadena(49.5, 41.8, -0.27, 0, 70, 10, 600, 150, 550);
igual(c.vocFrio, 528.4125, "Voc en frío de 10 paneles"); check(c.okVoc && c.okMin, "cadena válida");
check(!F.cadena(49.5, 41.8, -0.27, -10, 70, 12, 600, 150, 550).okVoc, "12 paneles a −10 °C superan 600 V");

// C9 VPN, TIR y recuperación
igual(F.vpn([-100, 110], 0.1), 0, "VPN nulo a la TIR");
igual(F.tir([-100, 110]), 0.1, "TIR de 10 %", 0.001);
igual(F.tir([-1000, 300, 300, 300, 300, 300]), 0.15238, "TIR de anualidad", 0.002);
const rr = F.retorno(70000, 20000, 0, 0, 0.1, 10, 0);
igual(rr.payback, 3.5, "recuperación simple 70 000 / 20 000"); igual(rr.ahorroTotal, 200000, "ahorro total 10 años");
check(F.retorno(95000, 24000, 0.05, 0.005, 0.08, 25, 800).vpn > 0, "ejemplo de la calculadora con VPN positivo");
check(isNaN(F.retorno(100000, 1000, 0, 0, 0.08, 5, 0).payback), "no se recupera en 5 años");
lanza(() => F.retorno(0, 1000, 0, 0, 0.1, 10, 0), "inversión cero");

// C10 Baterías
const b = F.baterias(3, 1, 0.9, 0.9, 48); igual(b.nominal, 3.7037, "kWh nominales"); igual(b.ah, 77.16, "Ah a 48 V", 0.002);
igual(F.autonomia(5, 0.9, 0.9, 300), 13.5, "autonomía 5 kWh con 300 W");

// C11 Calentador
const k = F.calentador(5, 50, 18, 45, 0.75, 0.7, 20);
check(k.litrosDia === 250 && k.tanque === 250, "250 L al día y tanque de 250 L"); igual(k.kwhDia, 7.85025, "kWh/día de calor");
lanza(() => F.calentador(4, 50, 45, 40, 0.7, 0.7, 20), "agua caliente más fría que la fría");

// C12 Eólica
const e = F.eolica(100, 8, 1.225, 0.45); igual(e.pViento, 2463009, "potencia del viento rotor 100 m a 8 m/s", 0.001); igual(e.pBetz / e.pViento, 16 / 27, "límite de Betz");
igual(F.eolica(10, 12, 1.225, 0.4).p / F.eolica(10, 6, 1.225, 0.4).p, 8, "regla del cubo");

// C13 Hidráulica
const h = F.hidro(50, 100, 0.88, 0.4); igual(h.P, 43164000, "P = ρgQHη"); igual(h.anual, 151246656, "energía anual", 0.001);

// C14 Negocio
const n = F.negocio(30, 5.8, 0.8, 4000, 2.6, 40, 0.1, 350, 520000, 0.3, true);
igual(n.prod, 50808, "producción 30 kWp"); igual(n.fiscal, 156000, "beneficio fiscal 30 %"); igual(n.ahorro, Math.min(50808, 48000) * 2.6 + 40 * 0.1 * 350 * 12, "ahorro anual (energía limitada al consumo)");
check(F.negocio(30, 5.8, 0.8, 1000, 2.6, 0, 0, 0, 500000, 0.3, false).cobertura === 1, "cobertura limitada a 100 %");

// C15 LCOE
const l = F.lcoe(16000, 300, 0.25, 30, 0.08); igual(l.crf, 0.088827, "CRF 8 % 30 años", 0.001); igual(l.lcoe, 0.7859, "LCOE solar de referencia", 0.003);
igual(F.lcoe(1000, 0, 1, 10, 0).lcoe, 1000 / 10 / 8760, "LCOE con tasa cero");

// Generadores de preguntas: la respuesta propia siempre se acepta
Object.keys(Q.GEN).forEach(g => { for (let i = 0; i < 30; i++) { const q = Q.GEN[g](); check(isFinite(q.r) && q.r > 0, "generador " + g + " con respuesta no válida"); check(Q.comprobarNum(q, String(q.r).replace(".", ",")) === true, "generador " + g + " no acepta su propia respuesta " + q.r); } });

console.log("\nComprobaciones correctas: " + ok + " · Fallos: " + fallos);
process.exit(fallos ? 1 : 0);
