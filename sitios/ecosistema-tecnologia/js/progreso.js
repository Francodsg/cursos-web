// Progreso guardado en el navegador (localStorage), con modo en memoria si el navegador no permite guardar.
(function (g) {
  "use strict";
  var CLAVE = "ecosistema-progreso-v1", VERSION = 1;
  var memoria = null, disponible = true;

  function vacio() {
    return { v: VERSION, lecciones: {}, quizzes: {}, examenes: {}, proyecto: null, nombre: "", ultima: null, creado: new Date().toISOString() };
  }
  function leer() {
    if (memoria) return memoria;
    var d = null;
    try { var t = g.localStorage.getItem(CLAVE); if (t) d = JSON.parse(t); }
    catch (e) { disponible = false; }
    if (!d || typeof d !== "object" || d.v !== VERSION) d = vacio();
    ["lecciones", "quizzes", "examenes"].forEach(function (k) { if (!d[k] || typeof d[k] !== "object") d[k] = {}; });
    memoria = d;
    return d;
  }
  function guardar() {
    try { g.localStorage.setItem(CLAVE, JSON.stringify(memoria)); disponible = true; }
    catch (e) { disponible = false; }
    if (g.document) g.document.dispatchEvent(new CustomEvent("progreso"));
  }

  var P = {
    CLAVE: CLAVE,
    disponible: function () { leer(); return disponible; },
    datos: function () { return leer(); },
    leccion: function (id) { return leer().lecciones[id] || null; },
    hecha: function (id) { var l = leer().lecciones[id]; return !!(l && l.hecha); },
    marcar: function (id, hecha) {
      var d = leer(); var l = d.lecciones[id] || {};
      l.hecha = hecha !== false; l.fecha = new Date().toISOString(); d.lecciones[id] = l; guardar();
    },
    miniQuiz: function (id, aciertos, total) {
      var d = leer(); var l = d.lecciones[id] || {};
      l.mini = Math.max(l.mini || 0, aciertos); l.total = total; l.hecha = true; l.fecha = new Date().toISOString();
      d.lecciones[id] = l; guardar();
    },
    visitar: function (id) { var d = leer(); d.ultima = id; guardar(); },
    quiz: function (modId, pct, aprobado) {
      var d = leer(); var q = d.quizzes[modId] || { intentos: 0, mejor: 0, aprobado: false };
      q.intentos++; q.mejor = Math.max(q.mejor, pct); q.aprobado = q.aprobado || aprobado; q.fecha = new Date().toISOString();
      d.quizzes[modId] = q; guardar();
    },
    examen: function (clave, pct, aprobado) {
      var d = leer(); var q = d.examenes[clave] || { intentos: 0, mejor: 0, aprobado: false };
      q.intentos++; q.mejor = Math.max(q.mejor, pct); q.aprobado = q.aprobado || aprobado; q.fecha = new Date().toISOString();
      d.examenes[clave] = q; guardar();
    },
    proyecto: function (p) { var d = leer(); d.proyecto = p; guardar(); },
    nombre: function (n) { var d = leer(); if (n != null) { d.nombre = String(n).slice(0, 80); guardar(); } return d.nombre; },
    exportar: function () { return JSON.stringify(leer(), null, 2); },
    importar: function (texto) {
      var d = JSON.parse(texto);
      if (!d || d.v !== VERSION || typeof d.lecciones !== "object") throw new Error("formato");
      memoria = d; ["lecciones", "quizzes", "examenes"].forEach(function (k) { if (!d[k]) d[k] = {}; }); guardar();
    },
    reiniciar: function () { memoria = vacio(); guardar(); }
  };
  g.PROGRESO = P;
})(window);
