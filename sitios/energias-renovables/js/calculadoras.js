// Utilidades numéricas (coma decimal) y las 15 calculadoras del curso.
// Las funciones de cálculo son puras: se prueban con node en pruebas/pruebas-calculos.js.
(function (raiz) {
  "use strict";
  var PREF = { "n": 1e-9, "µ": 1e-6, "u": 1e-6, "m": 1e-3, "": 1, "k": 1e3, "K": 1e3, "M": 1e6, "G": 1e9 };
  var CON_PREFIJO = ["W", "Wh", "J", "V", "A", "Ω"];

  // ---------- Formato ----------
  function fmt(n, dec) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    if (!isFinite(n)) return n > 0 ? "∞" : "−∞";
    var a = Math.abs(n);
    if (dec === undefined) dec = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 1 ? 2 : a >= 0.01 ? 3 : 5;
    var s = (Math.round(n * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    var partes = s.split("."), ent = partes[0], neg = ent[0] === "-"; if (neg) ent = ent.slice(1);
    if (ent.length > 4) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    if (neg && /^0(,0*)?$/.test(ent + (partes[1] ? "," + partes[1] : ""))) neg = false;
    return (neg ? "−" : "") + ent + (partes[1] ? "," + partes[1] : "");
  }
  // Con prefijo SI solo para unidades base: fmtU(4500,"W") → "4,5 kW"; fmtU(4500,"kWh") → "4 500 kWh"
  function fmtU(n, u, dec) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    if (!u) return fmt(n, dec);
    if (CON_PREFIJO.indexOf(u) < 0 || n === 0) return fmt(n, dec) + " " + u;
    n = +n.toPrecision(12);
    var a = Math.abs(n), p = "", f = 1;
    if (a >= 1e9) { p = "G"; f = 1e9; } else if (a >= 1e6) { p = "M"; f = 1e6; } else if (a >= 1e3) { p = "k"; f = 1e3; }
    else if (a < 1e-3) { p = "µ"; f = 1e-6; } else if (a < 1) { p = "m"; f = 1e-3; }
    return fmt(n / f, dec) + " " + p + u;
  }
  // Lee "4,5", "4.5", "4,5 kWh", "1 200", "20 %" → número (en la unidad indicada).
  function parse(txt, unidad) {
    if (typeof txt === "number") return txt;
    var s = String(txt || "").trim().replace(/\s+/g, "").replace(/−/g, "-").replace(/\$/g, "");
    if (!s) return NaN;
    var u = (unidad || "").replace(/\s+/g, "");
    if (u && s.length > u.length && s.slice(-u.length).toLowerCase() === u.toLowerCase()) s = s.slice(0, -u.length);
    var pre = 1;
    if (CON_PREFIJO.indexOf(u) >= 0) {
      var ult = s.slice(-1);
      if (PREF[ult] !== undefined && ult !== "" && /[\d.,]$/.test(s.slice(0, -1))) { pre = PREF[ult]; s = s.slice(0, -1); }
    }
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(",", ".");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s) * pre;
  }
  function cerca(a, b, tol) { tol = tol === undefined ? 0.02 : tol; if (b === 0) return Math.abs(a) < 1e-9; return Math.abs(a - b) <= Math.abs(b) * tol; }
  var NUM = { fmt: fmt, fmtU: fmtU, parse: parse, cerca: cerca };

  function req(cond, msg) { if (!cond) throw new Error(msg); }
  function pos(x, nombre) { req(isFinite(x) && x > 0, "«" + nombre + "» debe ser un número mayor que cero."); }
  function noNeg(x, nombre) { req(isFinite(x) && x >= 0, "«" + nombre + "» no puede ser negativo."); }
  function pct(x, nombre) { req(isFinite(x) && x > 0 && x <= 100, "«" + nombre + "» debe estar entre 0 y 100 %."); return x / 100; }

  // ---------- Funciones de cálculo ----------
  var F = {};
  var ENERGIA = { J: 1 / 3600, Wh: 1, kWh: 1e3, MWh: 1e6, GWh: 1e9, TWh: 1e12 };
  var POTENCIA = { W: 1, kW: 1e3, MW: 1e6, GW: 1e9 };
  F.convertir = function (v, de, a) {
    req(isFinite(v), "Escribe un número.");
    var t = ENERGIA[de] !== undefined ? ENERGIA : POTENCIA[de] !== undefined ? POTENCIA : null;
    req(t && t[a] !== undefined, "Solo se puede convertir energía en energía o potencia en potencia: «" + de + "» y «" + a + "» son de tipos distintos.");
    return v * t[de] / t[a];
  };
  F.consumo = function (w, horas, dias) { noNeg(w, "Potencia"); noNeg(horas, "Horas"); noNeg(dias, "Días"); return w * horas * dias / 1000; };
  F.aparatos = function (lista, dias) {
    var tot = 0; var filas = lista.map(function (a) { var k = F.consumo(a.w, a.h, dias) * (a.c || 1); tot += k; return { n: a.n, kwh: k }; });
    return { filas: filas, total: tot };
  };
  // Recibo doméstico bimestral por escalones: [{hasta:kWh acumulado o null, precio}]
  F.recibo = function (kwh, escalones, iva) {
    noNeg(kwh, "Consumo"); req(escalones.length > 0, "Faltan los escalones.");
    var resto = kwh, ant = 0, filas = [], sub = 0;
    escalones.forEach(function (e) {
      if (resto <= 0) return;
      var tam = e.hasta === null ? resto : Math.max(0, e.hasta - ant), usa = Math.min(resto, tam);
      if (usa > 0) { filas.push({ kwh: usa, precio: e.precio, importe: usa * e.precio }); sub += usa * e.precio; }
      resto -= usa; if (e.hasta !== null) ant = e.hasta;
    });
    var i = sub * (iva === undefined ? 0.16 : iva);
    return { filas: filas, subtotal: sub, iva: i, total: sub + i, promedioMes: kwh / 2 };
  };
  F.huella = function (kwhAnio, factor) { noNeg(kwhAnio, "Consumo"); pos(factor, "Factor de emisión"); var t = kwhAnio * factor / 1000; return { t: t, arboles: t / 0.022 }; };
  F.hsp = function (estado) { var l = (raiz.ESTADOS_HSP && raiz.ESTADOS_HSP.lista) || []; for (var i = 0; i < l.length; i++) if (l[i][0] === estado) return l[i][1]; return NaN; };
  F.produccionKwp = function (hsp, pr) { pos(hsp, "Horas solares pico"); return hsp * 365 * (pr === undefined ? 0.8 : pr); };
  F.dimensionar = function (kwhBim, hsp, pr, wp, areaPanel, cobertura) {
    pos(kwhBim, "Consumo bimestral"); pos(hsp, "Horas solares pico"); pos(wp, "Potencia del panel"); pos(areaPanel, "Área del panel");
    var anio = kwhBim * 6, objetivo = anio * cobertura, kwp = objetivo / (hsp * 365 * pr), n = Math.ceil(kwp * 1000 / wp - 1e-9), real = n * wp / 1000;
    return { anio: anio, objetivo: objetivo, kwp: kwp, n: n, kwpReal: real, produccion: real * hsp * 365 * pr, area: n * areaPanel, areaTotal: n * areaPanel * 1.15 };
  };
  F.techo = function (largo, ancho, aprov, pl, pa, wp) {
    pos(largo, "Largo"); pos(ancho, "Ancho"); pos(pl, "Largo del panel"); pos(pa, "Ancho del panel");
    var util = largo * ancho * aprov, n = Math.floor(util / (pl * pa) + 1e-9);
    var rej = Math.max(Math.floor(largo / pl) * Math.floor(ancho / pa), Math.floor(largo / pa) * Math.floor(ancho / pl));
    n = Math.min(n, rej);
    return { util: util, n: n, kwp: n * wp / 1000 };
  };
  F.cadena = function (voc, vmp, beta, tmin, tmax, n, vmax, mmin, mmax) {
    pos(voc, "Voc"); pos(vmp, "Vmp"); pos(n, "Paneles en serie");
    var b = beta / 100, vocFrio = voc * (1 + b * (tmin - 25)) * n, vmpCalor = vmp * (1 + b * (tmax - 25)) * n, vmpFrio = vmp * (1 + b * (tmin - 25)) * n;
    return { vocFrio: vocFrio, vmpCalor: vmpCalor, vmpFrio: vmpFrio, okVoc: vocFrio <= vmax, okMin: vmpCalor >= mmin, okMax: vmpFrio <= mmax,
      maxSerie: Math.floor(vmax / (voc * (1 + b * (tmin - 25)))), minSerie: Math.ceil(mmin / (vmp * (1 + b * (tmax - 25)))) };
  };
  F.vpn = function (flujos, tasa) { return flujos.reduce(function (s, f, t) { return s + f / Math.pow(1 + tasa, t); }, 0); };
  F.tir = function (flujos) {
    var lo = -0.99, hi = 5, flo = F.vpn(flujos, lo), fhi = F.vpn(flujos, hi);
    if (flo * fhi > 0) return NaN;
    for (var i = 0; i < 200; i++) { var mid = (lo + hi) / 2, fm = F.vpn(flujos, mid); if (Math.abs(fm) < 1e-7) return mid; if (flo * fm < 0) { hi = mid; fhi = fm; } else { lo = mid; flo = fm; } }
    return (lo + hi) / 2;
  };
  // inversion, ahorro año 1, inflación de la tarifa, degradación anual, tasa de descuento, años, mantenimiento anual (todo en fracciones)
  F.retorno = function (inv, ahorro, infl, degr, tasa, anios, mant, beneficio0) {
    pos(inv, "Inversión"); pos(ahorro, "Ahorro del primer año"); req(anios >= 1 && anios <= 40, "Los años deben estar entre 1 y 40.");
    var flujos = [-inv + (beneficio0 || 0)], acum = flujos[0], pay = NaN, tabla = [];
    for (var t = 1; t <= anios; t++) {
      var f = ahorro * Math.pow(1 + infl, t - 1) * Math.pow(1 - degr, t - 1) - (mant || 0);
      flujos.push(f); var ant = acum; acum += f; tabla.push({ anio: t, flujo: f, acum: acum });
      if (isNaN(pay) && acum >= 0) pay = t - 1 + (-ant) / f;
    }
    var suma = flujos.slice(1).reduce(function (s, x) { return s + x; }, 0);
    return { flujos: flujos, tabla: tabla, payback: pay, vpn: F.vpn(flujos, tasa), tir: F.tir(flujos), ahorroTotal: suma };
  };
  F.baterias = function (kwhDia, dias, dod, efic, vbanco) {
    pos(kwhDia, "Energía diaria"); pos(dias, "Días de autonomía"); pos(vbanco, "Voltaje del banco");
    var util = kwhDia * dias, nom = util / (dod * efic);
    return { util: util, nominal: nom, ah: nom * 1000 / vbanco };
  };
  F.autonomia = function (kwhBat, dod, efic, cargaW) { pos(kwhBat, "Capacidad"); pos(cargaW, "Consumo de las cargas"); return kwhBat * dod * efic * 1000 / cargaW; };
  F.calentador = function (personas, litros, tFria, tCaliente, cobertura, efGas, precioGas) {
    pos(personas, "Personas"); pos(litros, "Litros por persona"); req(tCaliente > tFria, "La temperatura deseada debe ser mayor que la del agua fría.");
    var L = personas * litros, kwhDia = L * (tCaliente - tFria) * 1.163 / 1000, kgAnio = kwhDia * 365 / (13.8 * efGas);
    return { litrosDia: L, tanque: Math.ceil(L / 50) * 50, kwhDia: kwhDia, kgAnio: kgAnio, kgAhorro: kgAnio * cobertura, ahorro: kgAnio * cobertura * precioGas };
  };
  F.eolica = function (diam, v, rho, cp) {
    pos(diam, "Diámetro del rotor"); noNeg(v, "Velocidad del viento"); pos(rho, "Densidad del aire");
    var A = Math.PI * diam * diam / 4, pv = 0.5 * rho * A * v * v * v;
    return { area: A, pViento: pv, pBetz: pv * 16 / 27, p: pv * cp };
  };
  F.hidro = function (Q, H, eta, fp) { pos(Q, "Caudal"); pos(H, "Altura"); var P = 1000 * 9.81 * Q * H * eta; return { P: P, anual: P * 8760 * fp / 1000 }; };
  F.negocio = function (kwp, hsp, pr, consumoMes, precio, demanda, reduccion, precioDem, costo, isr, deduce) {
    pos(kwp, "Tamaño del sistema"); pos(costo, "Costo del sistema");
    var prod = kwp * hsp * 365 * pr, usada = Math.min(prod, consumoMes * 12), aE = usada * precio, aD = demanda * reduccion * precioDem * 12, fiscal = deduce ? costo * isr : 0, total = aE + aD;
    return { prod: prod, cobertura: consumoMes > 0 ? usada / (consumoMes * 12) : 0, ahorroEnergia: aE, ahorroDemanda: aD, ahorro: total, fiscal: fiscal, neto: costo - fiscal, payback: (costo - fiscal) / total };
  };
  F.lcoe = function (capex, opex, fp, vida, tasa) {
    pos(capex, "Costo de inversión"); noNeg(opex, "Operación y mantenimiento"); pos(fp, "Factor de planta"); pos(vida, "Vida útil");
    var crf = tasa === 0 ? 1 / vida : tasa * Math.pow(1 + tasa, vida) / (Math.pow(1 + tasa, vida) - 1), kwh = 8760 * fp;
    return { crf: crf, kwhAnio: kwh, lcoe: (capex * crf + opex) / kwh };
  };

  // ---------- Interfaz ----------
  function moneda() { return "$"; }
  function $m(n) { return "$ " + fmt(n, n >= 1000 ? 0 : 2); }
  function estados() { return ((raiz.ESTADOS_HSP && raiz.ESTADOS_HSP.lista) || []).map(function (e) { return [e[0], e[0] + " (" + fmt(e[1], 1) + " HSP)"]; }); }
  function estadoPref() { try { return (raiz.PROGRESO && raiz.PROGRESO.pref("estado")) || "Jalisco"; } catch (e) { return "Jalisco"; } }
  var FECHA = "noviembre de 2026";
  var DEF = {};
  DEF.C1 = { campos: [["v", "Valor", "", "4500"], ["de", "De", "sel", "kWh", [["J", "julios (J)"], ["Wh", "Wh"], ["kWh", "kWh"], ["MWh", "MWh"], ["GWh", "GWh"], ["TWh", "TWh"], ["W", "W (potencia)"], ["kW", "kW (potencia)"], ["MW", "MW (potencia)"], ["GW", "GW (potencia)"]]], ["a", "A", "sel", "MWh", [["J", "julios (J)"], ["Wh", "Wh"], ["kWh", "kWh"], ["MWh", "MWh"], ["GWh", "GWh"], ["TWh", "TWh"], ["W", "W (potencia)"], ["kW", "kW (potencia)"], ["MW", "MW (potencia)"], ["GW", "GW (potencia)"]]]],
    nota: "La potencia (W) es la rapidez; la energía (Wh) es la cantidad. Un kWp es la potencia de un panel en condiciones de prueba: se convierte como un kW.",
    fn: function (v) { var r = F.convertir(v.v, v.de, v.a); return { salida: fmt(v.v) + " " + v.de + " = " + fmt(r) + " " + v.a, pasos: ["Factor: 1 " + v.de + " = " + fmt(F.convertir(1, v.de, v.a)) + " " + v.a, fmt(v.v) + " × " + fmt(F.convertir(1, v.de, v.a)) + " = " + fmt(r) + " " + v.a], interp: ENERGIA[v.de] !== undefined ? "Una casa mexicana típica consume entre 250 y 600 kWh al bimestre." : "Un panel residencial actual tiene entre 400 y 600 W; una casa suele necesitar de 2 a 6 kW." }; } };
  DEF.C3 = { campos: [["kwh", "Consumo del bimestre", "kWh", "500"], ["b1", "Básico: kWh del escalón", "kWh", "150"], ["p1", "Precio básico por kWh", "$", "1,10"], ["b2", "Intermedio: kWh del escalón", "kWh", "130"], ["p2", "Precio intermedio por kWh", "$", "1,34"], ["p3", "Precio excedente por kWh", "$", "3,92"], ["iva", "IVA", "%", "16"]],
    nota: "Precios ORIENTATIVOS de la tarifa 1 para aprender (revisión: " + FECHA + "). Las tarifas cambian cada mes y dependen de tu región y temporada: copia los precios de tu propio recibo o de la página de tarifas de CFE.",
    fn: function (v) { var r = F.recibo(v.kwh, [{ hasta: v.b1, precio: v.p1 }, { hasta: v.b1 + v.b2, precio: v.p2 }, { hasta: null, precio: v.p3 }], v.iva / 100);
      var nombres = ["Básico", "Intermedio", "Excedente"];
      return { salida: "Total aproximado: " + $m(r.total) + " (energía " + $m(r.subtotal) + " + IVA " + $m(r.iva) + ")", pasos: r.filas.map(function (f, i) { return nombres[i] + ": " + fmt(f.kwh) + " kWh × " + $m(f.precio) + " = " + $m(f.importe); }).concat(["Subtotal = " + $m(r.subtotal), "IVA " + fmt(v.iva) + " % = " + $m(r.iva), "Promedio mensual = " + fmt(r.promedioMes) + " kWh"]),
        interp: (r.promedioMes > 250 ? "⚠ Tu promedio mensual supera 250 kWh: en la tarifa 1, si el promedio de los últimos 12 meses rebasa ese límite pasarías a la tarifa DAC, mucho más cara (el límite cambia según tu tarifa regional: verifica en CFE). " : "") + "Los kWh del escalón excedente son los más caros: son los primeros que conviene cubrir con paneles." }; } };
  DEF.C4 = { campos: [["kwh", "Consumo anual", "kWh", "3000"], ["f", "Factor de emisión (kg de CO₂ por kWh)", "", "0,44"]],
    nota: "Factor de emisión del sistema eléctrico mexicano: valor orientativo cercano a 0,44 kg CO₂/kWh. Se publica cada año (SEMARNAT y la autoridad de energía): verifica el más reciente.",
    fn: function (v) { var r = F.huella(v.kwh, v.f); return { salida: fmt(r.t, 2) + " toneladas de CO₂ al año", pasos: ["CO₂ = kWh × factor = " + fmt(v.kwh) + " × " + fmt(v.f) + " = " + fmt(v.kwh * v.f) + " kg", "= " + fmt(r.t, 2) + " t", "Equivale a lo que absorben unos " + fmt(r.arboles, 0) + " árboles adultos en un año (≈ 22 kg cada uno)."], interp: "Si cubres tu consumo con paneles solares, evitas casi toda esta emisión durante los 25 a 30 años de vida del sistema." }; } };
  DEF.C5 = { campos: [["estado", "Estado", "sel", "", null], ["pr", "Rendimiento del sistema (PR)", "%", "80"]],
    nota: "Horas solares pico orientativas (promedio anual). Revisión: " + FECHA + ". Para tu ubicación exacta usa un atlas solar.",
    fn: function (v) { var h = F.hsp(v.estado); req(!isNaN(h), "Elige un estado."); var e = F.produccionKwp(h, v.pr / 100); return { salida: v.estado + ": " + fmt(h, 1) + " HSP · cada kWp produce ≈ " + fmt(e, 0) + " kWh al año (" + fmt(e / 6, 0) + " kWh al bimestre)", pasos: ["kWh/año por kWp = HSP × 365 × PR", "= " + fmt(h, 1) + " × 365 × " + fmt(v.pr / 100) + " = " + fmt(e, 0) + " kWh"], interp: h >= 5.8 ? "Recurso solar excelente, de los mejores del mundo." : h >= 5.2 ? "Muy buen recurso solar." : "Buen recurso solar, aunque más nublado o húmedo: el sistema necesita algo más de potencia." }; } };
  DEF.C6 = { campos: [["kwh", "Consumo promedio por bimestre", "kWh", "600"], ["estado", "Estado", "sel", "", null], ["pr", "Rendimiento del sistema (PR)", "%", "80"], ["cob", "Porcentaje del consumo a cubrir", "%", "100"], ["wp", "Potencia de cada panel", "W", "550"], ["ap", "Área de cada panel", "m²", "2,6"]],
    nota: "Usa el promedio de tus 6 últimos bimestres. Es un cálculo orientativo para aprender: el instalador debe confirmar sombras, orientación y estructura.",
    fn: function (v) { var h = F.hsp(v.estado); var r = F.dimensionar(v.kwh, h, v.pr / 100, v.wp, v.ap, v.cob / 100);
      return { salida: fmt(r.kwp, 2) + " kWp → " + r.n + " paneles de " + fmt(v.wp) + " W (" + fmt(r.kwpReal, 2) + " kWp) · ≈ " + fmt(r.areaTotal, 1) + " m² de techo", pasos: ["Consumo anual = " + fmt(v.kwh) + " × 6 = " + fmt(r.anio) + " kWh", "A cubrir (" + fmt(v.cob) + " %) = " + fmt(r.objetivo) + " kWh", "kWp = kWh ÷ (HSP × 365 × PR) = " + fmt(r.objetivo) + " ÷ (" + fmt(h, 1) + " × 365 × " + fmt(v.pr / 100) + ") = " + fmt(r.kwp, 2) + " kWp", "Paneles = " + fmt(r.kwp * 1000, 0) + " W ÷ " + fmt(v.wp) + " W = " + fmt(r.kwp * 1000 / v.wp, 2) + " → " + r.n, "Producción estimada = " + fmt(r.produccion, 0) + " kWh/año (" + fmt(r.produccion / 6, 0) + " por bimestre)", "Área = " + r.n + " × " + fmt(v.ap) + " m² × 1,15 (pasillos) = " + fmt(r.areaTotal, 1) + " m²"],
        interp: "Muchos instaladores dimensionan para dejar el recibo en el escalón básico o justo debajo del límite de DAC; cubrir el 100 % no siempre es lo más rentable." }; } };
  DEF.C7 = { campos: [["L", "Largo útil del techo", "m", "10"], ["A", "Ancho útil del techo", "m", "6"], ["ap", "Aprovechamiento (descuenta tinacos, bordes y sombras)", "%", "70"], ["pl", "Largo del panel", "m", "2,28"], ["pa", "Ancho del panel", "m", "1,13"], ["wp", "Potencia del panel", "W", "550"]],
    fn: function (v) { var r = F.techo(v.L, v.A, v.ap / 100, v.pl, v.pa, v.wp); return { salida: "Caben unos " + r.n + " paneles → " + fmt(r.kwp, 2) + " kWp", pasos: ["Área útil = " + fmt(v.L) + " × " + fmt(v.A) + " × " + fmt(v.ap / 100) + " = " + fmt(r.util, 1) + " m²", "Área de un panel = " + fmt(v.pl) + " × " + fmt(v.pa) + " = " + fmt(v.pl * v.pa, 2) + " m²", "Paneles (limitado también por la rejilla del techo) = " + r.n, "Potencia = " + r.n + " × " + fmt(v.wp) + " W = " + fmt(r.kwp, 2) + " kWp"], interp: "Deja pasillos para limpieza y distancia a los bordes; en techos inclinados hacia el norte o con sombra el aprovechamiento baja mucho." }; } };
  DEF.C8 = { campos: [["voc", "Voc del panel (ficha técnica)", "V", "49,5"], ["vmp", "Vmp del panel", "V", "41,8"], ["b", "Coeficiente de temperatura de Voc (%/°C, negativo)", "", "-0,27"], ["tmin", "Temperatura mínima del lugar", "°C", "0"], ["tmax", "Temperatura máxima de la celda", "°C", "70"], ["n", "Paneles en serie", "", "10"], ["vmax", "Voltaje máximo del inversor", "V", "600"], ["mmin", "Rango MPPT mínimo", "V", "150"], ["mmax", "Rango MPPT máximo", "V", "550"]],
    nota: "Uso EDUCATIVO: muestra por qué el frío sube el voltaje. El diseño real lo hace y lo firma un instalador certificado con el manual del inversor y la norma vigente.",
    fn: function (v) { var r = F.cadena(v.voc, v.vmp, v.b, v.tmin, v.tmax, v.n, v.vmax, v.mmin, v.mmax);
      return { salida: "Voc en frío: " + fmt(r.vocFrio, 0) + " V " + (r.okVoc ? "✓" : "✗ supera el máximo") + " · Vmp en calor: " + fmt(r.vmpCalor, 0) + " V " + (r.okMin ? "✓" : "✗ bajo el MPPT"), pasos: ["Voc frío = Voc × [1 + β × (Tmín − 25)] × n = " + fmt(v.voc) + " × [1 + " + fmt(v.b / 100, 4) + " × (" + fmt(v.tmin) + " − 25)] × " + fmt(v.n) + " = " + fmt(r.vocFrio, 1) + " V", "Vmp calor = " + fmt(r.vmpCalor, 1) + " V · Vmp frío = " + fmt(r.vmpFrio, 1) + " V", "Máximo de paneles en serie por voltaje: " + r.maxSerie + " · mínimo para entrar al MPPT en calor: " + r.minSerie],
        interp: r.okVoc && r.okMin && r.okMax ? "La cadena queda dentro de los límites en este cálculo simplificado." : "⚠ La cadena NO cumple los límites: cambia el número de paneles en serie." }; } };
  DEF.C9 = { campos: [["inv", "Inversión total (con IVA)", "$", "95000"], ["ah", "Ahorro en el recibo del primer año", "$", "24000"], ["inf", "Aumento anual de la tarifa", "%", "5"], ["deg", "Degradación anual de los paneles", "%", "0,5"], ["tasa", "Tasa de descuento (lo que te daría otra inversión)", "%", "8"], ["n", "Años de análisis", "", "25"], ["mant", "Mantenimiento por año", "$", "800"]],
    nota: "Valores de ejemplo (revisión: " + FECHA + "). Usa tus propias cotizaciones y tu recibo. El aumento futuro de la tarifa es una suposición.",
    fn: function (v) { var r = F.retorno(v.inv, v.ah, v.inf / 100, v.deg / 100, v.tasa / 100, v.n, v.mant);
      return { salida: "Recuperación: " + (isNaN(r.payback) ? "no se recupera en " + v.n + " años" : fmt(r.payback, 1) + " años") + " · VPN: " + $m(r.vpn) + " · TIR: " + (isNaN(r.tir) ? "—" : fmt(r.tir * 100, 1) + " %"), pasos: ["Flujo del año t = ahorro × (1 + inflación)^(t−1) × (1 − degradación)^(t−1) − mantenimiento", "Año 1: " + $m(r.tabla[0].flujo) + " · Año 10: " + (r.tabla[9] ? $m(r.tabla[9].flujo) : "—"), "Ahorro acumulado en " + v.n + " años: " + $m(r.ahorroTotal), "VPN = Σ flujo ÷ (1 + tasa)^t = " + $m(r.vpn), "TIR = tasa que hace VPN = 0"],
        interp: r.vpn > 0 ? "VPN positivo: con estos supuestos, instalar es mejor que invertir el dinero a la tasa de descuento." : "VPN negativo: con estos supuestos no conviene; revisa el tamaño del sistema o la cotización." }; } };
  DEF.C10 = { campos: [["kwh", "Energía de las cargas críticas al día", "kWh", "3"], ["d", "Días de autonomía", "", "1"], ["dod", "Profundidad de descarga permitida", "%", "90"], ["ef", "Eficiencia (batería + inversor)", "%", "90"], ["v", "Voltaje del banco", "V", "48"], ["carga", "Potencia de las cargas encendidas en un apagón", "W", "500"]],
    nota: "Litio LFP: profundidad de descarga típica 80–90 %. Plomo-ácido: 50 %. Respeta siempre la ficha del fabricante.",
    fn: function (v) { var r = F.baterias(v.kwh, v.d, v.dod / 100, v.ef / 100, v.v), h = F.autonomia(r.nominal, v.dod / 100, v.ef / 100, v.carga);
      return { salida: "Banco de " + fmt(r.nominal, 2) + " kWh nominales (" + fmt(r.ah, 0) + " Ah a " + fmt(v.v) + " V) · autonomía con " + fmt(v.carga) + " W: " + fmt(h, 1) + " h", pasos: ["Energía útil = " + fmt(v.kwh) + " × " + fmt(v.d) + " = " + fmt(r.util, 2) + " kWh", "Nominal = útil ÷ (DoD × eficiencia) = " + fmt(r.util, 2) + " ÷ (" + fmt(v.dod / 100) + " × " + fmt(v.ef / 100) + ") = " + fmt(r.nominal, 2) + " kWh", "Ah = kWh × 1000 ÷ V = " + fmt(r.ah, 0) + " Ah", "Horas = kWh × DoD × ef × 1000 ÷ W = " + fmt(h, 1) + " h"], interp: "Para respaldo de apagones conviene proteger solo lo esencial: refrigerador, focos, módem y bomba de agua." }; } };
  DEF.C11 = { campos: [["p", "Personas en la casa", "", "4"], ["l", "Litros de agua caliente por persona al día", "L", "50"], ["tf", "Temperatura del agua fría", "°C", "18"], ["tc", "Temperatura deseada", "°C", "45"], ["cob", "Cobertura solar anual", "%", "75"], ["ef", "Eficiencia del calentador de gas actual", "%", "70"], ["pg", "Precio del gas LP por kg", "$", "20"]],
    nota: "Precio del gas orientativo (revisión: " + FECHA + "). Revisa el precio máximo vigente en tu región.",
    fn: function (v) { var r = F.calentador(v.p, v.l, v.tf, v.tc, v.cob / 100, v.ef / 100, v.pg);
      return { salida: "Calentador de unos " + r.tanque + " L · ahorro ≈ " + fmt(r.kgAhorro, 0) + " kg de gas al año (" + $m(r.ahorro) + ")", pasos: ["Litros al día = " + fmt(v.p) + " × " + fmt(v.l) + " = " + fmt(r.litrosDia) + " L", "Energía = L × ΔT × 1,163 Wh = " + fmt(r.litrosDia) + " × " + fmt(v.tc - v.tf) + " × 1,163 ÷ 1000 = " + fmt(r.kwhDia, 2) + " kWh/día", "Gas al año = kWh × 365 ÷ (13,8 kWh/kg × eficiencia) = " + fmt(r.kgAnio, 0) + " kg", "Ahorro = " + fmt(r.kgAnio, 0) + " × " + fmt(v.cob / 100) + " × " + $m(v.pg) + " = " + $m(r.ahorro)], interp: "Un calentador solar suele recuperarse en 2 a 4 años y dura más de 15. Conserva el calentador de gas como respaldo." }; } };
  DEF.C12 = { campos: [["d", "Diámetro del rotor", "m", "120"], ["v", "Velocidad del viento", "m/s", "9"], ["rho", "Densidad del aire", "kg/m³", "1,225"], ["cp", "Coeficiente de potencia real (Cp)", "%", "45"]],
    fn: function (v) { var r = F.eolica(v.d, v.v, v.rho, v.cp / 100); return { salida: "Potencia aprovechada ≈ " + fmtU(r.p, "W") + " (viento: " + fmtU(r.pViento, "W") + ", límite de Betz: " + fmtU(r.pBetz, "W") + ")", pasos: ["A = π × d² ÷ 4 = " + fmt(r.area, 0) + " m²", "P viento = ½ × ρ × A × v³ = 0,5 × " + fmt(v.rho) + " × " + fmt(r.area, 0) + " × " + fmt(v.v) + "³ = " + fmtU(r.pViento, "W"), "Límite de Betz (59,3 %) = " + fmtU(r.pBetz, "W"), "Con Cp = " + fmt(v.cp) + " %: " + fmtU(r.p, "W")], interp: "Si el viento sube de 6 a 12 m/s (el doble), la potencia se multiplica por 8. Un aerogenerador real se limita a su potencia nominal." }; } };
  DEF.C13 = { campos: [["Q", "Caudal", "m³/s", "50"], ["H", "Altura del salto", "m", "100"], ["eta", "Eficiencia total", "%", "88"], ["fp", "Factor de planta", "%", "40"]],
    fn: function (v) { var r = F.hidro(v.Q, v.H, v.eta / 100, v.fp / 100); return { salida: "Potencia ≈ " + fmtU(r.P, "W") + " · energía ≈ " + fmt(r.anual / 1e6, 1) + " GWh al año", pasos: ["P = ρ × g × Q × H × η = 1000 × 9,81 × " + fmt(v.Q) + " × " + fmt(v.H) + " × " + fmt(v.eta / 100) + " = " + fmtU(r.P, "W"), "Energía anual = P × 8 760 h × factor de planta = " + fmt(r.anual, 0) + " kWh"], interp: "Duplicar la altura o el caudal duplica la potencia. Por eso las presas altas y los ríos caudalosos son los mejores sitios." }; } };
  DEF.C14 = { campos: [["kwp", "Tamaño del sistema", "kWp", "30"], ["estado", "Estado", "sel", "", null], ["pr", "Rendimiento (PR)", "%", "80"], ["cm", "Consumo mensual del negocio", "kWh", "4000"], ["pe", "Precio promedio de la energía", "$", "2,60"], ["dem", "Demanda máxima facturada", "kW", "40"], ["red", "Reducción de demanda esperada", "%", "10"], ["pd", "Precio de la demanda por kW al mes", "$", "350"], ["costo", "Costo del sistema (sin IVA)", "$", "520000"], ["isr", "Tasa de ISR del negocio", "%", "30"], ["ded", "¿Aplica deducción inmediata?", "sel", "si", [["si", "Sí (orientativo, consulta a tu contador)"], ["no", "No"]]]],
    nota: "Orientativo (revisión: " + FECHA + "). La deducción del art. 34 de la LISR tiene requisitos (por ejemplo, operar el equipo al menos 5 años): confirma con tu contador. La reducción de demanda es incierta porque depende de la hora del pico.",
    fn: function (v) { var h = F.hsp(v.estado); var r = F.negocio(v.kwp, h, v.pr / 100, v.cm, v.pe, v.dem, v.red / 100, v.pd, v.costo, v.isr / 100, v.ded === "si");
      return { salida: "Ahorro anual ≈ " + $m(r.ahorro) + " · recuperación ≈ " + fmt(r.payback, 1) + " años", pasos: ["Producción = " + fmt(v.kwp) + " × " + fmt(h, 1) + " × 365 × " + fmt(v.pr / 100) + " = " + fmt(r.prod, 0) + " kWh/año (" + fmt(r.cobertura * 100, 0) + " % del consumo)", "Ahorro en energía = " + $m(r.ahorroEnergia), "Ahorro en demanda = " + fmt(v.dem) + " × " + fmt(v.red / 100) + " × " + $m(v.pd) + " × 12 = " + $m(r.ahorroDemanda), "Beneficio fiscal estimado = " + $m(r.fiscal), "Recuperación = (costo − beneficio fiscal) ÷ ahorro = " + $m(r.neto) + " ÷ " + $m(r.ahorro) + " = " + fmt(r.payback, 1) + " años"], interp: r.payback < 5 ? "Recuperación rápida: típico en negocios con tarifas altas y consumo de día." : "Recuperación media o larga: revisa el tamaño, el horario de consumo o la cotización." }; } };
  DEF.C15 = { campos: [["tec", "Tecnología de referencia", "sel", "solar", [["solar", "Solar a gran escala"], ["eolica", "Eólica en tierra"], ["geo", "Geotérmica"], ["gas", "Ciclo combinado (sin combustible)"], ["propio", "Mis valores"]]], ["capex", "Costo de inversión por kW", "$", "16000"], ["opex", "Operación y mantenimiento por kW al año", "$", "300"], ["fp", "Factor de planta", "%", "25"], ["vida", "Vida útil", "años", "30"], ["tasa", "Tasa de descuento", "%", "8"]],
    nota: "Valores de referencia redondeados para aprender (revisión: " + FECHA + "); al elegir una tecnología se rellenan solo si dejas los campos en sus valores iniciales. Para cifras actuales consulta IRENA o Lazard.",
    fn: function (v) { var r = F.lcoe(v.capex, v.opex, v.fp / 100, v.vida, v.tasa / 100);
      return { salida: "LCOE ≈ " + $m(r.lcoe) + " por kWh", pasos: ["Factor de recuperación de capital (CRF) = r(1+r)^n ÷ [(1+r)^n − 1] = " + fmt(r.crf, 4), "kWh por kW al año = 8 760 × " + fmt(v.fp / 100) + " = " + fmt(r.kwhAnio, 0), "LCOE = (inversión × CRF + O&M) ÷ kWh = (" + fmt(v.capex) + " × " + fmt(r.crf, 4) + " + " + fmt(v.opex) + ") ÷ " + fmt(r.kwhAnio, 0) + " = " + $m(r.lcoe)], interp: "El LCOE no incluye el costo del respaldo ni de la red; sirve para comparar tecnologías de forma aproximada." + (v.tec === "gas" ? " Al ciclo combinado hay que sumarle el combustible (gas natural), que suele ser su mayor costo." : "") }; } };
  var REF15 = { solar: [16000, 300, 25, 30], eolica: [24000, 700, 38, 25], geo: [70000, 2000, 80, 30], gas: [17000, 500, 60, 30] };

  // C2: lista de aparatos
  var APARATOS = [["Refrigerador (moderno)", 150, 10, 60], ["Focos LED (6 de 9 W)", 54, 6, 60], ["Televisión", 100, 5, 60], ["Lavadora", 500, 1, 16], ["Aire acondicionado 1 ton (velocidad variable)", 900, 8, 60], ["Bomba de agua ½ HP", 375, 1, 60], ["Computadora portátil", 60, 6, 60], ["Plancha", 1200, 0.5, 16], ["Microondas", 1100, 0.3, 60], ["Ventilador", 60, 8, 60], ["Módem e internet", 12, 24, 60], ["Horno eléctrico", 1500, 0.5, 16]];

  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (html !== undefined) e.innerHTML = html; return e; }
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var NO_NUM = ["sel", "texto"];

  function renderGenerico(cont, id) {
    var d = DEF[id], f = el("form", { "class": "panel calc", novalidate: "" });
    f.innerHTML = (d.nota ? '<p class="sim-nota">' + escH(d.nota) + "</p>" : "") + '<div class="campos"></div><div class="botones"><button class="btn" type="submit">Calcular</button><button class="btn sec" type="reset">Limpiar</button></div><div class="salida" aria-live="polite"></div><div class="salida-pasos" hidden></div><p class="interp sim-nota"></p>';
    var cs = f.querySelector(".campos");
    d.campos.forEach(function (c) {
      var idc = "c-" + id + "-" + c[0], w = el("div", { "class": "campo" }), lab = escH(c[1]) + (c[2] && NO_NUM.indexOf(c[2]) < 0 ? ' <span class="unidad">(' + escH(c[2]) + ")</span>" : ""), ctrl;
      if (c[2] === "sel") {
        var ops = c[4] || estados(), val = c[4] ? c[3] : estadoPref();
        ctrl = '<select id="' + idc + '" name="' + c[0] + '">' + ops.map(function (o) { return '<option value="' + escH(o[0]) + '"' + (o[0] === val ? " selected" : "") + ">" + escH(o[1]) + "</option>"; }).join("") + "</select>";
      } else ctrl = '<input id="' + idc + '" name="' + c[0] + '" type="text" inputmode="' + (c[2] === "texto" ? "text" : "decimal") + '" value="' + escH(c[3]) + '">';
      w.innerHTML = '<label for="' + idc + '">' + lab + "</label>" + ctrl; cs.appendChild(w);
    });
    if (id === "C15") f.elements.tec.addEventListener("change", function () { var r = REF15[f.elements.tec.value]; if (!r) return; ["capex", "opex", "fp", "vida"].forEach(function (k, i) { f.elements[k].value = fmt(r[i]); }); calcular(); });
    function calcular(ev) {
      if (ev) ev.preventDefault();
      var v = {}, sal = f.querySelector(".salida"), pas = f.querySelector(".salida-pasos"), it = f.querySelector(".interp");
      try {
        d.campos.forEach(function (c) { var x = f.elements[c[0]].value; if (NO_NUM.indexOf(c[2]) >= 0) { v[c[0]] = x; return; } v[c[0]] = x.trim() === "" ? NaN : parse(x, c[2]); if (x.trim() !== "" && isNaN(v[c[0]])) throw new Error("No entiendo el valor «" + x + "» en «" + c[1] + "»."); if (x.trim() === "") throw new Error("Falta el valor de «" + c[1] + "»."); });
        var r = d.fn(v);
        sal.className = "salida"; sal.textContent = r.salida; pas.hidden = false; pas.textContent = "Pasos:\n" + r.pasos.join("\n"); it.textContent = r.interp || "";
      } catch (e) { sal.className = "salida error-campo"; sal.textContent = e.message; pas.hidden = true; it.textContent = ""; }
    }
    f.addEventListener("submit", calcular);
    f.addEventListener("reset", function () { setTimeout(function () { f.querySelector(".salida").textContent = ""; f.querySelector(".salida-pasos").hidden = true; f.querySelector(".interp").textContent = ""; }, 0); });
    cont.appendChild(f); calcular();
  }

  function renderC2(cont) {
    var f = el("div", { "class": "panel calc" }), filas = APARATOS.slice(0, 6).map(function (a) { return { n: a[0], w: a[1], h: a[2], d: a[3] }; });
    f.innerHTML = '<p class="sim-nota">Escribe la potencia (W, en la etiqueta del aparato), las horas de uso al día y cuántos días lo usas en el bimestre (60 = diario). Precio por kWh editable: copia el promedio de tu recibo (total ÷ kWh).</p><div class="lista-aparatos"></div><div class="botones"><select class="sel-tipico" aria-label="Aparato típico">' + APARATOS.map(function (a, k) { return '<option value="' + k + '">' + escH(a[0]) + " (" + a[1] + " W)</option>"; }).join("") + '</select><button class="btn sec" type="button" data-a="agregar">Agregar aparato</button></div><div class="campos"><div class="campo"><label for="c2-precio">Precio promedio por kWh <span class="unidad">($)</span></label><input id="c2-precio" type="text" inputmode="decimal" value="1,60"></div></div><div class="botones"><button class="btn" type="button" data-a="calc">Calcular</button></div><div class="salida" aria-live="polite"></div><div class="salida-pasos" hidden></div><p class="interp sim-nota"></p>';
    var lista = f.querySelector(".lista-aparatos");
    function pintar() {
      lista.innerHTML = filas.map(function (a, k) { return '<div class="fila-aparato" data-k="' + k + '"><div><label for="a-n-' + k + '">Aparato</label><input id="a-n-' + k + '" data-c="n" value="' + escH(a.n) + '"></div><div><label for="a-w-' + k + '">W</label><input id="a-w-' + k + '" data-c="w" inputmode="decimal" value="' + fmt(a.w) + '"></div><div><label for="a-h-' + k + '">Horas al día</label><input id="a-h-' + k + '" data-c="h" inputmode="decimal" value="' + fmt(a.h) + '"></div><div><label for="a-d-' + k + '">Días por bimestre</label><input id="a-d-' + k + '" data-c="d" inputmode="decimal" value="' + fmt(a.d) + '"></div><div></div><button class="btn sec" type="button" data-a="quitar" aria-label="Quitar ' + escH(a.n) + '">✕</button></div>'; }).join("");
    }
    function leer() { lista.querySelectorAll(".fila-aparato").forEach(function (r) { var k = +r.getAttribute("data-k"); r.querySelectorAll("input").forEach(function (i) { var c = i.getAttribute("data-c"); filas[k][c] = c === "n" ? i.value : parse(i.value); }); }); }
    function calc() {
      leer(); var sal = f.querySelector(".salida"), pas = f.querySelector(".salida-pasos"), it = f.querySelector(".interp");
      try {
        var p = parse(f.querySelector("#c2-precio").value); req(p >= 0, "Escribe el precio por kWh.");
        var tot = 0, lin = filas.map(function (a) { req(!isNaN(a.w) && !isNaN(a.h) && !isNaN(a.d), "Revisa los números de «" + a.n + "»."); var k = F.consumo(a.w, a.h, a.d); tot += k; return a.n + ": " + fmt(a.w) + " W × " + fmt(a.h) + " h × " + fmt(a.d) + " días ÷ 1000 = " + fmt(k, 1) + " kWh"; });
        var mayor = filas.slice().sort(function (a, b) { return F.consumo(b.w, b.h, b.d) - F.consumo(a.w, a.h, a.d); })[0];
        sal.className = "salida"; sal.textContent = "Total: " + fmt(tot, 1) + " kWh al bimestre · ≈ $ " + fmt(tot * p, 2);
        pas.hidden = false; pas.textContent = "Pasos:\n" + lin.join("\n") + "\nCosto ≈ " + fmt(tot, 1) + " kWh × $ " + fmt(p) + " = $ " + fmt(tot * p, 2);
        it.textContent = (mayor ? "El aparato que más consume es «" + mayor.n + "». " : "") + "Compara el total con tu recibo: si es mucho menor, olvidaste algún aparato o hay una fuga.";
      } catch (e) { sal.className = "salida error-campo"; sal.textContent = e.message; pas.hidden = true; it.textContent = ""; }
    }
    f.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var a = b.getAttribute("data-a");
      if (a === "agregar") { leer(); var t = APARATOS[+f.querySelector(".sel-tipico").value]; filas.push({ n: t[0], w: t[1], h: t[2], d: t[3] }); pintar(); calc(); }
      if (a === "quitar") { leer(); filas.splice(+b.closest(".fila-aparato").getAttribute("data-k"), 1); pintar(); calc(); }
      if (a === "calc") calc();
    });
    pintar(); cont.appendChild(f); calc();
  }
  function render(cont, id) { if (id === "C2") renderC2(cont); else if (DEF[id]) renderGenerico(cont, id); else cont.innerHTML = "<p>Calculadora no encontrada.</p>"; }

  var API = { F: F, NUM: NUM, DEF: DEF, render: render, APARATOS: APARATOS };
  raiz.NUM = NUM; raiz.CALC = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
