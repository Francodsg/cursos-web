// Buscador: índice en memoria, sin acentos, palabras vacías, sinónimos, prefijos y tolerancia a 1 error.
(function () {
  var VACIAS = "a al algo como con cual de del el en es esta este fue ha la las le lo los mas me mi mis muy no o para pero por que se sin sobre su sus te tu un una unas uno unos y ya yo eso esa ese ser son hay cuando donde quien".split(" ");
  // Grupos de sinónimos: cualquier palabra del grupo busca también las demás.
  var SINONIMOS = [
    ["per", "p/u", "pu", "multiplo de utilidades", "precio utilidad", "price earnings"],
    ["etf", "etfs", "fondo cotizado", "trac", "tracs", "fondo indexado cotizado"],
    ["bid", "postura de compra", "precio de compra", "demanda"],
    ["ask", "postura de venta", "precio de venta", "oferta"],
    ["spread", "diferencial", "horquilla"],
    ["broker", "casa de bolsa", "intermediario", "corredor", "correduria", "app de inversion"],
    ["accion", "acciones", "titulo", "titulos", "renta variable", "papel"],
    ["bono", "bonos", "deuda", "renta fija", "obligacion"],
    ["cetes", "cete", "certificados de la tesoreria", "cetesdirecto"],
    ["dividendo", "dividendos", "reparto de utilidades"],
    ["plusvalia", "ganancia de capital", "ganancia"],
    ["minusvalia", "perdida", "perdida de capital"],
    ["isr", "impuesto", "impuestos", "sat", "fiscal"],
    ["comision", "comisiones", "costo", "costos"],
    ["vela", "velas", "velas japonesas", "candlestick"],
    ["soporte", "piso"], ["resistencia", "techo"],
    ["media movil", "promedio movil", "sma", "ema"],
    ["rsi", "indice de fuerza relativa"],
    ["macd", "convergencia divergencia"],
    ["stop", "stop loss", "orden de paro", "limitar perdidas"],
    ["orden limitada", "orden limite", "limit"],
    ["orden a mercado", "orden de mercado", "market"],
    ["volatilidad", "riesgo", "variacion", "desviacion estandar"],
    ["liquidez", "bursatilidad", "volumen"],
    ["diversificacion", "diversificar", "cartera", "portafolio"],
    ["rebalanceo", "rebalancear", "reequilibrar"],
    ["inflacion", "rendimiento real", "inpc", "udis", "udibonos"],
    ["bmv", "bolsa mexicana", "bolsa mexicana de valores"],
    ["biva", "bolsa institucional"],
    ["nyse", "bolsa de nueva york", "wall street"],
    ["nasdaq", "bolsa tecnologica"],
    ["cnbv", "comision nacional bancaria", "regulador"],
    ["condusef", "sipres", "buro de entidades financieras", "queja"],
    ["fraude", "estafa", "ponzi", "piramide", "gurú", "guru"],
    ["ipc", "s&p/bmv ipc", "indice de precios y cotizaciones", "indice"],
    ["opi", "oferta publica inicial", "ipo", "salir a bolsa"],
    ["fibra", "fibras", "bienes raices", "inmobiliario"],
    ["afore", "afores", "retiro", "siefore"],
    ["sic", "sistema internacional de cotizaciones", "acciones extranjeras"],
    ["roe", "rentabilidad", "retorno sobre capital"],
    ["ebitda", "flujo operativo", "uafida"],
    ["dcf", "flujos descontados", "valor presente"],
    ["foso", "ventaja competitiva", "moat"],
    ["sesgo", "sesgos", "psicologia", "emociones"],
    ["fomo", "miedo a quedarse fuera", "efecto manada"],
    ["dolar", "dolares", "tipo de cambio", "usd"],
    ["interes compuesto", "reinversion", "regla del 72"]
  ];
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ&/%\s.-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function palabras(s) { return norm(s).split(/[\s.\-]+/).filter(function (w) { return w && VACIAS.indexOf(w) < 0; }); }
  var mapaSin = {};
  SINONIMOS.forEach(function (g) { var n = g.map(norm); n.forEach(function (w) { mapaSin[w] = n; }); });

  function expandir(q) {
    var qn = norm(q), extra = [];
    Object.keys(mapaSin).forEach(function (k) {
      if (k.length > 2 && (qn === k || (" " + qn + " ").indexOf(" " + k + " ") >= 0)) extra = extra.concat(mapaSin[k]);
    });
    return { base: palabras(q), extra: extra };
  }
  function dist1(a, b) { // ¿distancia de edición ≤ 1?
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, e = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++e > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return e + (la - i) + (lb - j) <= 1;
  }

  var indice = [];
  function agregar(doc) { // doc: {url, titulo, tipo, texto, clave}
    doc._t = norm(doc.titulo); doc._k = norm(doc.clave || ""); doc._x = norm(doc.texto || "");
    doc._w = {}; palabras(doc.titulo + " " + (doc.clave || "")).forEach(function (w) { doc._w[w] = 1; });
    indice.push(doc);
  }
  function buscar(q, limite) {
    var e = expandir(q); if (!e.base.length && !e.extra.length) return [];
    var res = [];
    indice.forEach(function (d) {
      var s = 0, todas = true;
      e.base.forEach(function (w) {
        var p = 0;
        if (d._t.indexOf(w) >= 0) p += 10;
        if (d._k.indexOf(w) >= 0) p += 6;
        if (d._x.indexOf(w) >= 0) p += 2 + Math.min(3, d._x.split(w).length - 2);
        if (!p && w.length >= 4) { for (var k in d._w) { if (dist1(w, k) || (k.indexOf(w) === 0)) { p += 4; break; } } }
        if (!p) todas = false;
        s += p;
      });
      e.extra.forEach(function (w) { if (d._t.indexOf(w) >= 0) s += 6; else if (d._k.indexOf(w) >= 0) s += 4; else if (d._x.indexOf(" " + w) >= 0) s += 1; });
      if (!todas && e.base.length > 1) s *= 0.5;
      if (d._t === norm(q)) s += 20;
      if (s > 0) res.push({ d: d, s: s });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, limite || 60).map(function (r) { return r.d; });
  }
  function fragmento(texto, q) {
    var t = String(texto || ""), tn = norm(t), ws = palabras(q), pos = -1;
    for (var i = 0; i < ws.length && pos < 0; i++) pos = tn.indexOf(ws[i]);
    var ini = Math.max(0, pos - 60), frag = t.slice(ini, ini + 180);
    return (ini > 0 ? "…" : "") + frag + (ini + 180 < t.length ? "…" : "");
  }
  window.Buscador = { norm: norm, palabras: palabras, agregar: agregar, buscar: buscar, fragmento: fragmento, dist1: dist1, limpiar: function () { indice = []; }, tam: function () { return indice.length; }, SINONIMOS: SINONIMOS };
})();
