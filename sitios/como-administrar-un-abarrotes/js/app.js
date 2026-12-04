// Aplicación: rutas con #, páginas, lecciones, tema claro/oscuro, menú y buscador en vivo.
(function () {
  "use strict";
  var C = window.CURSO, P = window.PROGRESO, B = window.BUSCADOR, Q = window.QUIZ, T = window.T;
  var app = document.getElementById("app");
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hm(min) { var h = Math.floor(min / 60), m = min % 60; return h ? h + " h" + (m ? " " + (m < 10 ? "0" : "") + m + " min" : "") : m + " min"; }
  function slug(s) { return B.norm(s).trim().replace(/\s+/g, "-"); }
  function modulo(id) { return C.modulos.filter(function (m) { return m.id === id; })[0]; }
  function leccion(id) { for (var i = 0; i < C.modulos.length; i++) { var m = C.modulos[i]; for (var j = 0; j < m.lecciones.length; j++) if (m.lecciones[j].id === id) return { l: m.lecciones[j], m: m, j: j }; } return null; }
  function todas() { var r = []; C.modulos.forEach(function (m) { m.lecciones.forEach(function (l) { r.push({ l: l, m: m }); }); }); return r; }
  function minModulo(m) { return m.lecciones.reduce(function (s, l) { return s + l.min; }, 0) + (m.quizMin || 0); }
  function minCurso() { return C.modulos.reduce(function (s, m) { return s + minModulo(m); }, 0) + C.niveles.filter(function (n) { return n.n > 0 && C.modulos.some(function (m) { return m.nivel === n.n; }); }).length * C.examenes.min; }
  function titulo(t) { document.title = (t ? t + " · " : "") + T.sitio; }
  function lid(id) { return id.replace("-", "."); }

  // ---------- Mini lenguaje de marcas ----------
  var GLOS = {}; (window.GLOSARIO || []).forEach(function (g) { GLOS[slug(g.t)] = g; (g.sin || []).forEach(function (s) { GLOS[slug(s)] = g; }); });
  function inline(s) {
    s = esc(s).replace(/^\[ \] /, "☐ ").replace(/^\[x\] /i, "☑ ");
    s = s.replace(/`([^`]+)`/g, function (_, c) { return "<code>" + c.replace(/\*/g, "&#42;").replace(/\[/g, "&#91;") + "</code>"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>");
    s = s.replace(/\{dato\}/g, '<span class="dato" title="Esta cifra cambia con el tiempo; revisa la fuente para el valor más reciente.">dato que cambia</span>');
    s = s.replace(/\{oficial\}/g, '<span class="est est-o" title="Fuente oficial: gobierno, ley o informe de la empresa">oficial</span>').replace(/\{secundaria\}/g, '<span class="est est-s" title="Fuente secundaria: prensa o firma especializada">secundaria</span>').replace(/\{nv\}/g, '<span class="est est-nv" title="Dato no verificado: tómalo solo como referencia">dato no verificado</span>');
    s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, t, txt) { var g = GLOS[slug(t)]; return g ? '<a class="glos" href="#/glosario/' + slug(g.t) + '" title="' + esc(g.d).replace(/&amp;/g, "&") + '">' + (txt || t) + "</a>" : (txt || t); });
    s = s.replace(/\[([^\]]+)\]\((#[^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>');
    return s;
  }
  function md(txt) {
    if (!txt) return "";
    var lineas = String(txt).replace(/\r/g, "").split("\n"), out = [], i = 0;
    while (i < lineas.length) {
      var l = lineas[i], m;
      if (!l.trim()) { i++; continue; }
      if (/^```/.test(l)) { var cod = []; i++; while (i < lineas.length && !/^```/.test(lineas[i])) { cod.push(lineas[i]); i++; } i++; out.push('<pre class="codigo"><code>' + esc(cod.join("\n")) + "</code></pre>"); continue; }
      if ((m = l.match(/^!!dia (\S+)/))) { var D = window.DIAG && window.DIAG[m[1]]; out.push('<figure class="diagrama">' + (D ? D() : "") + "</figure>"); i++; continue; }
      if ((m = l.match(/^(#{2,3}) (.*)/))) { var tag = m[1].length === 2 ? "h3" : "h4"; out.push("<" + tag + ' id="s-' + slug(m[2]) + '">' + inline(m[2]) + "</" + tag + ">"); i++; continue; }
      if (/^(>|!>|\?>|\+>) /.test(l)) {
        var cls = l[0] === "!" ? "peligro" : l[0] === "?" ? "aviso" : l[0] === "+" ? "bien" : "", buf = [];
        while (i < lineas.length && /^(>|!>|\?>|\+>) /.test(lineas[i])) { buf.push(lineas[i].replace(/^(>|!>|\?>|\+>) /, "")); i++; }
        out.push('<div class="recuadro ' + cls + '"><p>' + buf.map(inline).join("<br>") + "</p></div>"); continue;
      }
      if (/^\|/.test(l)) {
        var filas = []; while (i < lineas.length && /^\|/.test(lineas[i])) { filas.push(lineas[i]); i++; }
        filas = filas.filter(function (f) { return !/^\|\s*:?-/.test(f); }).map(function (f) { return f.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); });
        out.push('<div class="tabla"><table><thead><tr>' + filas[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + filas.slice(1).map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"); continue;
      }
      if (/^- /.test(l)) { var it = []; while (i < lineas.length && /^- /.test(lineas[i])) { it.push("<li>" + inline(lineas[i].slice(2)) + "</li>"); i++; } out.push("<ul>" + it.join("") + "</ul>"); continue; }
      if (/^\d+\. /.test(l)) { var it2 = []; while (i < lineas.length && /^\d+\. /.test(lineas[i])) { it2.push("<li>" + inline(lineas[i].replace(/^\d+\. /, "")) + "</li>"); i++; } out.push("<ol>" + it2.join("") + "</ol>"); continue; }
      var par = []; while (i < lineas.length && lineas[i].trim() && !/^(#{2,3} |>|!>|\?>|\+>|\||- |\d+\. |```|!!dia )/.test(lineas[i])) { par.push(lineas[i]); i++; }
      out.push("<p>" + inline(par.join(" ")) + "</p>");
    }
    return out.join("\n");
  }
  window.MD = md;

  // ---------- Simulaciones y herramientas incrustadas ----------
  function montarSim(cont, id, propia) {
    var s = C.sims[id]; if (!s) return;
    var w = document.createElement("section"); w.className = "sim"; w.setAttribute("data-sim", id);
    w.innerHTML = '<div class="sim-cab"><h3>' + id + " · " + esc(s.t) + "</h3>" + (propia ? "" : '<a href="#/simulacion/' + id + '">Abrir en pantalla completa</a>') + '</div><p class="sim-nota">' + esc(s.d) + '</p><div class="sim-cuerpo"></div>';
    cont.appendChild(w);
    try { window.SIMS[id](w.querySelector(".sim-cuerpo")); } catch (e) { w.querySelector(".sim-cuerpo").innerHTML = '<p class="error-campo">No se pudo cargar la simulación.</p>'; if (window.console) console.error(e); }
  }
  function montarHerr(cont, id, propia) {
    var s = C.herr[id]; if (!s) return;
    var w = document.createElement("section"); w.className = "calc-envoltura"; w.setAttribute("data-herr", id);
    w.innerHTML = "<h3>" + id + " · " + esc(s.t) + (propia ? "" : ' <small><a href="#/herramienta/' + id + '">abrir</a></small>') + '</h3><p class="sim-nota">' + esc(s.d) + "</p>";
    cont.appendChild(w); window.HERR.render(w, id);
  }
  function lista(v) { return Array.isArray(v) ? v : v ? [v] : []; }

  // ---------- Páginas ----------
  var R = {};
  function migas(arr) { return '<nav class="migas" aria-label="Ruta">' + arr.map(function (a) { return a[1] ? '<a href="' + a[1] + '">' + esc(a[0]) + "</a>" : esc(a[0]); }).join(" › ") + "</nav>"; }
  function barra(p) { return '<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>'; }
  function siguientePendiente() {
    var d = P.datos(); if (d.ultima && leccion(d.ultima) && !P.completada(d.ultima)) return d.ultima;
    var t = todas(); for (var i = 0; i < t.length; i++) if (!P.completada(t[i].l.id)) return t[i].l.id; return null;
  }
  function tarjeta(href, etq, t, d, extra) { return '<a class="tarjeta" href="' + href + '">' + (etq ? '<span class="etq">' + esc(etq) + "</span>" : "") + "<h3>" + esc(t) + "</h3>" + (d ? "<p>" + esc(d) + "</p>" : "") + (extra || "") + "</a>"; }

  R[""] = function () {
    titulo(""); var tot = P.avanceTotal(), sig = siguientePendiente(), lecs = todas().length;
    var h = '<section class="hero"><div class="hero-txt"><h1>Cómo administrar un abarrotes, un minisúper, una franquicia o un mercado</h1><p class="lead">Curso completo en español y con ejemplos de México: la caja y el arqueo, el flujo de efectivo, el SAT y el RESICO, la factura global, el inventario, los proveedores, la merma, los precios y márgenes, el punto de venta, el personal, el acomodo de la tienda y cómo funcionan OXXO, 7-Eleven, Circle K, Soriana, Chedraui o Costco. ' + C.modulos.length + " módulos, " + lecs + " lecciones, " + Object.keys(C.sims).length + " simuladores y " + Object.keys(C.herr).length + " calculadoras · " + hm(minCurso()) + ".</p>" +
      barra(tot.pct) + '<p class="estado">Llevas ' + tot.hechas + " de " + tot.tot + " lecciones (" + tot.pct + " %).</p>" +
      '<div class="botones">' + (sig ? '<a class="btn" href="#/leccion/' + sig + '">' + (tot.hechas ? T.btn.continuar : T.btn.empezar) + "</a>" : "") + '<a class="btn sec" href="#/curso">Ver el mapa del curso</a><a class="btn sec" href="#/laboratorio">Simuladores y calculadoras</a></div></div>' + (window.DIAG && window.DIAG.portada ? '<div class="hero-dia" aria-hidden="true">' + window.DIAG.portada() + "</div>" : "") + "</section>";
    h += '<div class="recuadro"><p><b>Conoce a Doña Lupe.</b> En todo el curso acompañas a «Abarrotes Doña Lupe», una tienda <b>ficticia</b> que empieza como tiendita de colonia y termina como minisúper con dos sucursales. Las empresas reales (OXXO, Soriana, Costco…) aparecen como ejemplos con su fuente y una etiqueta: <span class="est est-o">oficial</span> <span class="est est-s">secundaria</span> <span class="est est-nv">dato no verificado</span>. <a href="#/datos">Ver todos los datos y fuentes</a>.</p></div>';
    h += '<div class="recuadro aviso"><p><b>Educación general.</b> Las lecciones de impuestos, leyes laborales y franquicias no sustituyen la asesoría de un contador o un abogado. Revisión de cifras: diciembre de 2026. <a href="#/cambios-2027">Qué cambia en 2027</a>.</p></div>';
    h += "<h2>Niveles</h2><div class=\"rejilla\">" + C.niveles.map(function (n) { var a = P.avanceNivel(n.n); var mods = C.modulos.filter(function (m) { return m.nivel === n.n; }); if (!mods.length) return ""; return tarjeta("#/curso#nivel-" + n.n, "Nivel " + n.n, n.nombre, n.desc, "<p>" + mods.length + (mods.length === 1 ? " módulo · " : " módulos · ") + hm(mods.reduce(function (s, m) { return s + minModulo(m); }, 0)) + "</p>" + barra(a.pct)); }).join("") + "</div>";
    h += "<h2>Rutas de aprendizaje</h2><div class=\"rejilla\">" + C.rutas.map(function (r) { return tarjeta("#/curso?ruta=" + r.id, "", r.nombre, r.desc); }).join("") + "</div>";
    h += "<h2>Para practicar</h2><div class=\"rejilla\">" + ["S1", "S2", "S15"].map(function (k) { return tarjeta("#/simulacion/" + k, "Simulador", C.sims[k].t, C.sims[k].d); }).join("") + ["C1", "C3", "C7"].map(function (k) { return tarjeta("#/herramienta/" + k, "Calculadora", C.herr[k].t, C.herr[k].d); }).join("") + "</div>";
    h += '<h2>Para consultar</h2><div class="rejilla">' + tarjeta("#/empresas", "", "Empresas de ejemplo", "OXXO, 7-Eleven, Circle K, Extra, Modelorama, Neto, Soriana, Chedraui, Costco, Smart & Final y la tiendita de la esquina.") + tarjeta("#/formatos", "", "Formatos imprimibles", "Arqueo de caja, libro diario, kárdex, conteo de inventario, listas de apertura y cierre y más.") + tarjeta("#/glosario", "", "Glosario", "Los términos del curso con su lección.") + "</div>";
    app.innerHTML = h;
  };

  R.curso = function (_, qs) {
    titulo("Mapa del curso"); var ruta = qs.ruta || P.pref("ruta") || "completa", rt = C.rutas.filter(function (r) { return r.id === ruta; })[0] || C.rutas[0];
    if (qs.ruta) P.pref("ruta", ruta);
    var h = migas([["Inicio", "#/"], ["Mapa del curso"]]) + "<h1>Mapa del curso</h1><p class=\"lead\">" + C.modulos.length + " módulos en " + C.niveles.length + " niveles · " + hm(minCurso()) + ". Elige una ruta; puedes estudiar en cualquier orden (modo libre).</p>";
    h += '<div class="chip-grupo" role="group" aria-label="Rutas">' + C.rutas.map(function (r) { return '<a class="chip' + (r.id === rt.id ? " on" : "") + '" href="#/curso?ruta=' + r.id + '">' + esc(r.nombre) + "</a>"; }).join("") + '</div><p class="sim-nota">' + esc(rt.desc) + "</p>";
    C.niveles.forEach(function (n) {
      var mods = C.modulos.filter(function (m) { return m.nivel === n.n && (!rt.modulos || rt.modulos.indexOf(m.id) >= 0); }); if (!mods.length) return;
      var a = P.avanceNivel(n.n);
      h += '<h2 id="nivel-' + n.n + '">Nivel ' + n.n + ": " + esc(n.nombre) + "</h2><p>" + esc(n.desc) + (n.n > 0 ? ' · <a href="#/examen/' + n.n + '">Examen del nivel</a>' : "") + (a.completo && n.n > 0 ? ' · <span class="hecho">✓ Nivel aprobado</span> · <a href="#/certificado/nivel-' + n.n + '">certificado</a>' : "") + "</p>";
      mods.forEach(function (m) {
        var am = P.avanceModulo(m), lecs = m.lecciones.filter(function (l) { return !rt.soloEsenciales || l.e; });
        h += '<details class="mod-det"' + (am.hechas && am.hechas < am.tot ? " open" : "") + "><summary>M" + m.n + ". " + esc(m.titulo) + ' <span class="estado">· ' + hm(minModulo(m)) + " · " + am.hechas + "/" + am.tot + (am.aprobado ? ' · <span class="hecho">✓ quiz aprobado</span>' : "") + "</span></summary>" + barra(am.pct) +
          '<ul class="lista-check">' + lecs.map(function (l) { return '<li><a href="#/leccion/' + l.id + '">' + lid(l.id) + " " + (l.e ? "★ " : "") + esc(l.t) + '</a> <span class="estado">' + l.min + " min" + (P.completada(l.id) ? ' · <span class="hecho">✓</span>' : "") + "</span></li>"; }).join("") + '</ul><p><a href="#/modulo/' + m.id + '">Ver el módulo</a> · <a href="#/quiz/' + m.id + '">' + (m.n === 0 ? "Quiz diagnóstico" : "Quiz del módulo") + "</a></p></details>";
      });
    });
    app.innerHTML = h;
  };

  R.modulo = function (id) {
    var m = modulo(id); if (!m) return R.noEncontrado();
    titulo("M" + m.n + ". " + m.titulo); var am = P.avanceModulo(m), q = am.quiz;
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n]]) + '<span class="etq">Nivel ' + m.nivel + "</span><h1>M" + m.n + ". " + esc(m.titulo) + '</h1><p class="lead"><b>Objetivo:</b> ' + inline(m.objetivo) + "</p><p>Duración: <b>" + hm(minModulo(m)) + "</b> (" + m.lecciones.length + " lecciones y " + (m.n === 0 ? "quiz diagnóstico" : "quiz") + " de " + m.quizMin + " min).</p>" + barra(am.pct);
    if (m.aviso) h += '<div class="recuadro aviso"><p>' + inline(m.aviso) + "</p></div>";
    h += '<h2>Lecciones</h2><div class="tabla"><table><thead><tr><th>#</th><th>Lección</th><th>Descripción</th><th>Min</th><th>Estado</th></tr></thead><tbody>' + m.lecciones.map(function (l) { return "<tr><td>" + lid(l.id) + (l.e ? " ★" : "") + '</td><td><a href="#/leccion/' + l.id + '">' + esc(l.t) + "</a></td><td>" + esc(l.d) + "</td><td>" + l.min + "</td><td>" + (P.completada(l.id) ? '<span class="hecho">✓</span>' : "—") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    if (m.actividades && m.actividades.length) h += "<h2>Actividades prácticas</h2><ul>" + m.actividades.map(function (a) { return "<li>" + inline(a) + "</li>"; }).join("") + "</ul>";
    if (m.sims && m.sims.length) h += "<h2>Simulaciones</h2><ul>" + m.sims.map(function (s) { return '<li><a href="#/simulacion/' + s + '">' + s + " · " + esc(C.sims[s].t) + "</a></li>"; }).join("") + "</ul>";
    if (m.herr && m.herr.length) h += "<h2>Herramientas</h2><ul>" + m.herr.map(function (s) { return '<li><a href="#/herramienta/' + s + '">' + s + " · " + esc(C.herr[s].t) + "</a></li>"; }).join("") + "</ul>";
    h += "<h2>Evaluación</h2><p>" + inline(m.evaluacion || "") + "</p>" + (q ? "<p>Mejor resultado: <b>" + q.mejor + " %</b> en " + q.intentos + " intento(s)." + (am.aprobado ? ' <span class="hecho">✓ Aprobado</span>' : "") + "</p>" : "") +
      '<div class="botones"><a class="btn" href="#/quiz/' + m.id + '">' + (m.n === 0 ? "Hacer el quiz diagnóstico" : "Hacer el quiz del módulo") + "</a>" + (m.n > 0 && !C.modulos.some(function (x) { return x.nivel === m.nivel && x.n > m.n; }) ? '<a class="btn sec" href="#/examen/' + m.nivel + '">Examen del Nivel ' + m.nivel + "</a>" : "") + "</div>";
    app.innerHTML = h;
  };

  R.leccion = function (id) {
    var x = leccion(id); if (!x) return R.noEncontrado();
    var l = x.l, m = x.m, prev = m.lecciones[x.j - 1], next = m.lecciones[x.j + 1], mi = C.modulos.indexOf(m);
    if (!next && C.modulos[mi + 1]) next = C.modulos[mi + 1].lecciones[0];
    if (!prev && C.modulos[mi - 1]) { var lm = C.modulos[mi - 1].lecciones; prev = lm[lm.length - 1]; }
    titulo(lid(l.id) + " " + l.t); P.verLeccion(l.id);
    var Tp = T.partes, sec = [];
    function seccion(idS, tit, cuerpo) { sec.push([idS, tit]); return '<section id="' + idS + '"><h2>' + tit + "</h2>" + cuerpo + "</section>"; }
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n, "#/modulo/" + m.id], ["Lección " + lid(l.id)]]);
    h += '<span class="etq">M' + m.n + " · " + l.min + " min</span>" + (l.e ? '<span class="etq" title="' + T.varios.esencial + '">★ Esencial</span>' : "") + "<h1>" + lid(l.id) + " " + esc(l.t) + "</h1>";
    h += '<p class="pregunta-inicial">' + inline(l.preg) + "</p>";
    var cuerpo = seccion("objetivos", Tp.objetivos, "<ul>" + l.obj.map(function (o) { return "<li>" + inline(o) + "</li>"; }).join("") + "</ul>");
    cuerpo += seccion("explicacion", Tp.explicacion, md(l.txt));
    if (l.dentro) cuerpo += seccion("dentro", Tp.dentro, '<details class="por-dentro"><summary>Ver el detalle técnico</summary>' + md(l.dentro) + "</details>");
    if (l.ej) cuerpo += seccion("ejemplo", Tp.ejemplo + ": " + esc(l.ej.tit), md(l.ej.txt));
    if (l.sim || l.herr) cuerpo += seccion("practica", Tp.practica, '<div class="practica-cont"></div>');
    if (l.vida) cuerpo += seccion("vida", Tp.vida, md(l.vida));
    if (l.err && l.err.length) cuerpo += seccion("errores", Tp.errores, "<ul>" + l.err.map(function (e) { return "<li>" + inline(e) + "</li>"; }).join("") + "</ul>");
    if (l.ejer && l.ejer.length) cuerpo += seccion("ejercicios", Tp.ejercicios, l.ejer.map(function (e, k) { return "<p><b>" + (k + 1) + ".</b> " + inline(e[0]) + "</p><details><summary>" + T.btn.verSolucion + "</summary><p>" + inline(e[1]) + "</p></details>"; }).join(""));
    if (l.rubrica) cuerpo += seccion("rubrica", "Rúbrica de autoevaluación", '<div class="rubrica"></div>');
    cuerpo += seccion("miniquiz", Tp.miniquiz, '<div class="quiz-cont"></div>');
    cuerpo += seccion("resumen", Tp.resumen, "<ul>" + l.res.map(function (r) { return "<li>" + inline(r) + "</li>"; }).join("") + '</ul><div id="final-leccion"></div>');
    var hecha = P.completada(l.id);
    cuerpo += '<div class="botones"><button class="btn sec" id="marcar">' + (hecha ? T.btn.desmarcar : T.btn.marcar) + '</button><span class="estado" id="estado-l"></span></div>';
    cuerpo += '<nav class="nav-lecciones" aria-label="Lecciones">' + (prev ? '<a class="btn sec" href="#/leccion/' + prev.id + '">← ' + lid(prev.id) + " " + esc(prev.t) + "</a>" : "<span></span>") + (next ? '<a class="btn" href="#/leccion/' + next.id + '">' + lid(next.id) + " " + esc(next.t) + " →</a>" : '<a class="btn" href="#/examen-final">Examen final →</a>') + "</nav>";
    if (!next || next.id.split("-")[0] !== l.id.split("-")[0]) cuerpo += '<div class="recuadro"><p>Terminaste las lecciones del módulo. <a href="#/quiz/' + m.id + '">Haz el quiz del módulo M' + m.n + "</a>.</p></div>";
    var lateral = '<aside class="indice-lateral" aria-label="Lecciones del módulo"><p class="estado"><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a></p>" + m.lecciones.map(function (z) { return '<a href="#/leccion/' + z.id + '"' + (z.id === l.id ? ' class="actual" aria-current="page"' : "") + ">" + lid(z.id) + " " + esc(z.t) + (P.completada(z.id) ? ' <span class="hecho-mini">✓</span>' : "") + "</a>"; }).join("") + '<hr><p class="estado">En esta lección</p>' + sec.map(function (s) { return '<a href="#/leccion/' + l.id + "?ir=" + s[0] + '">' + s[1].split(":")[0] + "</a>"; }).join("") + "</aside>";
    app.innerHTML = '<div class="leccion-layout">' + lateral + '<article class="leccion-cuerpo">' + h + cuerpo + "</article></div>";
    var pc = app.querySelector(".practica-cont");
    if (pc) { lista(l.sim).forEach(function (s) { montarSim(pc, s); }); lista(l.herr).forEach(function (c) { montarHerr(pc, c); }); }
    if (l.rubrica) {
      var rb = app.querySelector(".rubrica"), dat = P.proyecto(l.id);
      rb.innerHTML = '<div class="tabla"><table><thead><tr><th>Criterio</th><th>1 · Inicial</th><th>2 · En proceso</th><th>3 · Logrado</th><th>4 · Destacado</th></tr></thead><tbody>' + l.rubrica.map(function (r, k) { return "<tr><td><b>" + inline(r[0]) + "</b></td>" + [1, 2, 3, 4].map(function (v) { return '<td><label style="font-weight:400"><input type="radio" name="rub-' + k + '" value="' + v + '"' + (+dat[k] === v ? " checked" : "") + "> " + inline(r[v]) + "</label></td>"; }).join("") + "</tr>"; }).join("") + '</tbody></table></div><p class="estado rub-total" aria-live="polite"></p><label for="notas-proy">Mis notas del proyecto</label><textarea id="notas-proy">' + esc(dat.notas || "") + "</textarea>";
      var actualizar = function () { var d = { notas: rb.querySelector("textarea").value }, sum = 0, n = 0; l.rubrica.forEach(function (_, k) { var s = rb.querySelector('input[name="rub-' + k + '"]:checked'); if (s) { d[k] = +s.value; sum += +s.value; n++; } }); P.proyecto(l.id, d); rb.querySelector(".rub-total").textContent = n ? "Puntaje: " + sum + " de " + l.rubrica.length * 4 + (n < l.rubrica.length ? " (faltan criterios por evaluar)" : sum >= l.rubrica.length * 3 ? " · ¡Proyecto logrado!" : " · Revisa los criterios con 1 o 2 y mejóralos.") : "Evalúa cada criterio con honestidad."; };
      rb.addEventListener("change", actualizar); rb.addEventListener("input", actualizar); actualizar();
    }
    var qc = app.querySelector(".quiz-cont");
    var crear = function () { return { id: "l-" + l.id, preguntas: l.quiz.map(function (q) { return Q.preparar(q); }), modo: "inmediato", alTerminar: function (pct) { P.registrarQuiz("l-" + l.id, pct); actualizarEstado(); }, regenerar: crear }; };
    Q.montar(qc, crear());
    function actualizarEstado() { var c = P.completada(l.id), b = document.getElementById("marcar"), e = document.getElementById("estado-l"); if (b) b.textContent = c ? T.btn.desmarcar : T.btn.marcar; if (e) e.innerHTML = c ? '<span class="hecho">✓ ' + T.varios.completada + "</span>" : "Para completar la lección, llega al final y responde el mini-quiz."; }
    document.getElementById("marcar").onclick = function () { P.marcar(l.id, !P.completada(l.id)); actualizarEstado(); };
    var fin = document.getElementById("final-leccion");
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (en) { if (en.some(function (e) { return e.isIntersecting; })) { P.llegoAlFinal(l.id); actualizarEstado(); io.disconnect(); } }); io.observe(fin); vigilantes.push(io); }
    else P.llegoAlFinal(l.id);
    actualizarEstado();
  };

  R.quiz = function (id) {
    var m = modulo(id); if (!m) return R.noEncontrado();
    titulo("Quiz M" + m.n); var diag = m.n === 0, apr = m.aprobar || 70;
    app.innerHTML = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n, "#/modulo/" + m.id], ["Quiz"]]) + "<h1>" + (diag ? "Quiz diagnóstico" : "Quiz del módulo M" + m.n) + '</h1><p class="lead">' + esc(m.titulo) + " · " + (m.quizN || 15) + " preguntas · " + m.quizMin + " min" + (diag ? " · sin calificación" : " · se aprueba con el " + apr + " %") + (m.criticas ? " · las preguntas críticas deben acertarse todas" : "") + '.</p><p class="sim-nota">Las preguntas se eligen al azar y algunas tienen valores distintos en cada intento. Responde todas y pulsa «Calificar».</p><div id="qz"></div>';
    var crear = function () { return { id: "m-" + m.id, preguntas: Q.quizModulo(m), modo: "final", aprobar: diag ? 0 : apr, criticas: !!m.criticas, enlaceLeccion: true, regenerar: crear,
      alTerminar: function (pct, ok) { P.registrarQuiz("m-" + m.id, (diag || ok) ? pct : Math.min(pct, apr - 1)); var pie = document.querySelector("#qz .pie-quiz");
        if (diag && pie) pie.insertAdjacentHTML("beforeend", '<div class="recuadro"><p><b>Recomendación:</b> ' + (pct >= 80 ? "ya conoces muchos conceptos: puedes seguir la ruta exprés o ir directo a los módulos que te interesen." : pct >= 40 ? "sigue la ruta completa; los primeros módulos te resultarán rápidos." : "empieza por el Nivel 1 con calma: el curso está pensado para empezar desde cero.") + ' <a href="#/curso">Ir al mapa del curso</a>.</p></div>');
        else if (ok && pie) pie.insertAdjacentHTML("beforeend", '<div class="recuadro bien"><p>Aprobaste el módulo M' + m.n + ". " + (C.modulos.some(function (x) { return x.nivel === m.nivel && x.n > m.n; }) ? "" : '¿Listo para el <a href="#/examen/' + m.nivel + '">examen del Nivel ' + m.nivel + "</a>?") + "</p></div>");
      } }; };
    Q.montar(document.getElementById("qz"), crear());
  };

  R.examenes = function () {
    titulo("Exámenes de nivel");
    app.innerHTML = migas([["Inicio", "#/"], ["Exámenes de nivel"]]) + '<h1>Exámenes de nivel</h1><p class="lead">Cada nivel termina con un examen de ' + C.examenes.n + " preguntas de todos sus módulos (" + C.examenes.min + " min, se aprueba con el " + C.examenes.aprobar + ' %). Si apruebas el examen y los quizzes de los módulos del nivel, obtienes su certificado.</p><div class="rejilla">' +
      C.niveles.filter(function (n) { return n.n > 0 && C.modulos.some(function (m) { return m.nivel === n.n; }); }).map(function (n) { var e = P.examenNivel(n.n), a = P.avanceNivel(n.n); return tarjeta("#/examen/" + n.n, "Nivel " + n.n, n.nombre, e.q ? "Mejor resultado: " + e.q.mejor + " %" + (e.aprobado ? " ✓" : "") : "Sin intentos todavía.", "<p>Quizzes de módulo aprobados: " + a.aprobados + " de " + a.modulos + "</p>"); }).join("") + "</div>";
  };
  R.examen = function (arg) {
    var n = +arg, niv = C.niveles[n]; if (!niv || !n || !C.modulos.some(function (m) { return m.nivel === n; })) return R.noEncontrado();
    titulo("Examen del Nivel " + n);
    app.innerHTML = migas([["Inicio", "#/"], ["Exámenes", "#/examenes"], ["Nivel " + n]]) + "<h1>Examen del Nivel " + n + '</h1><p class="lead">' + esc(niv.nombre) + " · " + C.examenes.n + " preguntas · " + C.examenes.min + " min · se aprueba con el " + C.examenes.aprobar + ' %.</p><div id="qz"></div>';
    var crear = function () { return { id: "n-" + n, preguntas: Q.examenNivel(n), modo: "final", aprobar: C.examenes.aprobar, enlaceLeccion: true, regenerar: crear, alTerminar: function (pct, ok) { P.registrarQuiz("n-" + n, ok ? pct : Math.min(pct, C.examenes.aprobar - 1)); var a = P.avanceNivel(n), pie = document.querySelector("#qz .pie-quiz"); if (ok && pie) pie.insertAdjacentHTML("beforeend", '<div class="recuadro bien"><p>Aprobaste el examen del Nivel ' + n + ". " + (a.completo ? '<a href="#/certificado/nivel-' + n + '">Ver el certificado del nivel</a>.' : "Para el certificado del nivel aprueba también los quizzes de sus módulos (" + a.aprobados + " de " + a.modulos + ").") + "</p></div>"); } }; };
    Q.montar(document.getElementById("qz"), crear());
  };
  R["examen-final"] = function () {
    titulo("Examen final");
    app.innerHTML = migas([["Inicio", "#/"], ["Examen final"]]) + '<h1>Examen final</h1><p class="lead">50 preguntas de todos los niveles · 60 minutos · se aprueba con el 75 %. Al aprobar obtienes el certificado del curso.</p><div id="qz"></div>';
    var crear = function () { return { id: "examen-final", preguntas: Q.examenFinal(), modo: "final", aprobar: 75, enlaceLeccion: true, regenerar: crear, alTerminar: function (pct, ok) { P.registrarQuiz("examen-final", pct); if (ok) document.querySelector("#qz .pie-quiz").insertAdjacentHTML("beforeend", '<div class="recuadro bien"><p>¡Felicidades! <a href="#/certificado">Obtén tu certificado</a>.</p></div>'); } }; };
    Q.montar(document.getElementById("qz"), crear());
  };

  R.certificado = function (cual) {
    titulo("Certificados"); var d = P.datos(), nivel = cual && /^nivel-\d$/.test(cual) ? +cual.slice(6) : null, f = P.quiz("examen-final"), ok, que;
    if (nivel !== null) { if (!C.niveles[nivel] || !nivel) return R.noEncontrado(); var a = P.avanceNivel(nivel); ok = a.completo; que = "el Nivel " + nivel + ": " + C.niveles[nivel].nombre; }
    else { ok = !!(f && f.mejor >= 75); que = "el curso completo «" + T.sitio + "» (" + hm(minCurso()) + ")"; }
    var h = migas([["Inicio", "#/"], ["Certificados"]]) + "<h1>Certificados</h1>";
    var niveles = C.niveles.filter(function (n) { return n.n > 0 && C.modulos.some(function (m) { return m.nivel === n.n; }); }).map(function (n) { var a = P.avanceNivel(n.n); return '<li><a href="#/certificado/nivel-' + n.n + '">Nivel ' + n.n + ": " + esc(n.nombre) + "</a> " + (a.completo ? '<span class="hecho">✓ disponible</span>' : '<span class="estado">(' + a.aprobados + " de " + a.modulos + " quizzes · examen " + (a.examen ? "✓" : "pendiente") + ")</span>") + "</li>"; }).join("");
    h += '<div class="no-imp"><ul><li><a href="#/certificado">Curso completo</a> ' + (f && f.mejor >= 75 ? '<span class="hecho">✓ disponible</span>' : '<span class="estado">(aprueba el examen final)</span>') + "</li>" + niveles + "</ul></div>";
    if (!ok) { h += '<div class="recuadro aviso"><p>Todavía no está disponible el certificado de ' + esc(que) + ". " + (nivel !== null ? "Aprueba los quizzes de todos los módulos del nivel y su <a href=\"#/examen/" + nivel + "\">examen de nivel</a>." : '<a href="#/examen-final">Aprueba el examen final</a> con el 75 % o más.') + "</p></div>"; app.innerHTML = h; return; }
    var fecha = new Date().toLocaleDateString("es", { year: "numeric", month: "long", day: "numeric" });
    h += '<div class="no-imp"><label for="nombre-cert">Tu nombre (se guarda solo en este navegador)</label><input id="nombre-cert" type="text" value="' + esc(d.certNombre) + '" style="width:100%;max-width:28rem"></div>' +
      '<div class="certificado" id="cert"><p>Certificado de finalización</p><h1>' + esc(T.sitio) + '</h1><p>Se otorga a</p><p class="cert-nombre" id="cert-nombre">' + esc(d.certNombre || "—") + "</p><p>por completar " + esc(que) + (nivel === null && f ? ", con un " + f.mejor + " % en el examen final" : "") + ".</p><p>" + fecha + '</p><p class="sim-nota">Certificado de autoaprendizaje sin valor oficial.</p></div><div class="botones no-imp"><button class="btn" onclick="window.print()">' + T.btn.imprimir + "</button></div>";
    app.innerHTML = h;
    document.getElementById("nombre-cert").addEventListener("input", function (e) { P.set("certNombre", e.target.value); document.getElementById("cert-nombre").textContent = e.target.value || "—"; });
  };

  function tarjetasSims() { return '<div class="rejilla">' + Object.keys(C.sims).map(function (k) { var s = C.sims[k], m = modulo(s.m); return tarjeta("#/simulacion/" + k, k, s.t, s.d, m ? "<p>M" + m.n + "</p>" : ""); }).join("") + "</div>"; }
  function tarjetasHerr() { return '<div class="rejilla">' + Object.keys(C.herr).map(function (k) { var s = C.herr[k]; return tarjeta("#/herramienta/" + k, k, s.t, s.d); }).join("") + "</div>"; }
  R.laboratorio = function () {
    titulo("Laboratorio virtual");
    app.innerHTML = migas([["Inicio", "#/"], ["Laboratorio"]]) + '<h1>Laboratorio virtual</h1><p class="lead">' + Object.keys(C.sims).length + " simuladores y " + Object.keys(C.herr).length + ' calculadoras con pasos. Todas las tiendas, productos y proveedores de los simuladores son ficticios.</p><div class="botones"><a class="btn sec" href="#/simulaciones">Solo simuladores</a><a class="btn sec" href="#/herramientas">Solo calculadoras</a></div><h2>Simuladores</h2>' + tarjetasSims() + "<h2>Calculadoras</h2>" + tarjetasHerr();
  };
  R.simulaciones = function () { titulo("Simuladores"); app.innerHTML = migas([["Inicio", "#/"], ["Laboratorio", "#/laboratorio"], ["Simuladores"]]) + "<h1>Simuladores</h1>" + tarjetasSims(); };
  R.herramientas = function () { titulo("Calculadoras"); app.innerHTML = migas([["Inicio", "#/"], ["Laboratorio", "#/laboratorio"], ["Calculadoras"]]) + '<h1>Calculadoras</h1><p class="lead">Todas muestran el resultado, los pasos del cálculo y una interpretación.</p>' + tarjetasHerr(); };
  function usos(campo, id) { return todas().filter(function (x) { return lista(x.l[campo]).indexOf(id) >= 0; }); }
  function listaUsos(u) { return u.length ? "<h2>Lecciones que la usan</h2><ul>" + u.map(function (x) { return '<li><a href="#/leccion/' + x.l.id + '">' + lid(x.l.id) + " " + esc(x.l.t) + "</a></li>"; }).join("") + "</ul>" : ""; }
  R.simulacion = function (id) {
    var s = C.sims[id]; if (!s) return R.noEncontrado(); titulo(s.t); var m = modulo(s.m);
    app.innerHTML = migas([["Inicio", "#/"], ["Laboratorio", "#/laboratorio"], [s.t]]) + "<h1>" + id + " · " + esc(s.t) + "</h1>" + (m ? '<p>Se estudia en <a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a>.</p>" : "") + '<div id="sim-cont"></div>';
    montarSim(document.getElementById("sim-cont"), id, true);
    app.insertAdjacentHTML("beforeend", listaUsos(usos("sim", id)));
  };
  R.herramienta = function (id) {
    var s = C.herr[id]; if (!s) return R.noEncontrado(); titulo(s.t); var m = modulo(s.m);
    app.innerHTML = migas([["Inicio", "#/"], ["Calculadoras", "#/herramientas"], [s.t]]) + "<h1>" + id + " · " + esc(s.t) + "</h1>" + (m ? '<p>Se estudia en <a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a>.</p>" : "") + '<div id="herr-cont"></div>';
    window.HERR.render(document.getElementById("herr-cont"), id);
    app.insertAdjacentHTML("beforeend", listaUsos(usos("herr", id)));
  };
  R.glosario = function (term) {
    titulo("Glosario"); var g = (window.GLOSARIO || []).slice().sort(function (a, b) { return a.t.localeCompare(b.t, "es"); });
    var letras = {}; g.forEach(function (x) { var L = B.norm(x.t).trim()[0].toUpperCase(); if (/\d/.test(L)) L = "0–9"; (letras[L] = letras[L] || []).push(x); });
    var h = migas([["Inicio", "#/"], ["Glosario"]]) + "<h1>Glosario</h1><p class=\"lead\">" + g.length + ' términos de administración de tiendas, con enlace a la lección donde se explican.</p><label for="filtro-glos">Filtrar términos</label><input id="filtro-glos" type="search" style="width:100%;max-width:28rem" placeholder="Escribe para filtrar…"><p class="chip-grupo">' + Object.keys(letras).map(function (L) { return '<a class="chip" href="#/glosario?ir=letra-' + encodeURIComponent(L) + '">' + L + "</a>"; }).join("") + "</p>";
    h += Object.keys(letras).map(function (L) { return '<h2 id="letra-' + L + '">' + L + '</h2><dl class="glos-lista">' + letras[L].map(function (x) { var le = x.lec && leccion(x.lec); return '<div class="glos-item" id="g-' + slug(x.t) + '"><dt><b>' + esc(x.t) + "</b>" + (x.sin && x.sin.length ? ' <span class="estado">(también: ' + esc(x.sin.join(", ")) + ")</span>" : "") + "</dt><dd>" + inline(x.d) + (le ? ' <a href="#/leccion/' + x.lec + '">→ Lección ' + lid(x.lec) + "</a>" : "") + "</dd></div>"; }).join("") + "</dl>"; }).join("");
    app.innerHTML = h;
    document.getElementById("filtro-glos").addEventListener("input", function (e) { var q = B.norm(e.target.value).trim(); app.querySelectorAll(".glos-item").forEach(function (it) { it.hidden = q && B.norm(it.textContent).indexOf(q) < 0; }); });
    if (term) { var el = document.getElementById("g-" + term); if (el) { el.classList.add("resaltado"); irA("g-" + term); } }
  };
  function estTag(e) { return e === "O" ? "{oficial}" : e === "S" ? "{secundaria}" : "{nv}"; }
  R.empresas = function (id) {
    titulo("Empresas de ejemplo"); var E = window.EMPRESAS || [];
    var h = migas([["Inicio", "#/"], ["Empresas de ejemplo"]]) + '<h1>Empresas de ejemplo</h1><p class="lead">' + E.length + ' fichas de empresas reales que se usan como ejemplo en el curso. Se describen con datos públicos y su fuente; el curso no recomienda ninguna marca. <a href="#/datos">Ver la tabla de datos y su estado</a>.</p><p class="chip-grupo">' + E.map(function (e) { return '<a class="chip" href="#/empresas/' + e.id + '">' + esc(e.n) + "</a>"; }).join("") + "</p>";
    h += E.map(function (e) { return '<article class="panel" id="e-' + e.id + '"><h2 style="margin-top:0">' + esc(e.n) + ' <small class="estado">· ' + esc(e.tipo) + "</small></h2><p><b>" + inline(e.res) + "</b></p>" + md(e.txt) + (e.datos && e.datos.length ? '<div class="tabla"><table><thead><tr><th>Dato</th><th>Valor</th><th>Estado</th><th>Fuente</th></tr></thead><tbody>' + e.datos.map(function (d) { return "<tr><td>" + inline(d[0]) + "</td><td>" + inline(d[1]) + "</td><td>" + inline(estTag(d[2])) + "</td><td>" + (d[4] ? inline("[" + d[3] + "](" + d[4] + ")") : esc(d[3])) + "</td></tr>"; }).join("") + "</tbody></table></div>" : "") + (e.lec ? "<p>Se estudia en: " + e.lec.map(function (l) { var x = leccion(l); return x ? '<a href="#/leccion/' + l + '">' + lid(l) + " " + esc(x.l.t) + "</a>" : ""; }).join(" · ") + "</p>" : "") + "</article>"; }).join("");
    app.innerHTML = h; if (id) irA("e-" + id);
  };
  R.datos = function () {
    titulo("Datos que debes verificar"); var D = window.FUENTES || [];
    var n = { O: 0, S: 0, NV: 0 }; D.forEach(function (d) { n[d.e]++; });
    var h = migas([["Inicio", "#/"], ["Datos que debes verificar"]]) + '<h1>Datos que debes verificar</h1><p class="lead">Todas las cifras reales del curso, con su fuente, fecha y estado. Revisión: diciembre de 2026. Las cifras cambian: antes de tomar una decisión, consulta la fuente original.</p><div class="recuadro"><p>' + inline("{oficial} " + n.O + " datos de fuentes oficiales (gobierno, leyes, informes de la empresa) · {secundaria} " + n.S + " datos de prensa o firmas especializadas · {nv} " + n.NV + " datos que no se pudieron verificar y se muestran solo como referencia.") + "</p></div>";
    var temas = {}; D.forEach(function (d) { (temas[d.tema] = temas[d.tema] || []).push(d); });
    h += Object.keys(temas).map(function (t) { return "<h2>" + esc(t) + '</h2><div class="tabla"><table><thead><tr><th>Dato</th><th>Valor</th><th>Estado</th><th>Fuente y fecha</th><th>Lección</th></tr></thead><tbody>' + temas[t].map(function (d) { return "<tr><td>" + inline(d.dato) + "</td><td>" + inline(d.valor) + "</td><td>" + inline(estTag(d.e)) + "</td><td>" + (d.url ? inline("[" + d.fuente + "](" + d.url + ")") : esc(d.fuente)) + (d.fecha ? " · " + esc(d.fecha) : "") + "</td><td>" + (d.lec && leccion(d.lec) ? '<a href="#/leccion/' + d.lec + '">' + lid(d.lec) + "</a>" : "—") + "</td></tr>"; }).join("") + "</tbody></table></div>"; }).join("");
    app.innerHTML = h;
  };
  R.mitos = function () {
    titulo("Mitos y verdades"); var M = window.MITOS || [];
    app.innerHTML = migas([["Inicio", "#/"], ["Mitos y verdades"]]) + '<h1>Mitos y verdades de la tienda</h1><p class="lead">' + M.length + " ideas muy repetidas entre tenderos y emprendedores, y lo que realmente pasa.</p>" + M.map(function (x, i) { return '<article class="panel mito" id="mito-' + i + '"><p class="mito-m"><span class="etq">Mito</span> ' + inline(x.m) + '</p><p><span class="etq ok">Verdad</span> ' + inline(x.v) + "</p>" + (x.lec ? '<p class="estado"><a href="#/leccion/' + x.lec + '">→ Lección ' + lid(x.lec) + "</a></p>" : "") + "</article>"; }).join("");
  };
  R.preguntas = function () {
    titulo("Preguntas frecuentes"); var Fq = window.FAQ || [];
    app.innerHTML = migas([["Inicio", "#/"], ["Preguntas frecuentes"]]) + '<h1>Preguntas frecuentes</h1><p class="lead">' + Fq.length + " dudas comunes con respuesta corta y la lección donde se explica a fondo.</p>" + Fq.map(function (x, i) { return '<details class="panel" id="faq-' + i + '"><summary><b>' + inline(x.p) + "</b></summary>" + md(x.r) + (x.lec && leccion(x.lec) ? '<p class="estado"><a href="#/leccion/' + x.lec + '">→ Lección ' + lid(x.lec) + " " + esc(leccion(x.lec).l.t) + "</a></p>" : "") + "</details>"; }).join("");
  };
  R.formatos = function (id) {
    var Fm = window.FORMATOS || [], f = id && Fm.filter(function (x) { return x.id === id; })[0];
    if (id && !f) return R.noEncontrado();
    if (!f) { titulo("Formatos imprimibles"); app.innerHTML = migas([["Inicio", "#/"], ["Formatos imprimibles"]]) + '<h1>Formatos imprimibles</h1><p class="lead">' + Fm.length + ' hojas listas para imprimir y llenar a mano. Úsalas tal cual o cópialas en un cuaderno o una hoja de cálculo.</p><div class="rejilla">' + Fm.map(function (x) { return tarjeta("#/formatos/" + x.id, "Formato", x.t, x.d); }).join("") + "</div>"; return; }
    titulo(f.t);
    app.innerHTML = migas([["Inicio", "#/"], ["Formatos", "#/formatos"], [f.t]]) + '<div class="formato"><h1>' + esc(f.t) + '</h1><p class="sim-nota no-imp">' + inline(f.d) + (f.lec && leccion(f.lec) ? ' Se explica en la <a href="#/leccion/' + f.lec + '">lección ' + lid(f.lec) + "</a>." : "") + '</p><p>Tienda: ______________________ &nbsp; Fecha: ____ / ____ / ______ &nbsp; Responsable: ______________________</p>' + md(f.md) + '</div><div class="botones no-imp"><button class="btn" onclick="window.print()">' + T.btn.imprimir + "</button></div>";
  };
  R["cambios-2027"] = function () {
    titulo("Qué cambia en 2027");
    app.innerHTML = migas([["Inicio", "#/"], ["Qué cambia en 2027"]]) + "<h1>Qué cambia en 2027</h1>" + md(window.CAMBIOS || "");
  };

  R.progreso = function () {
    titulo("Mi progreso"); var tot = P.avanceTotal(), ins = P.insignias(), sig = siguientePendiente();
    var h = migas([["Inicio", "#/"], ["Mi progreso"]]) + "<h1>Mi progreso</h1>" + (P.disponible() ? '<p class="sim-nota">Tu progreso se guarda automáticamente en este navegador.</p>' : '<div class="recuadro aviso"><p>' + T.varios.almacen + "</p></div>");
    h += '<div class="panel"><p><b>' + tot.hechas + " de " + tot.tot + " lecciones completadas (" + tot.pct + " %)</b> · " + hm(tot.min) + " de estudio.</p>" + barra(tot.pct) + (sig ? '<div class="botones"><a class="btn" href="#/leccion/' + sig + '">' + T.btn.continuar + "</a></div>" : "") + "</div>";
    h += "<h2>Por nivel y módulo</h2>" + C.niveles.map(function (n) { var a = P.avanceNivel(n.n), ex = P.examenNivel(n.n), mods = C.modulos.filter(function (m) { return m.nivel === n.n; }); if (!mods.length) return ""; return "<h3>Nivel " + n.n + ": " + esc(n.nombre) + " · " + a.pct + " %" + (a.completo && n.n > 0 ? ' <span class="hecho">✓</span>' : "") + "</h3>" + (n.n > 0 ? '<p class="estado">Examen del nivel: ' + (ex.q ? ex.q.mejor + " %" + (ex.aprobado ? " ✓" : "") : '<a href="#/examen/' + n.n + '">pendiente</a>') + "</p>" : "") + mods.map(function (m) { var am = P.avanceModulo(m); return '<p style="margin:.3rem 0"><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + '</a> <span class="estado">' + am.hechas + "/" + am.tot + (am.quiz ? " · quiz: " + am.quiz.mejor + " %" : "") + (am.aprobado ? " ✓" : "") + "</span></p>" + barra(am.pct); }).join(""); }).join("");
    h += "<h2>Insignias</h2>" + (ins.length ? '<div class="rejilla insignias">' + ins.map(function (i) { return '<div class="tarjeta"><h3>🏅 ' + esc(i.t) + "</h3><p>" + esc(i.d) + "</p></div>"; }).join("") + "</div>" : "<p>Completa tu primera lección para ganar tu primera insignia.</p>");
    h += '<h2>Copia de seguridad</h2><p>Exporta tu progreso a un archivo para pasarlo a otro aparato o navegador (como un respaldo del punto de venta).</p><div class="botones"><button class="btn sec" id="exp">' + T.btn.exportar + '</button><label class="btn sec" for="imp" style="margin:0">' + T.btn.importar + '</label><input id="imp" type="file" accept=".json,application/json" hidden><button class="btn peligro" id="reini">' + T.btn.reiniciar + '</button></div><p id="msg-prog" class="estado" aria-live="polite"></p>';
    app.innerHTML = h;
    document.getElementById("exp").onclick = function () { var b = new Blob([P.exportar()], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "progreso-abarrotes.json"; document.body.appendChild(a); a.click(); a.remove(); document.getElementById("msg-prog").textContent = "Archivo exportado."; };
    document.getElementById("imp").onchange = function (e) { var fl = e.target.files[0]; if (!fl) return; var r = new FileReader(); r.onload = function () { try { P.importar(r.result); R.progreso(); document.getElementById("msg-prog").textContent = "Progreso importado correctamente."; } catch (er) { document.getElementById("msg-prog").textContent = "No se pudo importar: " + er.message; } }; r.readAsText(fl); };
    document.getElementById("reini").onclick = function () { if (confirm("¿Seguro que quieres borrar todo tu progreso? No se puede deshacer.")) { P.reiniciar(); R.progreso(); } };
  };
  R.ajustes = function () {
    titulo("Ajustes");
    app.innerHTML = migas([["Inicio", "#/"], ["Ajustes"]]) + '<h1>Ajustes</h1><div class="panel campos"><div class="campo"><label for="aj-tema">Tema</label><select id="aj-tema"><option value="">Automático (según el sistema)</option><option value="light">Claro</option><option value="dark">Oscuro</option></select></div><div class="campo"><label for="aj-ruta">Ruta de aprendizaje</label><select id="aj-ruta">' + C.rutas.map(function (r) { return '<option value="' + r.id + '"' + (P.pref("ruta") === r.id ? " selected" : "") + ">" + esc(r.nombre) + "</option>"; }).join("") + '</select></div></div><p class="sim-nota" id="aj-msg" aria-live="polite">Los cambios se guardan al momento.</p>';
    var tm = document.getElementById("aj-tema"); try { tm.value = localStorage.getItem("abarrotes-tema") || ""; } catch (e) { }
    tm.onchange = function (e) { ponerTema(e.target.value || null); document.getElementById("aj-msg").textContent = "Guardado."; };
    document.getElementById("aj-ruta").onchange = function (e) { P.pref("ruta", e.target.value); document.getElementById("aj-msg").textContent = "Guardado."; };
  };
  R.acerca = function () {
    titulo("Acerca del curso");
    app.innerHTML = migas([["Inicio", "#/"], ["Acerca"]]) + "<h1>Acerca del curso</h1>" + md("Curso de autoaprendizaje en español sobre cómo administrar una tienda de abarrotes, un minisúper, una tienda de conveniencia de cadena o un puesto de mercado: " + C.modulos.length + " módulos, " + todas().length + " lecciones, " + Object.keys(C.sims).length + " simuladores y " + Object.keys(C.herr).length + " calculadoras, con una duración estimada de " + hm(minCurso()) + ".\n\nEl sitio funciona sin internet: abre `index.html` en cualquier navegador. Tu progreso se guarda solo en tu navegador; no se envía a ningún servidor.\n\n### Convenciones\n- Pesos mexicanos con punto decimal y coma de miles, como en los tickets: $1,250.50. Las calculadoras aceptan coma o punto.\n- «Abarrotes Doña Lupe» y todos los proveedores, productos y personas de los ejemplos y simuladores son **ficticios**.\n- Las empresas reales aparecen solo como ejemplos, con datos públicos, sin recomendarlas.\n- Cada cifra real lleva fuente, fecha y una etiqueta: {oficial} {secundaria} {nv}. Ver [Datos que debes verificar](#/datos).\n\n### Aviso importante\n?> Las lecciones de impuestos (Nivel 3), de empleados (M22) y de franquicias (Nivel 7) son **educación general**, no asesoría fiscal, laboral ni legal. Las leyes y tasas cambian: confirma con un contador, un abogado y en las páginas oficiales (sat.gob.mx, imss.gob.mx, profeco.gob.mx).\n\n### Seguridad\n!> Ante un asalto, la regla es proteger la vida: no resistas. Ante una extorsión, no negocies solo: llama al 089 (denuncia anónima) o al 911.\n\n### Accesibilidad\nEl sitio se puede usar con teclado, respeta la preferencia de movimiento reducido y tiene modo claro y oscuro. Pulsa la tecla «/» para ir al buscador.");
  };

  R.buscar = function (_, qs) {
    var q = qs.q || "", tipo = qs.tipo || ""; titulo("Buscar");
    var h = migas([["Inicio", "#/"], ["Buscar"]]) + '<h1>Buscar</h1><form id="bform" role="search"><label for="bq">Buscar lecciones y temas</label><div class="entrada-num"><input id="bq" type="search" value="' + esc(q) + '" style="flex:1;min-width:12rem"><button class="btn" type="submit">Buscar</button></div></form>';
    var tipos = ["", "leccion", "modulo", "herramienta", "simulacion", "glosario", "empresa", "faq", "formato", "mito"];
    h += '<div class="chip-grupo" role="group" aria-label="Filtrar por tipo">' + tipos.map(function (t) { return '<a class="chip' + (t === tipo ? " on" : "") + '" href="#/buscar?q=' + encodeURIComponent(q) + "&tipo=" + t + '">' + (t ? T.tipos[t] : "Todo") + "</a>"; }).join("") + "</div>";
    if (q) {
      var resp = B.respuesta(q);
      if (resp && !tipo) h += '<div class="recuadro bien respuesta-rapida"><p><b>' + esc(resp.t) + ":</b> " + inline(resp.d) + (resp.lec && leccion(resp.lec) ? ' <a href="#/leccion/' + resp.lec + '">Ver la lección ' + lid(resp.lec) + "</a>" : "") + "</p></div>";
      var r = B.buscar(q, tipo ? { tipo: tipo } : null);
      if (r.length) h += '<p class="estado">' + r.length + " " + T.varios.resultados + '</p><div class="resultados">' + r.slice(0, 60).map(function (it) { return '<a class="tarjeta" href="' + it.ruta + '" style="margin:.5rem 0"><span class="etq">' + T.tipos[it.tipo] + "</span>" + (it.sub ? '<span class="estado">' + esc(it.sub) + "</span>" : "") + "<h3>" + B.resaltar(it.titulo, q) + "</h3>" + (it.desc ? "<p>" + B.resaltar(String(it.desc).replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, "$1").replace(/\*/g, "").slice(0, 180), q) + "</p>" : "") + "</a>"; }).join("") + "</div>";
      else { var s = B.sugerir(q); h += "<p>" + T.varios.sinResultados + " «" + esc(q) + "».</p>" + (s.length ? "<p>" + T.varios.quizas + " " + s.map(function (w) { return '<a href="#/buscar?q=' + encodeURIComponent(w) + '">' + esc(w) + "</a>"; }).join(", ") + "</p>" : ""); }
    } else h += "<p>Prueba con: " + ["arqueo de caja", "merma", "RESICO", "factura global", "punto de reorden", "markup", "OXXO", "fiado"].map(function (w) { return '<a href="#/buscar?q=' + encodeURIComponent(w) + '">' + w + "</a>"; }).join(", ") + ".</p>";
    app.innerHTML = h;
    document.getElementById("bform").onsubmit = function (e) { e.preventDefault(); location.hash = "#/buscar?q=" + encodeURIComponent(document.getElementById("bq").value) + "&tipo=" + tipo; };
    if (!q) document.getElementById("bq").focus();
  };
  R.noEncontrado = function () { titulo("Página no encontrada"); app.innerHTML = '<h1>Página no encontrada</h1><p>Esa dirección no existe. <a href="#/">Volver al inicio</a> o <a href="#/buscar">buscar</a>.</p>'; };

  // ---------- Rutas ----------
  function parseQS(h) { var i = h.indexOf("?"), o = {}; if (i < 0) return o; h.slice(i + 1).split("&").forEach(function (p) { var kv = p.split("="); if (kv[0]) o[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\+/g, " ")); }); return o; }
  function irA(id) { setTimeout(function () { var el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start" }); }, 30); }
  var vigilantes = [];
  function router() {
    vigilantes.forEach(function (v) { v.disconnect(); }); vigilantes = [];
    if (window.SIMS && window.SIMS._parar) window.SIMS._parar();
    var h = location.hash.replace(/^#\/?/, ""), qs = parseQS(h), sinQ = h.split("?")[0], ancla = null;
    if (sinQ.indexOf("#") >= 0) { ancla = sinQ.split("#")[1]; sinQ = sinQ.split("#")[0]; }
    var partes = sinQ.split("/"), r = partes[0] || "", arg = partes.slice(1).map(decodeURIComponent).join("/");
    cerrarMenu(); cerrarSug();
    (R[r] || R.noEncontrado)(arg, qs);
    document.querySelectorAll(".bottombar a, .mainnav a").forEach(function (a) { var d = a.getAttribute("data-r"); a.classList.toggle("on", d === r); if (d === r) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (qs.ir) irA(qs.ir); else if (ancla) irA(ancla); else window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  // ---------- Tema ----------
  var btnTema = document.getElementById("tema");
  function temaActual() { return document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  function ponerTema(t) { if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); try { if (t) localStorage.setItem("abarrotes-tema", t); else localStorage.removeItem("abarrotes-tema"); } catch (e) { } actualizarBtnTema(); window.dispatchEvent(new Event("cambio-tema")); }
  function actualizarBtnTema() { var d = temaActual() === "dark"; btnTema.textContent = d ? "☀" : "☾"; btnTema.setAttribute("aria-label", d ? "Cambiar a modo claro" : "Cambiar a modo oscuro"); }
  btnTema.onclick = function () { ponerTema(temaActual() === "dark" ? "light" : "dark"); };
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { actualizarBtnTema(); window.dispatchEvent(new Event("cambio-tema")); }); } catch (e) { }
  actualizarBtnTema();
  window.ponerTema = ponerTema;

  // ---------- Menú ----------
  var menuBtn = document.getElementById("menubtn"), menu = document.getElementById("menu");
  document.getElementById("mainnav").innerHTML = T.nav.map(function (n) { return '<a href="#/' + n[0] + '" data-r="' + n[0] + '">' + n[1] + "</a>"; }).join("");
  menu.innerHTML = Object.keys(T.menu).map(function (g) { return '<p class="grupo">' + g + "</p>" + T.menu[g].map(function (n) { return '<a href="#/' + n[0] + '">' + n[1] + "</a>"; }).join(""); }).join("") + '<p class="grupo">Módulos</p>' + C.modulos.map(function (m) { return '<a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a>"; }).join("");
  function cerrarMenu() { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "☰"; menuBtn.setAttribute("aria-label", "Abrir el menú"); }
  menuBtn.onclick = function () { var abrir = menu.hidden; menu.hidden = !abrir; menuBtn.setAttribute("aria-expanded", String(abrir)); menuBtn.textContent = abrir ? "✕" : "☰"; menuBtn.setAttribute("aria-label", abrir ? "Cerrar el menú" : "Abrir el menú"); };

  // ---------- Buscador en vivo ----------
  var qIn = document.getElementById("q"), sug = document.getElementById("sugerencias"), sel = -1;
  function cerrarSug() { sug.hidden = true; sel = -1; qIn.setAttribute("aria-expanded", "false"); }
  function pintarSug() {
    var q = qIn.value.trim(); if (q.length < 2) { cerrarSug(); return; }
    var r = B.buscar(q).slice(0, 8);
    sug.innerHTML = r.length ? r.map(function (it, k) { return '<a role="option" id="sug-' + k + '" href="' + it.ruta + '"><span class="etq">' + T.tipos[it.tipo] + "</span>" + B.resaltar(it.titulo, q) + (it.sub ? "<small>" + esc(it.sub) + "</small>" : "") + "</a>"; }).join("") + '<a href="#/buscar?q=' + encodeURIComponent(q) + '"><b>Ver todos los resultados</b></a>' : '<a href="#/buscar?q=' + encodeURIComponent(q) + '">' + T.varios.sinResultados + " «" + esc(q) + "»</a>";
    sug.hidden = false; sel = -1; qIn.setAttribute("aria-expanded", "true");
  }
  qIn.addEventListener("input", pintarSug);
  qIn.addEventListener("keydown", function (e) {
    var it = sug.querySelectorAll("a"); if (sug.hidden || !it.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + it.length) % it.length; it.forEach(function (a, k) { a.classList.toggle("sel", k === sel); }); qIn.setAttribute("aria-activedescendant", it[sel].id || ""); }
    else if (e.key === "Escape") cerrarSug();
  });
  document.getElementById("searchform").addEventListener("submit", function (e) { e.preventDefault(); var it = sug.querySelectorAll("a"); if (sel >= 0 && it[sel]) location.hash = it[sel].getAttribute("href"); else location.hash = "#/buscar?q=" + encodeURIComponent(qIn.value); qIn.blur(); cerrarSug(); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) cerrarSug(); });
  document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); qIn.focus(); } });

  // ---------- Inicio ----------
  if (!P.disponible()) document.getElementById("aviso-almacen").hidden = false;
  B.construir();
  window.addEventListener("hashchange", router);
  router();
  window.APP = { router: router, md: md, inline: inline, leccion: leccion, hm: hm, minModulo: minModulo, minCurso: minCurso };
})();
