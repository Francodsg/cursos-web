// Buscador: índice en memoria, normalización sin acentos, sinónimos, puntuación por campo,
// coincidencia por prefijo, tolerancia a un error y «respuesta rápida» desde el glosario.
(function () {
  "use strict";
  var VACIAS = "el la los las un una unos unas de del al y o u a en por para con sin que se su sus es son lo como mas más muy ya le les me te mi tu qué que cómo como cuál cual".split(" ");
  var SINONIMOS = [
    ["abarrotes", "tiendita", "tienda de la esquina", "miscelanea", "miscelánea", "tienda de barrio", "changarro"],
    ["minisuper", "minisúper", "mini super"],
    ["supermercado", "super", "súper", "autoservicio"],
    ["punto de venta", "pos", "caja registradora", "sistema de caja"],
    ["merma", "perdida", "pérdida", "faltante de inventario", "robo hormiga"],
    ["fiado", "credito a clientes", "crédito a clientes", "libreta", "apuntar"],
    ["proveedor", "proveedores", "distribuidor", "preventa", "repartidor"],
    ["mayoreo", "mayorista", "medio mayoreo", "al por mayor"],
    ["inventario", "existencias", "stock", "mercancia", "mercancía"],
    ["peps", "fifo", "primeras entradas primeras salidas"],
    ["caducidad", "fecha de caducidad", "vencimiento", "consumo preferente"],
    ["margen", "ganancia", "utilidad"],
    ["markup", "sobreprecio", "margen sobre costo"],
    ["arqueo", "corte de caja", "corte", "cuadrar la caja"],
    ["flujo de efectivo", "flujo de caja", "cash flow"],
    ["factura", "cfdi", "comprobante fiscal"],
    ["sat", "hacienda", "impuestos"],
    ["resico", "regimen simplificado de confianza", "régimen simplificado de confianza"],
    ["iva", "impuesto al valor agregado"],
    ["ieps", "impuesto especial", "impuesto a refrescos"],
    ["franquicia", "franquicias", "franquiciatario", "franquiciante"],
    ["comisionista", "comision mercantil", "comisión mercantil", "lider de tienda", "líder de tienda"],
    ["empleado", "empleados", "trabajador", "trabajadores", "personal", "dependiente", "cajero"],
    ["salario", "sueldo", "nomina", "nómina"],
    ["oxxo", "femsa"],
    ["7 eleven", "seven eleven", "7eleven", "iconn"],
    ["circle k", "circulo k", "círculo k", "extra"],
    ["terminal", "tpv", "lector de tarjetas", "tarjeta"],
    ["acomodo", "exhibicion", "exhibición", "layout", "planograma"],
    ["robo", "asalto", "ladron", "ladrón", "extorsion", "extorsión"]
  ];
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ\s]/g, " "); }
  function tokens(s) { return norm(s).split(/\s+/).filter(function (w) { return w && VACIAS.indexOf(w) < 0; }); }
  var mapaSin = {};
  SINONIMOS.forEach(function (g) { var ng = g.map(function (x) { return norm(x).trim(); }); ng.forEach(function (w) { if (w.indexOf(" ") < 0) mapaSin[w] = ng; }); });

  function lev1(a, b) {
    if (a === b) return true;
    var la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, dif = 0;
    while (i < la && j < lb) { if (a[i] === b[j]) { i++; j++; continue; } if (++dif > 1) return false; if (la > lb) i++; else if (lb > la) j++; else { i++; j++; } }
    return dif + (la - i) + (lb - j) <= 1;
  }

  var indice = [];
  function agregar(it) {
    it._t = norm(it.titulo); it._k = norm(it.clave || ""); it._h = norm(it.encab || ""); it._x = norm(it.texto || "");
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
        var cuerpo = [l.d, l.preg, quitarMarcas(l.txt), quitarMarcas(l.dentro), quitarMarcas(l.vida), (l.err || []).join(" "), (l.res || []).join(" ")].join(" ");
        agregar({ tipo: "leccion", titulo: l.id.replace("-", ".") + " " + l.t, clave: l.clave || "", encab: enc, texto: cuerpo, ruta: "#/leccion/" + l.id, sub: "M" + m.n + ". " + m.titulo, desc: l.d });
      });
    });
    Object.keys(C.sims).forEach(function (k) { var s = C.sims[k]; agregar({ tipo: "simulacion", titulo: s.t, clave: "simulacion simulador " + k, texto: s.d, ruta: "#/simulacion/" + k, desc: s.d }); });
    Object.keys(C.herr).forEach(function (k) { var s = C.herr[k]; agregar({ tipo: "herramienta", titulo: s.t, clave: "herramienta calculadora calcular " + k, texto: s.d, ruta: "#/herramienta/" + k, desc: s.d }); });
    (window.GLOSARIO || []).forEach(function (g) { agregar({ tipo: "glosario", titulo: g.t, clave: (g.sin || []).join(" "), texto: g.d, ruta: "#/glosario/" + encodeURIComponent(norm(g.t).trim().replace(/\s+/g, "-")), desc: g.d, glos: g }); });
    (window.EMPRESAS || []).forEach(function (p) { agregar({ tipo: "empresa", titulo: p.n, clave: p.clave || "", texto: quitarMarcas(p.txt), ruta: "#/empresas/" + p.id, desc: p.res }); });
    (window.MITOS || []).forEach(function (x, i) { agregar({ tipo: "mito", titulo: x.m, clave: "mito verdad", texto: quitarMarcas(x.v), ruta: "#/mitos?ir=mito-" + i, desc: x.v }); });
    (window.FAQ || []).forEach(function (x, i) { agregar({ tipo: "faq", titulo: x.p, clave: "pregunta frecuente", texto: quitarMarcas(x.r), ruta: "#/preguntas?ir=faq-" + i, desc: x.r }); });
    (window.FORMATOS || []).forEach(function (x) { agregar({ tipo: "formato", titulo: x.t, clave: "formato imprimible plantilla hoja " + (x.clave || ""), texto: x.d, ruta: "#/formatos/" + x.id, desc: x.d }); });
    [["Mapa del curso", "#/curso", "niveles modulos rutas"], ["Mi progreso", "#/progreso", "avance insignias exportar"], ["Examen final", "#/examen-final", "examen evaluacion"],
     ["Exámenes de nivel", "#/examenes", "examen nivel"], ["Certificados", "#/certificado", "certificado diploma"], ["Empresas de ejemplo", "#/empresas", "oxxo soriana chedraui costco cadenas"],
     ["Datos que debes verificar", "#/datos", "fuentes cifras verificar oficial no verificado"], ["Qué cambia en 2027", "#/cambios-2027", "2027 resico jornada 40 horas cambios"],
     ["Formatos imprimibles", "#/formatos", "formatos hojas imprimir plantillas"], ["Preguntas frecuentes", "#/preguntas", "preguntas dudas"], ["Mitos y verdades", "#/mitos", "mitos verdades falso"],
     ["Ajustes", "#/ajustes", "configuracion tema oscuro claro"], ["Laboratorio", "#/laboratorio", "laboratorio simuladores calculadoras"]].forEach(function (s) {
      agregar({ tipo: "seccion", titulo: s[0], clave: s[2], texto: "", ruta: s[1] });
    });
  }

  function expandir(w) { return mapaSin[w] || [w]; }
  function puntuar(it, qtoks, frase) {
    var total = 0;
    for (var i = 0; i < qtoks.length; i++) {
      var variantes = expandir(qtoks[i]), mejor = 0;
      for (var v = 0; v < variantes.length; v++) {
        var w = variantes[v], p = 0;
        if (w.indexOf(" ") >= 0) { if (it._t.indexOf(w) >= 0) p = 5; else if (it._k.indexOf(w) >= 0) p = 3; else if (it._x.indexOf(w) >= 0) p = 1; }
        else {
          var re = new RegExp("(^|\\s)" + w);
          if (re.test(it._t)) p = 5; else if (re.test(it._k)) p = 3; else if (re.test(it._h)) p = 2; else if (re.test(it._x)) p = 1;
          if (!p && w.length >= 5) { for (var j = 0; j < it._palArr.length; j++) { var x = it._palArr[j]; if (lev1(w, x) || (x.length > w.length && lev1(w, x.slice(0, w.length)))) { p = it._t.indexOf(x) >= 0 ? 2.5 : 0.6; break; } } }
        }
        if (p > mejor) mejor = p;
      }
      if (!mejor) return 0;
      total += mejor;
    }
    if (frase && it._t.indexOf(frase) >= 0) total += 4;
    return total + ({ leccion: 0.6, herramienta: 0.4, simulacion: 0.4, glosario: 0.3, modulo: 0.3, empresa: 0.3 }[it.tipo] || 0);
  }
  function buscar(q, filtro) {
    if (!indice.length) construir();
    var qt = tokens(q); if (!qt.length) return [];
    var frase = norm(q).trim(), r = [];
    indice.forEach(function (it) { if (filtro && filtro.tipo && it.tipo !== filtro.tipo) return; var s = puntuar(it, qt, frase); if (s > 0) r.push({ it: it, s: s }); });
    r.sort(function (a, b) { return b.s - a.s; });
    return r.map(function (x) { return x.it; });
  }
  // Término del glosario que coincide con toda la búsqueda (o un sinónimo): para el recuadro de respuesta rápida.
  function respuesta(q) {
    if (!indice.length) construir();
    var f = norm(q).replace(/^(que es|que son|que significa|como funciona|para que sirve)\s+/, "").replace(/^(el|la|los|las|un|una)\s+/, "").trim();
    if (!f) return null;
    var g = indice.filter(function (it) { return it.tipo === "glosario" && (it._t.trim() === f || it._k.split(/\s{2,}|,/).some(function (s) { return s.trim() === f; }) || (it.glos.sin || []).some(function (s) { return norm(s).trim() === f; })); })[0];
    return g ? g.glos : null;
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
  window.BUSCADOR = { construir: construir, buscar: buscar, sugerir: sugerir, resaltar: resaltar, respuesta: respuesta, norm: norm, _indice: function () { return indice; } };
})();
