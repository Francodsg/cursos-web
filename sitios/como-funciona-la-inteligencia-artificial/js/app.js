// Aplicación: rutas con #, páginas, lecciones, tema claro/oscuro, menú y buscador en vivo.
(function () {
  "use strict";
  var C = window.CURSO, P = window.PROGRESO, B = window.BUSCADOR, Q = window.QUIZ, T = window.T;
  var app = document.getElementById("app");
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- Markdown mínimo ----------
  function inline(s) {
    var codes = [];
    s = esc(s).replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, function (_, t, txt) { return '<a class="term" href="#/glosario/' + B.slug(t) + '">' + txt + "</a>"; })
      .replace(/\[\[([^\]]+)\]\]/g, function (_, t) { return '<a class="term" href="#/glosario/' + B.slug(t) + '">' + t + "</a>"; })
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) { var ext = /^https?:/.test(u); return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>"; })
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*([^*\n]+)\*/g, "$1<i>$2</i>");
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return "<code>" + codes[+i] + "</code>"; });
  }
  function md(txt) {
    if (!txt) return "";
    var lines = String(txt).split("\n"), out = [], i = 0;
    while (i < lines.length) {
      var l = lines[i];
      if (/^```/.test(l)) { var buf = []; i++; while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]); i++; out.push("<pre><code>" + esc(buf.join("\n")) + "</code></pre>"); continue; }
      if (/^\s*$/.test(l)) { i++; continue; }
      var h = /^(#{2,4})\s+(.*)/.exec(l);
      if (h) { var n = h[1].length + (h[1].length === 2 ? 0 : 0); out.push("<h" + (n + 1) + ">" + inline(h[2]) + "</h" + (n + 1) + ">"); i++; continue; }
      if (/^\|/.test(l)) {
        var rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        var cells = function (r) { return r.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); };
        var head = cells(rows[0]), body = rows.slice(/^\|[\s:-]+\|/.test(rows[1] || "") ? 2 : 1);
        out.push('<div class="tabla"><table><thead><tr>' + head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + body.map(function (r) { return "<tr>" + cells(r).map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>");
        continue;
      }
      if (/^>\s?/.test(l)) { var q = []; while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, "")); out.push("<blockquote>" + md(q.join("\n")) + "</blockquote>"); continue; }
      if (/^\s*[-•]\s+/.test(l)) { var it = []; while (i < lines.length && /^\s*[-•]\s+/.test(lines[i])) it.push(lines[i++].replace(/^\s*[-•]\s+/, "")); out.push("<ul>" + it.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul>"); continue; }
      if (/^\s*\d+[.)]\s+/.test(l)) { var it2 = []; while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) it2.push(lines[i++].replace(/^\s*\d+[.)]\s+/, "")); out.push("<ol>" + it2.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ol>"); continue; }
      var p = []; while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|\||>|```|\s*[-•]\s+|\s*\d+[.)]\s+)/.test(lines[i])) p.push(lines[i++]);
      if (!p.length) p.push(lines[i++]);
      out.push("<p>" + inline(p.join(" ")) + "</p>");
    }
    return out.join("\n");
  }

  // ---------- Utilidades ----------
  function hm(min) { var h = Math.floor(min / 60), m = min % 60; return h ? h + " h" + (m ? " " + (m < 10 ? "0" : "") + m + " min" : "") : m + " min"; }
  function minModulo(m) { return m.lecciones.reduce(function (s, l) { return s + l.min; }, 0) + (m.quizMin || 0); }
  function todas() { var r = []; C.modulos.forEach(function (m) { m.lecciones.forEach(function (l) { r.push({ m: m, l: l }); }); }); return r; }
  function buscarLeccion(id) { var t = todas(); for (var i = 0; i < t.length; i++) if (t[i].l.id === id) return { m: t[i].m, l: t[i].l, i: i, lista: t }; return null; }
  function modulo(id) { return C.modulos.filter(function (m) { return m.id === id; })[0]; }
  function nivel(n) { return C.niveles.filter(function (x) { return x.n === n; })[0]; }
  function barra(pct) { return '<div class="barra" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>'; }
  function pagina(html, ancho) { app.className = ancho ? "ancho" : ""; app.innerHTML = html; window.scrollTo(0, 0); }
  function titulo(t) { document.title = t ? t + " · " + T.sitio : T.sitio; }
  function migas(arr) { return '<p class="migas">' + arr.map(function (x) { return x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + "</a>" : esc(x[0]); }).join(" › ") + "</p>"; }
  function rutaActual() { var r = C.rutas.filter(function (x) { return x.id === P.pref("ruta"); })[0]; return r || C.rutas[0]; }
  function enRuta(m, l) { var r = rutaActual(); if (r.soloEsenciales) return !!l.e; if (r.modulos) return r.modulos.indexOf(m.id) >= 0; return true; }

  // ---------- Inicio ----------
  function vInicio() {
    titulo("");
    var t = P.avanceTotal(), d = P.datos(), ult = d.ultima && buscarLeccion(d.ultima);
    var nl = todas().length, min = C.modulos.reduce(function (s, m) { return s + minModulo(m); }, 0);
    var h = '<section class="hero"><p class="etiqueta">Curso completo y gratuito, en español</p><h1>Cómo funciona la inteligencia artificial</h1><p>Desde qué es la IA y su historia hasta cómo aprende una máquina, cómo funcionan por dentro los modelos de lenguaje, cómo se entrenan, qué son los agentes y el RAG, sus usos en negocios, salud y autos, sus riesgos y cómo usarla en tu vida y en un negocio como un abarrotes.</p>' +
      '<div class="botones">' + (ult ? '<a class="btn" href="#/leccion/' + ult.l.id + '">' + T.btn.continuar + ": " + esc(ult.l.id.replace("-", ".") + " " + ult.l.t) + "</a>" : '<a class="btn" href="#/leccion/0-1">' + T.btn.empezar + "</a>") + '<a class="btn sec" href="#/curso">Ver el mapa del curso</a></div></section>';
    h += '<div class="cifras"><div class="cifra"><b>' + C.modulos.length + '</b><span>módulos</span></div><div class="cifra"><b>' + nl + '</b><span>lecciones</span></div><div class="cifra"><b>' + Object.keys(C.labs).length + '</b><span>laboratorios y herramientas</span></div><div class="cifra"><b>' + hm(min).replace(" min", "") + '</b><span>de estudio</span></div></div>';
    h += "<h2>Tu avance</h2>" + barra(t.pct) + "<p>" + t.hechas + " de " + t.tot + " lecciones completadas (" + t.pct + " %). Ruta elegida: <b>" + esc(rutaActual().nombre) + '</b> · <a href="#/curso">cambiar</a></p>';
    h += "<h2>Niveles</h2><div class=\"tarjetas\">" + C.niveles.map(function (n) {
      var a = P.avanceNivel(n.n), ms = C.modulos.filter(function (m) { return m.nivel === n.n; });
      return '<a class="tarjeta enlace" href="#/curso#n' + n.n + '"><h3>Nivel ' + n.n + ". " + esc(n.nombre) + "</h3><p>" + esc(n.desc) + '</p><p class="nota">' + ms.map(function (m) { return "M" + m.n; }).join(" · ") + " · " + a.tot + " lecciones</p>" + barra(a.pct) + "</a>";
    }).join("") + "</div>";
    h += '<h2>Para practicar</h2><div class="tarjetas tres">' +
      '<a class="tarjeta enlace" href="#/laboratorio"><h3>🧪 Laboratorios</h3><p>30 laboratorios y 3 herramientas: redes neuronales, embeddings, atención, RAG, un agente y el simulador del abarrotes.</p></a>' +
      '<a class="tarjeta enlace" href="#/calculadoras"><h3>🧮 Calculadoras</h3><p>Métricas, tokens y costo, memoria de un modelo, energía, punto de reorden, pronóstico, margen y retorno de inversión.</p></a>' +
      '<a class="tarjeta enlace" href="#/plantillas"><h3>📝 Plantillas</h3><p>30 instrucciones listas para copiar y adaptar a tu vida y a tu negocio.</p></a></div>';
    h += '<div class="recuadro aviso"><p><b>Todo funciona en tu navegador.</b> Los laboratorios son modelos pequeños hechos para aprender; no envían tus datos a ningún lado. Los datos de actualidad están fechados «a 2026» y cambian rápido: verifícalos.</p></div>';
    pagina(h, true);
  }

  // ---------- Mapa del curso ----------
  function vCurso() {
    titulo("Mapa del curso");
    var r = rutaActual();
    var h = migas([["Inicio", "#/"], ["Mapa del curso"]]) + "<h1>Mapa del curso</h1><p class=\"sub\">7 niveles, " + C.modulos.length + " módulos y " + todas().length + " lecciones. Las lecciones con ★ forman la ruta exprés.</p>";
    h += '<h2>Elige tu ruta</h2><div class="filtros" id="rutas">' + C.rutas.map(function (x) { return '<button type="button" data-r="' + x.id + '" class="' + (x.id === r.id ? "on" : "") + '">' + esc(x.nombre) + "</button>"; }).join("") + '</div><p class="nota">' + esc(r.desc) + " El modo es libre: puedes abrir cualquier lección; la ruta solo resalta lo recomendado.</p>";
    C.niveles.forEach(function (n) {
      var ms = C.modulos.filter(function (m) { return m.nivel === n.n; });
      var mins = ms.reduce(function (s, m) { return s + minModulo(m); }, 0), a = P.avanceNivel(n.n);
      h += '<h2 id="n' + n.n + '">Nivel ' + n.n + ". " + esc(n.nombre) + ' <span class="chip">' + hm(mins) + "</span>" + (a.completo ? ' <span class="chip hecho">Nivel aprobado</span>' : "") + "</h2><p>" + esc(n.desc) + '</p><div class="tarjetas">';
      ms.forEach(function (m) {
        var am = P.avanceModulo(m), nr = m.lecciones.filter(function (l) { return enRuta(m, l); }).length;
        h += '<div class="tarjeta"><h3><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + '</a></h3><p class="nota">' + m.lecciones.length + " lecciones · " + hm(minModulo(m)) + (nr < m.lecciones.length ? " · " + nr + " en tu ruta" : "") + "</p><p>" + esc(m.objetivo) + "</p>" + barra(am.pct) + '<p class="nota">' + am.hechas + "/" + am.tot + " completadas" + (am.quiz ? " · quiz: " + am.quiz.mejor + " %" + (am.aprobado ? " ✓" : "") : "") + "</p></div>";
      });
      h += "</div>";
    });
    pagina(h, true);
    document.getElementById("rutas").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; P.pref("ruta", b.getAttribute("data-r")); vCurso(); });
    if (location.hash.indexOf("#n") > 2) { var el = document.getElementById(location.hash.split("#")[2]); if (el) el.scrollIntoView(); }
  }

  // ---------- Módulo ----------
  function vModulo(id) {
    var m = modulo(id); if (!m) return v404();
    titulo("M" + m.n + ". " + m.titulo);
    var a = P.avanceModulo(m), n = nivel(m.nivel);
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["Nivel " + m.nivel + ". " + n.nombre, "#/curso#n" + m.nivel], ["M" + m.n]]);
    h += "<h1>M" + m.n + ". " + esc(m.titulo) + '</h1><p class="sub">' + m.lecciones.length + " lecciones · " + hm(minModulo(m)) + " (incluye el quiz de " + m.quizMin + " min)</p>";
    h += '<div class="recuadro clave"><p class="etiqueta">Objetivo del módulo</p><p>' + esc(m.objetivo) + "</p></div>";
    h += barra(a.pct) + "<p>" + a.hechas + " de " + a.tot + " lecciones completadas.</p>";
    h += '<h2>Lecciones</h2><ul class="lista-lecciones">' + m.lecciones.map(function (l) {
      var ok = P.completada(l.id);
      return '<li><span class="num">' + l.id.replace("-", ".") + '</span><span><a href="#/leccion/' + l.id + '">' + esc(l.t) + "</a>" + (l.e ? ' <span class="chip esencial">★</span>' : "") + '<br><span class="nota">' + esc(l.d) + '</span></span><span class="meta">' + (ok ? '<span class="ok">✓ </span>' : "") + l.min + " min</span></li>";
    }).join("") + "</ul>";
    if ((m.labs || []).length || (m.calcs || []).length) {
      h += "<h2>Laboratorios y calculadoras</h2><ul>" + (m.labs || []).map(function (k) { return '<li><a href="#/lab/' + k + '">' + k + ". " + esc(C.labs[k].t) + "</a> — " + esc(C.labs[k].d) + "</li>"; }).join("") + (m.calcs || []).map(function (k) { return '<li><a href="#/calc/' + k + '">' + k + ". " + esc(C.calcs[k].t) + "</a> — " + esc(C.calcs[k].d) + "</li>"; }).join("") + "</ul>";
    }
    if (m.actividades) h += "<h2>Actividades del módulo</h2>" + md(m.actividades.map(function (x) { return "- " + x; }).join("\n"));
    h += '<h2>Evaluación</h2><p>' + esc(m.evaluacion || ("Quiz de " + m.quizN + " preguntas (" + m.quizMin + " min). Se aprueba con el 70 %.")) + "</p>";
    h += '<div class="botones"><a class="btn" href="#/quiz/' + m.id + '">Hacer el quiz del módulo</a>' + (a.quiz ? '<span class="chip ' + (a.aprobado ? "hecho" : "") + '">Mejor resultado: ' + a.quiz.mejor + " %</span>" : "") + "</div>";
    var ant = C.modulos[C.modulos.indexOf(m) - 1], sig = C.modulos[C.modulos.indexOf(m) + 1];
    h += '<nav class="navlec">' + (ant ? '<a href="#/modulo/' + ant.id + '">← M' + ant.n + ". " + esc(ant.titulo) + "</a>" : "<span></span>") + (sig ? '<a href="#/modulo/' + sig.id + '">M' + sig.n + ". " + esc(sig.titulo) + " →</a>" : "") + "</nav>";
    pagina(h);
  }

  // ---------- Lección ----------
  function seccion(cls, etiqueta, cuerpo) { return '<section class="recuadro ' + cls + '"><p class="etiqueta">' + etiqueta + "</p>" + cuerpo + "</section>"; }
  function vLeccion(id) {
    var x = buscarLeccion(id); if (!x) return v404();
    var m = x.m, l = x.l, Tp = T.partes;
    titulo(l.id.replace("-", ".") + " " + l.t);
    P.verLeccion(l.id);
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n + ". " + m.titulo, "#/modulo/" + m.id], [l.id.replace("-", ".")]]);
    h += "<h1>" + l.id.replace("-", ".") + " " + esc(l.t) + '</h1><p class="sub">' + l.min + " min" + (l.e ? ' · <span class="chip esencial">★ ' + T.varios.esencial + "</span>" : "") + (P.completada(l.id) ? ' · <span class="chip hecho">✓ ' + T.varios.completada + "</span>" : "") + "</p>";
    h += seccion("preg", Tp.pregunta, "<p><b>" + inline(l.preg) + "</b></p>");
    h += "<h2>" + Tp.objetivos + "</h2><ul>" + (l.obj || []).map(function (o) { return "<li>" + inline(o) + "</li>"; }).join("") + "</ul>";
    h += "<h2>" + Tp.explicacion + "</h2>" + md(l.txt);
    if (l.clave) h += seccion("clave", "💡 " + Tp.clave, md(l.clave));
    if (l.ej) h += "<h2>" + Tp.ejemplo + "</h2>" + md(l.ej);
    if (l.dentro || l.lab) h += "<h2>" + Tp.dentro + "</h2>" + (l.dentro ? md(l.dentro) : "") + (l.lab ? '<div id="lab-lec"></div>' : "");
    if (l.real) h += seccion("real", "🌎 " + Tp.real, md(l.real));
    if (l.aba) h += seccion("aba", "🏪 " + Tp.aba, md(l.aba));
    if (l.mitos && l.mitos.length) h += "<h2>" + Tp.mitos + "</h2><ul>" + l.mitos.map(function (o) { return "<li>" + inline(o) + "</li>"; }).join("") + "</ul>";
    if (l.act) h += "<h2>" + Tp.actividad + "</h2>" + md(l.act[0]) + "<details><summary>" + T.btn.verGuia + "</summary>" + md(l.act[1]) + "</details>" + '<label class="nota" for="nota-' + l.id + '">Tus notas (se guardan en este navegador):</label><textarea id="nota-' + l.id + '" class="nota-lec">' + esc(P.nota(l.id)) + "</textarea>";
    h += "<h2>" + Tp.miniquiz + '</h2><div id="miniquiz"></div>';
    h += "<h2>" + Tp.resumen + "</h2><ol>" + (l.res || []).map(function (o) { return "<li>" + inline(o) + "</li>"; }).join("") + "</ol>";
    h += '<div class="botones"><button type="button" class="btn sec" id="marcar">' + (P.completada(l.id) ? T.btn.desmarcar : T.btn.marcar) + "</button></div>";
    var ant = x.lista[x.i - 1], sig = x.lista[x.i + 1];
    h += '<nav class="navlec">' + (ant ? '<a href="#/leccion/' + ant.l.id + '">← ' + ant.l.id.replace("-", ".") + " " + esc(ant.l.t) + "</a>" : "<span></span>") + (sig ? '<a href="#/leccion/' + sig.l.id + '">' + sig.l.id.replace("-", ".") + " " + esc(sig.l.t) + " →</a>" : '<a href="#/examen-final">Examen final →</a>') + "</nav>";
    pagina(h);
    if (l.lab) montarLab(l.lab, document.getElementById("lab-lec"), true);
    Q.montar(document.getElementById("miniquiz"), { id: "l-" + l.id, preguntas: (l.quiz || []).map(Q.preparar), modo: "inmediato", alTerminar: function (pct) { P.registrarQuiz("l-" + l.id, pct); var b = document.getElementById("marcar"); if (b) b.textContent = T.btn.desmarcar; }, regenerar: function () { return { id: "l-" + l.id, preguntas: (l.quiz || []).map(Q.preparar), modo: "inmediato", alTerminar: function (pct) { P.registrarQuiz("l-" + l.id, pct); } }; } });
    document.getElementById("marcar").addEventListener("click", function () { var v = !P.completada(l.id); P.marcar(l.id, v); this.textContent = v ? T.btn.desmarcar : T.btn.marcar; });
    var ta = app.querySelector(".nota-lec"); if (ta) ta.addEventListener("input", function () { P.nota(l.id, ta.value); });
  }

  // ---------- Quizzes ----------
  function vQuiz(id) {
    var m = modulo(id); if (!m) return v404();
    titulo("Quiz M" + m.n);
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n + ". " + m.titulo, "#/modulo/" + m.id], ["Quiz"]]) + "<h1>Quiz del módulo " + m.n + '</h1><p class="sub">' + esc(m.titulo) + " · " + m.quizN + " preguntas al azar de un banco de " + Q.bancoModulo(m).length + " · " + m.quizMin + " min · se aprueba con el 70 %</p><p>Responde todas y pulsa «Calificar». Cada intento saca preguntas distintas.</p><div id=\"zona-quiz\"></div>";
    pagina(h);
    function opts() { return { id: "m-" + m.id, preguntas: Q.quizModulo(m), modo: "final", aprobar: 70, alTerminar: function (pct) { P.registrarQuiz("m-" + m.id, pct); }, regenerar: opts }; }
    Q.montar(document.getElementById("zona-quiz"), opts());
  }
  function vDiagnostico() {
    titulo("Diagnóstico inicial");
    pagina(migas([["Inicio", "#/"], ["Diagnóstico"]]) + '<h1>Diagnóstico inicial</h1><p class="sub">10 preguntas sin calificación (15 min). Sirven para saber de dónde partes; repítelo al final del curso y compara.</p><div id="zona-quiz"></div>');
    function opts() { return { id: "diagnostico", preguntas: Q.diagnostico(), modo: "inmediato", alTerminar: function (pct) { P.registrarQuiz("diagnostico", pct); }, regenerar: opts }; }
    Q.montar(document.getElementById("zona-quiz"), opts());
  }
  function vExamen() {
    titulo("Examen final");
    pagina(migas([["Inicio", "#/"], ["Examen final"]]) + '<h1>Examen final</h1><p class="sub">50 preguntas de todo el curso · 60 min · se aprueba con el 75 %. Al aprobar se habilita el certificado del curso.</p><div id="zona-quiz"></div>');
    function opts() { return { id: "examen-final", preguntas: Q.examenFinal(), modo: "final", aprobar: 75, alTerminar: function (pct) { P.registrarQuiz("examen-final", pct); }, regenerar: opts }; }
    Q.montar(document.getElementById("zona-quiz"), opts());
  }

  // ---------- Laboratorios y calculadoras ----------
  function montarLab(k, el, enLeccion) {
    var L = (window.LABS || {})[k], info = C.labs[k];
    if (!el) return;
    var cont = document.createElement("div"); cont.className = "lab"; cont.setAttribute("data-lab", k);
    cont.innerHTML = "<h3>" + (k.charAt(0) === "H" ? "🛠️ " : "🧪 ") + k + ". " + esc(info.t) + '</h3><p class="nota">' + esc(info.d) + (enLeccion ? ' · <a href="#/lab/' + k + '">abrir en página completa</a>' : "") + '</p><div class="cuerpo-lab"></div>';
    el.appendChild(cont);
    var cuerpo = cont.querySelector(".cuerpo-lab");
    if (L && L.montar) { try { L.montar(cuerpo); } catch (e) { cuerpo.innerHTML = '<p class="recuadro aviso">No se pudo iniciar este laboratorio: ' + esc(e.message) + "</p>"; if (window.console) console.error(e); } }
    else cuerpo.innerHTML = '<p class="nota">Laboratorio no disponible.</p>';
    cont.addEventListener("pointerdown", function () { P.usarLab(k); }, { once: true });
    cont.addEventListener("keydown", function () { P.usarLab(k); }, { once: true });
  }
  function vLabs() {
    titulo("Laboratorios y herramientas");
    var h = migas([["Inicio", "#/"], ["Laboratorio"]]) + '<h1>Laboratorios y herramientas</h1><p class="sub">Modelos pequeños que corren en tu navegador para ver la IA por dentro. Ninguno envía tus datos a internet.</p>';
    var usados = P.datos().labs;
    C.niveles.forEach(function (n) {
      var ks = Object.keys(C.labs).filter(function (k) { var m = modulo(C.labs[k].m); return m && m.nivel === n.n; });
      if (!ks.length) return;
      h += "<h2>Nivel " + n.n + ". " + esc(n.nombre) + '</h2><div class="tarjetas">' + ks.map(function (k) { var x = C.labs[k], m = modulo(x.m); return '<a class="tarjeta enlace" href="#/lab/' + k + '"><h3>' + k + ". " + esc(x.t) + (usados[k] ? " ✓" : "") + "</h3><p>" + esc(x.d) + '</p><p class="nota">' + (m ? "M" + m.n + ". " + esc(m.titulo) : "") + "</p></a>"; }).join("") + "</div>";
    });
    pagina(h, true);
  }
  function vLab(k) {
    if (!C.labs[k]) return v404();
    var x = C.labs[k], m = modulo(x.m);
    titulo(k + ". " + x.t);
    var lecs = []; C.modulos.forEach(function (mm) { mm.lecciones.forEach(function (l) { if (l.lab === k) lecs.push(l); }); });
    pagina(migas([["Inicio", "#/"], ["Laboratorio", "#/laboratorio"], [k]]) + "<h1>" + k + ". " + esc(x.t) + '</h1><p class="sub">' + (m ? 'Módulo <a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a>" : "") + (lecs.length ? " · Lección " + lecs.map(function (l) { return '<a href="#/leccion/' + l.id + '">' + l.id.replace("-", ".") + " " + esc(l.t) + "</a>"; }).join(", ") : "") + '</p><div id="lab"></div>', true);
    montarLab(k, document.getElementById("lab"), false);
  }
  function vCalcs() {
    titulo("Calculadoras");
    var h = migas([["Inicio", "#/"], ["Calculadoras"]]) + '<h1>Calculadoras</h1><p class="sub">Cada calculadora muestra los pasos y una interpretación del resultado.</p><div class="tarjetas">';
    Object.keys(C.calcs).forEach(function (k) { var x = C.calcs[k], m = modulo(x.m); h += '<a class="tarjeta enlace" href="#/calc/' + k + '"><h3>' + k + ". " + esc(x.t) + "</h3><p>" + esc(x.d) + '</p><p class="nota">' + (m ? "M" + m.n + ". " + esc(m.titulo) : "") + "</p></a>"; });
    pagina(h + "</div>", true);
  }
  function vCalc(k) {
    var x = C.calcs[k]; if (!x) return v404();
    titulo(k + ". " + x.t);
    pagina(migas([["Inicio", "#/"], ["Calculadoras", "#/calculadoras"], [k]]) + "<h1>" + k + ". " + esc(x.t) + '</h1><p class="sub">' + esc(x.d) + '</p><div class="lab" id="calc"></div>');
    var el = document.getElementById("calc");
    if (window.CALCS && window.CALCS[k]) window.CALCS[k].montar(el);
    el.addEventListener("input", function () { P.usarCalc(k); }, { once: true });
  }

  // ---------- Glosario, personajes, línea, plantillas, mitos, fuentes ----------
  function vGlosario(t) {
    titulo("Glosario");
    var G = (window.GLOSARIO || []).slice().sort(function (a, b) { return B.norm(a.t) < B.norm(b.t) ? -1 : 1; });
    var h = migas([["Inicio", "#/"], ["Glosario"]]) + "<h1>Glosario</h1><p class=\"sub\">" + G.length + ' términos, con su nombre en inglés cuando se usa mucho.</p><input id="filtro-g" type="search" placeholder="Filtrar términos…" aria-label="Filtrar términos" style="width:100%">';
    var letras = {};
    G.forEach(function (g) { var L = B.norm(g.t).charAt(0).toUpperCase(); (letras[L] = letras[L] || []).push(g); });
    h += '<div id="glos">' + Object.keys(letras).map(function (L) { return "<h2>" + L + "</h2>" + letras[L].map(function (g) { var s = B.slug(g.t); return '<div class="tarjeta g" id="g-' + s + '" data-n="' + esc(B.norm(g.t + " " + (g.en || "") + " " + (g.sin || []).join(" "))) + '" style="margin:.5rem 0"><h3>' + esc(g.t) + (g.en ? ' <span class="chip">' + esc(g.en) + "</span>" : "") + "</h3><p>" + inline(g.d) + "</p>" + (g.lec ? '<p class="nota">Lección: <a href="#/leccion/' + g.lec + '">' + g.lec.replace("-", ".") + "</a></p>" : "") + "</div>"; }).join(""); }).join("") + "</div>";
    pagina(h);
    var f = document.getElementById("filtro-g");
    f.addEventListener("input", function () { var v = B.norm(f.value).trim(); app.querySelectorAll(".g").forEach(function (d) { d.hidden = v && d.getAttribute("data-n").indexOf(v) < 0; }); });
    if (t) { var el = document.getElementById("g-" + t); if (el) { el.scrollIntoView(); el.style.borderColor = "var(--accent)"; el.style.boxShadow = "0 0 0 3px var(--accent-soft)"; } }
  }
  function vPersonajes(id) {
    titulo("Personajes");
    var L = window.PERSONAJES || [];
    if (id) {
      var p = L.filter(function (x) { return x.id === id; })[0]; if (!p) return v404();
      titulo(p.n);
      return pagina(migas([["Inicio", "#/"], ["Personajes", "#/personajes"], [p.n]]) + "<h1>" + esc(p.n) + '</h1><p class="sub">' + esc(p.vida) + " · " + esc(p.pais) + '</p><div class="recuadro clave"><p><b>Aporte:</b> ' + esc(p.aporte) + "</p></div>" + md(p.txt) + (p.lec ? '<p>Se estudia en la lección <a href="#/leccion/' + p.lec + '">' + p.lec.replace("-", ".") + "</a>.</p>" : ""));
    }
    pagina(migas([["Inicio", "#/"], ["Personajes"]]) + "<h1>Personajes de la IA</h1><p class=\"sub\">" + L.length + ' personas que marcaron la historia de la inteligencia artificial.</p><div class="tarjetas">' + L.map(function (p) { return '<a class="tarjeta enlace" href="#/personajes/' + p.id + '"><h3>' + esc(p.n) + '</h3><p class="nota">' + esc(p.vida) + " · " + esc(p.pais) + "</p><p>" + esc(p.aporte) + "</p></a>"; }).join("") + "</div>", true);
  }
  function vLinea() {
    titulo("Línea de tiempo");
    var L = window.LINEA || [];
    pagina(migas([["Inicio", "#/"], ["Línea de tiempo"]]) + "<h1>Línea de tiempo de la IA</h1><p class=\"sub\">" + L.length + ' hitos, de los autómatas antiguos a 2026.</p><ul class="linea">' + L.map(function (x) { return '<li><span class="anio">' + esc(x.a) + "</span> · <b>" + esc(x.t) + "</b><br>" + inline(x.d) + (x.lec ? ' <a href="#/leccion/' + x.lec + '">(lección ' + x.lec.replace("-", ".") + ")</a>" : "") + "</li>"; }).join("") + "</ul>");
  }
  function vPlantillas(id) {
    titulo("Plantillas de instrucciones");
    var L = window.PLANTILLAS || [];
    var h = migas([["Inicio", "#/"], ["Plantillas"]]) + "<h1>Plantillas de instrucciones</h1><p class=\"sub\">" + L.length + ' plantillas para copiar. Cambia lo que está entre corchetes [así] por tus datos. Nunca pegues contraseñas, datos bancarios ni datos personales de tus clientes.</p>';
    var cats = {}; L.forEach(function (p) { (cats[p.cat] = cats[p.cat] || []).push(p); });
    Object.keys(cats).forEach(function (c) { h += "<h2>" + esc(c) + "</h2>" + cats[c].map(function (p) { return '<div class="tarjeta" id="p-' + p.id + '" style="margin:.6rem 0"><h3>' + esc(p.t) + '</h3><p class="nota">' + esc(p.uso) + '</p><pre><code>' + esc(p.txt) + '</code></pre><button type="button" class="btn sec copiar" data-id="' + p.id + '">' + T.btn.copiar + "</button></div>"; }).join(""); });
    pagina(h);
    app.addEventListener("click", function (e) { var b = e.target.closest(".copiar"); if (!b) return; var p = L.filter(function (x) { return x.id === b.getAttribute("data-id"); })[0]; try { navigator.clipboard.writeText(p.txt).then(function () { b.textContent = "¡Copiada!"; }); } catch (err) { b.textContent = "Selecciona el texto y cópialo"; } });
    if (id) { var el = document.getElementById("p-" + id); if (el) el.scrollIntoView(); }
  }
  function vMitos() {
    titulo("Mitos y realidades");
    var L = window.MITOS || [];
    pagina(migas([["Inicio", "#/"], ["Mitos y realidades"]]) + "<h1>Mitos y realidades</h1><p class=\"sub\">" + L.length + " ideas comunes sobre la IA, revisadas.</p>" + L.map(function (x, i) { return '<details><summary>Mito ' + (i + 1) + ": «" + esc(x.m) + "»</summary><p><b>Realidad:</b> " + inline(x.r) + "</p>" + (x.lec ? '<p class="nota">Más en la lección <a href="#/leccion/' + x.lec + '">' + x.lec.replace("-", ".") + "</a>.</p>" : "") + "</details>"; }).join(""));
  }
  function vFuentes() {
    titulo("Fuentes recomendadas");
    pagina(migas([["Inicio", "#/"], ["Fuentes"]]) + "<h1>Fuentes recomendadas</h1>" + md(window.FUENTES || ""));
  }

  // ---------- Progreso, certificados, proyecto, ajustes ----------
  function vProgreso() {
    titulo("Mi progreso");
    var t = P.avanceTotal(), d = P.datos(), ins = P.insignias();
    var h = migas([["Inicio", "#/"], ["Mi progreso"]]) + "<h1>Mi progreso</h1>" + barra(t.pct) + "<p><b>" + t.hechas + " de " + t.tot + "</b> lecciones (" + t.pct + " %) · " + hm(t.min) + " de estudio estimado · " + P.diasEstudio() + " días de estudio · " + Object.keys(d.labs).length + " laboratorios usados.</p>";
    h += '<div class="tabla"><table><thead><tr><th>Módulo</th><th>Lecciones</th><th>Quiz</th></tr></thead><tbody>' + C.modulos.map(function (m) { var a = P.avanceModulo(m); return '<tr><td><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.titulo) + "</a></td><td>" + a.hechas + "/" + a.tot + "</td><td>" + (a.quiz ? a.quiz.mejor + " %" + (a.aprobado ? " ✓" : "") : "—") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    var fe = P.quiz("examen-final"), dg = P.quiz("diagnostico");
    h += "<p>Diagnóstico: " + (dg ? dg.mejor + " %" : "sin hacer") + " · Examen final: " + (fe ? fe.mejor + " %" : "sin hacer") + "</p>";
    h += "<h2>Insignias (" + ins.length + " de " + C.insignias.length + ')</h2><div class="tarjetas tres">' + C.insignias.map(function (i) { var g = ins.some(function (x) { return x.id === i.id; }); return '<div class="tarjeta" style="' + (g ? "" : "opacity:.5") + '"><h3>' + (g ? "🏅 " : "🔒 ") + esc(i.t) + "</h3><p>" + esc(i.d) + "</p></div>"; }).join("") + "</div>";
    h += "<h2>Tus tres preguntas sobre la IA</h2><p>Las escribiste en la lección 0.1. Al terminar el curso, vuelve y respóndelas.</p>" + [0, 1, 2].map(function (i) { return '<label class="nota" for="pr' + i + '">Pregunta ' + (i + 1) + '</label><input type="text" id="pr' + i + '" class="mipreg" data-i="' + i + '" value="' + esc(d.preguntas[i] || "") + '" style="width:100%;margin-bottom:.5rem">'; }).join("");
    h += '<h2>Guardar y mover tu progreso</h2><p class="nota">Tu progreso se guarda solo en este navegador (clave «' + P.CLAVE + '»). Exporta un archivo para llevarlo a otro equipo.</p><div class="botones"><button type="button" class="btn sec" id="exp">' + T.btn.exportar + '</button><label class="btn sec" for="imp">' + T.btn.importar + '</label><input type="file" id="imp" accept=".json,application/json" hidden><button type="button" class="btn sec" id="rei">' + T.btn.reiniciar + '</button></div><p id="msg" aria-live="polite"></p>';
    pagina(h);
    app.querySelectorAll(".mipreg").forEach(function (inp) { inp.addEventListener("input", function () { var a = P.datos().preguntas.slice(); a[+inp.getAttribute("data-i")] = inp.value; P.set("preguntas", a); }); });
    document.getElementById("exp").onclick = function () { var b = new Blob([P.exportar()], { type: "application/json" }); var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "progreso-ia.json"; document.body.appendChild(a); a.click(); a.remove(); };
    document.getElementById("imp").onchange = function (e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { P.importar(r.result); document.getElementById("msg").textContent = "Progreso importado."; setTimeout(vProgreso, 600); } catch (err) { document.getElementById("msg").textContent = err.message; } }; r.readAsText(f); };
    document.getElementById("rei").onclick = function () { if (confirm("¿Seguro? Se borrará todo tu progreso de este curso.")) { P.reiniciar(); vProgreso(); } };
  }
  function vCertificado(cual) {
    titulo("Certificados");
    var d = P.datos();
    var lista = C.niveles.filter(function (n) { return n.n > 0; }).map(function (n) { return { id: "n" + n.n, t: "Nivel " + n.n + ": " + n.nombre, ok: P.avanceNivel(n.n).completo }; });
    var fe = P.quiz("examen-final"); lista.push({ id: "curso", t: "Curso completo «Cómo funciona la inteligencia artificial»", ok: !!(fe && fe.mejor >= 75) });
    if (cual) {
      var c = lista.filter(function (x) { return x.id === cual; })[0]; if (!c) return v404();
      if (!c.ok) return pagina(migas([["Inicio", "#/"], ["Certificados", "#/certificado"], [c.t]]) + "<h1>" + esc(c.t) + '</h1><div class="recuadro aviso"><p>Todavía no tienes este certificado. ' + (c.id === "curso" ? "Aprueba el examen final con 75 % o más." : "Aprueba los quizzes de todos los módulos de este nivel con 70 % o más.") + "</p></div>");
      var hoy = new Date().toLocaleDateString("es", { year: "numeric", month: "long", day: "numeric" });
      return pagina(migas([["Inicio", "#/"], ["Certificados", "#/certificado"], [c.t]]) + '<h1 class="sr">' + esc(c.t) + '</h1><div class="certificado"><p class="etiqueta">Certificado de aprovechamiento</p><h2>' + esc(c.t) + '</h2><p>Se otorga a</p><p class="nombre">' + esc(d.certNombre || "Tu nombre") + "</p><p>por completar las evaluaciones correspondientes del curso en línea «Cómo funciona la inteligencia artificial».</p><p>" + hoy + '</p><p class="nota">Certificado de autoaprendizaje, sin valor oficial.</p></div><div class="botones"><button class="btn" onclick="window.print()">' + T.btn.imprimir + "</button></div>");
    }
    pagina(migas([["Inicio", "#/"], ["Certificados"]]) + '<h1>Certificados</h1><label for="nom">Nombre que aparecerá en tus certificados:</label><input type="text" id="nom" value="' + esc(d.certNombre) + '" style="width:100%"><div class="tarjetas">' + lista.map(function (c) { return '<div class="tarjeta"><h3>' + (c.ok ? "🎓 " : "🔒 ") + esc(c.t) + "</h3>" + (c.ok ? '<a class="btn" href="#/certificado/' + c.id + '">Ver e imprimir</a>' : '<p class="nota">Aún no disponible.</p>') + "</div>"; }).join("") + "</div>");
    document.getElementById("nom").addEventListener("input", function () { P.set("certNombre", this.value); });
  }
  function vProyecto() {
    titulo("Proyecto final");
    var R = window.RUBRICA || { criterios: [], niveles: [] }, d = P.datos(), pr = d.proyecto || {};
    var h = migas([["Inicio", "#/"], ["Proyecto final"]]) + '<h1>Proyecto final</h1><p class="sub">Elige el proyecto A o B (lecciones 20.1 a 20.6) y autoevalúate con esta rúbrica.</p>' + md(R.intro || "");
    h += '<label for="tipo">Proyecto elegido:</label><select id="tipo"><option value="">Elige…</option><option value="A"' + (pr.tipo === "A" ? " selected" : "") + '>A. Asistente de IA para un abarrotes</option><option value="B"' + (pr.tipo === "B" ? " selected" : "") + '>B. Entrenar y evaluar un clasificador</option></select>';
    h += '<div class="tabla"><table><thead><tr><th>Criterio</th>' + R.niveles.map(function (n) { return "<th>" + esc(n) + "</th>"; }).join("") + "</tr></thead><tbody>" + R.criterios.map(function (c, i) { return "<tr><td><b>" + esc(c.t) + "</b></td>" + c.d.map(function (x, j) { return '<td><label><input type="radio" name="c' + i + '" value="' + (j + 1) + '"' + ((pr.c || {})[i] == j + 1 ? " checked" : "") + "> " + esc(x) + "</label></td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    h += '<p id="punt" class="calc-res"></p><label for="ev">Evidencias (enlaces, descripción de lo que hiciste):</label><textarea id="ev">' + esc(pr.ev || "") + "</textarea>";
    pagina(h);
    function calc() {
      var c = {}, s = 0, n = 0;
      R.criterios.forEach(function (_, i) { var r = app.querySelector('input[name="c' + i + '"]:checked'); if (r) { c[i] = +r.value; s += +r.value; n++; } });
      var max = R.criterios.length * R.niveles.length, pct = Math.round(s * 100 / max);
      var obj = { tipo: document.getElementById("tipo").value, c: c, ev: document.getElementById("ev").value, terminado: n === R.criterios.length && !!document.getElementById("tipo").value };
      P.set("proyecto", obj);
      document.getElementById("punt").innerHTML = n ? "Puntaje: <b>" + s + " / " + max + "</b> (" + pct + " %). " + (pct >= 75 ? "Proyecto sólido." : pct >= 50 ? "Va bien: mejora los criterios con nivel bajo." : "Revisa la guía de la lección 20.5 para mejorarlo.") + (obj.terminado ? " ✓ Autoevaluación completa." : "") : "Marca un nivel en cada criterio.";
    }
    app.addEventListener("change", calc); document.getElementById("ev").addEventListener("input", calc); calc();
  }
  function vAjustes() {
    titulo("Ajustes");
    var tema = document.documentElement.getAttribute("data-theme") || "auto";
    pagina(migas([["Inicio", "#/"], ["Ajustes"]]) + '<h1>Ajustes</h1><h2>Tema</h2><div class="filtros" id="temas">' + [["auto", "Automático"], ["light", "Claro"], ["dark", "Oscuro"]].map(function (x) { return '<button type="button" data-t="' + x[0] + '" class="' + (tema === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + '</div><h2>Ruta</h2><p>Ruta actual: <b>' + esc(rutaActual().nombre) + '</b>. Cámbiala en el <a href="#/curso">mapa del curso</a>.</p><h2>Datos</h2><p>Todo se guarda en tu navegador. Puedes exportarlo o borrarlo en <a href="#/progreso">Mi progreso</a>.</p>');
    document.getElementById("temas").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; ponerTema(b.getAttribute("data-t")); vAjustes(); });
  }
  function vAcerca() {
    titulo("Acerca del curso");
    var min = C.modulos.reduce(function (s, m) { return s + minModulo(m); }, 0);
    pagina(migas([["Inicio", "#/"], ["Acerca"]]) + "<h1>Acerca del curso</h1>" + md("Curso en español, gratuito y sin conexión: **" + C.modulos.length + " módulos, " + todas().length + " lecciones y " + hm(min) + "** de estudio estimado, con laboratorios, calculadoras, quizzes, examen final y certificados.\n\n## Cómo se hizo\n- Cada lección sigue la misma plantilla: pregunta inicial, objetivos, explicación, idea clave, ejemplo resuelto, cómo funciona por dentro, un caso real, su aplicación en un abarrotes, mitos y errores, actividad, mini-quiz y resumen.\n- Los laboratorios son **modelos pequeños hechos en JavaScript** que corren en tu navegador. Muestran las mismas ideas que usan los sistemas reales, a escala mínima.\n- Los datos sobre empresas, modelos, leyes y cifras están fechados **a 2026**. La IA cambia muy rápido: verifica lo actual en fuentes oficiales.\n\n## Avisos\n- La IA **no sustituye** a un médico, abogado, contador ni a ningún profesional.\n- No pegues en un chatbot contraseñas, datos bancarios ni datos personales de otras personas.\n- Certificados de autoaprendizaje, sin valor oficial."));
  }
  function vBuscar(q) {
    titulo("Buscar");
    var filtro = "";
    function pintar() {
      var res = B.buscar(q, filtro ? { tipo: filtro } : null), rr = B.respuestaRapida(q);
      var h = migas([["Inicio", "#/"], ["Buscar"]]) + '<h1>Buscar</h1><form id="fb" role="search"><input id="qb" type="search" value="' + esc(q) + '" aria-label="Buscar" style="width:100%"></form>';
      if (rr) h += '<div class="respuesta-rapida"><p class="etiqueta">Respuesta rápida</p><p><b>' + esc(rr.t) + "</b>" + (rr.en ? " (" + esc(rr.en) + ")" : "") + ": " + inline(rr.d) + '</p><p><a href="#/glosario/' + B.slug(rr.t) + '">Ver en el glosario</a>' + (rr.lec ? ' · <a href="#/leccion/' + rr.lec + '">Lección ' + rr.lec.replace("-", ".") + "</a>" : "") + "</p></div>";
      var tipos = ["", "leccion", "modulo", "lab", "calculadora", "glosario", "personaje", "plantilla", "hito", "mito"];
      h += '<div class="filtros" id="ft">' + tipos.map(function (t) { return '<button type="button" data-t="' + t + '" class="' + (t === filtro ? "on" : "") + '">' + (t ? T.tipos[t] : "Todo") + "</button>"; }).join("") + "</div>";
      if (q && !res.length) { var s = B.sugerir(q); h += "<p>" + T.varios.sinResultados + " «" + esc(q) + "».</p>" + (s.length ? "<p>" + T.varios.quizas + " " + s.map(function (w) { return '<a href="#/buscar?q=' + encodeURIComponent(w) + '">' + esc(w) + "</a>"; }).join(", ") + "</p>" : ""); }
      else if (q) h += "<p>" + res.length + " " + T.varios.resultados + "</p>" + res.slice(0, 80).map(function (it) { return '<a class="resultado" href="' + it.ruta + '"><small>' + T.tipos[it.tipo] + (it.sub ? " · " + esc(it.sub) : "") + "</small><b>" + B.resaltar(it.titulo, q) + "</b>" + (it.desc ? "<br><span>" + B.resaltar(String(it.desc).slice(0, 180), q) + "</span>" : "") + "</a>"; }).join("");
      pagina(h);
      document.getElementById("ft").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; filtro = b.getAttribute("data-t"); pintar(); };
      document.getElementById("fb").onsubmit = function (e) { e.preventDefault(); location.hash = "#/buscar?q=" + encodeURIComponent(document.getElementById("qb").value); };
    }
    pintar();
  }
  function v404() { titulo("No encontrado"); pagina('<h1>Página no encontrada</h1><p><a href="#/">Volver al inicio</a></p>'); }

  // ---------- Router ----------
  function router() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, "")), q = "";
    var qi = h.indexOf("?"); if (qi >= 0) { q = h.slice(qi + 1).replace(/^q=/, ""); h = h.slice(0, qi); }
    var partes = h.split("#")[0].split("/"), r = partes[0], a = partes[1];
    document.querySelectorAll(".mainnav a, .bottombar a").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-r") === r); });
    cerrarMenu();
    var rutas = { "": vInicio, curso: vCurso, modulo: vModulo, leccion: vLeccion, quiz: vQuiz, diagnostico: vDiagnostico, "examen-final": vExamen, laboratorio: vLabs, lab: vLab, calculadoras: vCalcs, calc: vCalc, glosario: vGlosario, personajes: vPersonajes, "linea-de-tiempo": vLinea, plantillas: vPlantillas, mitos: vMitos, fuentes: vFuentes, progreso: vProgreso, certificado: vCertificado, proyecto: vProyecto, ajustes: vAjustes, acerca: vAcerca, buscar: function () { vBuscar(q); } };
    (rutas[r] || v404)(a);
    app.focus({ preventScroll: true });
  }

  // ---------- Tema, menú, buscador en vivo ----------
  function ponerTema(t) {
    if (t === "auto") { document.documentElement.removeAttribute("data-theme"); try { localStorage.removeItem("ia-tema"); } catch (e) {} }
    else { document.documentElement.setAttribute("data-theme", t); try { localStorage.setItem("ia-tema", t); } catch (e) {} }
    pintarTema();
  }
  function oscuro() { var t = document.documentElement.getAttribute("data-theme"); return t ? t === "dark" : window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches; }
  function pintarTema() { var b = document.getElementById("tema"); b.textContent = oscuro() ? "☀" : "☾"; b.setAttribute("aria-pressed", oscuro() ? "true" : "false"); }
  document.getElementById("tema").addEventListener("click", function () { ponerTema(oscuro() ? "light" : "dark"); window.dispatchEvent(new Event("cambio-tema")); });
  pintarTema();

  document.getElementById("mainnav").innerHTML = T.nav.map(function (x) { return '<a href="#/' + x[0] + '" data-r="' + x[0] + '">' + x[1] + "</a>"; }).join("");
  var menu = document.getElementById("menu"), mb = document.getElementById("menubtn");
  menu.innerHTML = Object.keys(T.menu).map(function (g) { return '<p class="grupo">' + g + "</p>" + T.menu[g].map(function (x) { return '<a href="#/' + x[0] + '">' + x[1] + "</a>"; }).join(""); }).join("");
  function cerrarMenu() { menu.hidden = true; mb.setAttribute("aria-expanded", "false"); }
  mb.addEventListener("click", function () { menu.hidden = !menu.hidden; mb.setAttribute("aria-expanded", menu.hidden ? "false" : "true"); });

  var qIn = document.getElementById("q"), sug = document.getElementById("sugerencias"), sel = -1;
  function cerrarSug() { sug.hidden = true; sel = -1; }
  qIn.addEventListener("input", function () {
    var v = qIn.value.trim(); if (v.length < 2) return cerrarSug();
    var r = B.buscar(v).slice(0, 8), rr = B.respuestaRapida(v);
    sug.innerHTML = (rr ? '<a id="s-rr" href="#/glosario/' + B.slug(rr.t) + '"><small>Respuesta rápida</small><b>' + esc(rr.t) + "</b>: " + esc(rr.d.slice(0, 120)) + "…</a>" : "") + r.map(function (it, i) { return '<a id="s' + i + '" role="option" href="' + it.ruta + '"><small>' + T.tipos[it.tipo] + "</small>" + B.resaltar(it.titulo, v) + "</a>"; }).join("") + '<a href="#/buscar?q=' + encodeURIComponent(v) + '"><small>Ver todos los resultados</small>Buscar «' + esc(v) + "»</a>";
    sug.hidden = false; sel = -1;
  });
  qIn.addEventListener("keydown", function (e) {
    var it = sug.querySelectorAll("a"); if (sug.hidden || !it.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + it.length) % it.length; it.forEach(function (a, k) { a.classList.toggle("sel", k === sel); }); }
    else if (e.key === "Escape") cerrarSug();
  });
  document.getElementById("searchform").addEventListener("submit", function (e) { e.preventDefault(); var it = sug.querySelectorAll("a"); if (sel >= 0 && it[sel]) location.hash = it[sel].getAttribute("href"); else location.hash = "#/buscar?q=" + encodeURIComponent(qIn.value); qIn.blur(); cerrarSug(); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) cerrarSug(); if (e.target.closest("#sugerencias a")) { qIn.value = ""; } });
  document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qIn.focus(); } });

  if (!P.disponible()) document.getElementById("aviso-almacen").hidden = false;
  B.construir();
  window.addEventListener("hashchange", router);
  router();
  window.APP = { router: router, md: md, inline: inline, hm: hm, minModulo: minModulo };
})();
