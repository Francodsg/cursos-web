// Progreso guardado en localStorage con versión y migración, modo en memoria si el navegador lo bloquea,
// exportar/importar, avance por módulo y nivel, exámenes de nivel e insignias.
(function () {
  "use strict";
  var CLAVE = "abarrotes-progreso-v1", VERSION = 1;
  var memoria = null;

  function vacio() {
    return { version: VERSION, lecciones: {}, quizzes: {}, ultima: null, prefs: { ruta: "completa" },
      certNombre: "", proyectos: {}, revision: {}, sims: {}, notas: {}, creado: new Date().toISOString() };
  }
  function migrar(d) {
    if (!d || typeof d !== "object") return vacio();
    var base = vacio();
    // Versiones futuras: aquí se transforman los datos antiguos.
    Object.keys(base).forEach(function (k) { if (d[k] === undefined || d[k] === null) d[k] = base[k]; });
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
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch (e) { }
    if (window.alCambiarProgreso) window.alCambiarProgreso();
  }
  function ahora() { return new Date().toISOString(); }
  function C() { return window.CURSO; }

  var P = {
    CLAVE: CLAVE,
    datos: leer,
    disponible: function () { try { localStorage.setItem("abarrotes-prueba", "1"); localStorage.removeItem("abarrotes-prueba"); return true; } catch (e) { return false; } },
    pref: function (k, v) { var d = leer(); if (v === undefined) return d.prefs[k]; d.prefs[k] = v; guardar(); },
    set: function (k, v) { var d = leer(); d[k] = v; guardar(); },
    verLeccion: function (id) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (!l.vista) l.vista = ahora(); d.ultima = id; guardar(); },
    llegoAlFinal: function (id) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (!l.final) { l.final = ahora(); P.revisarCompleta(id); guardar(); } },
    revisarCompleta: function (id) { var d = leer(); var l = d.lecciones[id], q = d.quizzes["l-" + id]; if (l && l.final && q && !l.completada) l.completada = ahora(); },
    marcar: function (id, valor) { var d = leer(); var l = d.lecciones[id] || (d.lecciones[id] = {}); if (valor) l.completada = ahora(); else delete l.completada; guardar(); },
    completada: function (id) { var l = leer().lecciones[id]; return !!(l && l.completada); },
    registrarQuiz: function (id, pct) {
      var d = leer(); var q = d.quizzes[id] || (d.quizzes[id] = { mejor: 0, intentos: 0 });
      q.intentos++; q.ultima = pct; q.fecha = ahora(); if (pct > q.mejor) q.mejor = pct;
      if (id.indexOf("l-") === 0) P.revisarCompleta(id.slice(2));
      guardar(); return q;
    },
    quiz: function (id) { return leer().quizzes[id] || null; },
    proyecto: function (id, datos) { var d = leer(); if (datos === undefined) return d.proyectos[id] || {}; d.proyectos[id] = datos; guardar(); },
    revision: function (m) { var d = leer(); if (m === undefined) return d.revision || {}; d.revision = m; guardar(); },
    sim: function (id, v) { var d = leer(); if (v === undefined) return d.sims[id] || null; d.sims[id] = v; guardar(); },
    // Avance
    avanceModulo: function (m) {
      var tot = m.lecciones.length, hechas = 0, min = 0;
      m.lecciones.forEach(function (l) { if (P.completada(l.id)) { hechas++; min += l.min; } });
      var q = P.quiz("m-" + m.id);
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, min: min, quiz: q, aprobado: !!(q && q.mejor >= (m.aprobar || 70)) };
    },
    examenNivel: function (n) { var q = P.quiz("n-" + n); return { q: q, aprobado: !!(q && q.mejor >= C().examenes.aprobar) }; },
    avanceNivel: function (n) {
      var mods = C().modulos.filter(function (m) { return m.nivel === n; });
      var tot = 0, hechas = 0, aprob = 0;
      mods.forEach(function (m) { var a = P.avanceModulo(m); tot += a.tot; hechas += a.hechas; if (a.aprobado) aprob++; });
      var ex = n === 0 ? { aprobado: true } : P.examenNivel(n);
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, modulos: mods.length, aprobados: aprob, examen: ex.aprobado, completo: mods.length > 0 && aprob === mods.length && ex.aprobado };
    },
    avanceTotal: function () {
      var tot = 0, hechas = 0, min = 0;
      C().modulos.forEach(function (m) { var a = P.avanceModulo(m); tot += a.tot; hechas += a.hechas; min += a.min; });
      return { tot: tot, hechas: hechas, pct: tot ? Math.round(hechas * 100 / tot) : 0, min: min };
    },
    insignias: function () {
      var r = [], d = leer();
      function aprob(ids) { return ids.every(function (n) { var q = P.quiz("m-m" + n); return q && q.mejor >= 70; }); }
      var esp = [
        ["primera", "Abrí la cortina", "Completaste tu primera lección.", Object.keys(d.lecciones).some(function (k) { return d.lecciones[k].completada; })],
        ["caja", "La caja cuadra", "Aprobaste el quiz de caja y arqueo (M4).", aprob([4])],
        ["cuentas", "Cuentas claras", "Aprobaste los quizzes de flujo de efectivo y estado de resultados (M5 y M6).", aprob([5, 6])],
        ["sat", "Al corriente con el SAT", "Aprobaste los quizzes de impuestos (M9, M10 y M11).", aprob([9, 10, 11])],
        ["bodega", "Bodega en orden", "Aprobaste los quizzes de inventario (M13, M14 y M15).", aprob([13, 14, 15])],
        ["merma", "Cazador de merma", "Aprobaste el quiz de merma (M16).", aprob([16])],
        ["precios", "Precio justo", "Aprobaste los quizzes de precios y promociones (M17 y M18).", aprob([17, 18])],
        ["equipo", "Buen patrón", "Aprobaste el quiz de empleados (M22).", aprob([22])],
        ["seguro", "Tienda segura", "Aprobaste el quiz de seguridad con todas las preguntas críticas (M23).", aprob([23])],
        ["franquicia", "Conocedor de franquicias", "Aprobaste los quizzes de franquicias y cadenas (M25 a M28).", aprob([25, 26, 27, 28])],
        ["gerente", "Gerente de 12 semanas", "Terminaste la simulación S15 con utilidad.", !!(d.sims && d.sims.S15 && d.sims.S15.utilidad > 0)],
        ["mitad", "A medio camino", "Completaste la mitad de las lecciones.", P.avanceTotal().pct >= 50],
        ["todo", "Administrador completo", "Completaste todas las lecciones del curso.", P.avanceTotal().pct === 100]
      ];
      esp.forEach(function (e) { if (e[3]) r.push({ id: e[0], t: e[1], d: e[2] }); });
      C().niveles.forEach(function (n) { if (n.n > 0 && P.avanceNivel(n.n).completo) r.push({ id: "n" + n.n, t: "Nivel " + n.n + " aprobado", d: n.nombre }); });
      var f = P.quiz("examen-final"); if (f && f.mejor >= 75) r.push({ id: "final", t: "Examen final aprobado", d: "Con " + f.mejor + " %." });
      return r;
    },
    exportar: function () { return JSON.stringify(leer(), null, 2); },
    importar: function (texto) {
      var d = JSON.parse(texto);
      if (!d || typeof d !== "object" || !d.lecciones || !d.quizzes) throw new Error("El archivo no es un progreso válido de este curso.");
      memoria = migrar(d); guardar(); return true;
    },
    reiniciar: function () { var prefs = leer().prefs; memoria = vacio(); memoria.prefs = prefs; guardar(); },
    _reset: function () { memoria = null; }
  };
  window.PROGRESO = P;
})();
