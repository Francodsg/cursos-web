// Progreso guardado en localStorage con versión, modo en memoria si el navegador lo bloquea,
// exportar/importar, avance por módulo y nivel, días de estudio e insignias.
(function () {
  "use strict";
  var CLAVE = "ia-progreso-v1", VERSION = 1;
  var memoria = null;

  function vacio() {
    return { version: VERSION, lecciones: {}, quizzes: {}, labs: {}, calcs: {}, dias: {}, ultima: null,
      prefs: { ruta: "completa" }, preguntas: ["", "", ""], certNombre: "", proyecto: {}, notas: {}, creado: new Date().toISOString() };
  }
  function migrar(d) {
    if (!d || typeof d !== "object") return vacio();
    var base = vacio();
    Object.keys(base).forEach(function (k) { if (d[k] === undefined) d[k] = base[k]; });
    Object.keys(base.prefs).forEach(function (k) { if (d.prefs[k] === undefined) d.prefs[k] = base.prefs[k]; });
    d.version = VERSION;
    return d;
  }
  function leer() {
    if (memoria) return memoria;
    try { var s = localStorage.getItem(CLAVE); memoria = migrar(s ? JSON.parse(s) : null); }
    catch (e) { memoria = vacio(); }
    return memoria;
  }
  function hoy() { return new Date().toISOString().slice(0, 10); }
  function guardar() {
    var d = leer(); d.dias[hoy()] = 1;
    try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) { /* modo en memoria */ }
    if (window.alCambiarProgreso) window.alCambiarProgreso();
  }
  function ahora() { return new Date().toISOString(); }
  function mods() { return window.CURSO.modulos; }

  var P = {
    CLAVE: CLAVE,
    datos: leer,
    disponible: function () { try { localStorage.setItem("ia-prueba", "1"); localStorage.removeItem("ia-prueba"); return true; } catch (e) { return false; } },
    pref: function (k, v) { var d = leer(); if (v === undefined) return d.prefs[k]; d.prefs[k] = v; guardar(); },
    set: function (k, v) { var d = leer(); d[k] = v; guardar(); },
    get: function (k) { return leer()[k]; },
    verLeccion: function (id) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (!l.vista) l.vista = ahora(); d.ultima = id; guardar(); },
    marcar: function (id, valor) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (valor) l.completada = l.completada || ahora(); else delete l.completada; guardar(); },
    completada: function (id) { var l = leer().lecciones[id]; return !!(l && l.completada); },
    registrarQuiz: function (id, pct) {
      var d = leer(); var q = d.quizzes[id] || (d.quizzes[id] = { mejor: 0, intentos: 0 });
      q.intentos++; q.ultima = pct; q.fecha = ahora(); if (pct > q.mejor) q.mejor = pct;
      // Terminar el mini-quiz completa la lección.
      if (id.indexOf("l-") === 0) { var l = d.lecciones[id.slice(2)] || (d.lecciones[id.slice(2)] = {}); if (!l.completada) l.completada = ahora(); }
      guardar(); return q;
    },
    quiz: function (id) { return leer().quizzes[id] || null; },
    usarLab: function (id) { var d = leer(); if (!d.labs[id]) { d.labs[id] = ahora(); guardar(); } },
    usarCalc: function (id) { var d = leer(); if (!d.calcs[id]) { d.calcs[id] = ahora(); guardar(); } },
    nota: function (id, txt) { var d = leer(); if (txt === undefined) return d.notas[id] || ""; d.notas[id] = txt; guardar(); },
    avanceModulo: function (m) {
      var tot = m.lecciones.length, hechas = 0, min = 0, minTot = 0;
      m.lecciones.forEach(function (l) { minTot += l.min; if (P.completada(l.id)) { hechas++; min += l.min; } });
      var q = P.quiz("m-" + m.id);
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, min: min, minTot: minTot, quiz: q, aprobado: !!(q && q.mejor >= 70) };
    },
    avanceNivel: function (n) {
      var ms = mods().filter(function (m) { return m.nivel === n; });
      var tot = 0, hechas = 0, aprob = 0;
      ms.forEach(function (m) { var a = P.avanceModulo(m); tot += a.tot; hechas += a.hechas; if (a.aprobado) aprob++; });
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, modulos: ms.length, aprobados: aprob, completo: ms.length > 0 && aprob === ms.length };
    },
    avanceTotal: function () {
      var tot = 0, hechas = 0, min = 0;
      mods().forEach(function (m) { var a = P.avanceModulo(m); tot += a.tot; hechas += a.hechas; min += a.min; });
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, min: min };
    },
    diasEstudio: function () { return Object.keys(leer().dias).length; },
    insignias: function () {
      var d = leer(), t = P.avanceTotal(), r = {};
      if (t.hechas >= 1) r.primera = 1; if (t.hechas >= 10) r.diez = 1; if (t.hechas >= 50) r.cincuenta = 1; if (t.hechas >= 100) r.cien = 1;
      if (t.tot && t.hechas === t.tot) r.todas = 1;
      var nl = Object.keys(d.labs).length; if (nl >= 1) r.lab1 = 1; if (nl >= 10) r.lab10 = 1;
      if (Object.keys(d.calcs).length >= 5) r.calc = 1;
      if (P.diasEstudio() >= 7) r.racha = 1;
      for (var n = 1; n <= 6; n++) if (P.avanceNivel(n).completo) r["n" + n] = 1;
      var f = P.quiz("examen-final"); if (f && f.mejor >= 75) r.final = 1;
      if (d.proyecto && d.proyecto.terminado) r.proyecto = 1;
      return window.CURSO.insignias.filter(function (i) { return r[i.id]; });
    },
    exportar: function () { return JSON.stringify(leer(), null, 2); },
    importar: function (texto) {
      var d = JSON.parse(texto);
      if (!d || typeof d !== "object" || !d.lecciones || !d.quizzes) throw new Error("El archivo no es un progreso válido de este curso.");
      memoria = migrar(d); guardar(); return true;
    },
    reiniciar: function () { memoria = vacio(); guardar(); },
    _reset: function () { memoria = null; }
  };
  window.PROGRESO = P;
})();
