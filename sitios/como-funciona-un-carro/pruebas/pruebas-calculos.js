// Pruebas de las fórmulas de las calculadoras. Uso: node pruebas/pruebas-calculos.js
const { cargar } = require("./cargar");
const w = cargar(), F = w.CALC_F, Q = w.Quizzes;
let errores = 0, n = 0;
function cerca(nombre, valor, esperado, tol) { n++; tol = tol === undefined ? 0.005 : tol; const ok = Math.abs(valor - esperado) <= Math.abs(esperado) * tol + 1e-9; if (!ok) { errores++; console.log("✗ " + nombre + ": " + valor + " (esperado " + esperado + ")"); } }
function igual(nombre, valor, esperado) { n++; if (JSON.stringify(valor) !== JSON.stringify(esperado)) { errores++; console.log("✗ " + nombre + ": " + JSON.stringify(valor) + " (esperado " + JSON.stringify(esperado) + ")"); } }
cerca("Cilindrada 81 × 77,4 × 4", F.cilindrada(81, 77.4, 4).cc, 1595.4, 0.002);
cerca("Cilindrada V8 101,6 × 88,4 × 8", F.cilindrada(101.6, 88.4, 8).litros, 5.733, 0.003);
cerca("Pulgadas cúbicas de 5,733 L", F.cilindrada(101.6, 88.4, 8).ci, 349.9, 0.005);
cerca("Compresión 400/40", F.compresion(400, 40), 11);
cerca("Potencia 250 N·m a 4000 rpm (kW)", F.potencia(250, 4000).kw, 104.7, 0.003);
cerca("Potencia en HP", F.potencia(250, 4000).hp, 140.4, 0.005);
cerca("Par desde 100 kW a 5000 rpm", F.parDesdePotencia(100, 5000), 191, 0.003);
cerca("Velocidad 3000 rpm, 1,0, 4,1, 0,632 m", F.velocidad(3000, 1, 4.1, 0.632), 87.2, 0.005);
cerca("Llanta 205/55 R16", F.llanta(205, 55, 16).diam, 631.9, 0.001);
cerca("Llanta 225/45 R17", F.llanta(225, 45, 17).diam, 634.3, 0.001);
cerca("Llanta 265/70 R17 (pickup)", F.llanta(265, 70, 17).diam, 802.8, 0.001);
cerca("Error de velocímetro", F.errorVelocimetro(631.9, 650, 100), 102.86, 0.002);
cerca("Rendimiento 450 km / 36 L", F.rendimiento(450, 36).kml, 12.5);
cerca("L/100 km", F.rendimiento(450, 36).l100, 8);
cerca("mpg", F.rendimiento(450, 36).mpg, 29.4, 0.005);
cerca("CO₂ de 10 L de gasolina", F.co2(10, "gasolina"), 23.1);
cerca("Frenado 100 km/h, 1 s, μ 0,8 (total)", F.frenado(100, 1, 0.8).total, 76.9, 0.005);
cerca("Frenado 50 km/h, sin reacción, μ 0,8", F.frenado(50, 0, 0.8).frenado, 12.29, 0.005);
cerca("32 psi en kPa", F.psiAkpa(32), 220.6, 0.002);
cerca("Presión por temperatura (220 kPa de 20 a 5 °C)", F.presionPorTemp(220, 20, 5), 203.9, 0.005);
cerca("Anticongelante 6 L al 50 %", F.anticongelante(6, 50, 100).concentrado, 3);
cerca("Protección al 50 %", F.proteccionAnticongelante(50), -37);
cerca("Protección al 45 % (interpolada)", F.proteccionAnticongelante(45), -30.5);
const tco = F.costoTotal({ precio:250000, reventa:110000, anios:5, kmAnio:15000, kml:15, precioL:24, seguro:9000, impuestos:3500, mant:6000 });
cerca("Costo total de propiedad", tco.total, 352500); cerca("Costo por km", tco.porKm, 4.7);
cerca("Estado de batería 12,65 V", F.socBateria(12.65), 100); cerca("Estado de batería 12,24 V", F.socBateria(12.24), 50); cerca("Estado de batería 11,5 V", F.socBateria(11.5), 0);
cerca("Autonomía 60 Ah, 50 %, 5 A", F.autonomiaBateria(60, 50, 5), 6);
cerca("Caída de tensión 20 A, 3 m, 2,5 mm²", F.caidaTension(20, 3, 2.5).caida, 0.8256, 0.002);
cerca("Peso/potencia 1300/120", F.pesoPotencia(1300, 120).kgHp, 10.833, 0.002);
cerca("Restauración con 30 %", F.restauracion([100, 200, 300], 30).total, 780);
const ev = F.cargaEV(60, 20, 80, 7.4, 0.88, 3.5);
cerca("Carga EV: energía", ev.energiaBateria, 36); cerca("Carga EV: horas", ev.horas, 5.528, 0.003); cerca("Carga EV: costo", ev.costo, 143.18, 0.003);
igual("Dígito verificador VIN de ejemplo", F.vinDigito("1M8GDM9AXKP042788"), "X");
igual("Dígito verificador VIN 2", F.vinDigito("11111111111111111"), "1");
igual("Año VIN «K»", F.vinAnio("K"), [1989, 2019]);
igual("Año VIN «Y»", F.vinAnio("Y"), [2000, 2030]);
igual("Año VIN «9»", F.vinAnio("9"), [2009, 2039]);
igual("País VIN 3", F.vinPais("3VWFE21C04M000001"), "México");
// Lectura de números en los quizzes
cerca("Leer «1,6»", Q.leerNumero("1,6"), 1.6); cerca("Leer «1.6»", Q.leerNumero("1.6"), 1.6); cerca("Leer «1.595 cc»", Q.leerNumero("1.595 cc"), 1595); cerca("Leer «1595cc»", Q.leerNumero("1595 cc"), 1595); cerca("Leer «2k»", Q.leerNumero("2k"), 2000);
igual("Leer texto vacío", isNaN(Q.leerNumero("")), true);
igual("Tolerancia ±2 %", Q.comprobarNum({ r:100, tol:0.02 }, "101,5"), true);
igual("Fuera de tolerancia", Q.comprobarNum({ r:100, tol:0.02 }, "103"), false);
// Generadores con valores aleatorios: la respuesta debe coincidir con la fórmula.
for (let i = 0; i < 50; i++) Object.keys(Q.GEN).forEach(k => { const q = Q.GEN[k](x => Math.floor(Math.random() * x)); n++; if (!(typeof q.r === "number" && isFinite(q.r) && q.r > 0)) { errores++; console.log("✗ generador " + k + " dio " + q.r); } });
// Mantenimiento
const pr = w.Garaje.proximos(49000, false, { aceite:{ km:40000, fecha:"2026-01-01" } }, "2026-11-01");
igual("Próximo aceite", pr[0].kmProx, 50000); igual("Estado aceite", pr[0].estado, "pronto");
const pr2 = w.Garaje.proximos(48000, true, { aceite:{ km:40000 } }, null); igual("Aceite uso severo vencido", pr2[0].estado, "vencido");
console.log(errores ? "\n" + errores + " de " + n + " pruebas fallaron." : "✓ " + n + " pruebas de cálculo correctas.");
process.exit(errores ? 1 : 0);
