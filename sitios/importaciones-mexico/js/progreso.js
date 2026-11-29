// Progreso guardado en localStorage (clave con versión). Si el navegador lo bloquea, se usa memoria.
(function () {
  "use strict";
  var CLAVE = "importaciones-mx-progreso-v1", VERSION = 1, memoria = null;
  function vacio() {
    return { version: VERSION, lecciones: {}, quizzes: {}, ultima: null, ruta: "completa", nombre: "", proyecto: {}, rubrica: {},
      escenarios: [], listas: {}, creado: new Date().toISOString() };
  }
  function migrar(d) {
    if (!d || typeof d !== "object") return vacio();
    var b = vacio(); Object.keys(b).forEach(function (k) { if (d[k] === undefined) d[k] = b[k]; });
    d.version = VERSION; return d;
  }
  function leer() {
    if (memoria) return memoria;
    try { var s = localStorage.getItem(CLAVE); memoria = migrar(s ? JSON.parse(s) : null); }
    catch (e) { memoria = vacio(); }
    return memoria;
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch (e) { /* modo en memoria */ }
    if (window.alCambiarProgreso) window.alCambiarProgreso();
  }
  function ahora() { return new Date().toISOString(); }
  var P = {
    CLAVE: CLAVE,
    datos: leer,
    disponible: function () { try { localStorage.setItem(CLAVE + "-p", "1"); localStorage.removeItem(CLAVE + "-p"); return true; } catch (e) { return false; } },
    set: function (k, v) { leer()[k] = v; guardar(); },
    get: function (k) { return leer()[k]; },
    verLeccion: function (id) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (!l.vista) l.vista = ahora(); d.ultima = id; guardar(); },
    marcar: function (id, v) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (v) l.completada = ahora(); else delete l.completada; guardar(); },
    completada: function (id) { var l = leer().lecciones[id]; return !!(l && l.completada); },
    registrarQuiz: function (id, pct) {
      var d = leer(); var q = d.quizzes[id] || (d.quizzes[id] = { mejor: 0, intentos: 0 });
      q.intentos++; q.ultima = pct; q.fecha = ahora(); if (pct > q.mejor) q.mejor = pct;
      // Un mini-quiz respondido completa la lección.
      if (id.indexOf("l-") === 0) { var lid = id.slice(2); var l = d.lecciones[lid] || (d.lecciones[lid] = {}); if (!l.completada) l.completada = ahora(); }
      guardar(); return q;
    },
    quiz: function (id) { return leer().quizzes[id] || null; },
    lista: function (id, v) { var d = leer(); if (v === undefined) return d.listas[id] || {}; d.listas[id] = v; guardar(); },
    avanceModulo: function (m) {
      var hechas = 0, minHechos = 0, minTot = 0;
      m.lecciones.forEach(function (l) { minTot += l.min; if (P.completada(l.id)) { hechas++; minHechos += l.min; } });
      var q = P.quiz("m-" + m.id);
      var aprobado = m.quizN === 0 ? hechas === m.lecciones.length : !!(q && q.mejor >= 70);
      if (m.diagnostico) aprobado = !!q || hechas === m.lecciones.length;
      return { tot: m.lecciones.length, hechas: hechas, pct: Math.round(hechas * 100 / m.lecciones.length), minHechos: minHechos, minTot: minTot, quiz: q, aprobado: aprobado };
    },
    avanceNivel: function (n) {
      var mods = window.CURSO.modulos.filter(function (m) { return m.nivel === n; });
      var tot = 0, hechas = 0, aprob = 0;
      mods.forEach(function (m) { var a = P.avanceModulo(m); tot += a.tot; hechas += a.hechas; if (a.aprobado) aprob++; });
      var ex = P.quiz(n === 6 ? "examen-final" : "examen-" + n), niv = window.CURSO.niveles[n];
      var exOk = !niv.examen || !!(ex && ex.mejor >= niv.examen.aprobar);
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, modulos: mods.length, aprobados: aprob, examen: ex, examenOk: exOk, completo: aprob === mods.length && exOk };
    },
    avanceTotal: function () {
      var L = window.CURSO.lecciones, h = 0, min = 0, tot = 0;
      L.forEach(function (l) { tot += l.min; if (P.completada(l.id)) { h++; min += l.min; } });
      return { hechas: h, tot: L.length, pct: Math.round(h * 100 / L.length), min: min, minTot: tot };
    },
    exportar: function () { return JSON.stringify(leer(), null, 1); },
    importar: function (txt) { var d = JSON.parse(txt); if (!d || typeof d !== "object" || !d.lecciones) throw new Error("Archivo no válido"); memoria = migrar(d); guardar(); },
    reiniciar: function () { memoria = vacio(); guardar(); }
  };
  window.PROGRESO = P;
})();
