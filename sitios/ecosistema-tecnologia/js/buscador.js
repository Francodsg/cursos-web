// Buscador en memoria: sin mayúsculas ni acentos, con sinónimos, inicio de palabra y tolerancia a 1 error.
(function (g) {
  "use strict";
  var VACIAS = new Set("a al algo como con cual cuando de del desde donde el ella en entre es esa ese eso esta este esto hay la las lo los mas me mi mucho muy no o para pero por porque que se sin sobre su sus tambien te tu un una uno unos unas y ya son ser fue era han ha qué cómo".split(" "));
  // Grupos de sinónimos: buscar una palabra encuentra también las otras.
  var SINONIMOS = [
    ["tarjeta", "grafica", "gpu", "video", "placa"],
    ["controlador", "controladores", "driver", "drivers"],
    ["oblea", "obleas", "wafer"],
    ["memoria", "vram", "gddr", "hbm"],
    ["fabrica", "fabricas", "fab", "fabs", "fundicion", "foundry"],
    ["chip", "chips", "semiconductor", "semiconductores", "circuito"],
    ["ia", "inteligencia", "artificial", "aprendizaje"],
    ["juego", "juegos", "videojuego", "videojuegos", "gaming", "gamer"],
    ["precio", "precios", "costo", "costos", "cuesta"],
    ["ingresos", "ventas", "facturacion"],
    ["nucleo", "nucleos", "core", "cores"],
    ["refrigeracion", "enfriamiento", "disipador", "ventilador"],
    ["fuente", "psu", "alimentacion"],
    ["minar", "mineria", "cripto", "criptomonedas", "bitcoin", "ethereum"],
    ["trazado", "rayos", "ray", "tracing"],
    ["litografia", "fotolitografia", "euv", "duv"],
    ["empresa", "empresas", "compania", "companias"],
    ["celular", "celulares", "movil", "moviles", "telefono"],
    ["portatil", "portatiles", "laptop"]
  ];
  var MAPA_SIN = {};
  SINONIMOS.forEach(function (gr) { gr.forEach(function (p) { MAPA_SIN[p] = gr; }); });

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n");
  }
  function tokens(s) {
    return (norm(s).match(/[a-z0-9]+/g) || []).filter(function (t) { return t.length > 1 && !VACIAS.has(t) || /^\d+$/.test(t); });
  }
  function dist1(a, b) { // ¿a y b difieren como máximo en una edición?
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

  var docs = [], vocab = {}, claves = [];
  function agregar(t, i, peso) {
    var v = vocab[t]; if (!v) { v = vocab[t] = {}; }
    v[i] = (v[i] || 0) + peso;
  }
  var B = {
    norm: norm, tokens: tokens, dist1: dist1,
    construir: function (lista) {
      docs = lista; vocab = {};
      lista.forEach(function (d, i) {
        tokens(d.titulo).forEach(function (t) { agregar(t, i, 12); });
        tokens(d.claves || "").forEach(function (t) { agregar(t, i, 5); });
        var vistos = {};
        tokens(d.texto || "").forEach(function (t) { vistos[t] = (vistos[t] || 0) + 1; });
        Object.keys(vistos).forEach(function (t) { agregar(t, i, Math.min(4, vistos[t])); });
      });
      claves = Object.keys(vocab);
    },
    total: function () { return docs.length; },
    buscar: function (q, filtro) {
      var qt = tokens(q);
      if (!qt.length) return [];
      var porToken = qt.map(function (t) {
        var variantes = MAPA_SIN[t] || [t];
        var marc = {};
        claves.forEach(function (k) {
          var f = 0;
          for (var x = 0; x < variantes.length; x++) {
            var v = variantes[x];
            if (k === v) { f = Math.max(f, v === t ? 1 : 0.7); }
            else if (v.length >= 2 && k.indexOf(v) === 0) { f = Math.max(f, v === t ? 0.75 : 0.5); }
            else if (v === t && t.length >= 4 && dist1(k, t)) { f = Math.max(f, 0.45); }
          }
          if (f) { var v2 = vocab[k]; for (var i in v2) marc[i] = Math.max(marc[i] || 0, v2[i] * f); }
        });
        return marc;
      });
      var puntos = {};
      Object.keys(porToken[0]).forEach(function (i) {
        var s = 0, ok = true;
        for (var k = 0; k < porToken.length; k++) { if (!porToken[k][i]) { ok = false; break; } s += porToken[k][i]; }
        if (ok) puntos[i] = s;
      });
      if (!Object.keys(puntos).length) { // si ninguna coincide con todas las palabras, se acepta cualquiera
        porToken.forEach(function (m) { for (var i in m) puntos[i] = (puntos[i] || 0) + m[i] * 0.5; });
      }
      var nq = norm(q).trim();
      return Object.keys(puntos).map(function (i) {
        var d = docs[i], s = puntos[i];
        if (norm(d.titulo).indexOf(nq) >= 0) s += 20;
        return { doc: d, puntos: s };
      }).filter(function (r) {
        if (!filtro) return true;
        if (filtro.tipo && r.doc.tipo !== filtro.tipo) return false;
        if (filtro.nivel && r.doc.nivel !== filtro.nivel) return false;
        return true;
      }).sort(function (a, b) { return b.puntos - a.puntos; });
    }
  };
  g.BUSCADOR = B;
})(typeof window !== "undefined" ? window : globalThis);
