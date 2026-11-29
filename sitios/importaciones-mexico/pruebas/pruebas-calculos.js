// Pruebas de los cálculos (simulador S1 y calculadoras). Uso: node pruebas/pruebas-calculos.js
"use strict";
const K = require("../js/calculos.js");
let ok = 0, mal = 0;
function igual(nombre, real, esperado, tol) {
  tol = tol === undefined ? 0.005 : tol;
  const bien = real === esperado || (typeof esperado === "number" && Math.abs(real - esperado) <= tol);
  if (bien) ok++; else { mal++; console.log("✘ " + nombre + ": se obtuvo " + real + ", se esperaba " + esperado); }
}
// Caso 26.1 (plan): licuadoras de China.
const c1 = K.costoImportacion({ mercancia: 36000, flete: 2500, seguroPct: 0.3, tc: 18.5, igi: 20, dtaModo: "advalorem", dtaMillar: 8, iva: 16, prevalidacion: 350, piezas: 2000 });
igual("26.1 seguro", c1.va.seguro, 115.5);
igual("26.1 valor en aduana USD", c1.va.usd, 38615.5);
igual("26.1 valor en aduana MXN", c1.va.mxn, 714386.75);
igual("26.1 IGI", c1.igi, 142877.35);
igual("26.1 DTA", c1.dta, 5715.09);
igual("26.1 base IVA", c1.baseIVA, 862979.19);
igual("26.1 IVA", c1.iva, 138076.67);
igual("26.1 contribuciones", c1.contribuciones, 287019.11);
// Caso 26.2: refacciones de Texas, T-MEC (IGI 0, DTA exento).
const c2 = K.costoImportacion({ mercancia: 8500, flete: 0, seguro: 0, tc: 18.5, igi: 0, dtaModo: "exento", iva: 16, prevalidacion: 350, piezas: 340 });
igual("26.2 valor en aduana", c2.va.mxn, 157250);
igual("26.2 IVA", c2.iva, 25160);
igual("26.2 contribuciones", c2.contribuciones, 25510);
// DTA
igual("DTA al millar", K.dta(1000000, { millar: 8 }), 8000);
igual("DTA cuota fija", K.dta(1000000, { modo: "fija", cuota: 461.61 }), 461.61);
igual("DTA exento", K.dta(1000000, { modo: "exento" }), 0);
// IEPS y base del IVA
const c3 = K.costoImportacion({ mercancia: 1000, flete: 0, tc: 20, igi: 10, dtaModo: "advalorem", dtaMillar: 8, iepsPct: 26.5, iva: 16 });
igual("IEPS base", c3.baseIEPS, 22000);
igual("IEPS", c3.ieps, 5830);
igual("base IVA con IEPS", c3.baseIVA, 20000 + 2000 + 160 + 5830);
// IGI mixto
igual("IGI mixto", K.igi(10000, { tasa: 10, cuotaEspecifica: 2, unidades: 100 }), 1200);
// Volumen
igual("m³", K.cbm(60, 40, 45, 500), 54);
igual("peso volumétrico", K.pesoVolumetrico(60, 40, 45, 6000), 18);
igual("peso cobrable", K.pesoCobrable(12, 18), 18);
const cj = K.cajasPorContenedor(60, 40, 45, 12, "20");
igual("cajas en 20 pies", cj.cajas, 259);
igual("limita", cj.limita, "volumen");
// VCR
igual("VCR transacción", K.vcrTransaccion(100, 38), 62);
igual("VCR costo neto", K.vcrCostoNeto(85, 38), 55.29);
// Margen
igual("precio con margen", K.precioConMargen(465.5, 35), 716.15);
igual("margen de precio", K.margenDePrecio(60, 100), 40);
igual("precio sin IVA", K.precioSinIVA(116, 16), 100);
igual("equilibrio", K.equilibrio(60000, 716, 420), 203);
igual("equilibrio imposible", K.equilibrio(1000, 10, 12), Infinity);
// Almacenaje, paquetería, tipo de cambio, tiempos
igual("almacenaje", K.almacenaje(12, 5, 950).total, 6650);
igual("almacenaje sin cobro", K.almacenaje(3, 5, 950).total, 0);
igual("paquetería", K.paqueteria(300, 0, 18.5, 33.5).impuesto, 1859.25);
igual("tipo de cambio usd-mxn", K.tipoCambio(100, 18.5, "usd-mxn"), 1850);
igual("tipo de cambio mxn-usd", K.tipoCambio(1850, 18.5, "mxn-usd"), 100);
igual("tiempo total", K.tiempoTotal([30, 4, 6, 28, 6, 3]), 77);
// Incoterms
igual("incrementables FOB", K.incrementablesSegunIncoterm("FOB").join("|"), "Flete internacional|Seguro internacional");
igual("incrementables CIF", K.incrementablesSegunIncoterm("CIF").length, 0);
igual("incrementables EXW", K.incrementablesSegunIncoterm("EXW").length, 6);
igual("11 Incoterms", Object.keys(K.INCOTERMS).length, 11);
// Riesgo de proveedor
igual("riesgo alto", K.riesgoProveedor([4, 4]).nivel, "alto");
igual("riesgo bajo", K.riesgoProveedor([1]).nivel, "bajo");
// Costo real descuenta el IVA acreditable
igual("costo real = desembolso − IVA", c1.costoReal, c1.desembolso - c1.iva, 0.02);
// Cifras de los casos del módulo 26 presentes en su texto
{ const { cargar } = require("./cargar.js"); const W = cargar();
  (W.CASOS || []).forEach(c => { const crudo = JSON.stringify(W.FORMATO.leccion(c.id) || {});
    Object.keys(c.cifras).forEach(k => igual("caso " + c.id + " " + k + " en el texto", crudo.indexOf(c.cifras[k]) >= 0, true)); }); }
// Ejemplo de la lección 27.5
const c275 = K.costoImportacion({ mercancia: 3200, flete: 380, seguro: 20, tc: 18.5, igi: 10, dtaModo: "advalorem", dtaMillar: 8, iva: 16, prevalidacion: 350, honorarios: 14000, piezas: 1000, margen: 40 });
igual("27.5 valor en aduana", c275.va.mxn, 66600, 0.01);
igual("27.5 IVA", c275.iva, 11806.85, 0.01);
igual("27.5 contribuciones", c275.contribuciones, 19349.65, 0.01);
igual("27.5 costo por pieza", c275.porPieza, 88.14, 0.01);
igual("27.5 precio", c275.precio, 146.9, 0.01);
console.log((mal ? "✘ " : "✔ ") + ok + " pruebas de cálculo correctas, " + mal + " con error.");
process.exit(mal ? 1 : 0);
