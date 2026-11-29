// Buscador en memoria: sin acentos, sin palabras vacías, con sinónimos, prefijos y tolerancia a un error.
(function () {
  "use strict";
  var VACIAS = "a al ante con de del el en es la las lo los o para por que se sin su sus un una y como cual cuando donde mas me mi".split(" ");
  var SINONIMOS = [
    ["arancel", "igi", "impuesto general de importacion", "tarifa", "ad valorem"],
    ["bl", "conocimiento de embarque", "bill"],
    ["guia aerea", "awb"],
    ["agente aduanal", "agencia aduanal", "despachante", "aduanal"],
    ["pedimento", "declaracion aduanera"],
    ["paqueteria", "mensajeria", "envio", "courier"],
    ["tmec", "t-mec", "usmca", "tlcan", "nafta", "tratado con estados unidos"],
    ["china", "chino", "asia"],
    ["estados unidos", "eeuu", "usa", "texas"],
    ["dta", "derecho de tramite aduanero"],
    ["iva", "impuesto al valor agregado"],
    ["ieps", "impuesto especial"],
    ["nom", "norma oficial mexicana", "normas", "etiquetado", "etiqueta"],
    ["padron", "padron de importadores", "registro de importador"],
    ["fraccion", "fraccion arancelaria", "clasificacion", "codigo arancelario", "nico"],
    ["semaforo", "modulacion", "rojo", "verde", "reconocimiento"],
    ["incoterm", "incoterms", "fob", "cif", "exw", "ddp", "dap"],
    ["contenedor", "contenedores", "fcl", "lcl", "consolidado"],
    ["proveedor", "proveedores", "fabricante", "fabrica"],
    ["estafa", "fraude", "fraudes", "estafas", "enganos"],
    ["contrabando", "ilegal", "fayuca"],
    ["origen", "reglas de origen", "certificado de origen", "certificacion de origen"],
    ["cofepris", "sanitario", "cosmeticos", "alimentos", "medicamentos"],
    ["senasica", "sader", "fitosanitario", "zoosanitario", "plantas", "animales"],
    ["costo", "costos", "cuanto cuesta", "calcular", "simulador", "calculadora"],
    ["valor en aduana", "base gravable", "incrementables"],
    ["franquicia", "pasajero", "viajero", "maleta"],
    ["mve", "manifestacion de valor"],
    ["vucem", "vutce", "ventanilla unica"]
  ];
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ\s-]/g, " ").replace(/\s+/g, " ").trim(); }
  function palabras(s) { return norm(s).split(" ").filter(function (w) { return w.length > 1 && VACIAS.indexOf(w) < 0; }); }
  function lev1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  var INDICE = null;
  function agregar(tipo, titulo, url, texto, extra) {
    INDICE.push({ tipo: tipo, titulo: titulo, url: url, nt: norm(titulo), nx: norm(texto || ""), wt: palabras(titulo), extra: extra || "", texto: texto || "" });
  }
  function construir() {
    INDICE = [];
    var C = window.CURSO, F = window.FORMATO;
    C.lecciones.forEach(function (l) {
      var d = F.leccion(l.id) || {};
      var txt = [d.sit, (d.obj || []).join(" "), d.exp, d.ej, d.prac, (d.err || []).join(" "), (d.res || []).join(" "), (d.glos || []).join(" ")].join(" ");
      agregar("Lección", l.id + " " + l.titulo, "#/l/" + l.id, F.textoPlano(txt), "Módulo " + l.modulo + " · " + C.modulos[l.modulo].titulo);
    });
    C.modulos.forEach(function (m) { agregar("Módulo", "M" + m.id + ". " + m.titulo, "#/m/" + m.id, m.objetivo, "Nivel " + m.nivel); });
    (window.GLOSARIO || []).forEach(function (g) { agregar("Glosario", g[0], "#/glosario/" + encodeURIComponent(g[0]), g[1]); });
    (window.PREGUNTAS_FRECUENTES || []).forEach(function (p, i) { agregar("Pregunta frecuente", p[0], "#/preguntas/" + i, p[1]); });
    Object.keys(window.HERRAMIENTAS || {}).forEach(function (k) { var h = window.HERRAMIENTAS[k]; agregar("Herramienta", k + " " + h.titulo, "#/herramienta/" + k, h.desc); });
    Object.keys(window.DIAGRAMAS || {}).forEach(function (k) { var dg = window.DIAGRAMAS[k]; agregar("Diagrama", k + " " + dg.titulo, "#/diagrama/" + k, dg.pie || ""); });
    (window.CAMBIOS || []).forEach(function (c) { agregar("Novedad 2025–2026", c.titulo, "#/cambios", c.texto, c.fecha); });
    Object.keys(window.TASAS || {}).forEach(function (k) { var t = window.TASAS[k]; agregar("Dato a verificar", t.nombre, "#/verificar", t.texto + " " + t.fuente + " " + t.nota); });
    [["Qué cambió en 2025–2026", "#/cambios", "novedades reformas cambios 2026"], ["Datos que debes verificar", "#/verificar", "tasas cifras verificar"], ["Fuentes oficiales", "#/fuentes", "dof sat anam fuentes"],
     ["Rutas de estudio", "#/rutas", "ruta exprés china estados unidos paquetería"], ["Plantillas", "#/plantillas", "orden de compra lista de control plantilla"],
     ["Proyecto final", "#/proyecto", "plan de importación rúbrica"], ["Mi progreso", "#/progreso", "progreso insignias certificado exportar"]]
      .forEach(function (p) { agregar("Página", p[0], p[1], p[2]); });
  }
  function expandir(q) {
    var nq = norm(q), extra = [];
    SINONIMOS.forEach(function (grupo) { if (grupo.some(function (s) { return (" " + nq + " ").indexOf(" " + s + " ") >= 0 || nq === s; })) extra = extra.concat(grupo); });
    var ws = palabras(q);
    extra.forEach(function (s) { palabras(s).forEach(function (w) { if (ws.indexOf(w) < 0) ws.push(w); }); });
    return { nq: nq, ws: ws, originales: palabras(q) };
  }
  function buscar(q, limite) {
    if (!INDICE) construir();
    var e = expandir(q); if (!e.ws.length) return [];
    var res = [];
    INDICE.forEach(function (it) {
      var p = 0, encontradas = 0;
      if (e.nq && it.nt.indexOf(e.nq) >= 0) p += 40;
      e.ws.forEach(function (w) {
        var orig = e.originales.indexOf(w) >= 0, peso = orig ? 1 : 0.5, hit = false;
        if (it.wt.indexOf(w) >= 0) { p += 12 * peso; hit = true; }
        else if (it.wt.some(function (t) { return t.indexOf(w) === 0; })) { p += 8 * peso; hit = true; }
        else if (w.length >= 5 && it.wt.some(function (t) { return lev1(t, w); })) { p += 6 * peso; hit = true; }
        if (it.nx.indexOf(w) >= 0) { p += 2 * peso; hit = true; }
        if (hit && orig) encontradas++;
      });
      if (encontradas < e.originales.length && e.originales.length > 1) p *= 0.5;
      if (p > 0) { if (it.tipo === "Glosario" || it.tipo === "Herramienta") p *= 1.1; res.push({ it: it, p: p }); }
    });
    res.sort(function (a, b) { return b.p - a.p; });
    return res.slice(0, limite || 60).map(function (r) { return r.it; });
  }
  function fragmento(texto, q) {
    var ws = palabras(q), t = texto || "", nt = norm(t), pos = -1;
    for (var i = 0; i < ws.length && pos < 0; i++) pos = nt.indexOf(ws[i]);
    var ini = Math.max(0, pos - 60), s = t.slice(ini, ini + 180);
    return (ini > 0 ? "…" : "") + s + (t.length > ini + 180 ? "…" : "");
  }
  window.BUSCADOR = { buscar: buscar, norm: norm, fragmento: fragmento, reconstruir: function () { INDICE = null; } };
})();
