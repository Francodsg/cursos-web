// Aplicación: rutas (#/...), páginas, lecciones, tema, menú, buscador en vivo, insignias y certificado.
(function () {
  var B = window.BOLSA, app = document.getElementById("app");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var F = CALC_FMT.fmt;
  function fuente(id) { return (B.fuentes || []).find(function (f) { return f.id === id; }); }

  // ---------- Texto con marcado ligero ----------
  function inline(s) {
    s = esc(s);
    s = s.replace(/\{\{v:([^|}]+)(?:\|([^}]+))?\}\}/g, function (_, anio, fid) { return '<a class="verifica" href="#/fuentes' + (fid ? "/" + fid : "") + '" title="Dato que puede cambiar: verifícalo en la fuente oficial">⚠ Verifica: dato de ' + anio + "</a>"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>");
    s = s.replace(/\[([^\]]+)\]\((#\/[^)\s]*|https?:\/\/[^)\s]+)\)/g, function (_, t, u) { return '<a href="' + u + '"' + (u[0] === "h" ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>"; });
    return s;
  }
  function md(txt) {
    if (!txt) return "";
    var bloques = String(txt).trim().split(/\n\s*\n/), out = "";
    bloques.forEach(function (b) {
      var ls = b.split("\n");
      if (/^## /.test(b)) { out += "<h3>" + inline(ls[0].slice(3)) + "</h3>"; if (ls.length > 1) out += md(ls.slice(1).join("\n")); return; }
      if (/^\|/.test(b)) {
        var filas = ls.filter(function (l) { return !/^\|\s*-/.test(l); }).map(function (l) { return l.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); });
        out += '<div class="tabla"><table><tr>' + filas[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr>" + filas.slice(1).map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
        return;
      }
      if (ls.every(function (l) { return /^- /.test(l); })) { out += "<ul>" + ls.map(function (l) { return "<li>" + inline(l.slice(2)) + "</li>"; }).join("") + "</ul>"; return; }
      if (ls.every(function (l) { return /^\d+\. /.test(l); })) { out += "<ol>" + ls.map(function (l) { return "<li>" + inline(l.replace(/^\d+\. /, "")) + "</li>"; }).join("") + "</ol>"; return; }
      if (/^> /.test(b)) { out += '<div class="caja">' + inline(b.replace(/^> /gm, "")) + "</div>"; return; }
      out += "<p>" + inline(b).replace(/\n/g, " ") + "</p>";
    });
    return out;
  }
  window.MD = md;

  // ---------- Utilidades de curso ----------
  function lecciones(id) { return B.lecciones[id] || []; }
  function clave(id, i) { return id + "/" + i; }
  function todasLecciones() { var r = []; B.modulos.forEach(function (m) { lecciones(m.id).forEach(function (l, i) { r.push({ m: m, l: l, i: i + 1, k: clave(m.id, i + 1) }); }); }); return r; }
  function minModulo(m) { return lecciones(m.id).reduce(function (a, l) { return a + l.min; }, 0) + m.quizMin; }
  function hm(min) { var h = Math.floor(min / 60), m = min % 60; return (h ? h + " h" : "") + (h && m ? " " : "") + (m ? m + " min" : h ? "" : "0 min"); }
  function avanceModulo(m) { var ls = lecciones(m.id), c = 0; ls.forEach(function (_, i) { if (Progreso.lecCompleta(clave(m.id, i + 1))) c++; }); return { c: c, t: ls.length, pct: ls.length ? Math.round(c / ls.length * 100) : 0 }; }
  function avanceNivel(n) { var c = 0, t = 0; B.modulos.filter(function (m) { return m.nivel === n; }).forEach(function (m) { var a = avanceModulo(m); c += a.c; t += a.t; }); return { c: c, t: t, pct: t ? Math.round(c / t * 100) : 0 }; }
  function avanceTotal() { var c = 0, t = 0; B.modulos.forEach(function (m) { var a = avanceModulo(m); c += a.c; t += a.t; }); return { c: c, t: t, pct: t ? Math.round(c / t * 100) : 0 }; }
  function barra(p) { return '<div class="barra" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100" aria-label="Avance ' + p + ' %"><i style="width:' + p + '%"></i></div>'; }
  function quizAprobado(m) { var b = Progreso.mejorQuiz(m.id); return b != null && b >= 70; }
  function totalMin() { return B.modulos.reduce(function (a, m) { return a + minModulo(m); }, 0) + Object.keys(B.exMin).reduce(function (a, k) { return a + B.exMin[k]; }, 0); }

  // ---------- Insignias ----------
  var INSIGNIAS = [
    { id: "inicio", t: "Primer paso", d: "Completa tu primera lección.", ok: function () { return avanceTotal().c >= 1; } },
    { id: "aviso", t: "Inversionista informado", d: "Lee y acepta el aviso educativo.", ok: function () { return Progreso.datos().aviso; } },
    { id: "historia", t: "Historiador de la bolsa", d: "Aprueba el quiz de M1.", ok: function () { return quizAprobado(B.modulo("M1")); } },
    { id: "orden", t: "Primera orden", d: "Aprueba el quiz de M4 (órdenes y libro de órdenes).", ok: function () { return quizAprobado(B.modulo("M4")); } },
    { id: "rend", t: "Contador de rendimientos", d: "Aprueba el quiz de M6.", ok: function () { return quizAprobado(B.modulo("M6")); } },
    { id: "analista", t: "Analista", d: "Aprueba los quizzes de M7 y M8.", ok: function () { return quizAprobado(B.modulo("M7")) && quizAprobado(B.modulo("M8")); } },
    { id: "velas", t: "Lector de velas", d: "Aprueba el quiz de M9.", ok: function () { return quizAprobado(B.modulo("M9")); } },
    { id: "regulado", t: "Verificador", d: "Aprueba el quiz de M11.", ok: function () { return quizAprobado(B.modulo("M11")); } },
    { id: "divers", t: "Diversificado", d: "Aprueba el quiz de M12 y responde el cuestionario de perfil.", ok: function () { return quizAprobado(B.modulo("M12")) && !!Progreso.datos().perfil; } },
    { id: "mente", t: "Mente fría", d: "Aprueba el quiz de M14 y escribe 3 entradas en tu diario.", ok: function () { return quizAprobado(B.modulo("M14")) && (Progreso.datos().diario || []).length >= 3; } },
    { id: "fraudes", t: "Cazador de fraudes", d: "Acierta al menos 13 de 15 en el detector de fraudes.", ok: function () { return (Progreso.herr("fraudes") || 0) >= 13; } },
    { id: "casos", t: "Estudioso de casos", d: "Aprueba el quiz de M15.", ok: function () { return quizAprobado(B.modulo("M15")); } },
    { id: "s10", t: "Doce meses en la bolsa", d: "Termina una partida del simulador de 12 meses.", ok: function () { var c = Progreso.datos().cartera; return !!(c && c.mes >= 12); } },
    { id: "racha", t: "Constancia", d: "Estudia 7 días seguidos.", ok: function () { return Progreso.racha() >= 7; } },
    { id: "final", t: "Inversionista educado", d: "Obtén el certificado del curso.", ok: function () { return requisitos().every(function (r) { return r.ok; }); } }
  ];
  function requisitos() {
    var r = [];
    B.modulos.filter(function (m) { return m.n >= 1 && m.n <= 15; }).forEach(function (m) { var b = Progreso.mejorQuiz(m.id); r.push({ t: "Quiz de " + m.id + " ≥ 70 %", ok: b != null && b >= 70, u: "#/m/" + m.id + "/quiz" }); });
    ["nivel-1", "nivel-2", "nivel-3", "nivel-4"].forEach(function (e) { var b = Progreso.mejorExamen(e); r.push({ t: "Examen del " + e.replace("-", " ") + " ≥ 70 %", ok: b != null && b >= 70, u: "#/examen/" + e }); });
    var f = Progreso.mejorExamen("final"); r.push({ t: "Examen final ≥ 75 %", ok: f != null && f >= 75, u: "#/examen-final" });
    var p = Progreso.datos().proyecto || {}; r.push({ t: "Proyecto final ≥ 70 % en la rúbrica", ok: (p.pct || 0) >= 70, u: "#/proyecto" });
    return r;
  }

  // ---------- Páginas ----------
  var P = {};
  function migas(arr) { return '<nav class="migas" aria-label="Ruta">' + arr.map(function (a) { return a[1] ? '<a href="' + a[1] + '">' + esc(a[0]) + "</a>" : esc(a[0]); }).join(" › ") + "</nav>"; }

  P.inicio = function () {
    var t = avanceTotal(), ult = Progreso.datos().ultima, nLec = todasLecciones().length;
    var h = '<h1>Cómo funciona la bolsa de valores</h1><p class="lead">Un curso completo, en español y con México como referencia: qué es la bolsa, qué se compra en ella, cómo se forman los precios, cómo se gana y cómo se pierde dinero, cómo analizar una empresa, cómo empezar con un intermediario regulado y cómo controlar el riesgo y las emociones.</p>';
    h += '<div class="caja antes"><b>Esto es educación, no asesoría financiera.</b> Nada de lo que verás es una recomendación para comprar o vender. Las cifras, tasas, impuestos y comisiones cambian: verifícalos con fuentes oficiales actuales. <a href="#/aviso">Leer el aviso completo</a>.</div>';
    h += '<div class="grid g3"><div class="card"><b>' + B.modulos.length + " módulos · " + nLec + " lecciones</b><br><small>" + hm(totalMin()) + ' de estudio</small></div><div class="card"><b>' + SIMS.length + " simuladores · " + CALCS.length + ' calculadoras</b><br><small>con datos ficticios de la Bolsa Escuela</small></div><div class="card"><b>Tu avance: ' + t.pct + ' %</b>' + barra(t.pct) + "<small>" + t.c + " de " + t.t + " lecciones</small></div></div>";
    h += '<div class="btns">' + (ult ? '<a class="btn" href="#/m/' + ult + '">Continuar donde me quedé</a>' : '<a class="btn" href="#/m/M0/1">Empezar el curso</a>') + '<a class="btn sec" href="#/curso">Ver el mapa del curso</a><a class="btn sec" href="#/rutas">Elegir una ruta</a></div>';
    h += "<h2>Niveles</h2><div class='grid g2'>" + B.niveles.map(function (n) { var a = avanceNivel(n.n); return '<a class="card tile n' + n.n + '" href="#/nivel/' + n.n + '"><b>Nivel ' + n.n + ". " + esc(n.titulo) + "</b><br><small>" + esc(n.desc) + "</small>" + barra(a.pct) + "</a>"; }).join("") + "</div>";
    h += '<h2>Conoce a Diego (personaje ficticio)</h2><p>Diego tiene 24 años, vive en Guadalajara y tiene $5,000 ahorrados. Durante el curso lo acompañarás: primero arma su fondo de emergencia, luego compra CETES, después ETFs, aprende a analizar empresas y termina escribiendo su propio plan. Sus errores y aciertos son ejemplos, no recomendaciones.</p>';
    h += "<h2>Herramientas destacadas</h2><div class='grid g3'>" + [["#/simuladores/S1", "Libro de órdenes", "Cómo se casan compras y ventas."], ["#/simuladores/S4", "Gráfica de velas", "Traza tendencias y soportes."], ["#/simuladores/S10", "Bolsa Escuela: 12 meses", "Administra $100,000 ficticios."], ["#/calculadoras/C4", "ISR en la BMV", "Estima el impuesto de tu ganancia."], ["#/herramientas/perfil", "Perfil de riesgo", "Conoce tu tolerancia."], ["#/herramientas/fraudes", "Detector de fraudes", "Aprende a reconocer estafas."]].map(function (x) { return '<a class="card tile" href="' + x[0] + '"><b>' + x[1] + "</b><br><small>" + x[2] + "</small></a>"; }).join("") + "</div>";
    return h;
  };

  P.curso = function () {
    var h = migas([["Inicio", "#/"], ["Curso"]]) + "<h1>Mapa del curso</h1><p class='lead'>" + B.niveles.length + " niveles, " + B.modulos.length + " módulos, " + todasLecciones().length + " lecciones y " + hm(totalMin()) + ". Las lecciones con ★ forman la ruta exprés.</p>";
    B.niveles.forEach(function (n) {
      h += '<h2 class="n' + n.n + '">Nivel ' + n.n + ". " + esc(n.titulo) + "</h2><div class='grid g2'>";
      B.modulos.filter(function (m) { return m.nivel === n.n; }).forEach(function (m) { var a = avanceModulo(m), q = Progreso.mejorQuiz(m.id); h += '<a class="card tile n' + n.n + '" href="#/m/' + m.id + '"><b>' + m.id + ". " + esc(m.titulo) + "</b><br><small>" + a.t + " lecciones · " + hm(minModulo(m)) + (q != null ? " · quiz: " + q + " %" : "") + "</small>" + barra(a.pct) + "</a>"; });
      h += "</div>";
      if (n.examen && n.examen !== "final") h += '<p><a class="btn sec" href="#/examen/' + n.examen + '">Examen del nivel ' + n.n + " (" + B.exMin[n.examen] + " min)</a></p>";
    });
    h += '<p><a class="btn" href="#/examen-final">Examen final</a> <a class="btn sec" href="#/proyecto">Proyecto final</a> <a class="btn sec" href="#/certificado">Certificado</a></p>';
    return h;
  };

  P.rutas = function () {
    var est = todasLecciones().filter(function (x) { return x.l.e; }), minE = est.reduce(function (a, x) { return a + x.l.min; }, 0);
    var tem = [["Quiero empezar a invertir", ["M1", "M2", "M3", "M6", "M11", "M12", "M13"]], ["Analista", ["M7", "M8", "M9", "M10"]], ["Mente de inversionista", ["M13", "M14", "M15"]]];
    var h = migas([["Inicio", "#/"], ["Rutas"]]) + "<h1>Rutas de estudio</h1><div class='card'><h2>Ruta completa</h2><p>De M0 a M16 en orden: " + hm(totalMin()) + ".</p></div>";
    h += "<div class='card'><h2>Ruta exprés (" + est.length + " lecciones ★, " + hm(minE) + ")</h2><ul class='lista-lec'>" + est.map(function (x) { return '<li><a href="#/m/' + x.k + '"><span class="estado">' + (Progreso.lecCompleta(x.k) ? "✔" : "★") + '</span><span class="tit">' + x.l.n + " " + esc(x.l.t) + "</span><small>" + x.l.min + " min</small></a></li>"; }).join("") + "</ul></div>";
    tem.forEach(function (t) { h += "<div class='card'><h2>" + t[0] + "</h2><p>" + t[1].map(function (id) { var m = B.modulo(id); return '<a href="#/m/' + id + '">' + id + " " + esc(m.titulo) + "</a>"; }).join(" → ") + "</p></div>"; });
    h += "<div class='caja'><b>Modo libre:</b> no se bloquea nada. Te recomendamos estudiar M6 y M12 antes de M11 (abrir una cuenta), y M7 antes de M8.</div>";
    return h;
  };

  P.nivel = function (n) {
    n = +n; var nv = B.niveles[n]; if (!nv) return P.noEncontrado();
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["Nivel " + n]]) + "<h1>Nivel " + n + ". " + esc(nv.titulo) + "</h1><p class='lead'>" + esc(nv.desc) + "</p>";
    B.modulos.filter(function (m) { return m.nivel === n; }).forEach(function (m) { var a = avanceModulo(m); h += '<a class="card tile n' + n + '" href="#/m/' + m.id + '"><b>' + m.id + ". " + esc(m.titulo) + "</b><br><small>" + esc(m.objetivo) + "</small>" + barra(a.pct) + "</a>"; });
    if (nv.examen) h += '<p><a class="btn" href="' + (nv.examen === "final" ? "#/examen-final" : "#/examen/" + nv.examen) + '">' + (nv.examen === "final" ? "Examen final" : "Examen del nivel " + n) + "</a></p>";
    return h;
  };

  P.modulo = function (id) {
    var m = B.modulo(id); if (!m) return P.noEncontrado();
    var ls = lecciones(id), a = avanceModulo(m), q = Progreso.mejorQuiz(id);
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["Nivel " + m.nivel, "#/nivel/" + m.nivel], [m.id]]) + "<h1>" + m.id + ". " + esc(m.titulo) + "</h1><p class='lead'>" + esc(m.objetivo) + "</p>";
    h += "<p><span class='etq'>" + ls.length + " lecciones</span><span class='etq'>" + hm(minModulo(m)) + "</span><span class='etq'>Quiz: " + m.quizMin + " min</span>" + (q != null ? "<span class='etq ok'>Mejor resultado: " + q + " %</span>" : "") + "</p>" + barra(a.pct);
    h += "<h2>Lecciones</h2><ul class='lista-lec'>" + ls.map(function (l, i) { var k = clave(id, i + 1), ok = Progreso.lecCompleta(k); return '<li><a href="#/m/' + k + '"><span class="estado" aria-label="' + (ok ? "Completada" : "Pendiente") + '">' + (ok ? "✔" : "○") + '</span><span class="tit">' + l.n + " " + esc(l.t) + (l.e ? ' <span class="etq star">★</span>' : "") + "</span><small>" + l.min + " min</small></a></li>"; }).join("") + "</ul>";
    if (m.actividades && m.actividades.length) h += "<h2>Actividades del módulo</h2><ul>" + m.actividades.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul>";
    if (m.herramientas && m.herramientas.length) h += "<h2>Herramientas</h2><p>" + m.herramientas.map(enlaceHerr).join(" · ") + "</p>";
    h += "<h2>Evaluación</h2><p>" + (m.final ? "Examen final de 40 preguntas (aprobación con 75 %) y rúbrica del proyecto." : m.diagnostico ? "Quiz diagnóstico de " + m.quizN + " preguntas, sin calificación." : "Quiz de " + m.quizN + " preguntas tomadas al azar de un banco de " + (B.bancos[id] || []).length + ". Aprobación: 70 %. Intentos ilimitados.") + "</p>";
    h += '<div class="btns"><a class="btn" href="#/m/' + id + '/1">Empezar la primera lección</a>' + (m.final ? '<a class="btn sec" href="#/examen-final">Examen final</a>' : '<a class="btn sec" href="#/m/' + id + '/quiz">Hacer el quiz del módulo</a>') + "</div>";
    return h;
  };
  function enlaceHerr(x) {
    var c = CALCS.find(function (z) { return z.id === x; }); if (c) return '<a href="#/calculadoras/' + x + '">' + x + " " + esc(c.t) + "</a>";
    var s = SIMS.find(function (z) { return z.id === x; }); if (s) return '<a href="#/simuladores/' + x + '">' + x + " " + esc(s.t) + "</a>";
    var hh = HERR.find(function (z) { return z.id === x; }); if (hh) return '<a href="#/herramientas/' + x + '">' + esc(hh.t) + "</a>";
    return esc(x);
  }

  P.leccion = function (id, i) {
    var m = B.modulo(id); i = +i; var ls = lecciones(id), l = ls[i - 1]; if (!m || !l) return P.noEncontrado();
    var k = clave(id, i); Progreso.visitar(k);
    var U = B.ui.partes, h = '<article class="leccion">' + migas([["Curso", "#/curso"], [m.id + ". " + m.titulo, "#/m/" + id], ["Lección " + l.n]]);
    h += "<h1>" + l.n + ". " + esc(l.t) + "</h1><p><span class='etq'>" + l.min + " min</span>" + (l.e ? "<span class='etq star'>★ Ruta exprés</span>" : "") + (Progreso.lecCompleta(k) ? "<span class='etq ok'>✔ Completada</span>" : "") + "</p>";
    h += '<div class="caja sit"><h3>' + U.sit + "</h3>" + md(l.sit) + "<p><small>" + B.ui.ficticio + "</small></p></div>";
    h += "<div class='caja'><h3>" + U.obj + "</h3><ul>" + l.obj.map(function (o) { return "<li>" + inline(o) + "</li>"; }).join("") + "</ul></div>";
    h += "<h2>" + U.exp + "</h2><div class='texto'>" + md(l.exp) + "</div>";
    if (l.fig) h += '<figure class="diag">' + Graficas.figura(l.fig) + "<figcaption>" + esc(l.figt || "Figura con datos ficticios.") + "</figcaption></figure>";
    h += '<div class="caja clave"><h3>' + U.clave + "</h3>" + md(l.clave) + "</div>";
    h += '<div class="caja mx"><h3>🇲🇽 ' + U.mx + "</h3>" + md(l.mx) + "</div>";
    h += '<div class="caja ej"><h3>' + U.ej + "</h3>" + md(l.ej.p) + '<ol class="pasos">' + l.ej.pasos.map(function (p) { return "<li>" + inline(p) + "</li>"; }).join("") + "</ol>" + md("**Resultado:** " + l.ej.r) + "</div>";
    var f = l.real.f;
    h += '<div class="caja real"><h3>' + U.real + "</h3>" + md(l.real.t) + "<p><small>Fuente: " + (l.real.u ? '<a href="' + esc(l.real.u) + '" target="_blank" rel="noopener">' + esc(f) + "</a>" : esc(f)) + ' · <a class="verifica" href="#/fuentes">⚠ Verifica: dato de ' + esc(l.real.v) + "</a></small></p></div>";
    h += '<div class="caja err"><h3>' + U.err + "</h3><ul>" + l.err.map(function (e) { return "<li>" + inline(e) + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="caja antes"><b>' + B.ui.antesDeDecidir + "</b></div>";
    h += '<div class="caja act"><h3>' + U.act + "</h3>" + md(l.act.p) + "<details><summary>" + B.ui.verSolucion + "</summary>" + md(l.act.s) + "</details>" + '<label style="display:block;margin-top:.6rem">Mis notas de esta lección<textarea id="nota" placeholder="Escribe aquí tus respuestas o ideas (se guardan en tu navegador)">' + esc(Progreso.nota(k)) + "</textarea></label></div>";
    if (l.h && l.h.length) h += "<p><b>Herramientas de esta lección:</b> " + l.h.map(enlaceHerr).join(" · ") + "</p>";
    h += "<h2>" + U.quiz + " (5 preguntas)</h2><p class='muted'>Con 4 de 5 aciertos la lección queda completada.</p><div id='miniquiz'></div>";
    h += '<div class="caja res"><h3>' + U.res + "</h3><ol>" + l.res.map(function (r) { return "<li>" + inline(r) + "</li>"; }).join("") + "</ol>";
    if (l.g && l.g.length) h += "<p><b>Términos del glosario:</b> " + l.g.map(function (g) { var t = (B.glosario || []).find(function (x) { return x.id === g; }); return t ? '<a class="etq" href="#/glosario/' + g + '">' + esc(t.t) + "</a>" : ""; }).join(" ") + "</p>";
    h += "</div>";
    var hecho = Progreso.lecCompleta(k);
    h += '<div class="btns"><button class="btn ' + (hecho ? "sec" : "") + '" id="marcar">' + (hecho ? "✔ " + B.ui.completada + " (desmarcar)" : B.ui.completar) + "</button></div>";
    var todas = todasLecciones(), pos = todas.findIndex(function (x) { return x.k === k; }), ant = todas[pos - 1], sig = todas[pos + 1];
    h += '<nav class="nav-lec" aria-label="Lecciones">' + (ant ? '<a class="btn sec" href="#/m/' + ant.k + '">← ' + ant.l.n + " " + esc(ant.l.t) + "</a>" : "<span></span>") + (i === ls.length && !m.final ? '<a class="btn" href="#/m/' + id + '/quiz">Quiz del módulo ' + id + " →</a>" : sig ? '<a class="btn" href="#/m/' + sig.k + '">' + sig.l.n + " " + esc(sig.l.t) + " →</a>" : '<a class="btn" href="#/examen-final">Examen final →</a>') + "</nav></article>";
    app.innerHTML = h;
    QZ.mostrar(document.getElementById("miniquiz"), l.q, { aprobar: 80, alTerminar: function (pct) { Progreso.mini(k, pct); if (pct >= 80 && !Progreso.lecCompleta(k)) { Progreso.completar(k); var b = document.getElementById("marcar"); b.textContent = "✔ " + B.ui.completada + " (desmarcar)"; b.classList.add("sec"); } } });
    document.getElementById("nota").addEventListener("input", function () { Progreso.nota(k, this.value); });
    document.getElementById("marcar").onclick = function () { Progreso.completar(k, !Progreso.lecCompleta(k)); render(); };
    return null;
  };

  P.quizModulo = function (id) {
    var m = B.modulo(id); if (!m) return P.noEncontrado();
    if (m.final) { location.hash = "#/examen-final"; return ""; }
    var banco = (B.bancos[id] || []).map(function (q) { return enlazar(q, "#/m/" + id); });
    var preg = QZ.barajar(banco).slice(0, m.quizN);
    app.innerHTML = migas([["Curso", "#/curso"], [m.id + ". " + m.titulo, "#/m/" + id], ["Quiz"]]) + "<h1>Quiz del módulo " + m.id + "</h1><p class='lead'>" + esc(m.titulo) + ". " + (m.diagnostico ? "Diagnóstico sin calificación: te dice qué sabes ya." : preg.length + " preguntas al azar de un banco de " + banco.length + ". Aprobación: 70 %. Tiempo sugerido: " + m.quizMin + " min.") + "</p>" + (Progreso.mejorQuiz(id) != null ? "<p class='etq ok'>Tu mejor resultado: " + Progreso.mejorQuiz(id) + " %</p>" : "") + "<div id='qz'></div>";
    QZ.mostrar(document.getElementById("qz"), preg, { aprobar: m.diagnostico ? 0 : 70, alTerminar: function (pct) { Progreso.quiz(id, pct); } });
    return null;
  };
  function enlazar(q, l) { if (Array.isArray(q)) return { t: q[1].length === 2 && q[1][0] === "Verdadero" && q[1][1] === "Falso" ? "vf" : "om", p: q[0], o: q[1], c: q[2], e: q[3], fig: q[4] || null, l: l, _arr: true }; var o = Object.assign({}, q); o.l = o.l || l; return o; }

  P.examen = function (eid) {
    var lista = (B.examenes || {})[eid]; if (!lista) return P.noEncontrado();
    var esFinal = eid === "final", n = esFinal ? 5 : +eid.split("-")[1], apr = esFinal ? 75 : 70, min = esFinal ? 60 : B.exMin[eid];
    var preg = QZ.barajar(lista.map(function (q) { return enlazar(q, null); }));
    app.innerHTML = migas([["Curso", "#/curso"], [esFinal ? "Examen final" : "Examen del nivel " + n]]) + "<h1>" + (esFinal ? "Examen final" : "Examen del nivel " + n + ". " + esc(B.niveles[n].titulo)) + "</h1><p class='lead'>" + preg.length + " preguntas · " + min + " min sugeridos · aprobación " + apr + " %.</p>" + (Progreso.mejorExamen(eid) != null ? "<p class='etq ok'>Tu mejor resultado: " + Progreso.mejorExamen(eid) + " %</p>" : "") + "<div id='qz'></div>";
    QZ.mostrar(document.getElementById("qz"), preg, { aprobar: apr, alTerminar: function (pct) { Progreso.examen(eid, pct); } });
    return null;
  };

  var RUBRICA = [
    ["Meta clara", "Mi plan dice qué quiero lograr, cuánto y para cuándo."],
    ["Base financiera", "Tengo (o tengo un plan para tener) fondo de emergencia y no invierto con deudas caras."],
    ["Perfil y horizonte", "Mi reparto es coherente con mi perfil de riesgo y con cuándo necesitaré el dinero."],
    ["Diversificación", "Mi cartera no depende de una sola empresa, sector o país."],
    ["Costos e impuestos", "Calculé comisiones, IVA, impuestos e inflación y sé cuánto me cuestan."],
    ["Intermediario regulado", "Verifiqué en fuentes oficiales que el intermediario está autorizado."],
    ["Reglas de conducta", "Escribí qué haré ante una caída fuerte y qué no haré nunca."],
    ["Análisis", "Mi ficha de empresa usa fuentes oficiales y distingue hechos de supuestos."],
    ["Simulación", "Terminé el simulador de 12 meses y comparé mi resultado con el índice."],
    ["Revisión", "Fijé una fecha de revisión anual y un criterio de rebalanceo."]
  ];
  P.proyecto = function () {
    var p = Progreso.datos().proyecto || {}, v = p.v || [];
    var h = migas([["Curso", "#/curso"], ["Proyecto final"]]) + "<h1>Proyecto final</h1><p class='lead'>Integra el curso: tu <a href='#/herramientas/plan'>plan de inversión</a>, el <a href='#/simuladores/S10'>simulador de 12 meses</a>, una ficha de análisis (lección 16.3) y tu <a href='#/herramientas/diario'>diario</a>. Califícate con honestidad: 0 = no lo hice, 1 = incompleto, 2 = bien, 3 = excelente.</p><form id='rub'>";
    RUBRICA.forEach(function (r, i) { h += "<div class='card'><b>" + (i + 1) + ". " + r[0] + "</b><p>" + r[1] + "</p><div class='btns'>" + [0, 1, 2, 3].map(function (x) { return "<label class='etq' style='min-height:44px;display:inline-flex;align-items:center;gap:.3rem'><input type='radio' name='r" + i + "' value='" + x + "'" + (v[i] === x ? " checked" : "") + "> " + x + "</label>"; }).join("") + "</div></div>"; });
    h += "<div class='btns'><button class='btn' type='submit'>Calcular mi calificación</button></div></form><div id='rubr' class='salida'" + (p.pct != null ? "" : " hidden") + ">" + (p.pct != null ? "Calificación guardada: " + p.pct + " %" : "") + "</div>";
    app.innerHTML = h;
    document.getElementById("rub").onsubmit = function (ev) {
      ev.preventDefault(); var vals = RUBRICA.map(function (_, i) { var s = document.querySelector("input[name='r" + i + "']:checked"); return s ? +s.value : 0; });
      var pct = Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / (RUBRICA.length * 3) * 100);
      Progreso.poner("proyecto", { v: vals, pct: pct }); var r = document.getElementById("rubr"); r.hidden = false; r.innerHTML = "<p class='grande'>" + pct + " %</p><p>" + (pct >= 70 ? "Aprobado. Revisa los puntos con 0 o 1 para mejorar tu plan." : "Aún no llegas al 70 %. Completa los puntos pendientes y vuelve a calificarte.") + "</p>";
    };
    return null;
  };

  P.lista = function (tipo) {
    var arr = tipo === "simuladores" ? SIMS : tipo === "calculadoras" ? CALCS : HERR, tit = { simuladores: "Simuladores", calculadoras: "Calculadoras", herramientas: "Herramientas" }[tipo];
    var h = migas([["Inicio", "#/"], [tit]]) + "<h1>" + tit + "</h1>";
    if (tipo !== "herramientas") h += "<div class='caja antes'>Datos ficticios o supuestos. Los resultados son educativos y no predicen lo que pasará con ninguna inversión real.</div>";
    h += "<div class='grid g2'>" + arr.map(function (x) { return '<a class="card tile" href="#/' + tipo + "/" + x.id + '"><b>' + (tipo === "herramientas" ? "" : x.id + " · ") + esc(x.t) + "</b><br><small>" + esc(x.d) + "</small></a>"; }).join("") + "</div>";
    if (tipo === "simuladores") h += "<p>Más herramientas: <a href='#/herramientas'>perfil, fraudes, comparador, plan y diario</a>.</p>";
    return h;
  };
  P.herramienta = function (tipo, id) {
    var arr = tipo === "simuladores" ? SIMS : HERR, x = arr.find(function (z) { return z.id === id; }); if (!x) return P.noEncontrado();
    var lk = x.l.split("/");
    app.innerHTML = migas([["Inicio", "#/"], [tipo === "simuladores" ? "Simuladores" : "Herramientas", "#/" + tipo], [x.t]]) + "<h1>" + (tipo === "simuladores" ? x.id + ". " : "") + esc(x.t) + "</h1><p class='lead'>" + esc(x.d) + "</p><p>Lección relacionada: <a href='#/m/" + x.l + "'>" + lk[0] + " · lección " + lk[1] + "</a></p><div class='card' id='herr'></div><div class='caja antes'><b>" + B.ui.avisoCorto + "</b></div>";
    try { x.render(document.getElementById("herr")); } catch (e) { document.getElementById("herr").innerHTML = "<p class='aviso'>No se pudo cargar la herramienta: " + esc(e.message) + "</p>"; if (window.console) console.error(e); }
    return null;
  };
  P.calculadora = function (id) {
    var c = CALCS.find(function (z) { return z.id === id; }); if (!c) return P.noEncontrado();
    var lk = c.l.split("/");
    app.innerHTML = migas([["Inicio", "#/"], ["Calculadoras", "#/calculadoras"], [c.t]]) + "<h1>" + c.id + ". " + esc(c.t) + "</h1><p class='lead'>" + esc(c.d) + "</p><p>Lección relacionada: <a href='#/m/" + c.l + "'>" + lk[0] + " · lección " + lk[1] + "</a></p><form class='card' id='calc'><div class='form'>" + c.campos.map(function (f) { return "<label>" + esc(f[1]) + "<input type='text' inputmode='decimal' name='" + f[0] + "' value='" + esc(f[2]) + "'></label>"; }).join("") + "</div><div class='btns'><button class='btn' type='submit'>Calcular</button></div><div class='salida' id='calcr' aria-live='polite'></div><div class='lienzo' id='calcg'></div></form><div class='caja antes'>Resultados educativos con los datos que tú escribes. Acepta coma o punto decimal. ⚠ Verifica tasas, impuestos y comisiones vigentes en fuentes oficiales.</div>";
    var fm = document.getElementById("calc");
    function calc() {
      var v = {}; c.campos.forEach(function (f) { var raw = fm.elements[f[0]].value; v[f[0]] = /\s/.test(raw.trim()) ? raw : QZ.leerNum(raw); });
      var r; try { r = c.f(v); } catch (e) { r = { error: "Revisa los datos." }; }
      document.getElementById("calcr").innerHTML = r.error ? "<p class='aviso'>⚠ " + esc(r.error) + "</p>" : r.html;
      document.getElementById("calcg").innerHTML = r.serie ? Graficas.lineas([{ v: r.serie }], { alto: 200, fmt: function (x) { return "$" + F(x / 1000, 0) + "k"; }, etqX: ["año 0", "año " + (r.serie.length - 1)], titulo: "Crecimiento por año" }) : "";
    }
    fm.onsubmit = function (e) { e.preventDefault(); calc(); }; calc();
    return null;
  };

  P.casos = function () {
    var h = migas([["Inicio", "#/"], ["Casos"]]) + "<h1>Casos reales</h1><p class='lead'>Éxitos y fracasos históricos con fuente. Las cifras son aproximadas y deben verificarse; no son recomendaciones.</p><h2>Casos completos (M15)</h2><div class='grid g2'>";
    lecciones("M15").forEach(function (l, i) { if (i > 0 && i < 9) h += '<a class="card tile n5" href="#/m/M15/' + (i + 1) + '"><b>' + l.n + " " + esc(l.t) + "</b><br><small>" + esc(l.real.t.slice(0, 140)) + "…</small></a>"; });
    h += "</div><h2>Datos y casos de todas las lecciones</h2><ul>";
    todasLecciones().forEach(function (x) { if (x.m.id !== "M15") h += '<li><a href="#/m/' + x.k + '">' + x.l.n + " " + esc(x.l.t) + "</a>: " + inline(x.l.real.t.split(". ")[0]) + ".</li>"; });
    return h + "</ul>";
  };

  P.glosario = function (gid) {
    var G = (B.glosario || []).slice().sort(function (a, b) { return Buscador.norm(a.t).localeCompare(Buscador.norm(b.t)); });
    if (gid) {
      var t = G.find(function (x) { return x.id === gid; }); if (!t) return P.noEncontrado();
      var usado = todasLecciones().filter(function (x) { return (x.l.g || []).indexOf(gid) >= 0; });
      return migas([["Inicio", "#/"], ["Glosario", "#/glosario"], [t.t]]) + "<h1>" + esc(t.t) + "</h1><div class='card'>" + md(t.d) + (t.s ? "<p class='muted'>También se dice: " + esc(t.s) + "</p>" : "") + "</div>" + (usado.length ? "<h2>Aparece en</h2><ul>" + usado.map(function (x) { return '<li><a href="#/m/' + x.k + '">' + x.l.n + " " + esc(x.l.t) + "</a></li>"; }).join("") + "</ul>" : "") + "<p><a href='#/glosario'>← Todo el glosario</a></p>";
    }
    var letras = []; G.forEach(function (x) { var l = Buscador.norm(x.t)[0].toUpperCase(); if (letras.indexOf(l) < 0) letras.push(l); });
    var h = migas([["Inicio", "#/"], ["Glosario"]]) + "<h1>Glosario</h1><p class='lead'>" + G.length + " términos.</p><label>Filtrar <input type='search' id='gf' placeholder='Escribe un término'></label><nav class='glos-letras' aria-label='Letras'>" + letras.map(function (l) { return '<a href="#/glosario" data-l="' + l + '">' + l + "</a>"; }).join("") + "</nav><dl class='glos' id='gl'>";
    G.forEach(function (x) { h += '<div data-n="' + esc(Buscador.norm(x.t + " " + (x.s || ""))) + '" data-letra="' + Buscador.norm(x.t)[0].toUpperCase() + '"><dt id="g-' + x.id + '"><a href="#/glosario/' + x.id + '">' + esc(x.t) + "</a></dt><dd>" + inline(x.d) + "</dd></div>"; });
    app.innerHTML = h + "</dl>";
    var gf = document.getElementById("gf");
    gf.oninput = function () { var q = Buscador.norm(this.value); document.querySelectorAll("#gl>div").forEach(function (d) { d.hidden = q && d.dataset.n.indexOf(q) < 0; }); };
    document.querySelectorAll(".glos-letras a").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.querySelector('#gl>div[data-letra="' + a.dataset.l + '"]'); if (t) t.scrollIntoView({ behavior: "smooth" }); }; });
    return null;
  };

  P.formulas = function () {
    var fs = [["Rendimiento total", "(valor final + dividendos) ÷ valor inicial − 1", "C1"], ["Rendimiento anualizado", "(1 + rendimiento total)^(1 ÷ años) − 1", "C1"], ["Interés compuesto", "final = inicial × (1 + tasa)^años", "C2"], ["Regla del 72", "años para duplicar ≈ 72 ÷ tasa anual en %", "C16"], ["Rendimiento real", "(1 + nominal) ÷ (1 + inflación) − 1", "C5"], ["Comisión con IVA", "monto × comisión % × 1.16", "C3"], ["ISR en bolsa (ejemplo del curso)", "(venta − compra − comisiones) × 10 % ⚠ verifica", "C4"], ["Rendimiento por dividendo", "dividendo anual ÷ precio", "C6"], ["Valor de mercado", "precio × acciones en circulación", "C12"], ["Valor de la empresa", "valor de mercado + deuda − efectivo", "C12"], ["Utilidad por acción (UPA)", "utilidad neta ÷ acciones", "C7"], ["PER", "precio ÷ UPA", "C7"], ["P/VL", "precio ÷ valor en libros por acción", "C7"], ["Margen neto", "utilidad neta ÷ ventas", "C8"], ["ROE", "utilidad neta ÷ capital contable", "C8"], ["Deuda neta / EBITDA", "(deuda − efectivo) ÷ EBITDA", "C8"], ["Flujo libre", "flujo de operación − inversión en activos (capex)", "C9"], ["Valor presente", "flujo futuro ÷ (1 + tasa)^años", "C9"], ["Precio de un CETE", "10 ÷ (1 + tasa × días ÷ 360)", "C10"], ["Precio de un bono", "suma de cupones descontados + nominal ÷ (1 + tasa)^n", "C10"], ["Volatilidad", "desviación estándar de los rendimientos × √periodos por año", "C11"], ["Tamaño de posición", "(capital × riesgo %) ÷ (entrada − stop)", "C13"], ["Rendimiento en pesos de una inversión en dólares", "(1 + rendimiento en USD) × (TC final ÷ TC inicial) − 1", "C16"], ["Media móvil simple", "suma de los últimos n cierres ÷ n", "S5"], ["RSI", "100 − 100 ÷ (1 + ganancia media ÷ pérdida media)", "S5"]];
    return migas([["Inicio", "#/"], ["Fórmulas"]]) + "<h1>Hoja de fórmulas</h1><div class='tabla'><table><tr><th>Concepto</th><th>Fórmula</th><th>Herramienta</th></tr>" + fs.map(function (f) { return "<tr><td>" + f[0] + "</td><td class='mono'>" + esc(f[1]) + "</td><td>" + enlaceHerr(f[2]) + "</td></tr>"; }).join("") + "</table></div>";
  };
  P.lineaTiempo = function () {
    return migas([["Inicio", "#/"], ["Línea de tiempo"]]) + "<h1>Línea de tiempo de la bolsa</h1><p class='lead'>Hitos históricos (fechas aproximadas cuando así se indica). Verifica los detalles en las fuentes.</p><ol class='tl'>" + (B.lineaTiempo || []).map(function (x) { return "<li><b>" + esc(x.a) + "</b> · " + inline(x.t) + (x.l ? ' <a href="#/m/' + x.l + '">(lección)</a>' : "") + "</li>"; }).join("") + "</ol>";
  };
  P.personajes = function () {
    return migas([["Inicio", "#/"], ["Personajes"]]) + "<h1>Personajes</h1><p class='lead'>Personas reales cuyas ideas se estudian en el curso. Las citas y datos son de dominio público; consulta sus obras para profundizar.</p><div class='grid g2'>" + (B.personajes || []).map(function (p) { return "<div class='card'><h2>" + esc(p.n) + "</h2><p class='muted'>" + esc(p.v) + "</p>" + md(p.d) + "<p><b>Idea clave:</b> " + inline(p.i) + "</p>" + (p.o ? "<p><small>Para leer: " + esc(p.o) + "</small></p>" : "") + "</div>"; }).join("") + "</div>";
  };
  P.fuentes = function (fid) {
    var fs = B.fuentes || [];
    var h = migas([["Inicio", "#/"], ["Fuentes oficiales"]]) + "<h1>Fuentes oficiales para verificar</h1><p class='lead'>Cada etiqueta «⚠ Verifica» del curso trae aquí. Antes de decidir, consulta la información vigente directamente en estas fuentes.</p>";
    h += fs.map(function (f) { return '<div class="card" id="f-' + f.id + '"' + (fid === f.id ? ' style="outline:3px solid var(--accent)"' : "") + "><h2>" + esc(f.n) + "</h2><p>" + inline(f.d) + "</p><p><a href='" + esc(f.u) + "' target='_blank' rel='noopener'>" + esc(f.u) + "</a></p></div>"; }).join("");
    app.innerHTML = h;
    if (fid) { var el = document.getElementById("f-" + fid); if (el) el.scrollIntoView(); }
    return null;
  };

  P.buscar = function (q) {
    q = q || "";
    var h = migas([["Inicio", "#/"], ["Buscar"]]) + "<h1>Buscar</h1><form id='bf' class='search' role='search'><input id='bq' type='search' value='" + esc(q) + "' aria-label='Buscar' placeholder='Por ejemplo: PER, orden limitada, ISR, velas'></form>";
    if (q) {
      var r = Buscador.buscar(q, 80), tipos = {};
      r.forEach(function (d) { tipos[d.tipo] = (tipos[d.tipo] || 0) + 1; });
      h += "<p>" + r.length + " resultados para «" + esc(q) + "».</p><div class='btns' id='filt'><button class='btn sec' data-t=''>Todos</button>" + Object.keys(tipos).map(function (t) { return "<button class='btn sec' data-t='" + esc(t) + "'>" + esc(t) + " (" + tipos[t] + ")</button>"; }).join("") + "</div><div id='br'>";
      h += r.map(function (d) { return '<a class="card tile" data-tipo="' + esc(d.tipo) + '" href="' + d.url + '"><small>' + esc(d.tipo) + "</small><br><b>" + esc(d.titulo) + "</b><br><small>" + marcar(esc(Buscador.fragmento(d.texto, q)), q) + "</small></a>"; }).join("") + "</div>";
      if (!r.length) h += "<p>Sin resultados. Prueba con otra palabra o revisa el <a href='#/glosario'>glosario</a>.</p>";
    } else h += "<p class='muted'>Escribe una palabra. El buscador entiende sinónimos (por ejemplo «P/U» encuentra «PER») y tolera errores de escritura.</p>";
    app.innerHTML = h;
    document.getElementById("bf").onsubmit = function (e) { e.preventDefault(); location.hash = "#/buscar?q=" + encodeURIComponent(document.getElementById("bq").value); };
    var fl = document.getElementById("filt"); if (fl) fl.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; document.querySelectorAll("#br>a").forEach(function (a) { a.hidden = b.dataset.t && a.dataset.tipo !== b.dataset.t; }); };
    return null;
  };
  function marcar(html, q) { Buscador.palabras(q).forEach(function (w) { if (w.length < 3) return; var re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"); html = html.replace(re, "<mark>$1</mark>"); }); return html; }

  P.progreso = function () {
    var t = avanceTotal(), d = Progreso.datos();
    var h = migas([["Inicio", "#/"], ["Mi progreso"]]) + "<h1>Mi progreso</h1><div class='card'><p class='grande'>" + t.pct + " % del curso</p>" + barra(t.pct) + "<p>" + t.c + " de " + t.t + " lecciones · racha: " + Progreso.racha() + " día(s)</p></div>";
    h += "<h2>Por nivel y módulo</h2><div class='tabla'><table><tr><th>Módulo</th><th>Lecciones</th><th>Quiz</th></tr>" + B.modulos.map(function (m) { var a = avanceModulo(m), q = Progreso.mejorQuiz(m.id); return "<tr><td><a href='#/m/" + m.id + "'>" + m.id + " " + esc(m.titulo) + "</a></td><td>" + a.c + "/" + a.t + "</td><td>" + (q == null ? "—" : q + " %" + (q >= 70 ? " ✔" : "")) + "</td></tr>"; }).join("") + "</table></div>";
    h += "<h2>Exámenes</h2><ul>" + ["nivel-1", "nivel-2", "nivel-3", "nivel-4", "final"].map(function (e) { var b = Progreso.mejorExamen(e); return "<li><a href='" + (e === "final" ? "#/examen-final" : "#/examen/" + e) + "'>" + (e === "final" ? "Examen final" : "Examen del " + e.replace("-", " ")) + "</a>: " + (b == null ? "sin intentos" : b + " %") + "</li>"; }).join("") + "</ul>";
    h += "<h2>Insignias</h2><div class='insignias'>" + INSIGNIAS.map(function (i) { var ok = false; try { ok = i.ok(); } catch (e) { } return "<div class='insignia" + (ok ? "" : " off") + "'><b>" + (ok ? "🏅 " : "") + esc(i.t) + "</b><small>" + esc(i.d) + "</small></div>"; }).join("") + "</div>";
    h += "<h2>Guardar, mover o borrar</h2><p>El progreso se guarda solo en este navegador (clave <code>" + Progreso.CLAVE + "</code>). Expórtalo para pasarlo a otro dispositivo.</p><div class='btns'><button class='btn' id='exp'>Exportar progreso</button><label class='btn sec'>Importar progreso<input type='file' id='imp' accept='application/json' hidden></label><button class='btn peligro' id='rei'>Reiniciar todo</button></div><p id='pm' aria-live='polite'></p>";
    app.innerHTML = h;
    document.getElementById("exp").onclick = function () { var b = new Blob([Progreso.exportar()], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "progreso-bolsa-de-valores.json"; document.body.appendChild(a); a.click(); a.remove(); };
    document.getElementById("imp").onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { Progreso.importar(r.result); document.getElementById("pm").textContent = "Progreso importado."; render(); } catch (e) { document.getElementById("pm").textContent = "⚠ " + e.message; } }; r.readAsText(f); };
    document.getElementById("rei").onclick = function () { if (confirm("¿Seguro que quieres borrar todo tu progreso? No se puede deshacer.")) { Progreso.reiniciar(); render(); } };
    return null;
  };

  P.certificado = function () {
    var req = requisitos(), ok = req.every(function (r) { return r.ok; }), d = Progreso.datos();
    var h = migas([["Inicio", "#/"], ["Certificado"]]) + "<h1>Certificado</h1>";
    if (!ok) { h += "<p class='lead'>Para obtener el certificado necesitas cumplir estos requisitos:</p><ul class='lista-lec'>" + req.map(function (r) { return "<li><a href='" + r.u + "'><span class='estado'>" + (r.ok ? "✔" : "○") + "</span><span class='tit'>" + esc(r.t) + "</span></a></li>"; }).join("") + "</ul>"; app.innerHTML = h; return null; }
    h += "<label>Tu nombre para el certificado <input type='text' id='cn' value='" + esc(d.nombre) + "'></label><div class='certificado' id='cert'></div><div class='btns'><button class='btn' onclick='window.print()'>Imprimir o guardar en PDF</button></div>";
    app.innerHTML = h;
    function pintar() { var n = document.getElementById("cn").value; Progreso.poner("nombre", n); var f = Progreso.mejorExamen("final");
      document.getElementById("cert").innerHTML = "<p>Se reconoce a</p><h1>" + esc(n || "Tu nombre") + "</h1><p>por completar el curso</p><h2>Cómo funciona la bolsa de valores</h2><p>" + B.modulos.length + " módulos · " + todasLecciones().length + " lecciones · " + hm(totalMin()) + "</p><p>Examen final: " + f + " %</p><p>Fecha: " + new Date().toLocaleDateString("es-MX") + "</p><p><small>Certificado de un curso de educación financiera de autoestudio. No acredita conocimientos ante ninguna autoridad ni habilita para dar asesoría de inversiones. El contenido es educativo y no constituye asesoría financiera.</small></p>"; }
    document.getElementById("cn").oninput = pintar; pintar();
    return null;
  };

  P.aviso = function () {
    var d = Progreso.datos();
    var h = migas([["Inicio", "#/"], ["Aviso"]]) + "<h1>Aviso educativo</h1><div class='card'>" + md("## Qué es este curso\n\nEs un curso de **educación financiera** para entender cómo funciona la bolsa de valores. Explica conceptos, historia, mecanismos, riesgos y herramientas con ejemplos.\n\n## Qué NO es\n\n- **No es asesoría financiera, fiscal ni legal.** No conoce tu situación personal y no puede decirte qué te conviene.\n- **No es una recomendación** para comprar, vender o mantener ningún valor, fondo, ETF, criptoactivo ni ningún otro producto.\n- **No promete rendimientos.** Los rendimientos pasados no garantizan rendimientos futuros. Toda inversión en bolsa puede perder valor, incluso una parte grande o la totalidad.\n- Los intermediarios que se mencionan son **ejemplos**, no recomendaciones ni publicidad.\n\n## Verifica los datos\n\nLas tasas, impuestos, comisiones, montos mínimos, horarios, reglas y requisitos **cambian**. Cada dato que puede cambiar lleva la etiqueta «⚠ Verifica» y la fecha aproximada. Antes de decidir, confírmalos en fuentes oficiales actuales: [BMV](#/fuentes/bmv), [BIVA](#/fuentes/biva), [CNBV](#/fuentes/cnbv), [CONDUSEF](#/fuentes/condusef), [Banxico](#/fuentes/banxico), [SAT](#/fuentes/sat) y [Cetesdirecto](#/fuentes/cetesdirecto).\n\n## Datos ficticios\n\nEl personaje **Diego** y las 12 empresas de la **Bolsa Escuela** son inventados. Sus precios y resultados son simulados y no representan a ninguna empresa real.\n\n## Si vas a invertir\n\nConsulta a un asesor de inversiones registrado ante la CNBV o a personal certificado (por ejemplo, con certificación AMIB), y a un contador para temas fiscales. Verifica que el intermediario esté autorizado y, si tienes un problema, acude a la CONDUSEF.") + "</div>";
    h += "<div class='btns'><button class='btn' id='ok'>" + (d.aviso ? "✔ Ya lo aceptaste" : "Entiendo y acepto") + "</button></div>";
    app.innerHTML = h;
    document.getElementById("ok").onclick = function () { Progreso.poner("aviso", true); this.textContent = "✔ Ya lo aceptaste"; };
    return null;
  };
  P.acerca = function () {
    return migas([["Inicio", "#/"], ["Acerca"]]) + "<h1>Acerca del curso</h1>" + md("Curso web en español, parte del repositorio **cursos-web** (sitio 11). Funciona sin internet: abre `index.html` con doble clic.\n\n- **Estructura:** " + B.niveles.length + " niveles, " + B.modulos.length + " módulos, " + todasLecciones().length + " lecciones, " + hm(totalMin()) + ".\n- **Herramientas:** " + SIMS.length + " simuladores, " + CALCS.length + " calculadoras y " + HERR.length + " herramientas de planeación.\n- **Preguntas:** mini-quiz de 5 preguntas en cada lección, quiz por módulo, 4 exámenes de nivel y examen final.\n- **Progreso:** se guarda en tu navegador; puedes exportarlo e importarlo en «Mi progreso».\n- **Referencia:** México (BMV, BIVA, CNBV, CONDUSEF, Banxico, SAT, Indeval, Cetesdirecto), con recuadros sobre Estados Unidos.\n\nEl contenido es educativo, no asesoría financiera. [Leer el aviso](#/aviso).");
  };
  P.noEncontrado = function () { return "<h1>Página no encontrada</h1><p>La dirección no existe. <a href='#/'>Volver al inicio</a> o <a href='#/buscar'>buscar</a>.</p>"; };

  // ---------- Índice del buscador ----------
  function indexar() {
    Buscador.limpiar();
    todasLecciones().forEach(function (x) {
      var l = x.l, g = (l.g || []).map(function (id) { var t = (B.glosario || []).find(function (z) { return z.id === id; }); return t ? t.t : ""; }).join(" ");
      Buscador.agregar({ url: "#/m/" + x.k, titulo: l.n + " " + l.t, tipo: "Lección", clave: g + " " + x.m.titulo, texto: [l.sit, l.exp, l.clave, l.mx, l.ej.p, l.ej.r, l.real.t, l.err.join(" "), l.res.join(" ")].join(" ").replace(/\{\{[^}]+\}\}|\*\*|##/g, "") });
    });
    B.modulos.forEach(function (m) { Buscador.agregar({ url: "#/m/" + m.id, titulo: m.id + ". " + m.titulo, tipo: "Módulo", texto: m.objetivo }); });
    (B.glosario || []).forEach(function (t) { Buscador.agregar({ url: "#/glosario/" + t.id, titulo: t.t, tipo: "Glosario", clave: t.s || "", texto: t.d }); });
    CALCS.forEach(function (c) { Buscador.agregar({ url: "#/calculadoras/" + c.id, titulo: c.id + " " + c.t, tipo: "Calculadora", texto: c.d }); });
    SIMS.forEach(function (s) { Buscador.agregar({ url: "#/simuladores/" + s.id, titulo: s.id + " " + s.t, tipo: "Simulador", texto: s.d }); });
    HERR.forEach(function (s) { Buscador.agregar({ url: "#/herramientas/" + s.id, titulo: s.t, tipo: "Herramienta", texto: s.d }); });
    (B.personajes || []).forEach(function (p) { Buscador.agregar({ url: "#/personajes", titulo: p.n, tipo: "Personaje", texto: p.d + " " + p.i }); });
    (B.fuentes || []).forEach(function (f) { Buscador.agregar({ url: "#/fuentes/" + f.id, titulo: f.n, tipo: "Fuente oficial", texto: f.d }); });
    [["#/aviso", "Aviso educativo: no es asesoría financiera", "aviso asesoria disclaimer"], ["#/formulas", "Hoja de fórmulas", "formulas"], ["#/linea-de-tiempo", "Línea de tiempo de la bolsa", "historia"], ["#/mi-progreso", "Mi progreso: exportar, importar y reiniciar", "progreso exportar importar"], ["#/certificado", "Certificado", "certificado diploma"], ["#/examen-final", "Examen final", "examen evaluacion"], ["#/proyecto", "Proyecto final y rúbrica", "proyecto rubrica"]].forEach(function (p) { Buscador.agregar({ url: p[0], titulo: p[1], tipo: "Página", clave: p[2], texto: p[1] }); });
  }

  // ---------- Enrutador ----------
  function render() {
    var hsh = location.hash.replace(/^#\/?/, ""), q = "", qi = hsh.indexOf("?");
    if (qi >= 0) { var ps = new URLSearchParams(hsh.slice(qi + 1)); q = ps.get("q") || ""; hsh = hsh.slice(0, qi); }
    var p = hsh.split("/").filter(Boolean), out;
    try {
      if (!p.length) out = P.inicio();
      else if (p[0] === "curso") out = P.curso();
      else if (p[0] === "rutas") out = P.rutas();
      else if (p[0] === "nivel") out = P.nivel(p[1]);
      else if (p[0] === "m" && p.length === 2) out = P.modulo(p[1]);
      else if (p[0] === "m" && p[2] === "quiz") out = P.quizModulo(p[1]);
      else if (p[0] === "m" && p.length === 3) out = P.leccion(p[1], p[2]);
      else if (p[0] === "examen" && p[1]) out = P.examen(p[1]);
      else if (p[0] === "examen-final") out = P.examen("final");
      else if (p[0] === "proyecto") out = P.proyecto();
      else if ((p[0] === "simuladores" || p[0] === "herramientas") && p[1]) out = P.herramienta(p[0], p[1]);
      else if (p[0] === "calculadoras" && p[1]) out = P.calculadora(p[1]);
      else if (p[0] === "simuladores" || p[0] === "calculadoras" || p[0] === "herramientas") out = P.lista(p[0]);
      else if (p[0] === "casos") out = P.casos();
      else if (p[0] === "glosario") out = P.glosario(p[1]);
      else if (p[0] === "formulas") out = P.formulas();
      else if (p[0] === "linea-de-tiempo") out = P.lineaTiempo();
      else if (p[0] === "personajes") out = P.personajes();
      else if (p[0] === "fuentes") out = P.fuentes(p[1]);
      else if (p[0] === "buscar") out = P.buscar(q);
      else if (p[0] === "mi-progreso") out = P.progreso();
      else if (p[0] === "certificado") out = P.certificado();
      else if (p[0] === "aviso") out = P.aviso();
      else if (p[0] === "acerca") out = P.acerca();
      else out = P.noEncontrado();
    } catch (e) { out = "<h1>Ocurrió un error</h1><p>" + esc(e.message) + "</p>"; if (window.console) console.error(e); }
    if (out != null) app.innerHTML = out;
    var t = app.querySelector("h1"); document.title = (t ? t.textContent + " · " : "") + "Cómo funciona la bolsa de valores";
    document.querySelectorAll(".bottombar a, .mainnav a").forEach(function (a) { var r = (a.getAttribute("href") || "").replace("#/", ""); a.classList.toggle("on", r === (p[0] || "") || (r === "curso" && (p[0] === "m" || p[0] === "nivel"))); });
    var mn = document.getElementById("menu"); mn.hidden = true; document.getElementById("menubtn").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0); app.focus({ preventScroll: true });
  }

  // ---------- Interfaz general ----------
  function iniciar() {
    document.getElementById("mainnav").innerHTML = B.ui.nav.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("");
    document.getElementById("menu").innerHTML = B.ui.menu.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("");
    var mb = document.getElementById("menubtn"), mn = document.getElementById("menu");
    mb.onclick = function () { mn.hidden = !mn.hidden; mb.setAttribute("aria-expanded", String(!mn.hidden)); };
    var tb = document.getElementById("tema");
    function temaActual() { var t = document.documentElement.getAttribute("data-theme"); if (t) return t; return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
    function icono() { tb.textContent = temaActual() === "dark" ? "☀" : "☾"; }
    tb.onclick = function () { var n = temaActual() === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("bolsa-tema", n); } catch (e) { } icono(); };
    icono();
    if (!Progreso.disponible()) document.getElementById("aviso-almacen").hidden = false;
    indexar();
    // Buscador en vivo
    var qi = document.getElementById("q"), sg = document.getElementById("sugerencias"), sel = -1;
    function cerrar() { sg.hidden = true; sel = -1; }
    qi.addEventListener("input", function () {
      var v = qi.value.trim(); if (v.length < 2) { cerrar(); return; }
      var r = Buscador.buscar(v, 8);
      sg.innerHTML = r.length ? r.map(function (d) { return '<a role="option" href="' + d.url + '">' + esc(d.titulo) + "<small>" + esc(d.tipo) + "</small></a>"; }).join("") + '<a role="option" href="#/buscar?q=' + encodeURIComponent(v) + '"><b>Ver todos los resultados</b></a>' : '<a href="#/buscar?q=' + encodeURIComponent(v) + '">Sin coincidencias rápidas. Buscar «' + esc(v) + "»</a>";
      sg.hidden = false; sel = -1;
    });
    qi.addEventListener("keydown", function (e) {
      var as = sg.querySelectorAll("a"); if (sg.hidden || !as.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(as.length - 1, sel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); }
      else if (e.key === "Escape") { cerrar(); return; } else return;
      as.forEach(function (a, i) { a.classList.toggle("sel", i === sel); });
    });
    document.getElementById("searchform").onsubmit = function (e) { e.preventDefault(); var as = sg.querySelectorAll("a"); if (sel >= 0 && as[sel]) location.hash = as[sel].getAttribute("href"); else location.hash = "#/buscar?q=" + encodeURIComponent(qi.value); cerrar(); qi.blur(); };
    sg.addEventListener("click", function () { cerrar(); qi.value = ""; });
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) cerrar(); });
    document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qi.focus(); } });
    window.addEventListener("hashchange", render);
    render();
    if (!Progreso.datos().aviso) mostrarModal();
  }
  function mostrarModal() {
    var d = document.createElement("div"); d.className = "modal-fondo"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "mt");
    d.innerHTML = '<div class="modal"><h2 id="mt">Antes de empezar</h2><p>Este curso es <b>educación financiera</b>. <b>No es asesoría financiera</b> ni una recomendación para comprar o vender ningún valor.</p><p>Las cifras, tasas, impuestos, comisiones y montos mínimos cambian: <b>verifícalos con fuentes oficiales actuales</b> (BMV, BIVA, CNBV, CONDUSEF, Banxico, SAT).</p><p>Diego y las empresas de la Bolsa Escuela son ficticios.</p><div class="btns"><button class="btn" id="mok">Entiendo</button><a class="btn sec" href="#/aviso" id="mlee">Leer el aviso completo</a></div></div>';
    document.body.appendChild(d);
    var ok = d.querySelector("#mok"); ok.focus();
    function cerrar() { Progreso.poner("aviso", true); d.remove(); }
    ok.onclick = cerrar; d.querySelector("#mlee").onclick = cerrar;
  }
  window.APP = { render: render, md: md, requisitos: requisitos, INSIGNIAS: INSIGNIAS, totalMin: totalMin, todasLecciones: todasLecciones };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
