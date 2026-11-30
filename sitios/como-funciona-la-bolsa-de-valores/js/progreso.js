// Progreso guardado en localStorage (clave bolsa-progreso-v1). Si el almacenamiento falla, se usa memoria.
(function () {
  var CLAVE = "bolsa-progreso-v1";
  var VERSION = 1;
  var memoria = null, disponible = true;

  function vacio() {
    return { v: VERSION, lec: {}, quiz: {}, mini: {}, ex: {}, notas: {}, diario: [], plan: {}, cartera: null, perfil: null,
      proyecto: {}, aviso: false, ultima: null, dias: [], nombre: "", herr: {} };
  }
  function leer() {
    if (memoria) return memoria;
    var d = null;
    try {
      var t = window.localStorage.getItem(CLAVE);
      d = t ? JSON.parse(t) : null;
    } catch (e) { disponible = false; }
    memoria = normalizar(d);
    return memoria;
  }
  function normalizar(d) {
    var base = vacio();
    if (!d || typeof d !== "object") return base;
    for (var k in base) if (d[k] === undefined) d[k] = base[k];
    d.v = VERSION;
    return d;
  }
  function guardar() {
    try { window.localStorage.setItem(CLAVE, JSON.stringify(memoria)); disponible = true; }
    catch (e) { disponible = false; }
    if (window.Progreso && Progreso.alCambiar) Progreso.alCambiar();
  }
  function hoy() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function marcarDia() { var p = leer(), h = hoy(); if (p.dias.indexOf(h) < 0) { p.dias.push(h); if (p.dias.length > 400) p.dias.shift(); } }

  var P = {
    CLAVE: CLAVE,
    datos: leer,
    disponible: function () { leer(); return disponible; },
    lecCompleta: function (k) { return !!(leer().lec[k] && leer().lec[k].c); },
    completar: function (k, valor) {
      var p = leer(); p.lec[k] = p.lec[k] || {}; p.lec[k].c = valor === false ? 0 : 1; p.lec[k].t = Date.now(); marcarDia(); guardar();
    },
    visitar: function (k) { var p = leer(); p.ultima = k; marcarDia(); guardar(); },
    mini: function (k, pct) { var p = leer(); p.mini[k] = Math.max(p.mini[k] || 0, pct); guardar(); },
    quiz: function (id, pct) { var p = leer(); var q = p.quiz[id] || { mejor: 0, intentos: 0 }; q.mejor = Math.max(q.mejor, pct); q.intentos++; q.ultimo = pct; p.quiz[id] = q; marcarDia(); guardar(); },
    examen: function (id, pct) { var p = leer(); var q = p.ex[id] || { mejor: 0, intentos: 0 }; q.mejor = Math.max(q.mejor, pct); q.intentos++; q.ultimo = pct; p.ex[id] = q; marcarDia(); guardar(); },
    mejorQuiz: function (id) { var q = leer().quiz[id]; return q ? q.mejor : null; },
    mejorExamen: function (id) { var q = leer().ex[id]; return q ? q.mejor : null; },
    nota: function (k, txt) { var p = leer(); if (txt === undefined) return p.notas[k] || ""; p.notas[k] = txt; guardar(); },
    poner: function (campo, valor) { var p = leer(); p[campo] = valor; guardar(); },
    herr: function (k, v) { var p = leer(); if (v === undefined) return p.herr[k]; p.herr[k] = v; guardar(); },
    exportar: function () { return JSON.stringify(leer(), null, 2); },
    importar: function (texto) {
      var d = JSON.parse(texto);
      if (!d || typeof d !== "object" || !d.lec) throw new Error("El archivo no parece un progreso de este curso.");
      memoria = normalizar(d); guardar(); return true;
    },
    reiniciar: function () { memoria = vacio(); guardar(); },
    racha: function () {
      var p = leer(), n = 0, d = new Date();
      for (var i = 0; i < 400; i++) {
        var k = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
        if (p.dias.indexOf(k) >= 0) n++; else if (i > 0) break;
        d.setDate(d.getDate() - 1);
      }
      return n;
    }
  };
  window.Progreso = P;
})();
