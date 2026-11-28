// Cálculos puros del simulador y de las calculadoras (sin interfaz). Se prueban con Node.
// Todas las tasas llegan como parámetros: nada está fijo aquí, porque las tasas cambian.
(function (raiz) {
  "use strict";
  function r2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }
  function num(x, d) { var n = typeof x === "string" ? parseFloat(x.replace(/,/g, "")) : x; return isFinite(n) ? n : (d || 0); }

  // Valor en aduana = valor de la mercancía + incrementables (flete, seguro y otros hasta el lugar de entrada).
  // El seguro puede darse como monto o como porcentaje sobre (mercancía + flete).
  function valorAduana(p) {
    var merc = num(p.mercancia), flete = num(p.flete), otros = num(p.otros);
    var seguro = p.seguroPct !== undefined && p.seguroPct !== null && p.seguroPct !== "" ? r2((merc + flete) * num(p.seguroPct) / 100) : num(p.seguro);
    var usd = r2(merc + flete + seguro + otros), tc = num(p.tc, 1);
    return { mercancia: merc, flete: flete, seguro: seguro, otros: otros, usd: usd, tc: tc, mxn: r2(usd * tc) };
  }

  // Impuesto general de importación: ad valorem (%), específico ($ por unidad) o mixto.
  function igi(va, p) {
    var adv = r2(va * num(p.tasa) / 100), esp = r2(num(p.cuotaEspecifica) * num(p.unidades));
    return r2(adv + esp);
  }

  // DTA: «advalorem» (al millar sobre el valor en aduana), «fija» (cuota fija) o «exento».
  function dta(va, p) {
    p = p || {};
    if (p.modo === "exento") return 0;
    if (p.modo === "fija") return r2(num(p.cuota));
    return r2(va * num(p.millar, 8) / 1000);
  }

  // Costo completo de una importación.
  function costoImportacion(p) {
    var v = valorAduana(p);
    var va = v.mxn;
    var vIGI = igi(va, { tasa: p.igi, cuotaEspecifica: p.igiEspecifico, unidades: p.piezas });
    var vDTA = dta(va, { modo: p.dtaModo, millar: p.dtaMillar, cuota: p.dtaCuota });
    var vCC = r2(va * num(p.cuotaCompPct) / 100 + num(p.cuotaCompUnidad) * num(p.piezas));
    var baseIEPS = r2(va + vIGI);
    var vIEPS = r2(baseIEPS * num(p.iepsPct) / 100 + num(p.iepsCuota) * num(p.iepsUnidades));
    var baseIVA = r2(va + vIGI + vDTA + vCC + vIEPS);
    var vIVA = r2(baseIVA * num(p.iva, 16) / 100);
    var prv = r2(num(p.prevalidacion));
    var contribuciones = r2(vIGI + vDTA + vCC + vIEPS + vIVA + prv);
    var almacenaje = r2(num(p.almacenDias) * num(p.almacenTarifa));
    var gastos = r2(num(p.honorarios) + num(p.maniobras) + almacenaje + num(p.fleteNacional) + num(p.otrosGastos));
    var desembolso = r2(va + contribuciones + gastos);
    // El IVA de importación es acreditable para un contribuyente que realiza actividades gravadas.
    var costoReal = r2(desembolso - (p.ivaAcreditable === false ? 0 : vIVA));
    var piezas = Math.max(1, num(p.piezas, 1));
    var porPieza = r2(costoReal / piezas);
    var margen = num(p.margen);
    var precio = margen > 0 && margen < 100 ? r2(porPieza / (1 - margen / 100)) : porPieza;
    return { va: v, igi: vIGI, dta: vDTA, cuotaComp: vCC, baseIEPS: baseIEPS, ieps: vIEPS, baseIVA: baseIVA, iva: vIVA, prevalidacion: prv,
      contribuciones: contribuciones, almacenaje: almacenaje, gastos: gastos, desembolso: desembolso, costoReal: costoReal,
      porPieza: porPieza, precio: precio, piezas: piezas, pctSobreMercancia: va ? r2((costoReal - va) / va * 100) : 0 };
  }

  // Metros cúbicos y peso volumétrico.
  function cbm(largoCm, anchoCm, altoCm, cajas) { return r2(num(largoCm) * num(anchoCm) * num(altoCm) / 1e6 * Math.max(1, num(cajas, 1))) ; }
  function pesoVolumetrico(largoCm, anchoCm, altoCm, factor) { return r2(num(largoCm) * num(anchoCm) * num(altoCm) / num(factor, 6000)); }
  function pesoCobrable(real, vol) { return Math.max(num(real), num(vol)); }
  // Capacidad útil aproximada (m³) y carga máxima aproximada (kg). Valores orientativos.
  var CONTENEDORES = {
    "20": { nombre: "20 pies", m3: 28, kg: 25000, interior: "5.90 × 2.35 × 2.39 m" },
    "40": { nombre: "40 pies", m3: 58, kg: 26500, interior: "12.03 × 2.35 × 2.39 m" },
    "40hc": { nombre: "40 pies alto (HC)", m3: 68, kg: 26500, interior: "12.03 × 2.35 × 2.69 m" }
  };
  function cajasPorContenedor(largoCm, anchoCm, altoCm, pesoCajaKg, tipo) {
    var c = CONTENEDORES[tipo] || CONTENEDORES["20"];
    var vol = num(largoCm) * num(anchoCm) * num(altoCm) / 1e6;
    var porVol = vol > 0 ? Math.floor(c.m3 / vol) : 0;
    var porPeso = num(pesoCajaKg) > 0 ? Math.floor(c.kg / num(pesoCajaKg)) : Infinity;
    return { porVolumen: porVol, porPeso: porPeso, cajas: Math.min(porVol, porPeso), limita: porPeso < porVol ? "peso" : "volumen", contenedor: c };
  }

  // Valor de contenido regional (reglas de origen).
  function vcrTransaccion(vt, vmn) { vt = num(vt); return vt ? r2((vt - num(vmn)) / vt * 100) : 0; }
  function vcrCostoNeto(cn, vmn) { cn = num(cn); return cn ? r2((cn - num(vmn)) / cn * 100) : 0; }

  // Precio y margen.
  function precioConMargen(costo, margenPct) { var m = num(margenPct) / 100; return m < 1 ? r2(num(costo) / (1 - m)) : NaN; }
  function precioConSobreprecio(costo, pct) { return r2(num(costo) * (1 + num(pct) / 100)); }
  function margenDePrecio(costo, precio) { precio = num(precio); return precio ? r2((precio - num(costo)) / precio * 100) : 0; }
  function precioSinIVA(precioConIVA, iva) { return r2(num(precioConIVA) / (1 + num(iva, 16) / 100)); }

  // Punto de equilibrio de un pedido: piezas que hay que vender para recuperar los costos fijos del pedido.
  function equilibrio(costosFijos, precio, costoVariable) {
    var cu = num(precio) - num(costoVariable);
    return cu > 0 ? Math.ceil(num(costosFijos) / cu) : Infinity;
  }

  // Almacenaje y demoras: días libres, tarifa por día después de los libres.
  function almacenaje(dias, libres, tarifaDia) { var d = Math.max(0, num(dias) - num(libres)); return { diasCobrados: d, total: r2(d * num(tarifaDia)) }; }

  // Paquetería con tasa global frente a importación formal.
  function paqueteria(valorUSD, envioUSD, tc, tasaGlobal) {
    var base = r2((num(valorUSD) + num(envioUSD)) * num(tc, 1));
    return { base: base, impuesto: r2(base * num(tasaGlobal) / 100) };
  }

  function tipoCambio(monto, tc, sentido) { return sentido === "mxn-usd" ? r2(num(monto) / num(tc, 1)) : r2(num(monto) * num(tc, 1)); }

  // Tiempo total estimado (días) sumando etapas.
  function tiempoTotal(etapas) { return etapas.reduce(function (a, e) { return a + num(e); }, 0); }

  // Incoterms 2020: quién paga cada tramo (V = vendedor, C = comprador) y dónde se transmite el riesgo.
  var TRAMOS = ["Embalaje y carga en fábrica", "Transporte hasta el punto de salida", "Despacho de exportación", "Carga en el transporte principal", "Flete internacional", "Seguro internacional", "Descarga en destino", "Despacho de importación e impuestos", "Transporte hasta el almacén final"];
  var INCOTERMS = {
    EXW: { nombre: "En fábrica", modo: "cualquiera", paga: "CCCCCCCCC", riesgo: 0, nota: "El comprador hace casi todo, incluso el despacho de exportación en el país del vendedor." },
    FCA: { nombre: "Franco transportista", modo: "cualquiera", paga: "VVVCCCCCC", riesgo: 2, nota: "El vendedor entrega al transportista del comprador ya despachado para exportación." },
    CPT: { nombre: "Transporte pagado hasta", modo: "cualquiera", paga: "VVVVVCCCC", riesgo: 3, nota: "El vendedor paga el flete, pero el riesgo pasa al comprador al entregar al primer transportista." },
    CIP: { nombre: "Transporte y seguro pagados hasta", modo: "cualquiera", paga: "VVVVVVCCC", riesgo: 3, nota: "Como CPT, más un seguro de cobertura amplia (cláusulas A) a cargo del vendedor." },
    DAP: { nombre: "Entregado en lugar", modo: "cualquiera", paga: "VVVVVVCCC", riesgo: 6, nota: "El vendedor lleva la mercancía hasta el lugar acordado, lista para descargar. El seguro no es obligatorio, pero el riesgo es suyo hasta la entrega." },
    DPU: { nombre: "Entregado en lugar descargado", modo: "cualquiera", paga: "VVVVVVVCC", riesgo: 7, nota: "Como DAP, pero el vendedor también descarga." },
    DDP: { nombre: "Entregado con derechos pagados", modo: "cualquiera", paga: "VVVVVVVVV", riesgo: 8, nota: "El vendedor paga incluso los impuestos de importación. En México exige que alguien con padrón y RFC figure como importador: suele ser problemático para un vendedor extranjero." },
    FAS: { nombre: "Franco al costado del buque", modo: "marítimo", paga: "VVVCCCCCC", riesgo: 2, nota: "Mercancía junto al buque en el puerto de embarque." },
    FOB: { nombre: "Franco a bordo", modo: "marítimo", paga: "VVVVCCCCC", riesgo: 3, nota: "El vendedor carga a bordo del buque en el puerto de embarque; desde ahí riesgo y costos son del comprador." },
    CFR: { nombre: "Costo y flete", modo: "marítimo", paga: "VVVVVCCCC", riesgo: 3, nota: "El vendedor paga el flete marítimo; el riesgo pasa al comprador al cargar a bordo en origen." },
    CIF: { nombre: "Costo, seguro y flete", modo: "marítimo", paga: "VVVVVVCCC", riesgo: 3, nota: "Como CFR, más un seguro mínimo (cláusulas C) a cargo del vendedor." }
  };
  // Qué conceptos hay que sumar a la factura para llegar al valor en aduana según el Incoterm (lugar de entrada a México).
  function incrementablesSegunIncoterm(t) {
    var i = INCOTERMS[t]; if (!i) return [];
    var falta = [];
    for (var k = 0; k <= 5; k++) if (i.paga[k] === "C") falta.push(TRAMOS[k]);
    return falta;
  }

  // Riesgo del proveedor: suma de pesos de las señales marcadas.
  function riesgoProveedor(pesos) { var s = pesos.reduce(function (a, b) { return a + num(b); }, 0); return { puntos: s, nivel: s >= 8 ? "alto" : s >= 4 ? "medio" : "bajo" }; }

  var K = { r2: r2, num: num, valorAduana: valorAduana, igi: igi, dta: dta, costoImportacion: costoImportacion, cbm: cbm,
    pesoVolumetrico: pesoVolumetrico, pesoCobrable: pesoCobrable, CONTENEDORES: CONTENEDORES, cajasPorContenedor: cajasPorContenedor,
    vcrTransaccion: vcrTransaccion, vcrCostoNeto: vcrCostoNeto, precioConMargen: precioConMargen, precioConSobreprecio: precioConSobreprecio,
    margenDePrecio: margenDePrecio, precioSinIVA: precioSinIVA, equilibrio: equilibrio, almacenaje: almacenaje, paqueteria: paqueteria,
    tipoCambio: tipoCambio, tiempoTotal: tiempoTotal, INCOTERMS: INCOTERMS, TRAMOS: TRAMOS, incrementablesSegunIncoterm: incrementablesSegunIncoterm,
    riesgoProveedor: riesgoProveedor };
  raiz.CALC = K;
  if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : globalThis);
