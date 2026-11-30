// Progreso guardado en el navegador (localStorage), con modo en memoria si no se puede guardar.
(function () {
  var CLAVE = "carro-progreso-v1", VERSION = 1;
  var memoria = {}, disponible = true;
  function leerCrudo(k) { try { return window.localStorage.getItem(k); } catch (e) { disponible = false; return memoria[k] || null; } }
  function escribirCrudo(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { disponible = false; memoria[k] = v; } }
  function vacio() { return { v: VERSION, lec: {}, quiz: {}, examen: null, ultima: null, ruta: "completa", dias: [], calcs: [], sims: [], proyectos: {}, listas: {} }; }
  function cargar() {
    var crudo = leerCrudo(CLAVE), d;
    try { d = crudo ? JSON.parse(crudo) : null; } catch (e) { d = null; }
    if (!d || typeof d !== "object" || d.v !== VERSION) d = vacio();
    var base = vacio();
    Object.keys(base).forEach(function (k) { if (d[k] === undefined) d[k] = base[k]; });
    return d;
  }
  var datos = cargar();
  function guardar() { escribirCrudo(CLAVE, JSON.stringify(datos)); }
  function hoy() { var f = new Date(); return f.getFullYear() + "-" + String(f.getMonth() + 1).padStart(2, "0") + "-" + String(f.getDate()).padStart(2, "0"); }
  function marcarDia() { var h = hoy(); if (datos.dias.indexOf(h) < 0) { datos.dias.push(h); if (datos.dias.length > 400) datos.dias.shift(); } }
  window.Progreso = {
    disponible: function () { leerCrudo("__prueba__"); try { window.localStorage.setItem("__prueba__", "1"); window.localStorage.removeItem("__prueba__"); } catch (e) { disponible = false; } return disponible; },
    datos: function () { return datos; },
    leccionHecha: function (id) { return !!(datos.lec[id] && datos.lec[id].c); },
    completar: function (id, nota) {
      var r = datos.lec[id] || {}; r.c = 1; r.f = r.f || hoy(); if (typeof nota === "number") r.q = Math.max(r.q || 0, nota);
      datos.lec[id] = r; marcarDia(); guardar();
    },
    desmarcar: function (id) { delete datos.lec[id]; guardar(); },
    notaMini: function (id, nota) { var r = datos.lec[id] || {}; r.q = Math.max(r.q || 0, nota); datos.lec[id] = r; guardar(); },
    visitar: function (id) { datos.ultima = id; marcarDia(); guardar(); },
    quiz: function (mid) { return datos.quiz[mid] || null; },
    guardarQuiz: function (mid, pct, aprobado) {
      var q = datos.quiz[mid] || { best: 0, ok: false, intentos: 0 };
      q.best = Math.max(q.best, pct); q.ok = q.ok || aprobado; q.intentos++; q.f = hoy();
      datos.quiz[mid] = q; marcarDia(); guardar();
    },
    guardarExamen: function (pct, aprobado) {
      var e = datos.examen || { best: 0, ok: false, intentos: 0 };
      e.best = Math.max(e.best, pct); e.ok = e.ok || aprobado; e.intentos++; e.f = hoy(); datos.examen = e; guardar();
    },
    usarCalc: function (id) { if (datos.calcs.indexOf(id) < 0) { datos.calcs.push(id); guardar(); } },
    usarSim: function (id) { if (datos.sims.indexOf(id) < 0) { datos.sims.push(id); guardar(); } },
    ruta: function (r) { if (r) { datos.ruta = r; guardar(); } return datos.ruta; },
    proyecto: function (id, obj) { if (obj) { datos.proyectos[id] = obj; guardar(); } return datos.proyectos[id] || null; },
    lista: function (id, obj) { if (obj) { datos.listas[id] = obj; guardar(); } return datos.listas[id] || {}; },
    exportar: function () { return JSON.stringify({ progreso: datos, garaje: window.Garaje ? window.Garaje.datos() : null }, null, 1); },
    importar: function (texto) {
      var o = JSON.parse(texto);
      var p = o && o.progreso ? o.progreso : o;
      if (!p || p.v !== VERSION || typeof p.lec !== "object") throw new Error("El archivo no es un progreso válido de este curso.");
      datos = p; var base = vacio(); Object.keys(base).forEach(function (k) { if (datos[k] === undefined) datos[k] = base[k]; });
      guardar(); if (o.garaje && window.Garaje) window.Garaje.reemplazar(o.garaje);
    },
    reiniciar: function () { datos = vacio(); guardar(); },
    hoy: hoy
  };
})();
