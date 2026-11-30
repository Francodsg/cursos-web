// Aplicación: rutas con #, páginas, lecciones, aviso médico, tema claro/oscuro, menú y buscador en vivo.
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
  function minModulo(m) { return m.lecciones.reduce(function (s, l) { return s + l.min; }, 0) + (m.quizMin || 0) + (m.finalMin || 0); }
  function minTotal() { return C.modulos.reduce(function (s, m) { return s + minModulo(m); }, 0); }
  function titulo(t) { document.title = (t ? t + " · " : "") + T.sitio; }
  function lista(arr) { return arr && arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul>" : ""; }

  // ---------- Mini lenguaje de marcas ----------
  var GLOS = {}; (window.GLOSARIO || []).forEach(function (g) { GLOS[slug(g.t)] = g; (g.sin || []).forEach(function (s) { GLOS[slug(s)] = g; }); });
  function inline(s) {
    s = esc(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>").replace(/\x60([^\x60]+)\x60/g, "<code>$1</code>");
    s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, t, txt) { var g = GLOS[slug(t)]; return g ? '<a class="glos" href="#/glosario/' + slug(g.t) + '" title="' + esc(g.d) + '">' + (txt || t) + "</a>" : (txt || t); });
    s = s.replace(/\[([^\]]+)\]\((#[^)\s]+)\)/g, '<a href="$2">$1</a>');
    return s;
  }
  function md(txt) {
    if (!txt) return "";
    var lineas = String(txt).replace(/\r/g, "").split("\n"), out = [], i = 0;
    while (i < lineas.length) {
      var l = lineas[i];
      if (!l.trim()) { i++; continue; }
      var m;
      if ((m = l.match(/^(#{2,3}) (.*)/))) { var tag = m[1].length === 2 ? "h3" : "h4"; out.push("<" + tag + ' id="s-' + slug(m[2]) + '">' + inline(m[2]) + "</" + tag + ">"); i++; continue; }
      if (/^(>|!>|\?>|\+>) /.test(l)) {
        var cls = l[0] === "!" ? "peligro" : l[0] === "?" ? "aviso" : l[0] === "+" ? "bien" : "", buf = [];
        while (i < lineas.length && /^(>|!>|\?>|\+>) /.test(lineas[i])) { buf.push(lineas[i].replace(/^(>|!>|\?>|\+>) /, "")); i++; }
        out.push('<div class="recuadro ' + cls + '"><p>' + buf.map(inline).join("<br>") + "</p></div>"); continue;
      }
      if (/^\|/.test(l)) {
        var filas = []; while (i < lineas.length && /^\|/.test(lineas[i])) { filas.push(lineas[i]); i++; }
        filas = filas.filter(function (f) { return !/^\|\s*-/.test(f); }).map(function (f) { return f.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); });
        out.push('<div class="tabla"><table><thead><tr>' + filas[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + filas.slice(1).map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"); continue;
      }
      if (/^- /.test(l)) { var it = []; while (i < lineas.length && /^- /.test(lineas[i])) { it.push("<li>" + inline(lineas[i].slice(2)) + "</li>"); i++; } out.push("<ul>" + it.join("") + "</ul>"); continue; }
      if (/^\d+\. /.test(l)) { var it2 = []; while (i < lineas.length && /^\d+\. /.test(lineas[i])) { it2.push("<li>" + inline(lineas[i].replace(/^\d+\. /, "")) + "</li>"); i++; } out.push("<ol>" + it2.join("") + "</ol>"); continue; }
      var par = []; while (i < lineas.length && lineas[i].trim() && !/^(#{2,3} |>|!>|\?>|\+>|\||- |\d+\. )/.test(lineas[i])) { par.push(lineas[i]); i++; }
      out.push("<p>" + inline(par.join(" ")) + "</p>");
    }
    return out.join("\n");
  }
  window.MD = md;

  // ---------- Simulaciones, calculadoras y herramientas incrustadas ----------
  function montar(cont, tipo, id, propia) {
    var cat = tipo === "sim" ? C.sims : tipo === "calc" ? C.calcs : C.herrs, s = cat[id]; if (!s) return;
    var ruta = tipo === "sim" ? "simulacion" : tipo === "calc" ? "calculadora" : "herramienta";
    var w = document.createElement("section"); w.className = "sim"; w.setAttribute("data-" + tipo, id);
    w.innerHTML = '<div class="sim-cab"><h3>' + id + " · " + esc(s.t) + "</h3>" + (propia ? "" : '<a href="#/' + ruta + "/" + id + '">Abrir en pantalla completa</a>') + '</div><p class="sim-nota">' + esc(s.d) + "</p>" + (tipo === "calc" ? '<p class="franja-medica">Estimación general con fines educativos: no es una indicación personal ni un diagnóstico.</p>' : "") + '<div class="sim-cuerpo"></div>';
    cont.appendChild(w);
    var fn = tipo === "sim" ? window.SIMS && window.SIMS[id] : tipo === "calc" ? window.CALC && window.CALC.render : window.HERR && window.HERR[id];
    try { if (tipo === "calc") fn(w.querySelector(".sim-cuerpo"), id); else fn(w.querySelector(".sim-cuerpo")); }
    catch (e) { w.querySelector(".sim-cuerpo").innerHTML = '<p class="error-campo">No se pudo cargar este elemento.</p>'; if (window.console) console.error(e); }
  }
  function aLista(v) { return Array.isArray(v) ? v : v ? [v] : []; }

  // ---------- Páginas ----------
  var R = {};
  function migas(arr) { return '<nav class="migas" aria-label="Ruta">' + arr.map(function (a) { return a[1] ? '<a href="' + a[1] + '">' + esc(a[0]) + "</a>" : esc(a[0]); }).join(" › ") + "</nav>"; }
  function barra(p, etq) { return '<div class="barra" role="progressbar" aria-label="' + esc(etq || "Avance") + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>'; }
  function siguientePendiente() {
    var d = P.datos(); if (d.ultima && leccion(d.ultima) && !P.completada(d.ultima)) return d.ultima;
    var t = todas(); for (var i = 0; i < t.length; i++) if (!P.completada(t[i].l.id)) return t[i].l.id; return null;
  }
  function franja() { return '<p class="franja-medica">⚕️ ' + esc(T.aviso) + ' <a href="#/cuando-consultar">Cuándo ir al médico</a>.</p>'; }
  function tarjeta(ruta, etq, t, d) { return '<a class="tarjeta" href="' + ruta + '"><span class="etq">' + esc(etq) + "</span><h3>" + esc(t) + "</h3><p>" + esc(d) + "</p></a>"; }

  R[""] = function () {
    titulo(""); var tot = P.avanceTotal(), sig = siguientePendiente(), lecs = todas().length;
    var h = '<section class="hero"><h1>Cómo funciona el cuerpo humano</h1><p class="lead"><b>Sueño, energía y salud.</b> Un curso completo en español para entender tu cuerpo por dentro y cuidarlo en la vida diaria: ' + C.modulos.length + " módulos, " + lecs + " lecciones, " + Object.keys(C.sims).length + " simulaciones, " + Object.keys(C.calcs).length + " calculadoras y " + Object.keys(C.herrs).length + " herramientas personales. Duración total: " + hm(minTotal()) + ".</p>" +
      barra(tot.pct, "Avance del curso") + '<p class="estado">Llevas ' + tot.hechas + " de " + tot.tot + " lecciones (" + tot.pct + " %).</p>" +
      '<div class="botones">' + (sig ? '<a class="btn" href="#/leccion/' + sig + '">' + (tot.hechas ? T.btn.continuar : T.btn.empezar) + "</a>" : "") + '<a class="btn sec" href="#/curso">Ver el mapa del curso</a><a class="btn sec" href="#/herramientas">Herramientas</a></div></section>';
    h += '<div class="recuadro aviso"><p><b>Importante:</b> ' + esc(T.aviso) + ' Si tienes una emergencia (dolor fuerte en el pecho, falta de aire, desmayo o pensamientos de hacerte daño), llama al 911 o al 112 o acude a urgencias. <a href="#/pedir-ayuda">Pedir ayuda</a>.</p></div>';
    h += "<h2>Niveles</h2><div class=\"rejilla\">" + C.niveles.map(function (n) { var a = P.avanceNivel(n.n); var mods = C.modulos.filter(function (m) { return m.nivel === n.n; }); return '<a class="tarjeta" href="#/curso#nivel-' + n.n + '"><span class="etq">Nivel ' + n.n + "</span><h3>" + esc(n.nombre) + "</h3><p>" + esc(n.desc) + "</p><p>" + mods.length + (mods.length === 1 ? " módulo · " : " módulos · ") + hm(mods.reduce(function (s, m) { return s + minModulo(m); }, 0)) + "</p>" + barra(a.pct, "Avance del nivel " + n.n) + "</a>"; }).join("") + "</div>";
    h += "<h2>Rutas de aprendizaje</h2><div class=\"rejilla\">" + C.rutas.map(function (r) { return '<a class="tarjeta" href="#/curso?ruta=' + r.id + '"><h3>' + esc(r.nombre) + "</h3><p>" + esc(r.desc) + "</p></a>"; }).join("") + "</div>";
    h += "<h2>Para practicar</h2><div class=\"rejilla\">" + ["S3", "S6", "S7"].map(function (k) { return tarjeta("#/simulacion/" + k, "Simulación", C.sims[k].t, C.sims[k].d); }).join("") + ["H1", "H5"].map(function (k) { return tarjeta("#/herramienta/" + k, "Herramienta", C.herrs[k].t, C.herrs[k].d); }).join("") + tarjeta("#/calculadora/C1", "Calculadora", C.calcs.C1.t, C.calcs.C1.d) + "</div>";
    app.innerHTML = h;
  };

  R.curso = function (_, qs) {
    titulo("Mapa del curso"); var ruta = qs.ruta || P.pref("ruta") || "completa", rt = C.rutas.filter(function (r) { return r.id === ruta; })[0] || C.rutas[0];
    if (qs.ruta) P.pref("ruta", ruta);
    var tot = P.avanceTotal();
    var h = migas([["Inicio", "#/"], ["Mapa del curso"]]) + "<h1>Mapa del curso</h1><p class=\"lead\">" + C.modulos.length + " módulos en " + C.niveles.length + " niveles · " + todas().length + " lecciones · " + hm(minTotal()) + ". Puedes estudiar en cualquier orden (modo libre).</p>" + barra(tot.pct, "Avance del curso") + '<p class="estado">Curso: ' + tot.pct + " %</p>";
    h += '<div class="chip-grupo" role="group" aria-label="Rutas">' + C.rutas.map(function (r) { return '<a class="chip' + (r.id === rt.id ? " on" : "") + '" href="#/curso?ruta=' + r.id + '">' + esc(r.nombre) + "</a>"; }).join("") + '</div><p class="sim-nota">' + esc(rt.desc) + "</p>";
    C.niveles.forEach(function (n) {
      var mods = C.modulos.filter(function (m) { return m.nivel === n.n && (!rt.modulos || rt.modulos.indexOf(m.id) >= 0); }); if (!mods.length) return;
      var a = P.avanceNivel(n.n);
      h += '<h2 id="nivel-' + n.n + '">Nivel ' + n.n + ": " + esc(n.nombre) + "</h2><p>" + esc(n.desc) + " " + (a.completo ? '<span class="hecho">✓ Nivel aprobado</span>' : "") + (n.n > 0 && n.n < 5 ? ' · <a href="#/examen-nivel/' + n.n + '">Examen del nivel (opcional)</a>' : "") + "</p>";
      mods.forEach(function (m) {
        var am = P.avanceModulo(m), lecs = m.lecciones.filter(function (l) { return !rt.soloEsenciales || l.e; });
        h += '<details class="mod-det"' + (am.hechas && am.hechas < am.tot ? " open" : "") + '><summary>M' + m.n + ". " + esc(m.titulo) + ' <span class="estado">· ' + hm(minModulo(m)) + " · " + am.hechas + "/" + am.tot + (am.aprobado ? ' · <span class="hecho">✓ quiz aprobado</span>' : "") + "</span></summary>" + barra(am.pct, "Avance de M" + m.n) +
          '<ul class="lista-check">' + lecs.map(function (l) { return '<li><a href="#/leccion/' + l.id + '">' + l.id.replace("-", ".") + " " + (l.e ? "★ " : "") + esc(l.t) + '</a> <span class="estado">' + l.min + " min" + (P.completada(l.id) ? ' · <span class="hecho">✓</span>' : "") + "</span></li>"; }).join("") + '</ul><p><a href="#/modulo/' + m.id + '">Ver el módulo</a> · <a href="#/quiz/' + m.id + '">' + (m.n === 0 ? "Quiz diagnóstico" : "Quiz del módulo") + "</a></p></details>";
      });
    });
    app.innerHTML = h;
  };

  R.modulo = function (id) {
    var m = modulo(id); if (!m) return R.noEncontrado();
    titulo("M" + m.n + ". " + m.titulo); var am = P.avanceModulo(m), q = am.quiz;
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n]]) + '<span class="etq">Nivel ' + m.nivel + '</span><h1>M' + m.n + ". " + esc(m.titulo) + '</h1><p class="lead"><b>Objetivo:</b> ' + inline(m.objetivo) + "</p><p>Duración: <b>" + hm(minModulo(m)) + "</b> (" + m.lecciones.length + " lecciones, quiz de " + m.quizMin + " min" + (m.finalMin ? " y evaluación final de " + m.finalMin + " min" : "") + ").</p>" + barra(am.pct, "Avance de M" + m.n) + '<p class="estado">' + am.hechas + " de " + am.tot + " lecciones (" + am.pct + " %)</p>";
    h += '<h2>Lecciones</h2><div class="tabla"><table><thead><tr><th>#</th><th>Lección</th><th>Objetivo de aprendizaje</th><th>Min</th><th>Estado</th></tr></thead><tbody>' + m.lecciones.map(function (l) { return "<tr><td>" + l.id.replace("-", ".") + (l.e ? " ★" : "") + '</td><td><a href="#/leccion/' + l.id + '">' + esc(l.t) + "</a></td><td>" + esc(l.d) + "</td><td>" + l.min + "</td><td>" + (P.completada(l.id) ? '<span class="hecho">✓</span>' : "—") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    if (m.vida && m.vida.length) h += "<h2>Ejemplos de la vida diaria</h2>" + lista(m.vida);
    if (m.actividades && m.actividades.length) h += "<h2>Actividades prácticas</h2>" + lista(m.actividades);
    var extras = [];
    aLista(m.sims).forEach(function (s) { extras.push('<li><a href="#/simulacion/' + s + '">' + s + " · " + esc(C.sims[s].t) + "</a></li>"); });
    aLista(m.calcs).forEach(function (s) { extras.push('<li><a href="#/calculadora/' + s + '">' + s + " · " + esc(C.calcs[s].t) + "</a></li>"); });
    aLista(m.herrs).forEach(function (s) { extras.push('<li><a href="#/herramienta/' + s + '">' + s + " · " + esc(C.herrs[s].t) + "</a></li>"); });
    if (extras.length) h += "<h2>Simulaciones, calculadoras y herramientas</h2><ul>" + extras.join("") + "</ul>";
    h += "<h2>Evaluación</h2><p>" + inline(m.evaluacion || "") + "</p>" + (q ? "<p>Mejor resultado: <b>" + q.mejor + " %</b> en " + q.intentos + " intento(s)." + (am.aprobado ? ' <span class="hecho">✓ Aprobado</span>' : "") + "</p>" : "") +
      '<div class="botones"><a class="btn" href="#/quiz/' + m.id + '">' + (m.n === 0 ? "Hacer el quiz diagnóstico" : "Hacer el quiz del módulo") + "</a>" + (m.finalMin ? '<a class="btn sec" href="#/examen-final">Evaluación final</a>' : "") + "</div>";
    app.innerHTML = h;
  };

  R.leccion = function (id) {
    var x = leccion(id); if (!x) return R.noEncontrado();
    var l = x.l, m = x.m, prev = m.lecciones[x.j - 1], next = m.lecciones[x.j + 1];
    if (!next) { var mi = C.modulos.indexOf(m); if (C.modulos[mi + 1]) next = C.modulos[mi + 1].lecciones[0]; }
    if (!prev) { var mp = C.modulos.indexOf(m); if (C.modulos[mp - 1]) { var lm = C.modulos[mp - 1].lecciones; prev = lm[lm.length - 1]; } }
    titulo(l.id.replace("-", ".") + " " + l.t); P.verLeccion(l.id);
    var Tp = T.partes, sec = [];
    function seccion(idS, tit, cuerpo) { sec.push([idS, tit]); return '<section id="' + idS + '"><h2>' + tit + "</h2>" + cuerpo + "</section>"; }
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n, "#/modulo/" + m.id], ["Lección " + l.id.replace("-", ".")]]);
    h += '<span class="etq">M' + m.n + " · " + l.min + " min</span>" + (l.e ? '<span class="etq" title="' + T.varios.esencial + '">★ Esencial</span>' : "") + "<h1>" + l.id.replace("-", ".") + " " + esc(l.t) + "</h1>" + franja();
    h += '<p class="pregunta-inicial">' + inline(l.preg) + "</p>";
    var cuerpo = seccion("objetivos", Tp.objetivos, lista(l.obj));
    cuerpo += seccion("explicacion", Tp.explicacion, md(l.txt));
    if (l.idea) cuerpo += seccion("idea", Tp.idea, '<div class="idea-clave"><p>' + inline(l.idea.t) + '</p><span class="ev">' + (T.evidencia[l.idea.ev] || "") + "</span></div>");
    if (l.vida) cuerpo += seccion("vida", Tp.vida, md(l.vida));
    if (l.act) cuerpo += seccion("actividad", Tp.actividad, '<div class="actividad"><h3 style="margin-top:0">' + esc(l.act.t) + ' <span class="seg ' + (l.act.seg || "verde") + '">' + (l.act.seg === "amarillo" ? "🟡 Con precaución" : "🟢 Sin riesgo") + "</span></h3>" + (l.act.seg === "amarillo" ? '<p class="franja-medica">Hazla a tu ritmo. Si tienes una condición de salud o sientes dolor, mareo o falta de aire, detente y consulta a un profesional.</p>' : "") + '<ol class="pasos">' + l.act.pasos.map(function (p) { return "<li>" + inline(p) + "</li>"; }).join("") + "</ol>" + (l.act.obs ? "<p><b>Qué observar:</b> " + inline(l.act.obs) + "</p>" : "") + '<label style="font-weight:400"><input type="checkbox" class="act-hecha" data-a="' + l.id + '"' + (P.actividad(l.id) ? " checked" : "") + "> Ya hice esta actividad</label></div>");
    if (l.sim || l.calc || l.herr) cuerpo += seccion("practica", Tp.practica, '<div class="practica-cont"></div>');
    if (l.mitos && l.mitos.length) cuerpo += seccion("mitos", Tp.mitos, l.mitos.map(function (mt) { return '<div class="mito"><div class="m"><b>🚫 Mito:</b> ' + inline(mt[0]) + '</div><div class="r"><b>✅ Realidad:</b> ' + inline(mt[1]) + "</div></div>"; }).join(""));
    if (l.err && l.err.length) cuerpo += seccion("errores", Tp.errores, lista(l.err));
    if (l.consultar) cuerpo += seccion("consultar", Tp.consultar, '<div class="consultar">' + md(l.consultar) + "</div>");
    if (l.ejer && l.ejer.length) cuerpo += seccion("ejercicios", Tp.ejercicios, l.ejer.map(function (e, k) { return "<p><b>" + (k + 1) + ".</b> " + inline(e[0]) + "</p><details><summary>" + T.btn.verSolucion + "</summary><p>" + inline(e[1]) + "</p></details>"; }).join(""));
    cuerpo += seccion("miniquiz", Tp.miniquiz, '<div class="quiz-cont"></div>');
    cuerpo += seccion("resumen", Tp.resumen, lista(l.res) + '<div id="final-leccion"></div>');
    var hecha = P.completada(l.id);
    cuerpo += '<div class="botones"><button class="btn sec" id="marcar">' + (hecha ? T.btn.desmarcar : T.btn.marcar) + '</button><span class="estado" id="estado-l"></span></div>';
    cuerpo += '<nav class="nav-lecciones" aria-label="Lecciones">' + (prev ? '<a class="btn sec" href="#/leccion/' + prev.id + '">← ' + prev.id.replace("-", ".") + " " + esc(prev.t) + "</a>" : "<span></span>") + (next ? '<a class="btn" href="#/leccion/' + next.id + '">' + next.id.replace("-", ".") + " " + esc(next.t) + " →</a>" : '<a class="btn" href="#/examen-final">Evaluación final →</a>') + "</nav>";
    if (!next || next.id.split("-")[0] !== l.id.split("-")[0]) cuerpo += '<div class="recuadro"><p>Terminaste las lecciones del módulo. <a href="#/quiz/' + m.id + '">Haz el quiz del módulo M' + m.n + "</a>.</p></div>";
    var am = P.avanceModulo(m);
    var lateral = '<aside class="indice-lateral" aria-label="Lecciones del módulo"><p class="estado"><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a></p>" + barra(am.pct, "Avance de M" + m.n) + m.lecciones.map(function (z) { return '<a href="#/leccion/' + z.id + '"' + (z.id === l.id ? ' class="actual" aria-current="page"' : "") + ">" + z.id.replace("-", ".") + " " + esc(z.t) + (P.completada(z.id) ? ' <span class="hecho-mini">✓</span>' : "") + "</a>"; }).join("") + '<hr><p class="estado">En esta lección</p>' + sec.map(function (s) { return '<a href="#/leccion/' + l.id + "?ir=" + s[0] + '">' + s[1] + "</a>"; }).join("") + "</aside>";
    app.innerHTML = '<div class="leccion-layout">' + lateral + '<article class="leccion-cuerpo">' + h + cuerpo + "</article></div>";
    var pc = app.querySelector(".practica-cont");
    if (pc) { aLista(l.sim).forEach(function (s) { montar(pc, "sim", s); }); aLista(l.calc).forEach(function (s) { montar(pc, "calc", s); }); aLista(l.herr).forEach(function (s) { montar(pc, "herr", s); }); }
    var qc = app.querySelector(".quiz-cont");
    var crear = function () { return { id: "l-" + l.id, preguntas: l.quiz.map(function (q) { return Q.preparar(q); }), modo: "inmediato", alTerminar: function (pct) { P.registrarQuiz("l-" + l.id, pct); actualizarEstado(); }, regenerar: crear }; };
    Q.montar(qc, crear());
    function actualizarEstado() { var c = P.completada(l.id); var b = document.getElementById("marcar"), e = document.getElementById("estado-l"); if (b) b.textContent = c ? T.btn.desmarcar : T.btn.marcar; if (e) e.innerHTML = c ? '<span class="hecho">✓ ' + T.varios.completada + "</span>" : (P.quiz("l-" + l.id) ? "" : "Para completar la lección, llega al final y responde el mini-quiz."); }
    document.getElementById("marcar").onclick = function () { P.marcar(l.id, !P.completada(l.id)); actualizarEstado(); };
    var fin = document.getElementById("final-leccion");
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (en) { if (en.some(function (e) { return e.isIntersecting; })) { P.llegoAlFinal(l.id); actualizarEstado(); io.disconnect(); } }); io.observe(fin); vigilantes.push(io); }
    else P.llegoAlFinal(l.id);
    actualizarEstado();
  };

  R.quiz = function (id) {
    var m = modulo(id); if (!m) return R.noEncontrado();
    titulo("Quiz M" + m.n); var diag = m.n === 0;
    app.innerHTML = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n, "#/modulo/" + m.id], ["Quiz"]]) + "<h1>" + (diag ? "Quiz diagnóstico" : "Quiz del módulo M" + m.n) + "</h1><p class=\"lead\">" + esc(m.titulo) + " · " + (m.quizN || 15) + " preguntas · " + m.quizMin + " min" + (diag ? " · sin calificación" : " · se aprueba con el 70 %") + '.</p><p class="sim-nota">Las preguntas se eligen al azar de un banco y cambian de orden en cada intento. Responde todas y pulsa «Calificar» para ver la retroalimentación.</p><div id="qz"></div>';
    var crear = function () { return { id: "m-" + m.id, preguntas: Q.quizModulo(m), modo: "final", aprobar: diag ? 0 : 70, enlaceLeccion: true, regenerar: crear,
      alTerminar: function (pct, apr) { P.registrarQuiz("m-" + m.id, (diag || apr) ? Math.max(pct, diag ? 100 : 0) : Math.min(pct, 69)); var pie = document.querySelector("#qz .pie-quiz");
        if (diag && pie) pie.insertAdjacentHTML("beforeend", '<div class="recuadro"><p><b>Recomendación:</b> ' + (pct >= 80 ? "ya sabes bastante: puedes seguir la ruta exprés o ir directo a los módulos que más te interesen." : pct >= 40 ? "sigue la ruta completa; algunos temas te resultarán conocidos." : "empieza por el Nivel 1 con calma: el curso está pensado para empezar desde cero.") + ' <a href="#/curso">Ir al mapa del curso</a>.</p></div>');
        else if (apr && pie) pie.insertAdjacentHTML("beforeend", '<div class="recuadro bien"><p>Ganaste la insignia <b>M' + m.n + "</b>. <a href=\"#/progreso\">Ver mis insignias</a>.</p></div>");
      } }; };
    Q.montar(document.getElementById("qz"), crear());
  };

  R.examenes = function () {
    titulo("Exámenes de nivel");
    app.innerHTML = migas([["Inicio", "#/"], ["Exámenes de nivel"]]) + '<h1>Exámenes de nivel</h1><p class="lead">Exámenes opcionales de 20 preguntas para repasar un nivel completo. Se aprueban con el 70 %.</p><ul class="lista-check">' + C.niveles.filter(function (n) { return n.n > 0 && n.n < 5; }).map(function (n) { var q = P.quiz("nivel-" + n.n); return '<li><a href="#/examen-nivel/' + n.n + '">Nivel ' + n.n + ": " + esc(n.nombre) + "</a> " + (q ? '<span class="estado">mejor: ' + q.mejor + " %</span>" : "") + "</li>"; }).join("") + '</ul><p>El Nivel 5 termina con la <a href="#/examen-final">evaluación final</a> del curso.</p>';
  };
  R["examen-nivel"] = function (n) {
    n = +n; var nv = C.niveles[n]; if (!nv || n < 1 || n > 4) return R.noEncontrado();
    titulo("Examen del nivel " + n);
    app.innerHTML = migas([["Inicio", "#/"], ["Exámenes", "#/examenes"], ["Nivel " + n]]) + "<h1>Examen del Nivel " + n + ": " + esc(nv.nombre) + '</h1><p class="lead">20 preguntas · 30 min · se aprueba con el 70 % · opcional.</p><div id="qz"></div>';
    var crear = function () { return { id: "nivel-" + n, preguntas: Q.examenNivel(n), modo: "final", aprobar: 70, enlaceLeccion: true, regenerar: crear, alTerminar: function (pct) { P.registrarQuiz("nivel-" + n, pct); } }; };
    Q.montar(document.getElementById("qz"), crear());
  };
  R["examen-final"] = function () {
    titulo("Evaluación final");
    app.innerHTML = migas([["Inicio", "#/"], ["Evaluación final"]]) + '<h1>Evaluación final</h1><p class="lead">40 preguntas de todo el curso, con casos de la vida diaria · 60 minutos · se aprueba con el 75 %. Al aprobar obtienes el certificado.</p><div id="qz"></div>';
    var crear = function () { return { id: "examen-final", preguntas: Q.examenFinal(), modo: "final", aprobar: 75, enlaceLeccion: true, regenerar: crear, alTerminar: function (pct, apr) { P.registrarQuiz("examen-final", pct); if (apr) document.querySelector("#qz .pie-quiz").insertAdjacentHTML("beforeend", '<div class="recuadro bien"><p>¡Felicidades! <a href="#/certificado">Obtén tu certificado</a>.</p></div>'); } }; };
    Q.montar(document.getElementById("qz"), crear());
  };

  R.certificado = function () {
    titulo("Certificado"); var d = P.datos(), f = P.quiz("examen-final"), ok = !!(f && f.mejor >= 75);
    var h = migas([["Inicio", "#/"], ["Certificado"]]) + "<h1>Certificado</h1>";
    if (!ok) { app.innerHTML = h + '<div class="recuadro aviso"><p>El certificado estará disponible cuando apruebes la <a href="#/examen-final">evaluación final</a> con el 75 % o más.</p></div>'; return; }
    var fecha = new Date().toLocaleDateString("es", { year: "numeric", month: "long", day: "numeric" });
    h += '<div class="no-imp"><label for="nombre-cert">Tu nombre (se guarda solo en este navegador)</label><input id="nombre-cert" type="text" value="' + esc(d.certNombre) + '" style="width:100%;max-width:28rem"></div>' +
      '<div class="certificado" id="cert"><p>Certificado de finalización</p><h1>Cómo funciona el cuerpo humano</h1><p>Sueño, energía y salud</p><p>Se otorga a</p><p style="font-size:1.6rem;font-family:var(--serif)" id="cert-nombre">' + esc(d.certNombre || "—") + "</p><p>por completar el curso (" + hm(minTotal()) + "), con un " + f.mejor + " % en la evaluación final.</p><p>" + fecha + '</p><p class="sim-nota">Certificado de autoaprendizaje sin valor oficial. Curso de educación general: no habilita para dar consejo médico.</p></div><div class="botones no-imp"><button class="btn" onclick="window.print()">' + T.btn.imprimir + "</button></div>";
    app.innerHTML = h;
    document.getElementById("nombre-cert").addEventListener("input", function (e) { P.set("certNombre", e.target.value); document.getElementById("cert-nombre").textContent = e.target.value || "—"; });
  };

  function tarjetas(tipo) {
    var cat = tipo === "sim" ? C.sims : tipo === "calc" ? C.calcs : C.herrs, ruta = tipo === "sim" ? "simulacion" : tipo === "calc" ? "calculadora" : "herramienta";
    return '<div class="rejilla">' + Object.keys(cat).map(function (k) { var s = cat[k], m = modulo(s.m); return '<a class="tarjeta" href="#/' + ruta + "/" + k + '"><span class="etq">' + k + "</span><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p>" + (m ? "<p>M" + m.n + ". " + esc(m.titulo) + "</p>" : "") + "</a>"; }).join("") + "</div>";
  }
  R.herramientas = function () {
    titulo("Herramientas");
    app.innerHTML = migas([["Inicio", "#/"], ["Herramientas"]]) + '<h1>Herramientas</h1><p class="lead">' + Object.keys(C.sims).length + " simulaciones, " + Object.keys(C.calcs).length + " calculadoras y " + Object.keys(C.herrs).length + " herramientas personales.</p>" + franja() +
      '<h2>Herramientas personales</h2><p class="sim-nota">Lo que escribes se guarda solo en este navegador.</p>' + tarjetas("herr") + "<h2>Simulaciones</h2>" + tarjetas("sim") + "<h2>Calculadoras</h2>" + tarjetas("calc");
  };
  R.simulaciones = function () { titulo("Simulaciones"); app.innerHTML = migas([["Inicio", "#/"], ["Herramientas", "#/herramientas"], ["Simulaciones"]]) + "<h1>Simulaciones</h1>" + tarjetas("sim"); };
  R.calculadoras = function () { titulo("Calculadoras"); app.innerHTML = migas([["Inicio", "#/"], ["Herramientas", "#/herramientas"], ["Calculadoras"]]) + "<h1>Calculadoras</h1><p class=\"lead\">Todas dan una estimación general, muestran cómo se calcula y explican qué significa.</p>" + tarjetas("calc"); };
  R["mis-herramientas"] = function () { titulo("Mis registros"); app.innerHTML = migas([["Inicio", "#/"], ["Herramientas", "#/herramientas"], ["Mis registros"]]) + "<h1>Mis registros personales</h1>" + tarjetas("herr"); };
  function paginaElemento(tipo, id) {
    var cat = tipo === "sim" ? C.sims : tipo === "calc" ? C.calcs : C.herrs, s = cat[id]; if (!s) return R.noEncontrado(); titulo(s.t); var m = modulo(s.m);
    app.innerHTML = migas([["Inicio", "#/"], ["Herramientas", "#/herramientas"], [s.t]]) + "<h1>" + id + " · " + esc(s.t) + "</h1>" + (m ? '<p>Se estudia en <a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a>.</p>" : "") + '<div id="cont"></div>';
    montar(document.getElementById("cont"), tipo, id, true);
    var campo = tipo === "sim" ? "sim" : tipo === "calc" ? "calc" : "herr";
    var usos = todas().filter(function (x) { return aLista(x.l[campo]).indexOf(id) >= 0; });
    if (usos.length) app.insertAdjacentHTML("beforeend", "<h2>Lecciones que lo usan</h2><ul>" + usos.map(function (x) { return '<li><a href="#/leccion/' + x.l.id + '">' + x.l.id.replace("-", ".") + " " + esc(x.l.t) + "</a></li>"; }).join("") + "</ul>");
  }
  R.simulacion = function (id) { paginaElemento("sim", id); };
  R.calculadora = function (id) { paginaElemento("calc", id); };
  R.herramienta = function (id) { paginaElemento("herr", id); };

  R.glosario = function (term) {
    titulo("Glosario"); var g = (window.GLOSARIO || []).slice().sort(function (a, b) { return a.t.localeCompare(b.t, "es"); });
    var letras = {}; g.forEach(function (x) { var L = B.norm(x.t)[0].toUpperCase(); (letras[L] = letras[L] || []).push(x); });
    var h = migas([["Inicio", "#/"], ["Glosario"]]) + "<h1>Glosario</h1><p class=\"lead\">" + g.length + ' términos del cuerpo humano, el sueño, la nutrición y la salud.</p><label for="filtro-glos">Filtrar términos</label><input id="filtro-glos" type="search" style="width:100%;max-width:28rem" placeholder="Escribe para filtrar…"><p class="chip-grupo">' + Object.keys(letras).map(function (L) { return '<a class="chip" href="#/glosario?l=' + L + '">' + L + "</a>"; }).join("") + "</p>";
    h += Object.keys(letras).map(function (L) { return '<h2 id="letra-' + L + '">' + L + '</h2><dl class="glos-lista">' + letras[L].map(function (x) { return '<div class="glos-item" id="g-' + slug(x.t) + '"><dt><b>' + esc(x.t) + "</b>" + (x.sin && x.sin.length ? ' <span class="estado">(también: ' + esc(x.sin.join(", ")) + ")</span>" : "") + "</dt><dd>" + inline(x.d) + "</dd></div>"; }).join("") + "</dl>"; }).join("");
    app.innerHTML = h;
    document.getElementById("filtro-glos").addEventListener("input", function (e) { var q = B.norm(e.target.value); app.querySelectorAll(".glos-item").forEach(function (it) { it.hidden = q && B.norm(it.textContent).indexOf(q) < 0; }); });
    var qs = parseQS(location.hash); if (qs.l) irA("letra-" + qs.l);
    if (term) { var el = document.getElementById("g-" + term); if (el) { el.style.background = "var(--calido-soft)"; irA("g-" + term); } }
  };
  R.mitos = function (_, qs) {
    titulo("Mitos y realidades"); var M = window.MITOS || [];
    var temas = []; M.forEach(function (x) { if (temas.indexOf(x.tema) < 0) temas.push(x.tema); });
    app.innerHTML = migas([["Inicio", "#/"], ["Mitos y realidades"]]) + '<h1>Mitos y realidades</h1><p class="lead">' + M.length + " creencias frecuentes sobre el cuerpo, el sueño, la comida y la salud, revisadas con lo que dice la evidencia.</p>" + temas.map(function (t) { return "<h2>" + esc(t) + "</h2>" + M.map(function (x, i) { return x.tema !== t ? "" : '<div class="mito" id="mito-' + i + '"><div class="m"><b>🚫 Mito:</b> ' + inline(x.m) + '</div><div class="r"><b>✅ Realidad:</b> ' + inline(x.r) + (x.lec ? ' <a href="#/leccion/' + x.lec + '">Lección ' + x.lec.replace("-", ".") + "</a>" : "") + ' <span class="nivel-ev">' + (T.evidencia[x.ev] || "") + "</span></div></div>"; }).join(""); }).join("");
    if (qs.i) { var el = document.getElementById("mito-" + qs.i); if (el) { el.style.outline = "3px solid var(--accent)"; irA("mito-" + qs.i); } }
  };
  function paginaTexto(clave) { var p = (window.PAGINAS || {})[clave]; if (!p) return R.noEncontrado(); titulo(p.t); app.innerHTML = migas([["Inicio", "#/"], [p.t]]) + "<h1>" + esc(p.t) + "</h1>" + franja() + md(p.txt); }
  R["cuando-consultar"] = function () { paginaTexto("cuando-consultar"); };
  R["pedir-ayuda"] = function () { paginaTexto("pedir-ayuda"); };
  R.fuentes = function () { paginaTexto("fuentes"); };

  R.progreso = function () {
    titulo("Mi progreso"); var tot = P.avanceTotal(), ins = P.insignias(), sig = siguientePendiente();
    var h = migas([["Inicio", "#/"], ["Mi progreso"]]) + "<h1>Mi progreso</h1>" + (P.disponible() ? '<p class="sim-nota">Tu progreso se guarda automáticamente en este navegador.</p>' : '<div class="recuadro aviso"><p>' + T.varios.almacen + "</p></div>");
    h += '<div class="panel"><p><b>Curso: ' + tot.hechas + " de " + tot.tot + " lecciones completadas (" + tot.pct + " %)</b> · " + hm(tot.min) + " de estudio estimado.</p>" + barra(tot.pct, "Avance del curso") + (sig ? '<div class="botones"><a class="btn" href="#/leccion/' + sig + '">' + T.btn.continuar + "</a></div>" : "") + "</div>";
    h += "<h2>Por nivel y módulo</h2>" + C.niveles.map(function (n) { var a = P.avanceNivel(n.n); return "<h3>Nivel " + n.n + ": " + esc(n.nombre) + " · " + a.pct + " %" + (a.completo ? ' <span class="hecho">✓</span>' : "") + "</h3>" + C.modulos.filter(function (m) { return m.nivel === n.n; }).map(function (m) { var am = P.avanceModulo(m); return '<p style="margin:.3rem 0"><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + '</a> <span class="estado">' + am.hechas + "/" + am.tot + " · " + am.pct + " %" + (am.quiz ? " · quiz: " + am.quiz.mejor + " %" : "") + (am.aprobado ? " ✓" : "") + "</span></p>" + barra(am.pct, "Avance de M" + m.n); }).join(""); }).join("");
    h += "<h2>Insignias</h2>" + (ins.length ? "<ul>" + ins.map(function (i) { return "<li>🏅 " + esc(i.t) + "</li>"; }).join("") + "</ul>" : "<p>Aprueba el quiz de un módulo para ganar tu primera insignia.</p>");
    h += "<p>Actividades prácticas hechas: <b>" + Object.keys(P.datos().actividades).length + "</b>.</p>";
    h += '<h2>Copia de seguridad</h2><p>Exporta tu progreso (incluye tus registros personales) a un archivo para pasarlo a otro dispositivo.</p><div class="botones"><button class="btn sec" id="exp">' + T.btn.exportar + '</button><label class="btn sec" for="imp" style="margin:0">' + T.btn.importar + '</label><input id="imp" type="file" accept=".json,application/json" hidden><button class="btn peligro" id="reini">' + T.btn.reiniciar + '</button></div><p id="msg-prog" class="estado" aria-live="polite"></p>';
    app.innerHTML = h;
    document.getElementById("exp").onclick = function () { var b = new Blob([P.exportar()], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "progreso-cuerpo-humano.json"; document.body.appendChild(a); a.click(); a.remove(); document.getElementById("msg-prog").textContent = "Archivo exportado."; };
    document.getElementById("imp").onchange = function (e) { var fl = e.target.files[0]; if (!fl) return; var r = new FileReader(); r.onload = function () { try { P.importar(r.result); document.getElementById("msg-prog").textContent = "Progreso importado correctamente."; R.progreso(); } catch (er) { document.getElementById("msg-prog").textContent = "No se pudo importar: " + er.message; } }; r.readAsText(fl); };
    document.getElementById("reini").onclick = function () { if (confirm("¿Seguro que quieres borrar todo tu progreso y tus registros? No se puede deshacer.")) { P.reiniciar(); R.progreso(); } };
  };

  R.ajustes = function () {
    titulo("Ajustes");
    app.innerHTML = migas([["Inicio", "#/"], ["Ajustes"]]) + '<h1>Ajustes</h1><div class="panel campos"><div class="campo"><label for="aj-tema">Tema</label><select id="aj-tema"><option value="">Automático (según el sistema)</option><option value="light">Claro</option><option value="dark">Oscuro</option></select></div><div class="campo"><label for="aj-ruta">Ruta de estudio</label><select id="aj-ruta">' + C.rutas.map(function (r) { return '<option value="' + r.id + '"' + (P.pref("ruta") === r.id ? " selected" : "") + ">" + esc(r.nombre) + "</option>"; }).join("") + '</select></div></div><p class="sim-nota" id="aj-msg" aria-live="polite">Los cambios se guardan al momento.</p><div class="botones"><button class="btn sec" id="ver-aviso">Ver de nuevo el aviso de salud</button></div>';
    var tm = document.getElementById("aj-tema"); try { tm.value = localStorage.getItem("cuerpo-humano-tema") || ""; } catch (e) { }
    tm.onchange = function (e) { ponerTema(e.target.value || null); msg(); };
    document.getElementById("aj-ruta").onchange = function (e) { P.pref("ruta", e.target.value); msg(); };
    document.getElementById("ver-aviso").onclick = function () { mostrarAviso(true); };
    function msg() { document.getElementById("aj-msg").textContent = "Guardado."; }
  };
  R.acerca = function () {
    titulo("Acerca del curso");
    app.innerHTML = migas([["Inicio", "#/"], ["Acerca"]]) + "<h1>Acerca del curso</h1>" + md("Curso de autoaprendizaje en español: **Cómo funciona el cuerpo humano: sueño, energía y salud**. " + C.modulos.length + " módulos, " + todas().length + " lecciones con texto completo, " + Object.keys(C.sims).length + " simulaciones, " + Object.keys(C.calcs).length + " calculadoras y " + Object.keys(C.herrs).length + " herramientas personales. Duración total: " + hm(minTotal()) + ".\n\nEl sitio funciona sin internet: abre `index.html` en cualquier navegador. Tu progreso y tus registros se guardan solo en tu navegador; no se envían a ningún servidor.\n\n### Aviso de salud\n!> " + T.aviso + " La información es general y puede no aplicarse a tu caso. No uses este curso para diagnosticarte ni para cambiar un tratamiento. En una emergencia llama al 911 (gran parte de América) o al 112 (Europa).\n\n### Cómo se indica la evidencia\n- 🟢 **Evidencia sólida:** muchos estudios de buena calidad coinciden.\n- 🟡 **Evidencia probable:** hay buenos indicios, pero faltan estudios o hay matices.\n- ⚪ **En estudio:** la ciencia todavía no tiene una respuesta firme.\n\n### Convenciones\n- Sistema métrico y coma decimal (1,5 L).\n- Energía en kilocalorías (kcal) y kilojulios (kJ); 1 kcal = 4,184 kJ.\n- Azúcar en gramos y en cucharaditas de unos 4 g.\n- Las cifras son orientativas para personas sanas; las necesidades reales varían.\n\n### Pendiente\nSe recomienda una revisión del contenido por un profesional de la salud. [Ver las fuentes](#/fuentes).\n\n### Accesibilidad\nSe puede usar con teclado, respeta la preferencia de movimiento reducido y tiene modo claro y oscuro. Pulsa la tecla «/» para ir al buscador.");
  };

  R.buscar = function (_, qs) {
    var q = qs.q || "", tipo = qs.tipo || ""; titulo("Buscar");
    var h = migas([["Inicio", "#/"], ["Buscar"]]) + '<h1>Buscar</h1><form id="bform" role="search"><label for="bq">Buscar lecciones y temas</label><div class="entrada-num"><input id="bq" type="search" value="' + esc(q) + '" style="flex:1;min-width:12rem"><button class="btn" type="submit">Buscar</button></div></form>';
    var tipos = ["", "leccion", "modulo", "simulacion", "calculadora", "herramienta", "glosario", "mito"];
    h += '<div class="chip-grupo" role="group" aria-label="Filtrar por tipo">' + tipos.map(function (t) { return '<a class="chip' + (t === tipo ? " on" : "") + '" href="#/buscar?q=' + encodeURIComponent(q) + "&tipo=" + t + '">' + (t ? T.tipos[t] : "Todo") + "</a>"; }).join("") + "</div>";
    if (q) {
      var r = B.buscar(q, tipo ? { tipo: tipo } : null);
      if (r.length) h += '<p class="estado">' + r.length + " " + T.varios.resultados + '</p><div class="resultados">' + r.slice(0, 60).map(function (it) { return '<a class="tarjeta" href="' + it.ruta + '" style="margin:.5rem 0"><span class="etq">' + T.tipos[it.tipo] + "</span>" + (it.sub ? '<span class="estado">' + esc(it.sub) + "</span>" : "") + "<h3>" + B.resaltar(it.titulo, q) + "</h3>" + (it.desc ? "<p>" + B.resaltar(String(it.desc).slice(0, 180), q) + "</p>" : "") + "</a>"; }).join("") + "</div>";
      else { var s = B.sugerir(q); h += "<p>" + T.varios.sinResultados + " «" + esc(q) + "».</p>" + (s.length ? "<p>" + T.varios.quizas + " " + s.map(function (w) { return '<a href="#/buscar?q=' + encodeURIComponent(w) + '">' + esc(w) + "</a>"; }).join(", ") + "</p>" : ""); }
    } else h += "<p>Prueba con: " + ["sueño REM", "cafeína", "azúcar", "ATP", "estrés", "insomnio", "proteínas", "corazón", "refresco"].map(function (w) { return '<a href="#/buscar?q=' + encodeURIComponent(w) + '">' + w + "</a>"; }).join(", ") + ".</p>";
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

  // ---------- Aviso médico de primera visita ----------
  function mostrarAviso(forzar) {
    if (!forzar && P.datos().avisoAceptado) return;
    var f = document.createElement("div"); f.className = "modal-fondo";
    f.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="aviso-t"><h2 id="aviso-t" style="margin-top:0">⚕️ Antes de empezar</h2><p>' + esc(T.aviso) + '</p><p>La información es general y puede no aplicarse a tu caso. No la uses para diagnosticarte ni para cambiar un tratamiento. Si tienes una emergencia, llama al 911 o al 112.</p><div class="botones"><button class="btn" id="aviso-ok">' + T.btn.entendido + '</button><a class="btn sec" href="#/cuando-consultar" id="aviso-mas">Cuándo ir al médico</a></div></div>';
    document.body.appendChild(f);
    var cerrar = function () { P.set("avisoAceptado", true); f.remove(); };
    document.getElementById("aviso-ok").onclick = cerrar; document.getElementById("aviso-mas").onclick = cerrar;
    document.getElementById("aviso-ok").focus();
    f.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });
  }

  // ---------- Tema ----------
  var btnTema = document.getElementById("tema");
  function temaActual() { return document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  function ponerTema(t) { if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); try { if (t) localStorage.setItem("cuerpo-humano-tema", t); else localStorage.removeItem("cuerpo-humano-tema"); } catch (e) { } actualizarBtnTema(); window.dispatchEvent(new Event("cambio-tema")); }
  function actualizarBtnTema() { var d = temaActual() === "dark"; btnTema.textContent = d ? "☀" : "☾"; btnTema.setAttribute("aria-label", d ? "Cambiar a modo claro" : "Cambiar a modo oscuro"); }
  btnTema.onclick = function () { ponerTema(temaActual() === "dark" ? "light" : "dark"); };
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { actualizarBtnTema(); window.dispatchEvent(new Event("cambio-tema")); }); } catch (e) { }
  actualizarBtnTema();
  window.ponerTema = ponerTema;

  // ---------- Menú ----------
  var menuBtn = document.getElementById("menubtn"), menu = document.getElementById("menu");
  document.getElementById("mainnav").innerHTML = T.nav.map(function (n) { return '<a href="#/' + n[0] + '" data-r="' + n[0] + '">' + n[1] + "</a>"; }).join("");
  menu.innerHTML = Object.keys(T.menu).map(function (g) { return '<p class="grupo">' + g + "</p>" + T.menu[g].map(function (n) { return '<a href="#/' + n[0] + '">' + n[1] + "</a>"; }).join(""); }).join("") + '<p class="grupo">Módulos</p>' + C.modulos.map(function (m) { return '<a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a>"; }).join("");
  function cerrarMenu() { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "☰"; }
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
  document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qIn.focus(); } });
  document.addEventListener("change", function (e) { if (e.target.classList && e.target.classList.contains("act-hecha")) P.actividad(e.target.getAttribute("data-a"), e.target.checked); });

  // ---------- Inicio ----------
  if (!P.disponible()) document.getElementById("aviso-almacen").hidden = false;
  B.construir();
  window.addEventListener("hashchange", router);
  router();
  mostrarAviso(false);
  window.APP = { router: router, md: md, inline: inline, leccion: leccion, hm: hm, minModulo: minModulo, minTotal: minTotal };
})();
