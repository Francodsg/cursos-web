// Fórmulas puras del curso. No tocan la página: las usan las herramientas y las pruebas.
(function (g) {
  "use strict";
  var C = {};

  // Acepta "1.234,5", "1234.5", "1,5" o números. Devuelve NaN si no es un número.
  C.numero = function (v) {
    if (typeof v === "number") return v;
    var s = String(v == null ? "" : v).trim().replace(/\s/g, "");
    if (!s) return NaN;
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) {
      if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
      else s = s.replace(/,/g, "");
    } else s = s.replace(",", ".");
    if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  };
  // ¿La respuesta está dentro de la tolerancia (en %) del valor correcto?
  C.dentro = function (resp, correcto, tolPct) {
    var r = C.numero(resp);
    if (isNaN(r)) return false;
    var t = Math.abs(correcto) * (tolPct == null ? 2 : tolPct) / 100;
    return Math.abs(r - correcto) <= Math.max(t, 1e-9);
  };
  // Formato con coma decimal y punto de miles («1.234,5»).
  C.fmt = function (n, dec) {
    if (n == null || isNaN(n)) return "—";
    dec = dec == null ? 1 : dec;
    var s = Math.abs(n).toFixed(dec).split(".");
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (n < 0 ? "−" : "") + s.join(",").replace(/(,\d*?)0+$/, "$1").replace(/,$/, "");
  };

  // Ancho de banda (GB/s) = ancho del bus (bits) × velocidad por pin (Gbps) ÷ 8.
  C.anchoBanda = function (busBits, gbps) { return busBits * gbps / 8; };
  // Densidad (millones de transistores por mm²).
  C.densidad = function (transistoresMiles, areaMm2) { return transistoresMiles * 1000 / areaMm2; };
  // Chips brutos por oblea: π·(d/2)²/A − π·d/√(2A)  (d en mm, A en mm²).
  C.chipsPorOblea = function (diametro, area) {
    if (area <= 0) return 0;
    var n = Math.PI * Math.pow(diametro / 2, 2) / area - Math.PI * diametro / Math.sqrt(2 * area);
    return Math.max(0, Math.floor(n));
  };
  // Rendimiento con el modelo de Poisson: Y = e^(−D·A), D en defectos por cm², A en mm².
  C.rendimiento = function (defectosCm2, area) { return Math.exp(-defectosCm2 * area / 100); };
  // Chips buenos por oblea y costo de cada chip bueno.
  C.chipsBuenos = function (diametro, area, defectosCm2) { return Math.floor(C.chipsPorOblea(diametro, area) * C.rendimiento(defectosCm2, area)); };
  C.costoPorChip = function (costoOblea, diametro, area, defectosCm2) {
    var b = C.chipsBuenos(diametro, area, defectosCm2);
    return b > 0 ? costoOblea / b : Infinity;
  };
  // Fuente recomendada: consumo total × (1 + margen), redondeada hacia arriba a múltiplos de 50 W.
  C.fuenteRecomendada = function (consumos, margen) {
    var total = (consumos || []).reduce(function (a, b) { return a + (C.numero(b) || 0); }, 0);
    var m = margen == null ? 0.3 : margen;
    return { total: total, recomendada: Math.ceil(total * (1 + m) / 50) * 50 };
  };
  // Costo eléctrico por mes (30 días): W × horas/día × 30 / 1000 × tarifa por kWh.
  C.costoElectrico = function (watts, horasDia, tarifaKWh) {
    var kwh = watts * horasDia * 30 / 1000;
    return { kwh: kwh, costo: kwh * tarifaKWh };
  };
  // Memoria para un modelo de IA (GB): parámetros (miles de millones) × bytes por parámetro × (1 + extra).
  C.bytesPorParametro = { FP32: 4, FP16: 2, BF16: 2, FP8: 1, INT8: 1, INT4: 0.5, FP4: 0.5 };
  C.vramModelo = function (milesMillones, formato, extra) {
    var b = C.bytesPorParametro[formato] || 2;
    var pesos = milesMillones * b;            // 1e9 parámetros × bytes = GB
    var total = pesos * (1 + (extra == null ? 0.2 : extra));
    return { pesos: pesos, total: total };
  };
  // Desglose de costo de una tarjeta. Devuelve cada etapa y el precio final.
  C.desglose = function (p) {
    var chip = C.costoPorChip(p.costoOblea, 300, p.area, p.defectos) + (p.empaque || 0);
    var memoria = p.gbMemoria * p.costoGB;
    var bom = chip + memoria + (p.placa || 0) + (p.disipador || 0) + (p.otros || 0);
    var precioChipNvidia = chip / (1 - p.margenNvidia); // lo que la marca paga por chip
    var costoMarca = precioChipNvidia + memoria + (p.placa || 0) + (p.disipador || 0) + (p.otros || 0) + (p.ensamblaje || 0);
    var precioMarca = costoMarca / (1 - p.margenMarca);
    var logistica = precioMarca * (p.logistica || 0);
    var precioTienda = (precioMarca + logistica) / (1 - p.margenTienda);
    var precioFinal = precioTienda * (1 + (p.impuesto || 0));
    return { chip: chip, memoria: memoria, bom: bom, precioChipNvidia: precioChipNvidia, costoMarca: costoMarca,
      precioMarca: precioMarca, logistica: logistica, precioTienda: precioTienda, precioFinal: precioFinal };
  };
  // Índice global de un hilo en CUDA: blockIdx × blockDim + threadIdx.
  C.indiceHilo = function (bloque, tamBloque, hilo) { return bloque * tamBloque + hilo; };
  C.bloquesNecesarios = function (n, tamBloque) { return Math.ceil(n / tamBloque); };
  // Píxeles por segundo que debe producir una GPU.
  C.pixelesPorSegundo = function (ancho, alto, fps) { return ancho * alto * fps; };
  // Margen bruto (%) = (ingresos − costo de ventas) / ingresos × 100.
  C.margenBruto = function (ingresos, costo) { return ingresos ? (ingresos - costo) / ingresos * 100 : 0; };
  // Crecimiento porcentual.
  C.crecimiento = function (antes, despues) { return antes ? (despues - antes) / antes * 100 : 0; };
  // TFLOPS FP32 = núcleos × GHz × 2 (una suma-multiplicación cuenta como 2 operaciones) ÷ 1000.
  C.tflops = function (nucleos, ghz) { return nucleos * ghz * 2 / 1000; };

  g.CALC = C;
  if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : globalThis);
