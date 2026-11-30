// Pruebas de las calculadoras y de los modelos de las simulaciones. Ejecutar: node pruebas/pruebas-calculos.js
"use strict";
const { cargar } = require("./cargar.js");
const { ctx } = cargar();
const F = ctx.CALC.F, N = ctx.NUM, S = ctx.SIMS;
let ok = 0, fallos = 0;
function cerca(a, b, tol) { return Math.abs(a - b) <= (tol || 0.01) * Math.max(1, Math.abs(b)); }
function check(c, m) { if (c) ok++; else { fallos++; console.log("✗ " + m); } }
// Utilidades
check(N.parse("1,5") === 1.5 && N.parse("2.5") === 2.5 && isNaN(N.parse("")) && isNaN(N.parse("abc")), "parse con coma y punto");
check(N.fmt(1234.5, 1) === "1234,5" && N.fmt(12345) === "12 345", "formato con coma decimal y espacios");
check(N.hora("06:30") === 390 && isNaN(N.hora("25:00")) && N.verHora(-30) === "23:30", "horas");
// C1 ciclos
let r = F.ciclos("despertar", N.hora("06:30"), 15);
check(r.opciones[0].hora === "21:15" && r.opciones[1].hora === "22:45" && r.opciones[2].hora === "00:15", "C1 despertar 06:30");
r = F.ciclos("acostar", N.hora("23:00"), 15);
check(r.opciones[1].hora === "06:45", "C1 acostarse 23:00 → 5 ciclos 06:45");
check(F.ciclos("despertar", NaN).error, "C1 hora inválida");
// C2 Mifflin-St Jeor
r = F.gasto("h", 30, 70, 170, "sedentario");
check(cerca(r.basal, 10 * 70 + 6.25 * 170 - 150 + 5) && cerca(r.total, r.basal * 1.2), "C2 hombre 30 años");
r = F.gasto("m", 25, 60, 165, "moderado");
check(cerca(r.basal, 600 + 1031.25 - 125 - 161) && cerca(r.factor, 1.55), "C2 mujer 25 años moderada");
check(F.gasto("h", 15, 60, 170, "ligero").error, "C2 rechaza menores de 18");
check(F.gasto("h", 30, -1, 170, "ligero").error, "C2 valores negativos");
// C3 agua
r = F.agua(60, 60, true);
check(cerca(r.minL, 2.8) && cerca(r.maxL, 3.1), "C3 60 kg, 1 h de ejercicio y calor");
check(F.agua(NaN).error, "C3 sin peso");
// C4 cafeína
r = F.cafeina({ cafe: 2, cola: 1 }, "adulto");
check(r.total === 224 && r.limite === 400, "C4 dos cafés y una cola");
r = F.cafeina({ energetica500: 1 }, "adolescente", 40);
check(r.limite === 100 && r.pct > 100, "C4 adolescente de 40 kg con energética grande");
check(F.cafeina({}, "embarazo").limite === 200, "C4 límite en embarazo");
// C5 azúcar
r = F.azucar(63, 1);
check(cerca(r.cucharaditas, 15.75) && cerca(r.pct10, 126), "C5 refresco de 600 mL");
check(F.azucar(-1).error, "C5 negativo");
// C6 etiqueta
r = F.etiqueta({ azucares: 30, grasaSat: 1, sodio: 800, fibra: 7, proteina: 13 });
check(r.azucares === "alto" && r.grasaSat === "bajo" && r.sal === "alto" && cerca(r.salG, 2) && r.fibra === "alto" && r.proteina === "fuente", "C6 lectura de etiqueta");
check(F.etiqueta({ azucares: NaN, grasaSat: 0, sodio: 0, fibra: 0, proteina: 0 }).error, "C6 dato faltante");
// C7 zonas
r = F.zonas(40, 70);
check(cerca(r.max, 180) && r.zonas[1].r[0] === 136 && r.zonas[1].r[1] === 147, "C7 Karvonen 40 años, reposo 70");
check(F.zonas(5, 70).error && F.zonas(30, 200).error, "C7 valores fuera de rango");
// C8 deuda
r = F.deuda(16, [6.5, 6.5, 6.5, 6.5, 6.5, 9, 9]);
check(cerca(r.deuda, 7.5) && r.necesidad[0] === 8, "C8 adolescente");
check(F.deuda(30, [8, 8, 8, 8, 8, 8, 8]).deuda === 0, "C8 sin deuda");
check(F.deuda(30, [8, -1]).error, "C8 valor inválido");
// Modelos de simulación
r = S.noche({ acostar: 23 * 60, despertar: 31 * 60, cafeina: false, alcohol: false, pantallas: false });
check(r.total === 480 && r.ciclos >= 5 && r.suma.N3 > 0 && r.suma.REM > 0, "S3 noche de 8 h");
const primerN3 = r.tramos.findIndex(t => t.f === "N3"), primerREMlargo = r.tramos.findIndex(t => t.f === "REM" && t.d >= 28);
check(primerN3 >= 0 && primerREMlargo > primerN3, "S3 el sueño profundo va antes que el REM largo");
const conCafe = S.noche({ acostar: 23 * 60, despertar: 31 * 60, cafeina: true });
check(conCafe.suma.N3 < r.suma.N3 && conCafe.latencia > r.latencia, "S3 la cafeína reduce el sueño profundo y retrasa el sueño");
check(cerca(S.cafeinaEn([{ h: 0, mg: 100 }], 45 + 300, 5), 50, 0.02), "S7 vida media de 5 h");
const g1 = Math.max.apply(null, S.curva(S.COMIDAS[0]).map(q => q.g)), g2 = Math.max.apply(null, S.curva(S.COMIDAS[5]).map(q => q.g));
check(g1 > g2, "S6 el refresco sube más la glucosa que una comida con fibra y proteína");
const a = S.aportes(11), b = S.aportes(1500);
check(a.fosfocreatina > a.aerobico && b.aerobico > 0.8, "S5 sistemas de energía");
check(S.procesos(7, 23, false).length > 100, "S4 modelo de dos procesos");
check(ctx.HERR.rutina("inicio", 4)[1].n > ctx.HERR.rutina("inicio", 1)[1].n, "H3 la rutina progresa");
console.log("\nPruebas de cálculos: " + ok + " correctas, " + fallos + " fallidas.");
process.exit(fallos ? 1 : 0);
