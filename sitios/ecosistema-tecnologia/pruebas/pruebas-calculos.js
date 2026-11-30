// Pruebas de las fórmulas del curso (js/calculos.js). Ejecutar: node pruebas/pruebas-calculos.js
"use strict";
const C = require("../js/calculos.js");
let ok = 0, mal = 0;
function prueba(nombre, real, esperado, tol) {
  const bien = typeof esperado === "number" ? Math.abs(real - esperado) <= (tol == null ? 1e-9 : tol) : real === esperado;
  if (bien) ok++; else { mal++; console.log("FALLA: " + nombre + " → obtuvo " + real + ", se esperaba " + esperado); }
}
// Lectura de números con coma o punto.
prueba("numero 1,5", C.numero("1,5"), 1.5);
prueba("numero 1.234,5", C.numero("1.234,5"), 1234.5);
prueba("numero 1,234.5", C.numero("1,234.5"), 1234.5);
prueba("numero 896", C.numero(" 896 "), 896);
prueba("numero vacío", isNaN(C.numero("")), true);
prueba("numero texto", isNaN(C.numero("abc")), true);
prueba("dentro ±2 %", C.dentro("880", 896, 2), true);
prueba("fuera ±2 %", C.dentro("870", 896, 2), false);
prueba("dentro con coma", C.dentro("0,95", 0.95, 2), true);
prueba("fmt miles", C.fmt(18516.3, 0), "18.516");
prueba("fmt decimales", C.fmt(1.25, 2), "1,25");
prueba("fmt negativo", C.fmt(-3.5, 1), "−3,5");
// RTX Ejemplo: bus de 256 bits a 28 Gbps = 896 GB/s.
prueba("ancho de banda RTX Ejemplo", C.anchoBanda(256, 28), 896);
prueba("ancho de banda 384 bits a 21 Gbps", C.anchoBanda(384, 21), 1008);
prueba("densidad (miles de millones → millones por mm²)", C.densidad(45.6, 380), 120, 1e-9);
// Chips por oblea de 300 mm.
prueba("chips brutos 380 mm²", C.chipsPorOblea(300, 380), 151);
prueba("chips brutos 750 mm²", C.chipsPorOblea(300, 750), 69);
prueba("chips brutos área 0", C.chipsPorOblea(300, 0), 0);
prueba("rendimiento sin defectos", C.rendimiento(0, 380), 1);
prueba("rendimiento 0,08 y 380 mm²", C.rendimiento(0.08, 380), Math.exp(-0.304), 1e-12);
prueba("chips buenos 750 mm²", C.chipsBuenos(300, 750, 0.1), 32);
prueba("costo por chip 750 mm²", Math.round(C.costoPorChip(17000, 300, 750, 0.1)), 531);
prueba("costo por chip sin buenos", C.costoPorChip(17000, 300, 70000, 0.1) === Infinity, true);
// Fuente de poder.
const f = C.fuenteRecomendada([250, 125, 75], 0.3);
prueba("fuente total", f.total, 450);
prueba("fuente recomendada", f.recomendada, 600);
prueba("fuente con texto", C.fuenteRecomendada(["250", "x"], 0.3).total, 250);
// Costo eléctrico: 250 W, 4 h/día, 30 días = 30 kWh.
const e = C.costoElectrico(250, 4, 3);
prueba("kWh al mes", e.kwh, 30);
prueba("costo al mes", e.costo, 90);
// VRAM para IA: 8 mil millones de parámetros en FP16 = 16 GB de pesos, 19,2 GB con 20 %.
prueba("vram pesos FP16", C.vramModelo(8, "FP16").pesos, 16);
prueba("vram total FP16", C.vramModelo(8, "FP16").total, 19.2, 1e-9);
prueba("vram INT4", C.vramModelo(8, "INT4", 0).total, 4);
prueba("vram formato desconocido", C.vramModelo(1, "XYZ", 0).total, 2);
// Desglose de costo con los valores por defecto de la herramienta.
const base = { costoOblea: 17000, area: 380, defectos: 0.08, empaque: 25, gbMemoria: 16, costoGB: 8, placa: 45, disipador: 35, otros: 12, ensamblaje: 15, margenNvidia: 0.6, margenMarca: 0.1, logistica: 0.05, margenTienda: 0.08, impuesto: 0.16 };
const d = C.desglose(base);
prueba("desglose chip ≈ 178", Math.round(d.chip), 178);
prueba("desglose precio NVIDIA ≈ 445", Math.round(d.precioChipNvidia), 445);
prueba("desglose precio marca ≈ 756", Math.round(d.precioMarca), 756);
prueba("desglose tienda ≈ 863", Math.round(d.precioTienda), 863);
prueba("desglose final ≈ 1.001", Math.round(d.precioFinal), 1001);
prueba("final en pesos ≈ 18.516", Math.round(d.precioFinal * 18.5), 18516);
prueba("final en euros ≈ 871", Math.round(d.precioFinal * 0.87), 871);
prueba("margen NVIDIA 40 % ≈ 782", Math.round(C.desglose(Object.assign({}, base, { margenNvidia: 0.4 })).precioFinal), 782);
prueba("precio final mayor que tienda", d.precioFinal > d.precioTienda, true);
// CUDA.
prueba("índice de hilo", C.indiceHilo(2, 256, 5), 517);
prueba("bloques necesarios", C.bloquesNecesarios(1000000, 256), 3907);
prueba("bloques exactos", C.bloquesNecesarios(1024, 256), 4);
// Otros.
prueba("píxeles 4K a 60", C.pixelesPorSegundo(3840, 2160, 60), 497664000);
prueba("margen bruto NVIDIA AF2025", Math.round(C.margenBruto(130497, 32639)), 75);
prueba("margen bruto sin ingresos", C.margenBruto(0, 10), 0);
prueba("crecimiento Data Center", Math.round(C.crecimiento(47525, 115186)), 142);
prueba("crecimiento desde 0", C.crecimiento(0, 10), 0);
prueba("TFLOPS", C.tflops(10240, 2.5), 51.2, 1e-9);
console.log("Pruebas de cálculos: " + ok + " correctas, " + mal + " con fallas.");
process.exit(mal ? 1 : 0);
