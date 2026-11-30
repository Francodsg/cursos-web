// Intérprete del formato de texto con el que están escritas las lecciones (datos/modulo-XX.js).
// Se usa en el navegador y en las pruebas de node. Formato de cada línea:
//   ? pregunta inicial          > objetivo                ## subtítulo de sección
//   texto normal = párrafo      - elemento de lista        [[diagrama]] diagrama SVG
//   ! título | definición       (concepto clave)          @ texto  (El viaje de una GPU)
//   # título | texto | fuente   (caso real)               % título | fecha | fuente  (tabla; filas con | a | b |)
//   ^ título | postura ; postura (recuadro Debate)        ~ mito o error frecuente
//   * enunciado | solución      (actividad práctica)      = punto del resumen       & término, término
//   Q: enunciado | *correcta | opción | opción | explicación
//   VF: enunciado | V o F | explicación
//   N: enunciado | valor | tolerancia % | unidad | explicación
//   O: enunciado | paso ; paso ; paso | explicación   (los pasos van en el orden correcto)
//   Z: enunciado | diagrama | zona | explicación     (señalar en un diagrama)
(function (g) {
  "use strict";
  var D = g.CURSO_DATOS = g.CURSO_DATOS || { modulos: [], porId: {}, lecciones: {}, orden: [], errores: [] };

  function partes(s) { return s.split("|").map(function (x) { return x.trim(); }); }

  function pregunta(linea, origen) {
    var m = /^(Q|VF|N|O|Z):\s*(.*)$/.exec(linea);
    if (!m) return null;
    var t = m[1], p = partes(m[2]), q = { p: p[0], lec: origen || null };
    if (t === "Q") {
      var ops = p.slice(1, -1);
      q.tipo = "mc"; q.e = p[p.length - 1]; q.o = []; q.c = -1;
      ops.forEach(function (o, i) { if (o.charAt(0) === "*") { q.c = i; o = o.slice(1).trim(); } q.o.push(o); });
    } else if (t === "VF") {
      q.tipo = "vf"; q.o = ["Verdadero", "Falso"]; q.c = /^v/i.test(p[1]) ? 0 : 1; q.e = p[2];
    } else if (t === "N") {
      q.tipo = "num"; q.r = parseFloat(String(p[1]).replace(",", ".")); q.tol = parseFloat(String(p[2]).replace(",", ".")); q.u = p[3]; q.e = p[4];
    } else if (t === "O") {
      q.tipo = "orden"; q.o = p[1].split(";").map(function (x) { return x.trim(); }); q.e = p[2];
    } else if (t === "Z") {
      q.tipo = "zona"; q.d = p[1]; q.z = p[2]; q.e = p[3];
    }
    return q;
  }

  function palabras(s) { return (String(s).match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g) || []).length; }

  function leccion(arr, mod) {
    var L = { id: arr[0], titulo: arr[1], min: arr[2], esencial: !!arr[3], modulo: mod.id, nivel: mod.nivel,
      pregunta: "", objetivos: [], secciones: [], clave: null, viaje: "", casos: [], tablas: [], debates: [],
      mitos: [], actividad: null, quiz: [], resumen: [], terminos: [], palabras: 0 };
    var sec = null, tabla = null;
    String(arr[4]).split("\n").forEach(function (raw) {
      var l = raw.trim();
      if (!l) { tabla = null; return; }
      if (tabla && l.charAt(0) === "|") {
        tabla.filas.push(l.replace(/^\||\|$/g, "").split("|").map(function (x) { return x.trim(); }));
        return;
      }
      tabla = null;
      var q = pregunta(l, L.id);
      if (q) { L.quiz.push(q); return; }
      var c = l.slice(0, 2);
      if (l.slice(0, 3) === "## ") { sec = { t: l.slice(3), b: [] }; L.secciones.push(sec); return; }
      if (/^\[\[[a-z0-9-]+\]\]$/.test(l)) { if (!sec) { sec = { t: "", b: [] }; L.secciones.push(sec); } sec.b.push({ d: l.slice(2, -2) }); return; }
      if (c === "? ") { L.pregunta = l.slice(2); return; }
      if (c === "> ") { L.objetivos.push(l.slice(2)); return; }
      if (c === "- ") { if (!sec) { sec = { t: "", b: [] }; L.secciones.push(sec); } var u = sec.b[sec.b.length - 1]; if (!u || !u.li) { u = { li: [] }; sec.b.push(u); } u.li.push(l.slice(2)); L.palabras += palabras(l); return; }
      if (c === "! ") { var k = partes(l.slice(2)); L.clave = { t: k[0], d: k.slice(1).join(" | ") }; return; }
      if (c === "@ ") { L.viaje = l.slice(2); return; }
      if (c === "# ") { var cs = partes(l.slice(2)); L.casos.push({ t: cs[0], p: cs[1], fuente: cs[2] || "" }); return; }
      if (c === "% ") { var tb = partes(l.slice(2)); tabla = { t: tb[0], fecha: tb[1] || "", fuente: tb[2] || "", filas: [] }; L.tablas.push(tabla); return; }
      if (c === "^ ") { var db = partes(l.slice(2)); L.debates.push({ t: db[0], posturas: (db[1] || "").split(";").map(function (x) { return x.trim(); }).filter(Boolean) }); return; }
      if (c === "~ ") { L.mitos.push(l.slice(2)); return; }
      if (c === "* ") { var ac = partes(l.slice(2)); L.actividad = { e: ac[0], s: ac[1] || "" }; return; }
      if (c === "= ") { L.resumen.push(l.slice(2)); return; }
      if (c === "& ") { L.terminos = L.terminos.concat(l.slice(2).split(",").map(function (x) { return x.trim(); }).filter(Boolean)); return; }
      if (!sec) { sec = { t: "", b: [] }; L.secciones.push(sec); }
      sec.b.push({ p: l }); L.palabras += palabras(l);
    });
    return L;
  }

  g.registrarModulo = function (m) {
    var mod = { id: m.id, nivel: m.nivel, titulo: m.titulo, desc: m.desc || "", objetivos: m.objetivos || [],
      actividad: m.actividad, quizMin: m.quizMin, lecciones: [], banco: [] };
    (m.lecciones || []).forEach(function (a) {
      var L = leccion(a, mod);
      mod.lecciones.push(L); D.lecciones[L.id] = L;
      L.quiz.forEach(function (q) { mod.banco.push(q); });
    });
    String(m.extra || "").split("\n").forEach(function (l) {
      l = l.trim(); if (!l) return;
      var q = pregunta(l, null);
      if (q) { q.mod = mod.id; mod.banco.push(q); } else D.errores.push("M" + mod.id + ": línea de banco no reconocida: " + l.slice(0, 60));
    });
    mod.banco.forEach(function (q) { q.mod = mod.id; });
    D.porId[mod.id] = mod;
    D.modulos = Object.keys(D.porId).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { return D.porId[k]; });
    D.orden = [];
    D.modulos.forEach(function (x) { x.lecciones.forEach(function (L) { D.orden.push(L.id); }); });
  };

  // Texto con **negrita**, *cursiva* y [enlace](#/ruta), escapado para HTML.
  g.enlinea = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\((#\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
  };
  g.contarPalabras = palabras;
})(typeof window !== "undefined" ? window : globalThis);
