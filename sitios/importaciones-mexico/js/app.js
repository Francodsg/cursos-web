// Aplicación: enrutamiento por «#», páginas, lección, quizzes, exámenes, herramientas, progreso y certificados.
(function () {
  "use strict";
  var C = window.CURSO, F = window.FORMATO, P = window.PROGRESO, UI = window.UI, Q = window.QUIZ, TS = window.TASAS;
  var app = document.getElementById("app");
  var esc = F.esc;
  function hhmm(min) { var h = Math.floor(min / 60), m = min % 60; return h ? h + " h " + (m < 10 ? "0" : "") + m + " min" : m + " min"; }
  function titulo(t) { document.title = t + " · Importaciones a México"; }
  function migas(l) { return '<nav class="migas" aria-label="Ruta">' + l.map(function (x) { return x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + "</a>" : esc(x[0]); }).join(" › ") + "</nav>"; }
  function minModulo(m) { return m.lecciones.reduce(function (a, l) { return a + l.min; }, 0) + m.quizMin; }
  function minNivel(n) { var t = 0; C.modulos.forEach(function (m) { if (m.nivel === n) t += minModulo(m); }); var ex = C.niveles[n].examen; return t + (ex ? ex.min : 0); }
  function minTotal() { var t = 0; C.niveles.forEach(function (n) { t += minNivel(n.id); }); return t; }
  window.DURACION = { modulo: minModulo, nivel: minNivel, total: minTotal, hhmm: hhmm };

  function incrustar(raiz) {
    [].forEach.call(raiz.querySelectorAll("[data-incrustar]"), function (el) {
      if (el.getAttribute("data-hecho")) return; el.setAttribute("data-hecho", "1");
      var k = el.getAttribute("data-incrustar");
      if (window.DIAGRAMAS[k]) window.dibujarDiagrama(k, el);
      else if (window.HERRAMIENTAS[k]) { el.innerHTML = '<div class="tarjeta"><h3>' + k + ". " + esc(window.HERRAMIENTAS[k].titulo) + '</h3><div class="cuerpo"></div></div>'; window.HERRAMIENTAS[k].render(el.querySelector(".cuerpo")); incrustar(el); }
    });
  }
  function cajaVerifica(claves, extra) {
    var items = (claves || []).map(function (k) { var t = TS[k]; if (!t) return ""; return "<li><b>" + esc(t.nombre) + ":</b> " + esc(t.texto) + ' <span class="estado-est ' + t.estado + '">' + (t.estado === "oficial" ? "fuente oficial" : t.estado === "ejemplo" ? "cifra de ejemplo" : "fuente secundaria: verificar") + "</span><br><small>Fuente: " + (t.url ? '<a href="' + t.url + '" target="_blank" rel="noopener">' + esc(t.fuente) + "</a>" : esc(t.fuente)) + (t.nota ? " · " + esc(t.nota) : "") + " · Revisado: " + t.revisado + "</small></li>"; }).join("");
    return '<div class="verifica"><p><b>⚠️ Verifica antes de usar estas cifras o reglas:</b> cambian por decreto, por las reglas anuales o por la versión de la norma.</p>' + (extra ? "<p>" + F.enLinea(extra) + "</p>" : "") + (items ? "<ul>" + items + "</ul>" : "") + '<p><a href="#/verificar">Ver todos los datos que debes verificar</a></p></div>';
  }

  // ---------- Páginas ----------
  var R = {};
  R[""] = function () {
    titulo("Inicio"); var t = P.avanceTotal(), ult = P.get("ultima");
    var h = '<section class="hero"><h1>Cómo se hacen las importaciones a México</h1><p>Un curso completo y en español, del primer registro ante el SAT hasta recibir tu mercancía: requisitos, agente aduanal, clasificación, impuestos, Incoterms, transporte, despacho, T-MEC y tratados, NOM y permisos, proveedores, costeo, errores y fraudes.</p>' +
      '<div class="cifras"><div class="cifra"><b>' + C.modulos.length + '</b>módulos</div><div class="cifra"><b>' + C.lecciones.length + '</b>lecciones</div><div class="cifra"><b>' + hhmm(minTotal()) + '</b>de estudio</div><div class="cifra"><b>' + Object.keys(window.HERRAMIENTAS).length + '</b>herramientas</div><div class="cifra"><b>' + Object.keys(window.DIAGRAMAS).length + '</b>diagramas</div></div>' +
      '<div class="btns"><a class="btn" href="#/l/' + (ult || "0.1") + '">' + (ult ? "Continuar en " + ult : "Empezar el curso") + '</a><a class="btn sec" href="#/herramienta/S1">Simulador de costos</a><a class="btn sec" href="#/cambios">Qué cambió en 2025–2026</a></div>' +
      '<div class="nivelbar" aria-label="Avance total"><span style="width:' + t.pct + '%"></span></div><small>Tu avance: ' + t.hechas + " de " + t.tot + " lecciones (" + t.pct + " %).</small></section>";
    h += '<div class="aviso">' + esc(UI.aviso) + "</div>";
    h += "<h2>Niveles</h2><div class=\"tarjetas t3\">" + C.niveles.map(function (n) { var a = P.avanceNivel(n.id); return '<a class="tarjeta" href="#/nivel/' + n.id + '"><span class="etq">Nivel ' + n.id + "</span><h3>" + esc(n.nombre) + "</h3><p>" + C.modulos.filter(function (m) { return m.nivel === n.id; }).length + " módulos · " + hhmm(minNivel(n.id)) + '</p><div class="nivelbar"><span style="width:' + a.pct + '%"></span></div></a>'; }).join("") + "</div>";
    h += '<h2>Te acompañan (personajes ficticios)</h2><div class="tarjetas t3"><div class="tarjeta"><h3>Marisol</h3><p>Dueña de «Casa Marisol», tienda de artículos para el hogar en Guadalajara. Importa licuadoras y utensilios de China.</p></div><div class="tarjeta"><h3>Ramiro</h3><p>Dueño de «Refacciones del Norte», en Monterrey. Compra refacciones a distribuidores de Texas.</p></div><div class="tarjeta"><h3>Sofía</h3><p>Emprendedora de cosmética natural. Importa cosméticos de Corea y aceite de oliva de España.</p></div></div>';
    return h;
  };
  R.curso = function () {
    titulo("Curso");
    return migas([["Inicio", "#/"], ["Curso"]]) + "<h1>Todo el curso</h1><p>" + C.modulos.length + " módulos, " + C.lecciones.length + " lecciones, " + hhmm(minTotal()) + ". Puedes estudiar en orden o en modo libre: nada se bloquea. ★ = lección esencial (ruta exprés).</p>" +
      C.niveles.map(function (n) {
        return "<h2>Nivel " + n.id + ". " + esc(n.nombre) + ' <span class="etq">' + hhmm(minNivel(n.id)) + "</span></h2><div class=\"tarjetas\">" + C.modulos.filter(function (m) { return m.nivel === n.id; }).map(tarjetaModulo).join("") + "</div>" +
          (n.examen ? '<p><a class="btn sec" href="#/examen/' + (n.examen.final ? "final" : n.id) + '">' + (n.examen.final ? "Examen final" : "Examen del Nivel " + n.id) + " (" + n.examen.n + " preguntas, " + n.examen.min + " min)</a></p>" : "");
      }).join("");
  };
  function tarjetaModulo(m) {
    var a = P.avanceModulo(m);
    return '<a class="tarjeta" href="#/m/' + m.id + '"><span class="etq">M' + m.id + "</span> " + (a.aprobado ? '<span class="etq ok">✔</span>' : "") + "<h3>" + m.icono + " " + esc(m.titulo) + "</h3><p>" + m.lecciones.length + " lecciones · " + hhmm(minModulo(m)) + '</p><div class="nivelbar"><span style="width:' + a.pct + '%"></span></div></a>';
  }
  R.nivel = function (id) {
    var n = C.niveles[+id]; if (!n) return no();
    titulo("Nivel " + n.id); var a = P.avanceNivel(n.id);
    return migas([["Inicio", "#/"], ["Curso", "#/curso"], ["Nivel " + n.id]]) + "<h1>Nivel " + n.id + ". " + esc(n.nombre) + "</h1><p>" + hhmm(minNivel(n.id)) + " · avance " + a.pct + " % · módulos aprobados " + a.aprobados + " de " + a.modulos + '</p><div class="tarjetas">' + C.modulos.filter(function (m) { return m.nivel === n.id; }).map(tarjetaModulo).join("") + "</div>" +
      (n.examen ? '<div class="btns"><a class="btn" href="#/examen/' + (n.examen.final ? "final" : n.id) + '">' + (n.examen.final ? "Examen final" : "Examen del nivel") + '</a><a class="btn sec" href="#/certificado/' + (n.examen.final ? "final" : n.id) + '">Certificado</a></div>' : "");
  };
  R.m = function (id) {
    var m = C.modulo(id); if (!m) return no();
    titulo("M" + m.id + ". " + m.titulo); var a = P.avanceModulo(m);
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["Nivel " + m.nivel, "#/nivel/" + m.nivel], ["M" + m.id]]) + "<h1>" + m.icono + " M" + m.id + ". " + esc(m.titulo) + "</h1><p><b>Objetivo:</b> " + esc(m.objetivo) + "</p><p>" + m.lecciones.length + " lecciones · " + hhmm(minModulo(m)) + (m.quizMin ? " (incluye " + m.quizMin + " min de " + (m.diagnostico ? "diagnóstico" : "quiz") + ")" : "") + " · avance " + a.pct + ' %</p><ul class="listalec">';
    m.lecciones.forEach(function (l) { h += '<li><span class="hecho" aria-label="' + (P.completada(l.id) ? "completada" : "pendiente") + '">' + (P.completada(l.id) ? "✔" : "○") + '</span><a href="#/l/' + l.id + '">' + l.id + " " + esc(l.titulo) + "</a>" + (l.estrella ? '<span class="etq estrella">★</span>' : "") + '<span class="min">' + l.min + " min</span></li>"; });
    h += "</ul><h2>Actividad del módulo</h2><p>" + esc(m.actividad) + "</p>";
    if (m.quizN) h += '<h2>' + (m.diagnostico ? "Diagnóstico" : "Quiz del módulo") + "</h2><p>" + m.quizN + " preguntas al azar · " + m.quizMin + " min" + (m.diagnostico ? " · sin calificación mínima" : " · aprobar con 70 %") + (a.quiz ? " · tu mejor resultado: " + a.quiz.mejor + " %" : "") + '</p><a class="btn" href="#/quiz/' + m.id + '">' + (m.diagnostico ? "Hacer el diagnóstico" : "Hacer el quiz") + "</a>";
    else h += '<p class="estimado">Este módulo se evalúa con sus casos y con el examen final' + (m.id === 27 ? " y la rúbrica del proyecto: <a href=\"#/proyecto\">abrir el proyecto final</a>" : "") + ".</p>";
    var ant = C.modulo(m.id - 1), sig = C.modulo(m.id + 1);
    return h + '<div class="navlec">' + (ant ? '<a class="btn sec" href="#/m/' + ant.id + '">← M' + ant.id + "</a>" : "<span></span>") + (sig ? '<a class="btn sec" href="#/m/' + sig.id + '">M' + sig.id + " →</a>" : "") + "</div>";
  };
  R.l = function (id) {
    var l = C.leccion(id); if (!l) return no();
    var m = C.modulo(l.modulo), d = F.leccion(id), i = C.indice(id), ant = C.lecciones[i - 1], sig = C.lecciones[i + 1];
    titulo(id + " " + l.titulo); P.verLeccion(id);
    var h = migas([["Inicio", "#/"], ["Nivel " + m.nivel, "#/nivel/" + m.nivel], ["M" + m.id + ". " + m.titulo, "#/m/" + m.id], ["Lección " + id]]);
    h += '<article class="leccion"><p><span class="etq">Lección ' + id + "</span> <span class=\"etq\">⏱ " + l.min + " min</span> " + (l.estrella ? '<span class="etq estrella">★ esencial</span>' : "") + (P.completada(id) ? ' <span class="etq ok">✔ completada</span>' : "") + "</p><h1>" + esc(l.titulo) + "</h1>";
    if (!d) h += '<div class="aviso">Contenido en preparación.</div>';
    else {
      if (d.sit) h += '<section><h2>' + UI.secciones.sit + '</h2><div class="situacion">' + F.html(d.sit) + "</div></section>";
      if (d.obj) h += "<section><h2>" + UI.secciones.obj + "</h2><ul>" + d.obj.map(function (o) { return "<li>" + F.enLinea(o) + "</li>"; }).join("") + "</ul></section>";
      if (d.exp) h += "<section><h2>" + UI.secciones.exp + "</h2>" + F.html(d.exp) + "</section>";
      if (d.diag) h += d.diag.map(function (k) { return '<div class="incrustado" data-incrustar="' + k + '"></div>'; }).join("");
      if (d.legal) h += '<section><h2>' + UI.secciones.legal + '</h2><div class="legal">' + F.html(d.legal) + "</div></section>";
      if (d.verif) { var extra = d.verif.filter(function (k) { return !TS[k]; }); h += "<section><h2>" + UI.secciones.verif + "</h2>" + cajaVerifica(d.verif.filter(function (k) { return TS[k]; }), d.verifnota || "") + "</section>"; void extra; }
      if (d.ej) h += "<section><h2>" + UI.secciones.ej + "</h2>" + F.html(d.ej) + '<p class="estimado">' + esc(UI.estimado) + "</p></section>";
      if (d.prac) h += "<section><h2>" + UI.secciones.prac + "</h2>" + F.html(d.prac) + "</section>";
      if (d.err) h += "<section><h2>" + UI.secciones.err + "</h2><ul>" + d.err.map(function (o) { return "<li>" + F.enLinea(o) + "</li>"; }).join("") + "</ul></section>";
      if (d.act) h += "<section><h2>" + UI.secciones.act + "</h2>" + F.html(d.act) + (d.sol ? "<details><summary>" + UI.secciones.sol + "</summary>" + F.html(d.sol) + "</details>" : "") + "</section>";
      if (d.herr) h += d.herr.map(function (k) { return '<div class="incrustado" data-incrustar="' + k + '"></div>'; }).join("");
      if (d.quiz && d.quiz.length) h += "<section><h2>" + UI.secciones.quiz + ' (' + d.quiz.length + ' preguntas)</h2><div data-miniquiz></div></section>';
      if (d.res) h += "<section><h2>" + UI.secciones.res + "</h2><ol>" + d.res.map(function (o) { return "<li>" + F.enLinea(o) + "</li>"; }).join("") + "</ol></section>";
      if (d.glos) h += "<section><h2>" + UI.secciones.glos + "</h2><p>" + d.glos.map(function (g) { return '<a class="etq" href="#/glosario/' + encodeURIComponent(g) + '">' + esc(g) + "</a>"; }).join(" ") + "</p></section>";
    }
    h += '<div class="btns noimprimir"><button type="button" class="btn sec" data-marcar>' + (P.completada(id) ? UI.botones.desmarcar : UI.botones.marcar) + "</button></div>";
    h += '<div class="navlec">' + (ant ? '<a class="btn sec" href="#/l/' + ant.id + '">' + UI.botones.anterior + "</a>" : "<span></span>") + (sig ? '<a class="btn" href="#/l/' + sig.id + '">' + UI.botones.siguiente + "</a>" : '<a class="btn" href="#/examen/final">Examen final →</a>') + "</div></article>";
    setTimeout(function () {
      var mq = app.querySelector("[data-miniquiz]");
      if (mq && d && d.quiz) Q.render(mq, d.quiz, { id: "l-" + id, alTerminar: function () { var b = app.querySelector("[data-marcar]"); if (b) b.textContent = UI.botones.desmarcar; } });
      var b = app.querySelector("[data-marcar]");
      if (b) b.onclick = function () { var v = !P.completada(id); P.marcar(id, v); b.textContent = v ? UI.botones.desmarcar : UI.botones.marcar; };
    }, 0);
    return h;
  };
  R.quiz = function (id) {
    var m = C.modulo(id); if (!m || !m.quizN) return no();
    titulo("Quiz M" + m.id);
    var banco = Q.bancoModulo(m.id), nuevas = function () { return Q.seleccionar(banco, Math.min(m.quizN, banco.length)); };
    setTimeout(function () { Q.render(app.querySelector("[data-q]"), nuevas(), { id: "m-" + m.id, aprobar: m.diagnostico ? 0 : 70, nuevas: nuevas, instrucciones: "Preguntas al azar de un banco de " + banco.length + ". Al reintentar cambian." }); }, 0);
    return migas([["Inicio", "#/"], ["M" + m.id, "#/m/" + m.id], [m.diagnostico ? "Diagnóstico" : "Quiz"]]) + "<h1>" + (m.diagnostico ? "Diagnóstico" : "Quiz del módulo") + " M" + m.id + ". " + esc(m.titulo) + "</h1><p>" + m.quizN + " preguntas · " + m.quizMin + " min" + (m.diagnostico ? " · no tiene calificación mínima: sirve para saber de dónde partes." : " · aprobar con 70 %.") + "</p><div data-q></div>";
  };
  R.examen = function (id) {
    var fin = id === "final", n = fin ? C.niveles[6] : C.niveles[+id];
    if (!n || !n.examen) return no();
    var ex = n.examen, qid = fin ? "examen-final" : "examen-" + n.id;
    titulo(fin ? "Examen final" : "Examen del Nivel " + n.id);
    var banco = Q.bancoNivel(fin ? "final" : n.id);
    var nuevas = function () {
      var r = Q.azar(), g = (fin ? 6 : n.id === 2 ? 8 : 0), sel = Q.seleccionar(banco, ex.n - g, r);
      return Q.mezclar(sel.concat(Q.generadas(g, r)), r);
    };
    setTimeout(function () { Q.render(app.querySelector("[data-q]"), nuevas(), { id: qid, aprobar: ex.aprobar, nuevas: nuevas, instrucciones: "Preguntas al azar repartidas entre los módulos" + (fin || n.id === 2 ? ", con cálculos de valores aleatorios" : "") + ". Tiempo sugerido: " + ex.min + " min." }); }, 0);
    return migas([["Inicio", "#/"], ["Nivel " + n.id, "#/nivel/" + n.id], [fin ? "Examen final" : "Examen"]]) + "<h1>" + (fin ? "Examen final del curso" : "Examen del Nivel " + n.id + ". " + esc(n.nombre)) + "</h1><p>" + ex.n + " preguntas · " + ex.min + " min · aprobar con " + ex.aprobar + " %. Banco: " + banco.length + " preguntas" + (fin || n.id === 2 ? " más preguntas de cálculo generadas" : "") + '.</p><div data-q></div><p><a href="#/certificado/' + (fin ? "final" : n.id) + '">Ver certificado</a></p>';
  };
  R.herramientas = function () {
    titulo("Herramientas");
    return migas([["Inicio", "#/"], ["Herramientas"]]) + "<h1>Simuladores y calculadoras</h1><p>Todas muestran el procedimiento. Las tasas precargadas se pueden editar: ⚠️ usa las vigentes para tu fracción.</p><div class=\"tarjetas t3\">" +
      Object.keys(window.HERRAMIENTAS).map(function (k) { var x = window.HERRAMIENTAS[k]; return '<a class="tarjeta" href="#/herramienta/' + k + '"><span class="etq">' + k + "</span><h3>" + esc(x.titulo) + "</h3><p>" + esc(x.desc) + "</p></a>"; }).join("") + "</div>";
  };
  R.herramienta = function (id) {
    var x = window.HERRAMIENTAS[id]; if (!x) return no();
    titulo(x.titulo);
    setTimeout(function () { x.render(app.querySelector("[data-h]")); incrustar(app); }, 0);
    return migas([["Inicio", "#/"], ["Herramientas", "#/herramientas"], [id]]) + "<h1>" + id + ". " + esc(x.titulo) + "</h1><p>" + esc(x.desc) + '</p><div class="tarjeta" data-h></div>';
  };
  R.diagramas = function () {
    titulo("Diagramas");
    return migas([["Inicio", "#/"], ["Diagramas"]]) + "<h1>Diagramas</h1><div class=\"tarjetas t3\">" + Object.keys(window.DIAGRAMAS).map(function (k) { return '<a class="tarjeta" href="#/diagrama/' + k + '"><span class="etq">' + k + "</span><h3>" + esc(window.DIAGRAMAS[k].titulo) + "</h3></a>"; }).join("") + "</div>";
  };
  R.diagrama = function (id) {
    if (!window.DIAGRAMAS[id]) return no(); titulo(window.DIAGRAMAS[id].titulo);
    return migas([["Inicio", "#/"], ["Diagramas", "#/diagramas"], [id]]) + '<div class="incrustado" data-incrustar="' + id + '"></div>';
  };
  R.glosario = function (term) {
    titulo("Glosario"); var G = (window.GLOSARIO || []).slice().sort(function (a, b) { return a[0].localeCompare(b[0], "es"); });
    var letras = []; G.forEach(function (g) { var l = window.BUSCADOR.norm(g[0])[0].toUpperCase(); if (letras.indexOf(l) < 0) letras.push(l); });
    var actual = "", h = migas([["Inicio", "#/"], ["Glosario"]]) + "<h1>Glosario</h1><p>" + G.length + ' términos de comercio exterior.</p><div class="letras">' + letras.map(function (l) { return '<a href="#/glosario/' + l + '" data-letra="' + l + '">' + l + "</a>"; }).join("") + '</div><dl class="glosario">';
    G.forEach(function (g) {
      var l = window.BUSCADOR.norm(g[0])[0].toUpperCase();
      if (l !== actual) { actual = l; h += '<h2 id="letra-' + l + '">' + l + "</h2>"; }
      h += '<dt id="g-' + window.BUSCADOR.norm(g[0]).replace(/\s/g, "-") + '">' + esc(g[0]) + "</dt><dd>" + F.enLinea(g[1]) + (g[2] ? ' <a href="#/l/' + g[2] + '">Lección ' + g[2] + "</a>" : "") + "</dd>";
    });
    setTimeout(function () {
      if (!term) return; var t = decodeURIComponent(term), el = t.length === 1 ? document.getElementById("letra-" + t) : document.getElementById("g-" + window.BUSCADOR.norm(t).replace(/\s/g, "-"));
      if (el) { el.scrollIntoView(); if (el.tagName === "DT") el.style.background = "var(--aviso)"; }
    }, 30);
    return h + "</dl>";
  };
  R.preguntas = function (i) {
    titulo("Preguntas frecuentes");
    var h = migas([["Inicio", "#/"], ["Preguntas frecuentes"]]) + "<h1>Preguntas frecuentes</h1>";
    (window.PREGUNTAS_FRECUENTES || []).forEach(function (p, k) { h += '<details id="faq-' + k + '"' + (String(k) === i ? " open" : "") + "><summary>" + esc(p[0]) + "</summary>" + F.html(p[1]) + (p[2] ? '<p><a href="#/l/' + p[2] + '">Ver la lección ' + p[2] + "</a></p>" : "") + "</details>"; });
    if (i) setTimeout(function () { var e = document.getElementById("faq-" + i); if (e) e.scrollIntoView(); }, 30);
    return h;
  };
  R.cambios = function () {
    titulo("Qué cambió en 2025–2026");
    return migas([["Inicio", "#/"], ["Qué cambió en 2025–2026"]]) + "<h1>Qué cambió en 2025–2026</h1><p>Resumen de las reformas y decisiones que afectan a quien importa. Revisión: " + C.revisado + '. Algunas fechas se pospusieron varias veces: verifica siempre en la fuente oficial.</p><div class="tarjetas">' +
      window.CAMBIOS.map(function (c) { var t = TS[c.tasa]; return '<div class="tarjeta"><h3>' + esc(c.titulo) + '</h3><p><span class="etq">' + esc(c.fecha) + "</span></p><p>" + esc(c.texto) + "</p>" + (t ? '<p><small>Fuente: <a href="' + t.url + '" target="_blank" rel="noopener">' + esc(t.fuente) + '</a> <span class="estado-est ' + t.estado + '">' + (t.estado === "oficial" ? "oficial" : "verificar") + "</span></small></p>" : "") + '<a href="#/l/' + c.leccion + '">Lección ' + c.leccion + "</a></div>"; }).join("") + "</div>";
  };
  R.verificar = function () {
    titulo("Datos que debes verificar");
    return migas([["Inicio", "#/"], ["Datos que debes verificar"]]) + "<h1>Datos que debes verificar</h1><p>Todas las cifras y reglas que cambian, en un solo lugar. <b>Oficial</b> = comprobado en fuente oficial a la fecha de revisión; <b>verificar</b> = visto en fuentes secundarias; <b>ejemplo</b> = cifra ficticia para ejercicios. Aun lo «oficial» cambia: consulta la versión vigente.</p>" +
      '<div class="tabla"><table><thead><tr><th>Dato</th><th>Valor en el curso</th><th>Estado</th><th>Dónde verificarlo</th></tr></thead><tbody>' +
      Object.keys(TS).map(function (k) { var t = TS[k]; return "<tr><td>" + esc(t.nombre) + "</td><td>" + esc(t.texto) + '</td><td><span class="estado-est ' + t.estado + '">' + (t.estado === "oficial" ? "oficial" : t.estado === "ejemplo" ? "ejemplo" : "verificar") + "</span></td><td>" + (t.url ? '<a href="' + t.url + '" target="_blank" rel="noopener">' + esc(t.fuente) + "</a>" : esc(t.fuente)) + (t.nota ? "<br><small>" + esc(t.nota) + "</small>" : "") + "</td></tr>"; }).join("") +
      "</tbody></table></div><h2>También cambian con frecuencia</h2><ul><li>El arancel (IGI) de cada fracción y su NICO: TIGIE en SNICE y DOF.</li><li>Las regulaciones no arancelarias por fracción: permisos, avisos, cupos y NOM (SNICE, Anexo 2.4.1).</li><li>Las cuotas compensatorias vigentes (resoluciones de la SE en el DOF).</li><li>Las fracciones del padrón de sectores específicos (Anexo 10).</li><li>Las claves del pedimento e identificadores (Anexo 22).</li><li>El tipo de cambio (Banco de México, DOF).</li><li>Las multas actualizadas por inflación (Ley Aduanera y Código Fiscal).</li><li>Los requisitos sanitarios, fitosanitarios y zoosanitarios por producto y país (COFEPRIS, SENASICA).</li></ul>";
  };
  R.fuentes = function () {
    titulo("Fuentes oficiales"); var Fu = window.FUENTES;
    return migas([["Inicio", "#/"], ["Fuentes oficiales"]]) + '<h1>Fuentes oficiales y cómo consultarlas</h1><p>El curso se basa en estas fuentes. Revisión: ' + C.revisado + '. Para aprender a usarlas, ve a la <a href="#/l/3.8">lección 3.8</a>.</p><div class="tabla"><table><thead><tr><th>Fuente</th><th>Para qué sirve</th></tr></thead><tbody>' +
      Fu.oficiales.map(function (f) { return '<tr><td><a href="' + f.url + '" target="_blank" rel="noopener">' + esc(f.nombre) + "</a></td><td>" + esc(f.uso) + "</td></tr>"; }).join("") + "</tbody></table></div><h2>Fuentes secundarias consultadas</h2><p>Sirvieron para orientar la investigación; en el curso, lo que solo aparece en ellas lleva la etiqueta «verificar».</p><ul>" +
      Fu.secundarias.map(function (f) { return '<li><a href="' + f.url + '" target="_blank" rel="noopener">' + esc(f.nombre) + "</a></li>"; }).join("") + "</ul>";
  };
  R.rutas = function () {
    titulo("Rutas"); var actual = P.get("ruta");
    var h = migas([["Inicio", "#/"], ["Rutas"]]) + "<h1>Rutas de estudio</h1><p>Elige una ruta; puedes cambiarla cuando quieras. Ninguna bloquea contenido.</p>";
    C.rutas.forEach(function (r) {
      var ls = leccionesRuta(r), min = ls.reduce(function (a, l) { return a + l.min; }, 0);
      h += '<div class="tarjeta" style="margin:10px 0"><h3>' + esc(r.nombre) + (actual === r.id ? ' <span class="etq ok">ruta actual</span>' : "") + "</h3><p>" + esc(r.desc) + "</p><p>" + ls.length + " lecciones · " + hhmm(min) + ' de lecciones</p><div class="btns"><button type="button" class="btn sec peq" data-ruta="' + r.id + '">Elegir esta ruta</button>' + (ls[0] ? '<a class="btn peq" href="#/l/' + ls[0].id + '">Empezar</a>' : "") + "</div><details><summary>Ver lecciones</summary><ul>" + ls.map(function (l) { return '<li><a href="#/l/' + l.id + '">' + l.id + " " + esc(l.titulo) + "</a></li>"; }).join("") + "</ul></details></div>";
    });
    setTimeout(function () { [].forEach.call(app.querySelectorAll("[data-ruta]"), function (b) { b.onclick = function () { P.set("ruta", b.getAttribute("data-ruta")); router(); }; }); }, 0);
    return h;
  };
  function leccionesRuta(r) {
    if (r.filtro === "estrella") return C.lecciones.filter(function (l) { return l.estrella; });
    if (!r.modulos) return C.lecciones.slice();
    return C.lecciones.filter(function (l) { return r.modulos.indexOf(l.modulo) >= 0 || (r.lecciones || []).indexOf(l.id) >= 0; });
  }
  window.leccionesRuta = leccionesRuta;

  // Insignias
  var INSIGNIAS = [
    ["🚀", "Primer paso", "Completa tu primera lección.", function () { return P.avanceTotal().hechas >= 1; }],
    ["👋", "Bienvenida", "Completa el módulo 0.", function () { return P.avanceModulo(C.modulo(0)).hechas === 3; }],
    ["🏛️", "Fundamentos", "Aprueba el examen del Nivel 1.", function () { var q = P.quiz("examen-1"); return q && q.mejor >= 70; }],
    ["📄", "Lector de pedimentos", "Completa la lección 6.9.", function () { return P.completada("6.9"); }],
    ["🧮", "Calculista", "Guarda un escenario en el simulador S1.", function () { return (P.get("escenarios") || []).length > 0; }],
    ["🔢", "Clasificador", "Aprueba el quiz del módulo 5.", function () { return P.avanceModulo(C.modulo(5)).aprobado; }],
    ["🚢", "Maestro de Incoterms", "Aprueba el quiz del módulo 9.", function () { return P.avanceModulo(C.modulo(9)).aprobado; }],
    ["🚦", "Despacho sin errores", "Termina el simulador S2 con 3 de 3.", function () { return !!P.quiz("sim-S2"); }],
    ["🧭", "Navegante", "Aprueba el quiz del módulo 10.", function () { return P.avanceModulo(C.modulo(10)).aprobado; }],
    ["🧬", "Maestro del origen", "Aprueba el quiz del módulo 15.", function () { return P.avanceModulo(C.modulo(15)).aprobado; }],
    ["✅", "Guardián de la NOM", "Aprueba el quiz del módulo 17.", function () { return P.avanceModulo(C.modulo(17)).aprobado; }],
    ["🛡️", "Detector de fraudes", "Aprueba el quiz del módulo 25.", function () { return P.avanceModulo(C.modulo(25)).aprobado; }],
    ["🧪", "Casos resueltos", "Completa los 10 casos del módulo 26.", function () { return P.avanceModulo(C.modulo(26)).hechas === 10; }],
    ["🎓", "Proyecto entregado", "Llena el proyecto final y su autoevaluación.", function () { var r = P.get("rubrica") || {}; return Object.keys(r).length >= 6; }],
    ["🏅", "Importador certificado", "Aprueba el examen final.", function () { var q = P.quiz("examen-final"); return q && q.mejor >= 75; }]
  ];
  window.INSIGNIAS = INSIGNIAS;
  R.progreso = function () {
    titulo("Mi progreso"); var t = P.avanceTotal();
    var h = migas([["Inicio", "#/"], ["Mi progreso"]]) + "<h1>Mi progreso</h1><p>" + t.hechas + " de " + t.tot + " lecciones (" + t.pct + " %) · " + hhmm(t.min) + " de " + hhmm(t.minTot) + ' de lecciones.</p><div class="nivelbar"><span style="width:' + t.pct + '%"></span></div>' + (P.disponible() ? '<p class="estimado">Se guarda automáticamente en este navegador.</p>' : '<div class="aviso">' + UI.sinAlmacen + "</div>");
    h += '<h2>Por nivel</h2><div class="tabla"><table><thead><tr><th>Nivel</th><th class="n">Lecciones</th><th class="n">Módulos aprobados</th><th>Examen</th><th>Certificado</th></tr></thead><tbody>' + C.niveles.map(function (n) { var a = P.avanceNivel(n.id); return "<tr><td>" + n.id + ". " + esc(n.nombre) + '</td><td class="n">' + a.hechas + "/" + a.tot + '</td><td class="n">' + a.aprobados + "/" + a.modulos + "</td><td>" + (n.examen ? (a.examen ? a.examen.mejor + " %" : "pendiente") : "—") + "</td><td>" + (n.examen ? (a.completo ? '<a href="#/certificado/' + (n.examen.final ? "final" : n.id) + '">Ver ✔</a>' : "pendiente") : "—") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    h += '<h2>Por módulo</h2><div class="tabla"><table><thead><tr><th>Módulo</th><th class="n">Lecciones</th><th class="n">Quiz</th></tr></thead><tbody>' + C.modulos.map(function (m) { var a = P.avanceModulo(m); return '<tr><td><a href="#/m/' + m.id + '">M' + m.id + ". " + esc(m.titulo) + '</a></td><td class="n">' + a.hechas + "/" + a.tot + '</td><td class="n">' + (m.quizN ? (a.quiz ? a.quiz.mejor + " %" : "—") : "—") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    h += '<h2>Insignias</h2><div class="insignias">' + INSIGNIAS.map(function (b) { var g = b[3](); return '<div class="insignia' + (g ? " ganada" : "") + '"><b aria-hidden="true">' + b[0] + "</b>" + esc(b[1]) + "<br><small>" + esc(b[2]) + "</small>" + (g ? '<br><span class="etq ok">ganada</span>' : "") + "</div>"; }).join("") + "</div>";
    h += '<h2>Tu nombre para los certificados</h2><label>Nombre <input type="text" data-nombre value="' + esc(P.get("nombre") || "") + '"></label>';
    h += '<h2>Respaldo</h2><div class="btns"><button type="button" class="btn sec" data-exp>' + UI.botones.exportar + '</button><label class="btn sec">' + UI.botones.importar + ' <input type="file" accept="application/json" data-imp hidden></label><button type="button" class="btn sec" data-reset>' + UI.botones.reiniciar + '</button></div><p data-msg aria-live="polite"></p>';
    setTimeout(function () {
      app.querySelector("[data-nombre]").onchange = function (e) { P.set("nombre", e.target.value.trim()); };
      app.querySelector("[data-exp]").onclick = function () { var b = new Blob([P.exportar()], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "progreso-importaciones-mexico.json"; a.click(); };
      app.querySelector("[data-imp]").onchange = function (e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { P.importar(r.result); router(); } catch (err) { app.querySelector("[data-msg]").textContent = "No se pudo importar: el archivo no es un respaldo válido."; } }; r.readAsText(f); };
      app.querySelector("[data-reset]").onclick = function () { if (confirm("¿Seguro? Se borrará todo tu progreso de este navegador.")) { P.reiniciar(); router(); } };
    }, 0);
    return h;
  };
  R.certificado = function (id) {
    var fin = id === "final", n = fin ? C.niveles[6] : C.niveles[+id]; if (!n || !n.examen) return no();
    var a = P.avanceNivel(n.id), ok = fin ? C.niveles.every(function (x) { return !x.examen || P.avanceNivel(x.id).examenOk; }) : a.completo;
    var nombre = P.get("nombre") || "(escribe tu nombre en «Mi progreso»)", q = P.quiz(fin ? "examen-final" : "examen-" + n.id);
    titulo("Certificado");
    if (!ok) return migas([["Inicio", "#/"], ["Certificado"]]) + "<h1>Certificado " + (fin ? "del curso" : "del Nivel " + n.id) + "</h1><p>Aún no cumples los requisitos:</p><ul>" + (fin ? C.niveles.filter(function (x) { return x.examen; }).map(function (x) { return "<li>" + (x.examen.final ? "Examen final" : "Examen del Nivel " + x.id) + ": " + (P.avanceNivel(x.id).examenOk ? "✔" : "pendiente") + "</li>"; }).join("") : "<li>Módulos aprobados: " + a.aprobados + " de " + a.modulos + "</li><li>Examen del nivel: " + (a.examenOk ? "✔" : "pendiente") + "</li>") + "</ul>";
    return '<div class="cert"><p class="marca">CERTIFICADO DE ESTUDIO</p><h1>' + esc(nombre) + "</h1><p>completó " + (fin ? "el curso" : "el Nivel " + n.id + ": " + esc(n.nombre) + ", del curso") + "</p><h2>Cómo se hacen las importaciones a México</h2><p>" + (fin ? hhmm(minTotal()) + " de estudio · 28 módulos · 243 lecciones" : hhmm(minNivel(n.id)) + " de estudio") + " · calificación del examen: " + (q ? q.mejor : 0) + " %</p><p>Fecha: " + new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }) + '</p><p class="estimado">Certificado de autoestudio sin validez oficial. No acredita conocimientos ante autoridades ni sustituye la asesoría de un agente aduanal.</p><button type="button" class="btn noimprimir" onclick="print()">' + UI.botones.imprimir + "</button></div>";
  };
  // Proyecto final
  var SECCIONES_PROY = [
    ["producto", "1. Producto y proveedor", ["Producto elegido y por qué (demanda, margen, riesgo)", "Proveedor(es) candidatos y país", "Cómo verificaste al proveedor (señales de alerta revisadas)", "Muestras y control de calidad previstos"]],
    ["clasif", "2. Clasificación, regulaciones y NOM", ["Fracción arancelaria probable y NICO (con justificación)", "Arancel aplicable y si hay tratado (origen)", "Regulaciones no arancelarias y NOM que aplican", "Permisos o registros necesarios (padrón sectorial, COFEPRIS, etc.)"]],
    ["logistica", "3. Logística e Incoterm", ["Incoterm elegido y por qué", "Modo de transporte, puerto o cruce y tiempo estimado", "Seguro de carga", "Agente aduanal y documentos del expediente"]],
    ["costeo", "4. Costeo y precio", ["Costo puesto en bodega por pieza (adjunta el escenario del simulador)", "Precio de venta y margen", "Análisis de sensibilidad (tipo de cambio, flete, arancel)", "Flujo de efectivo: cuánto dinero necesitas y cuándo"]],
    ["riesgos", "5. Riesgos y cumplimiento", ["Riesgos principales y cómo los mitigas", "Protocolo antifraude aplicado", "Obligaciones fiscales posteriores (IVA, comprobantes, conservación)"]],
    ["present", "6. Presentación", ["Resumen ejecutivo de tu plan en 5 líneas", "Siguientes pasos y fechas"]]
  ];
  var NIVELES_RUB = ["1 · Inicial: falta información o hay errores importantes", "2 · En desarrollo: completo pero con supuestos sin verificar", "3 · Logrado: completo, correcto y con fuentes", "4 · Sobresaliente: además compara alternativas y anticipa riesgos"];
  R.proyecto = function () {
    titulo("Proyecto final"); var d = P.get("proyecto") || {}, rub = P.get("rubrica") || {};
    var h = migas([["Inicio", "#/"], ["M27", "#/m/27"], ["Proyecto final"]]) + '<h1>Proyecto final: tu plan de importación</h1><p>Llena cada sección (se guarda sola en este navegador) y autoevalúate con la rúbrica. Lecciones guía: <a href="#/l/27.1">27.1</a> a <a href="#/l/27.6">27.6</a>.</p><form data-proy>';
    SECCIONES_PROY.forEach(function (s) {
      h += '<fieldset class="tarjeta" style="margin:12px 0"><legend><b>' + s[1] + "</b></legend>" + s[2].map(function (c, i) { var k = s[0] + i; return "<label>" + esc(c) + '<textarea name="' + k + '">' + esc(d[k] || "") + "</textarea></label>"; }).join("") +
        '<label>Autoevaluación<select name="rub-' + s[0] + '"><option value="">Elige un nivel</option>' + NIVELES_RUB.map(function (n, i) { return '<option value="' + (i + 1) + '"' + (String(rub[s[0]]) === String(i + 1) ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></label></fieldset>";
    });
    h += '</form><div class="resultado" data-total></div><div class="btns noimprimir"><button type="button" class="btn" onclick="print()">Imprimir o guardar en PDF</button></div>';
    setTimeout(function () {
      var f = app.querySelector("[data-proy]");
      function total() { var r = P.get("rubrica") || {}, ks = Object.keys(r), s = ks.reduce(function (a, k) { return a + (+r[k] || 0); }, 0); app.querySelector("[data-total]").innerHTML = "Rúbrica: <b>" + s + " de 24</b> puntos (" + ks.length + " de 6 criterios evaluados). " + (ks.length === 6 ? (s >= 18 ? "¡Plan sólido! Revísalo con tu agente aduanal antes de comprar." : "Mejora los criterios con nivel 1 o 2 antes de comprar.") : ""); }
      f.oninput = function (e) {
        var t = e.target; if (!t.name) return;
        if (t.name.indexOf("rub-") === 0) { var r = P.get("rubrica") || {}; if (t.value) r[t.name.slice(4)] = +t.value; else delete r[t.name.slice(4)]; P.set("rubrica", r); total(); }
        else { var dd = P.get("proyecto") || {}; dd[t.name] = t.value; P.set("proyecto", dd); }
      };
      f.onchange = f.oninput; total();
    }, 0);
    return h;
  };
  R.plantillas = function () {
    titulo("Plantillas");
    function campos(l) { return '<div class="tabla"><table><tbody>' + l.map(function (c) { return "<tr><th>" + esc(c) + '</th><td style="min-width:200px">&nbsp;</td></tr>'; }).join("") + "</tbody></table></div>"; }
    function lista(id, l) {
      var est = P.lista(id);
      return "<ul style=\"list-style:none;padding:0\">" + l.map(function (c, i) { return '<li><label class="opcion"><input type="checkbox" data-lista="' + id + '" value="' + i + '"' + (est[i] ? " checked" : "") + "> " + esc(c) + "</label></li>"; }).join("") + "</ul>";
    }
    setTimeout(function () { [].forEach.call(app.querySelectorAll("[data-lista]"), function (c) { c.onchange = function () { var id = c.getAttribute("data-lista"), e = P.lista(id); e[c.value] = c.checked; P.lista(id, e); }; }); }, 0);
    return migas([["Inicio", "#/"], ["Plantillas"]]) + '<h1>Plantillas imprimibles</h1><p>Imprímelas o úsalas como guía. Las listas de verificación se guardan en tu navegador.</p><div class="btns noimprimir"><button type="button" class="btn sec" onclick="print()">Imprimir</button></div>' +
      '<h2>Orden de compra internacional</h2>' + campos(["Número y fecha de la orden", "Comprador (razón social, RFC, domicilio, contacto)", "Vendedor (razón social, domicilio, número de registro)", "Descripción detallada del producto (material, medidas, modelo, potencia, color)", "Cantidad y unidad", "Precio unitario y total (moneda)", "Incoterm 2020 y lugar", "Fecha de entrega o embarque", "Forma de pago (anticipo, saldo, condiciones)", "Especificaciones de calidad y tolerancias", "Etiquetado en español conforme a la NOM aplicable (responsable)", "Embalaje y marcas (madera tratada NIMF 15)", "Inspección antes del embarque (quién, cuándo)", "Documentos que debe entregar el vendedor (factura, lista de empaque, BL, prueba de origen, certificados)", "Penalizaciones por retraso o defectos", "Ley aplicable y solución de controversias", "Firmas"]) +
      "<h2>Lista de control antes del embarque</h2>" + lista("embarque", ["Fracción arancelaria y NICO confirmados con el agente aduanal", "Padrón de importadores activo (y sectorial si aplica)", "Encargo conferido vigente", "Regulaciones y NOM revisadas en SNICE; certificados o etiquetado resueltos", "Permisos de otras dependencias obtenidos (si aplica)", "Prueba de origen correcta (si pedirás preferencia)", "Factura comercial revisada: descripción, cantidades, precios, Incoterm, origen", "Lista de empaque congruente con la factura", "Seguro de carga contratado", "Embalaje y marcas correctos; madera tratada", "Inspección de calidad aprobada", "Cotización del agente aduanal y del flete por escrito", "Dinero disponible para impuestos, gastos y flete nacional", "Bodega lista para recibir"]) +
      "<h2>Lista de verificación del proveedor</h2>" + lista("proveedor", ["Licencia comercial o registro mercantil verificado", "Domicilio verificado (mapa, visita o videollamada)", "Años de operación y especialidad congruentes", "Referencias de clientes comprobadas", "Muestras pagadas evaluadas", "Cuenta bancaria a nombre de la empresa", "Datos bancarios confirmados por teléfono", "Contrato u orden de compra firmados", "Acepta inspección antes del saldo", "No propone subvaluar ni «despacho todo incluido» irregular"]);
  };
  R.buscar = function (q) {
    q = decodeURIComponent(q || ""); titulo("Buscar");
    var res = q ? window.BUSCADOR.buscar(q, 80) : [], tipos = [];
    res.forEach(function (r) { if (tipos.indexOf(r.tipo) < 0) tipos.push(r.tipo); });
    var h = migas([["Inicio", "#/"], ["Buscar"]]) + '<h1>Buscar</h1><form data-bus class="search" style="max-width:none"><input type="search" name="q" value="' + esc(q) + '" aria-label="Buscar" placeholder="Por ejemplo: padrón, DTA, contenedor, T-MEC…"></form>';
    if (q) h += "<p>" + res.length + " resultados para «" + esc(q) + '».</p><div class="filtros" role="group" aria-label="Filtrar por tipo"><button type="button" class="activo" data-f="">Todos</button>' + tipos.map(function (t) { return '<button type="button" data-f="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + '</div><ul class="resbus">' + res.map(function (r) { return '<li data-tipo="' + esc(r.tipo) + '"><a href="' + r.url + '"><b>' + esc(r.titulo) + "</b></a> <span class=\"etq\">" + esc(r.tipo) + "</span>" + (r.extra ? " <small>" + esc(r.extra) + "</small>" : "") + "<br><small>" + esc(window.BUSCADOR.fragmento(r.texto, q)) + "</small></li>"; }).join("") + "</ul>";
    setTimeout(function () {
      var f = app.querySelector("[data-bus]"); f.onsubmit = function (e) { e.preventDefault(); location.hash = "#/buscar/" + encodeURIComponent(f.q.value); };
      if (!q) f.q.focus();
      [].forEach.call(app.querySelectorAll("[data-f]"), function (b) { b.onclick = function () { [].forEach.call(app.querySelectorAll("[data-f]"), function (x) { x.classList.toggle("activo", x === b); }); [].forEach.call(app.querySelectorAll(".resbus li"), function (li) { li.hidden = b.getAttribute("data-f") && li.getAttribute("data-tipo") !== b.getAttribute("data-f"); }); }; });
    }, 0);
    return h;
  };
  R.acerca = function () {
    titulo("Acerca del curso");
    return migas([["Inicio", "#/"], ["Acerca"]]) + "<h1>Acerca del curso</h1><p>Curso de autoestudio en español sobre cómo importar mercancía a México. " + C.modulos.length + " módulos, " + C.lecciones.length + " lecciones y " + hhmm(minTotal()) + " de estudio estimado (lecciones, quizzes y exámenes).</p><p><b>Revisión de cifras y reglas:</b> " + C.revisado + '. La normatividad cambia con frecuencia: consulta <a href="#/verificar">Datos que debes verificar</a> y <a href="#/fuentes">Fuentes oficiales</a>.</p><div class="aviso">' + esc(UI.aviso) + "</div><p>Los personajes (Marisol, Ramiro, Sofía), las empresas de los ejemplos, los números de pedimento, RFC, contenedores y documentos son <b>ficticios</b>. Las marcas de agua «EJEMPLO FICTICIO – SIN VALOR OFICIAL» lo recuerdan.</p><p>La web funciona sin internet, guarda tu progreso en este navegador y no envía datos a ningún servidor.</p>";
  };
  function no() { titulo("No encontrado"); return '<h1>Página no encontrada</h1><p><a href="#/">Volver al inicio</a></p>'; }

  // ---------- Enrutador ----------
  function router() {
    var hsh = location.hash.replace(/^#\/?/, ""), partes = hsh.split("/"), r = partes[0] || "", arg = partes.slice(1).join("/");
    var fn = R[r] || no;
    app.innerHTML = fn(arg);
    incrustar(app);
    [].forEach.call(document.querySelectorAll(".bottombar a, .mainnav a"), function (a) { var d = a.getAttribute("data-r"); a.classList.toggle("activo", d !== null ? d === r : a.getAttribute("href") === "#/" + r); });
    if (!/^(glosario|preguntas)$/.test(r) || !arg) window.scrollTo(0, 0);
    cerrarMenu();
    app.focus({ preventScroll: true });
  }
  window.router = router;

  // Menú, tema y buscador de la cabecera.
  var menu = document.getElementById("menu"), mb = document.getElementById("menubtn");
  menu.innerHTML = UI.menu.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + "</a>"; }).join("");
  document.getElementById("mainnav").innerHTML = UI.nav.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + "</a>"; }).join("");
  function cerrarMenu() { menu.hidden = true; mb.setAttribute("aria-expanded", "false"); }
  mb.onclick = function () { menu.hidden = !menu.hidden; mb.setAttribute("aria-expanded", String(!menu.hidden)); };
  var tb = document.getElementById("tema");
  function temaActual() { var t = document.documentElement.getAttribute("data-theme"); if (t) return t; return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function pintarTema() { tb.textContent = temaActual() === "dark" ? "☀" : "☾"; }
  tb.onclick = function () { var n = temaActual() === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("importaciones-mx-tema", n); } catch (e) { /* sin almacenamiento */ } pintarTema(); };
  pintarTema();
  var q = document.getElementById("q"), sug = document.getElementById("sugerencias"), sel = -1;
  function pintarSug() {
    var v = q.value.trim(); if (v.length < 2) { sug.hidden = true; return; }
    var res = window.BUSCADOR.buscar(v, 8); sel = -1;
    sug.innerHTML = res.map(function (r) { return '<a href="' + r.url + '" role="option">' + esc(r.titulo) + "<small>" + esc(r.tipo) + (r.extra ? " · " + esc(r.extra) : "") + "</small></a>"; }).join("") + '<a href="#/buscar/' + encodeURIComponent(v) + '" role="option"><b>Ver todos los resultados →</b></a>';
    sug.hidden = false;
  }
  q.addEventListener("input", pintarSug);
  q.addEventListener("keydown", function (e) {
    var it = sug.querySelectorAll("a"); if (!it.length) return;
    if (e.key === "ArrowDown") { sel = Math.min(it.length - 1, sel + 1); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); e.preventDefault(); }
    else if (e.key === "Escape") { sug.hidden = true; return; }
    else return;
    [].forEach.call(it, function (a, i) { a.classList.toggle("sel", i === sel); });
  });
  document.getElementById("searchform").onsubmit = function (e) {
    e.preventDefault(); var it = sug.querySelectorAll("a");
    location.hash = sel >= 0 && it[sel] ? it[sel].getAttribute("href") : "#/buscar/" + encodeURIComponent(q.value.trim());
    sug.hidden = true; q.blur();
  };
  sug.addEventListener("click", function () { sug.hidden = true; q.value = ""; });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) sug.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });
  if (!P.disponible()) document.getElementById("aviso-almacen").hidden = false;
  window.addEventListener("hashchange", router);
  router();
})();
