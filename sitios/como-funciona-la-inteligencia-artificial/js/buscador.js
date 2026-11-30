// Buscador: índice en memoria, normalización sin acentos, sinónimos español/inglés, puntuación por campo,
// coincidencia por prefijo y tolerancia a un error en palabras de 5 letras o más.
(function () {
  "use strict";
  var VACIAS = "el la los las un una unos unas de del al y o u a en por para con sin que se su sus es son lo como mas más muy ya le les me te mi tu qué que cómo como".split(" ");
  var SINONIMOS = [
    ["ia", "ai", "inteligencia artificial"],
    ["aprendizaje automatico", "machine learning", "ml", "aprendizaje de maquina"],
    ["aprendizaje profundo", "deep learning"],
    ["red neuronal", "redes neuronales", "neural network"],
    ["chatbot", "asistente", "bot", "chat"],
    ["llm", "modelo de lenguaje", "modelos de lenguaje", "gpt"],
    ["prompt", "instruccion", "instrucciones", "indicacion"],
    ["embedding", "embeddings", "vector", "vectores", "incrustacion"],
    ["rag", "recuperacion", "busqueda aumentada"],
    ["agente", "agentes", "agentic"],
    ["alucinacion", "alucinaciones", "inventa", "invento"],
    ["sesgo", "sesgos", "bias", "discriminacion"],
    ["token", "tokens", "tokenizacion"],
    ["entrenamiento", "entrenar", "training"],
    ["ajuste fino", "fine tuning", "finetuning"],
    ["rlhf", "retroalimentacion humana", "aprendizaje por refuerzo con retroalimentacion humana"],
    ["abarrotes", "tienda", "tiendita", "changarro", "bodega", "almacen", "colmado"],
    ["deepfake", "deepfakes", "falso", "ultrafalso"],
    ["gpu", "tarjeta grafica", "chip"],
    ["auto autonomo", "coche autonomo", "carro autonomo", "vehiculo autonomo"],
    ["inventario", "existencias", "stock"],
    ["transformer", "transformers", "transformador"],
    ["atencion", "attention"],
    ["difusion", "diffusion"],
    ["gradiente", "descenso del gradiente", "gradient descent"],
    ["sobreajuste", "overfitting"],
    ["exhaustividad", "recall", "sensibilidad"],
    ["precision", "precision"],
    ["parametros", "pesos"],
    ["celular", "movil", "telefono"]
  ];
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ\s]/g, " "); }
  function tokens(s) { return norm(s).split(/\s+/).filter(function (w) { return w && VACIAS.indexOf(w) < 0; }); }
  var mapaSin = {};
  SINONIMOS.forEach(function (g) { var ng = g.map(norm); ng.forEach(function (w) { mapaSin[w] = ng; }); });

  function lev1(a, b) {
    if (a === b) return true;
    if (a.length === b.length) { var d = []; for (var t = 0; t < a.length; t++) if (a[t] !== b[t]) d.push(t); if (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]]) return true; }
    var la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, dif = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++dif > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return dif + (la - i) + (lb - j) <= 1;
  }

  var indice = [];
  function agregar(it) {
    it._t = " " + norm(it.titulo) + " "; it._k = " " + norm(it.clave || "") + " "; it._h = " " + norm(it.encab || "") + " "; it._x = " " + norm(it.texto || "") + " ";
    var pal = {}; (it._t + " " + it._k + " " + it._h + " " + it._x).split(/\s+/).forEach(function (w) { if (w.length > 2) pal[w] = 1; });
    it._palArr = Object.keys(pal);
    indice.push(it);
  }
  function quitarMarcas(s) { return String(s || "").replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*#>{}`|]/g, " "); }

  function construir() {
    indice = [];
    var C = window.CURSO;
    C.modulos.forEach(function (m) {
      agregar({ tipo: "modulo", titulo: "M" + m.n + ". " + m.titulo, clave: m.clave || "", texto: m.objetivo, ruta: "#/modulo/" + m.id, sub: "Nivel " + m.nivel });
      m.lecciones.forEach(function (l) {
        var enc = (l.txt || "").split("\n").filter(function (x) { return /^##/.test(x); }).join(" ");
        var cuerpo = [l.d, l.preg, quitarMarcas(l.txt), quitarMarcas(l.clave), quitarMarcas(l.ej), quitarMarcas(l.dentro), quitarMarcas(l.real), quitarMarcas(l.aba), (l.mitos || []).join(" "), (l.res || []).join(" ")].join(" ");
        agregar({ tipo: "leccion", titulo: l.id.replace("-", ".") + " " + l.t, clave: l.k || "", encab: enc, texto: cuerpo, ruta: "#/leccion/" + l.id, sub: "M" + m.n + ". " + m.titulo, desc: l.d });
      });
    });
    Object.keys(C.labs).forEach(function (k) { var s = C.labs[k]; agregar({ tipo: "lab", titulo: s.t, clave: "laboratorio herramienta simulador " + k, texto: s.d, ruta: "#/lab/" + k, desc: s.d }); });
    Object.keys(C.calcs).forEach(function (k) { var s = C.calcs[k]; agregar({ tipo: "calculadora", titulo: s.t, clave: "calculadora calcular " + k, texto: s.d, ruta: "#/calc/" + k, desc: s.d }); });
    (window.GLOSARIO || []).forEach(function (g) { agregar({ tipo: "glosario", titulo: g.t, clave: (g.en || "") + " " + (g.sin || []).join(" "), texto: g.d, ruta: "#/glosario/" + slug(g.t), desc: g.d }); });
    (window.PERSONAJES || []).forEach(function (p) { agregar({ tipo: "personaje", titulo: p.n, clave: p.aporte, texto: p.txt, ruta: "#/personajes/" + p.id, desc: p.aporte }); });
    (window.LINEA || []).forEach(function (h) { agregar({ tipo: "hito", titulo: h.a + " · " + h.t, clave: "historia", texto: h.d, ruta: "#/linea-de-tiempo", desc: h.d }); });
    (window.PLANTILLAS || []).forEach(function (p) { agregar({ tipo: "plantilla", titulo: p.t, clave: "plantilla prompt " + p.cat, texto: p.uso + " " + p.txt, ruta: "#/plantillas/" + p.id, desc: p.uso }); });
    (window.MITOS || []).forEach(function (p, i) { agregar({ tipo: "mito", titulo: p.m, clave: "mito realidad", texto: p.r, ruta: "#/mitos", desc: p.r }); });
    [["Mapa del curso", "#/curso", "niveles modulos rutas"], ["Mi progreso", "#/progreso", "avance insignias exportar importar"], ["Examen final", "#/examen-final", "examen evaluacion"],
     ["Certificados", "#/certificado", "certificado diploma"], ["Línea de tiempo", "#/linea-de-tiempo", "historia fechas"], ["Proyecto final", "#/proyecto", "rubrica proyecto"],
     ["Diagnóstico inicial", "#/diagnostico", "diagnostico prueba inicial"], ["Fuentes recomendadas", "#/fuentes", "libros cursos fuentes"],
     ["Ajustes", "#/ajustes", "configuracion ruta tema"], ["Laboratorios y herramientas", "#/laboratorio", "laboratorio simulaciones"], ["Calculadoras", "#/calculadoras", "calculadoras"]].forEach(function (s) {
      agregar({ tipo: "seccion", titulo: s[0], clave: s[2], texto: "", ruta: s[1] });
    });
  }
  function slug(t) { return norm(t).trim().replace(/\s+/g, "-"); }

  function expandir(w) { return mapaSin[w] || [w]; }
  function puntuar(it, qtoks, frase) {
    var total = 0;
    for (var i = 0; i < qtoks.length; i++) {
      var variantes = expandir(qtoks[i]), mejor = 0;
      for (var v = 0; v < variantes.length; v++) {
        var w = variantes[v], p = 0, ww = " " + w;
        if (it._t.indexOf(ww) >= 0) p = 5; else if (it._k.indexOf(ww) >= 0) p = 3; else if (it._h.indexOf(ww) >= 0) p = 2; else if (it._x.indexOf(ww) >= 0) p = 1;
        if (!p && w.length >= 5 && w.indexOf(" ") < 0) {
          for (var j = 0; j < it._palArr.length; j++) { var x = it._palArr[j]; if (lev1(w, x) || (x.length > w.length && lev1(w, x.slice(0, w.length)))) { p = (it._t.indexOf(" " + x) >= 0) ? 2.5 : 0.6; break; } }
        }
        if (p > mejor) mejor = p;
      }
      if (!mejor) return 0;
      total += mejor;
    }
    if (frase && it._t.indexOf(frase) >= 0) total += 4;
    var bonus = { leccion: 0.6, glosario: 0.5, lab: 0.4, calculadora: 0.4, modulo: 0.3 }[it.tipo] || 0;
    return total + bonus;
  }
  function buscar(q, filtro) {
    if (!indice.length) construir();
    var qt = tokens(q); if (!qt.length) return [];
    // une sinónimos de varias palabras («machine learning»)
    var frase = norm(q).trim().replace(/\s+/g, " ");
    if (mapaSin[frase]) qt = [frase];
    var r = [];
    indice.forEach(function (it) { if (filtro && filtro.tipo && it.tipo !== filtro.tipo) return; var s = puntuar(it, qt, frase); if (s > 0) r.push({ it: it, s: s }); });
    r.sort(function (a, b) { return b.s - a.s; });
    return r.map(function (x) { return x.it; });
  }
  function respuestaRapida(q) {
    var n = norm(q).trim().replace(/\s+/g, " ").replace(/^(que es|que son|que significa|define|definicion de)\s+/, "").replace(/^(un|una|el|la|los|las|lo)\s+/, "");
    var lista = window.GLOSARIO || [];
    for (var i = 0; i < lista.length; i++) {
      var g = lista[i], nombres = [g.t].concat(g.sin || []).concat(g.en ? [g.en] : []).map(function (x) { return norm(x).trim(); });
      if (nombres.indexOf(n) >= 0) return g;
    }
    return null;
  }
  function sugerir(q) {
    if (!indice.length) construir();
    var qt = tokens(q), out = {};
    qt.forEach(function (w) { indice.forEach(function (it) { it._t.split(/\s+/).forEach(function (x) { if (x.length > 3 && (lev1(w, x) || x.indexOf(w.slice(0, 4)) === 0)) out[x] = 1; }); }); });
    return Object.keys(out).slice(0, 6);
  }
  function resaltar(texto, q) {
    var qt = tokens(q), s = String(texto);
    var esc = function (x) { return x.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    s = esc(s); if (!qt.length) return s;
    var plano = norm(s), marcas = [];
    qt.forEach(function (w) { expandir(w).forEach(function (v) { var i = -1; while ((i = plano.indexOf(v, i + 1)) >= 0) { if (i === 0 || /\s/.test(plano[i - 1])) marcas.push([i, i + v.length]); } }); });
    if (!marcas.length) return s;
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    var res = "", pos = 0;
    marcas.forEach(function (m) { if (m[0] < pos) return; res += s.slice(pos, m[0]) + "<mark>" + s.slice(m[0], m[1]) + "</mark>"; pos = m[1]; });
    return res + s.slice(pos);
  }
  window.BUSCADOR = { construir: construir, buscar: buscar, sugerir: sugerir, resaltar: resaltar, norm: norm, slug: slug, respuestaRapida: respuestaRapida, _indice: function () { return indice; } };
})();
