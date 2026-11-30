// Aplicación: rutas con #, páginas del curso, buscador en la cabecera, tema claro/oscuro y progreso.
(function (g) {
  "use strict";
  var T = g.INTERFAZ, C = g.CURSO, D = g.CURSO_DATOS, P = g.PROGRESO, E = g.enlinea, CALC = g.CALC;
  var app = document.getElementById("app");

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function dur(min) { var h = Math.floor(min / 60), m = min % 60; return (h ? h + " h" : "") + (h && m ? " " : "") + (m ? (h ? ("0" + m).slice(-2) : m) + " min" : (h ? "" : "0 min")); }
  function durMod(m) { return m.lecciones.reduce(function (a, l) { return a + l.min; }, 0) + m.actividad.min + m.quizMin; }
  function nivel(id) { return C.niveles.filter(function (n) { return n.id === id; })[0]; }
  function modsNivel(n) { return n.modulos.map(function (id) { return D.porId[id]; }).filter(Boolean); }
  function durNivel(n) { return modsNivel(n).reduce(function (a, m) { return a + durMod(m); }, 0) + C.examenNivelMin; }
  function durTotal() { return C.niveles.reduce(function (a, n) { return a + durNivel(n); }, 0) + C.proyectoMin + C.examenFinalMin; }
  function totalLecc() { return D.orden.length; }
  function hechasDe(ids) { return ids.filter(function (id) { return P.hecha(id); }).length; }
  function idsMod(m) { return m.lecciones.map(function (l) { return l.id; }); }
  function idsNivel(n) { return modsNivel(n).reduce(function (a, m) { return a.concat(idsMod(m)); }, []); }
  function barra(pct) { return '<div class="barra" role="img" aria-label="' + pct + ' %"><i style="width:' + pct + '%"></i></div>'; }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function nQuiz(m) { return m.quizMin >= 30 ? 20 : m.quizMin >= 25 ? 18 : 15; }
  function quizOk(id) { var q = P.datos().quizzes[id]; return !!(q && q.aprobado); }
  function examOk(k) { var q = P.datos().examenes[k]; return !!(q && q.aprobado); }
  function nivelCompleto(n) { return n.modulos.every(quizOk) && examOk(String(n.id)); }
  function titulo(t) { document.title = (t ? t + " · " : "") + T.sitio; }
  function migas(items) { return '<nav class="migas" aria-label="Ruta">' + items.map(function (i) { return i[1] ? '<a href="' + i[1] + '">' + esc(i[0]) + "</a>" : esc(i[0]); }).join(" › ") + "</nav>"; }
  function glosarioId(nombre) {
    var n = g.BUSCADOR.norm(nombre);
    var hit = (g.GLOSARIO || []).filter(function (t) { return g.BUSCADOR.norm(t.t) === n || (t.a || []).some(function (a) { return g.BUSCADOR.norm(a) === n; }); })[0];
    return hit ? hit.id : null;
  }

  // ---------- Páginas ----------
  function pInicio() {
    titulo("");
    var d = P.datos(), ult = d.ultima && D.lecciones[d.ultima];
    var h = '<section class="hero"><h1>' + esc(T.sitioLargo) + '</h1><p class="sub">' + esc(T.subtitulo) + ". Un curso completo, en español, desde cero: qué es una GPU, cómo se diseña, cómo se fabrica, quién la ensambla y la vende, qué software la hace funcionar, cómo gana dinero NVIDIA y cómo funcionan las grandes empresas de tecnología que la rodean.</p>" +
      '<div class="botones">' + (ult ? '<a class="btn primario" href="#/l/' + ult.id + '">' + T.continuar + ": " + ult.id + "</a>" : '<a class="btn primario" href="#/l/1.1">' + T.empezar + "</a>") +
      '<a class="btn" href="#/curso">Ver el plan completo</a><a class="btn" href="#/rutas">Elegir una ruta</a></div></section>';
    h += '<div class="cifras"><div class="cifra"><b>7</b>niveles</div><div class="cifra"><b>' + D.modulos.length + '</b>módulos</div><div class="cifra"><b>' + totalLecc() + '</b>lecciones</div><div class="cifra"><b>' + dur(durTotal()) + '</b>de estudio</div></div>';
    var hechas = hechasDe(D.orden);
    h += '<div class="tarjeta"><h2 style="margin-top:0">Tu avance</h2><p>' + hechas + " de " + totalLecc() + " lecciones completadas (" + pct(hechas, totalLecc()) + " %).</p>" + barra(pct(hechas, totalLecc())) + '<p><a href="#/progreso">Ver mi progreso, insignias y certificado</a></p></div>';
    h += "<h2>Los 7 niveles</h2><div class='rejilla dos'>" + C.niveles.map(function (n) {
      var ids = idsNivel(n), hh = hechasDe(ids);
      return '<div class="tarjeta"><h3><a class="titulo" href="#/nivel/' + n.id + '">' + n.icono + " Nivel " + n.id + ". " + esc(n.nombre) + "</a></h3><p>" + esc(n.desc) + "</p><p><span class='etq'>M" + n.modulos[0] + "–M" + n.modulos[n.modulos.length - 1] + "</span><span class='etq'>" + ids.length + " " + T.lecciones + "</span><span class='etq'>" + dur(durNivel(n)) + "</span>" + (nivelCompleto(n) ? "<span class='etq ok'>✓ completo</span>" : "") + "</p>" + barra(pct(hh, ids.length)) + "</div>";
    }).join("") + "</div>";
    h += '<div class="tarjeta"><h2 style="margin-top:0">El viaje de una GPU</h2><p>En todo el curso seguimos a la «RTX Ejemplo», una tarjeta <b>ficticia</b>: nace como arena en una mina, se convierte en oblea en Taiwán, se encapsula, se monta en una placa, viaja en barco y avión, llega a una tienda y termina en tu PC o en un centro de datos. Cada lección te dice en qué punto del viaje estamos.</p></div>';
    h += "<h2>Herramientas interactivas</h2><div class='rejilla tres'>" + C.herramientas.slice(0, 6).map(tarjetaHerr).join("") + "</div><p><a href='#/herramientas'>Ver las 14 herramientas</a></p>";
    app.innerHTML = h;
  }
  function tarjetaHerr(h) { return '<div class="tarjeta"><h3><a class="titulo" href="#/h/' + h.id + '">' + h.n + ". " + esc(h.nombre) + "</a></h3><p>" + esc(h.desc) + "</p><span class='etq'>Módulo " + h.modulo + "</span></div>"; }

  function filaModulo(m) {
    var ids = idsMod(m), hh = hechasDe(ids), q = P.datos().quizzes[m.id];
    return '<li><span class="estado' + (quizOk(m.id) ? " ok" : "") + '" aria-hidden="true">' + (quizOk(m.id) ? "✓" : "") + '</span><div><a href="#/m/' + m.id + '">M' + m.id + ". " + esc(m.titulo) + "</a><small>" + m.lecciones.length + " " + T.lecciones + " · " + dur(durMod(m)) + " · " + hh + "/" + ids.length + " hechas · quiz: " + (q ? q.mejor + " %" + (q.aprobado ? " ✓" : "") : "pendiente") + "</small></div></li>";
  }
  function pCurso() {
    titulo(T.curso);
    var h = migas([[T.inicio, "#/"], [T.curso]]) + "<h1>Plan del curso</h1><p>" + C.niveles.length + " niveles, " + D.modulos.length + " módulos y " + totalLecc() + " lecciones: <b>" + dur(durTotal()) + "</b>. Cada duración incluye las lecciones, la actividad práctica y el quiz del módulo; cada nivel suma " + C.examenNivelMin + " min de examen.</p>";
    C.niveles.forEach(function (n) {
      h += '<section class="tarjeta"><h2 style="margin-top:0"><a class="titulo" href="#/nivel/' + n.id + '">' + n.icono + " Nivel " + n.id + ". " + esc(n.nombre) + "</a> <small class='etq'>" + dur(durNivel(n)) + "</small></h2><ul class='lista-lecc'>" + modsNivel(n).map(filaModulo).join("") +
        '<li><span class="estado' + (examOk(String(n.id)) ? " ok" : "") + '" aria-hidden="true">' + (examOk(String(n.id)) ? "✓" : "") + '</span><div><a href="#/examen/' + n.id + '">' + T.examenNivel + " " + n.id + "</a><small>" + C.examenNivelPreguntas + " preguntas · " + C.examenNivelMin + " min · aprueba con " + C.examenNivelAprobar + " %</small></div></li></ul></section>";
    });
    h += '<section class="tarjeta"><h2 style="margin-top:0">Evaluación final · ' + dur(C.proyectoMin + C.examenFinalMin) + '</h2><ul class="lista-lecc"><li><span class="estado' + (proyectoOk() ? " ok" : "") + '"></span><div><a href="#/proyecto">' + T.proyecto + "</a><small>6 h · rúbrica de 20 puntos · aprueba con " + C.proyectoAprobar + '</small></div></li><li><span class="estado' + (examOk("final") ? " ok" : "") + '"></span><div><a href="#/examen/final">' + T.examenFinal + "</a><small>" + C.examenFinalPreguntas + " preguntas · " + C.examenFinalMin + " min · aprueba con " + C.examenFinalAprobar + ' %</small></div></li><li><span class="estado"></span><div><a href="#/certificado">' + T.certificado + "</a><small>Imprimible, con tu nombre y la fecha.</small></div></li></ul></section>";
    app.innerHTML = h;
  }
  function pNivel(id) {
    var n = nivel(+id); if (!n) return p404();
    titulo("Nivel " + n.id);
    var h = migas([[T.inicio, "#/"], [T.curso, "#/curso"], ["Nivel " + n.id]]) + "<h1>" + n.icono + " Nivel " + n.id + ". " + esc(n.nombre) + "</h1><p>" + esc(n.desc) + "</p><p><span class='etq'>" + dur(durNivel(n)) + "</span><span class='etq'>" + idsNivel(n).length + " " + T.lecciones + "</span></p>" +
      '<div class="caja obj"><h3>Objetivos del nivel</h3><ul>' + n.objetivos.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul></div>" +
      "<ul class='lista-lecc tarjeta'>" + modsNivel(n).map(filaModulo).join("") + "</ul>" +
      '<div class="botones"><a class="btn primario" href="#/examen/' + n.id + '">' + T.hacerExamen + " del Nivel " + n.id + "</a>" + (n.id > 1 ? '<a class="btn" href="#/nivel/' + (n.id - 1) + '">← Nivel ' + (n.id - 1) + "</a>" : "") + (n.id < 7 ? '<a class="btn" href="#/nivel/' + (n.id + 1) + '">Nivel ' + (n.id + 1) + " →</a>" : "") + "</div>";
    app.innerHTML = h;
  }
  function pModulo(id) {
    var m = D.porId[+id]; if (!m) return p404();
    var n = nivel(m.nivel), q = P.datos().quizzes[m.id];
    titulo("M" + m.id + ". " + m.titulo);
    var herr = m.actividad.herramienta && C.herramientas.filter(function (x) { return x.id === m.actividad.herramienta; })[0];
    var h = migas([[T.inicio, "#/"], [T.curso, "#/curso"], ["Nivel " + n.id, "#/nivel/" + n.id], ["M" + m.id]]) +
      "<h1>Módulo " + m.id + ". " + esc(m.titulo) + "</h1><p>" + E(m.desc) + "</p><p><span class='etq'>" + dur(durMod(m)) + "</span><span class='etq'>" + m.lecciones.length + " " + T.lecciones + "</span><span class='etq'>Banco de " + m.banco.length + " preguntas</span></p>" +
      (m.objetivos.length ? '<div class="caja obj"><h3>Objetivos del módulo</h3><ul>' + m.objetivos.map(function (o) { return "<li>" + E(o) + "</li>"; }).join("") + "</ul></div>" : "") +
      "<h2>Lecciones</h2><ul class='lista-lecc tarjeta'>" + m.lecciones.map(function (l) {
        return '<li><span class="estado' + (P.hecha(l.id) ? " ok" : "") + '" aria-hidden="true">' + (P.hecha(l.id) ? "✓" : "") + '</span><div><a href="#/l/' + l.id + '">' + l.id + ". " + esc(l.titulo) + "</a><small>" + l.min + " " + T.minutos + (l.esencial ? " · ★ esencial" : "") + (P.hecha(l.id) ? " · " + T.completada : "") + "</small></div></li>";
      }).join("") + "</ul>" +
      '<h2>Actividad práctica del módulo · ' + m.actividad.min + ' min</h2><div class="tarjeta"><h3>' + esc(m.actividad.titulo) + "</h3><p>" + E(m.actividad.texto) + "</p>" +
      (m.actividad.pasos ? "<ol>" + m.actividad.pasos.map(function (p) { return "<li>" + E(p) + "</li>"; }).join("") + "</ol>" : "") +
      (herr ? '<p><a class="btn primario" href="#/h/' + herr.id + '">Abrir la herramienta «' + esc(herr.nombre) + "»</a></p>" : "") +
      (m.actividad.solucion ? "<details><summary>" + T.verSolucion + "</summary><p>" + E(m.actividad.solucion) + "</p></details>" : "") + "</div>" +
      "<h2>" + T.quizModulo + " · " + m.quizMin + " min</h2><div class='tarjeta'><p>" + nQuiz(m) + " preguntas al azar de un banco de " + m.banco.length + ". Aprueba con " + C.quizAprobar + " %.</p><p>" + (q ? T.mejor + ": <b>" + q.mejor + " %</b>" + (q.aprobado ? " ✓" : "") + " · " + T.intentos + ": " + q.intentos : T.sinIntentos) + '</p><a class="btn primario" href="#/quiz/' + m.id + '">' + T.hacerQuiz + "</a></div>" +
      '<div class="navlecc">' + (D.porId[m.id - 1] ? '<a class="btn" href="#/m/' + (m.id - 1) + '">← M' + (m.id - 1) + "</a>" : "") + (D.porId[m.id + 1] ? '<a class="btn" href="#/m/' + (m.id + 1) + '">M' + (m.id + 1) + " →</a>" : "") + "</div>";
    app.innerHTML = h;
  }

  function bloque(b) {
    if (b.p) return "<p>" + E(b.p) + "</p>";
    if (b.li) return "<ul>" + b.li.map(function (x) { return "<li>" + E(x) + "</li>"; }).join("") + "</ul>";
    if (b.d) {
      var d = g.DIAGRAMAS && g.DIAGRAMAS[b.d];
      return d ? '<figure class="diagrama">' + d.svg + "<figcaption>" + E(d.t) + "</figcaption></figure>" : "";
    }
    return "";
  }
  function tablaHTML(t) {
    var f = t.filas, h = '<div class="tabla"><table><caption>' + E(t.t) + "</caption>";
    if (f.length) h += "<thead><tr>" + f[0].map(function (c) { return "<th>" + E(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + f.slice(1).map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + E(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody>";
    return h + "</table></div>" + (t.fecha || t.fuente ? '<small class="fuente">' + (t.fecha ? T.fecha + ": " + E(t.fecha) + ". " : "") + (t.fuente ? T.fuente + ": " + E(t.fuente) + "." : "") + "</small>" : "");
  }
  function pLeccion(id) {
    var L = D.lecciones[id]; if (!L) return p404();
    var m = D.porId[L.modulo], n = nivel(L.nivel), i = D.orden.indexOf(id);
    var ant = D.orden[i - 1], sig = D.orden[i + 1];
    P.visitar(id);
    titulo(L.id + ". " + L.titulo);
    var h = migas([[T.curso, "#/curso"], ["Nivel " + n.id, "#/nivel/" + n.id], ["M" + m.id + ". " + m.titulo, "#/m/" + m.id], [L.id]]) +
      '<article class="leccion"><h1>' + T.leccion + " " + L.id + ". " + esc(L.titulo) + "</h1><p><span class='etq'>" + L.min + " " + T.minutos + "</span>" + (L.esencial ? "<span class='etq estrella'>★ " + T.esencial + "</span>" : "") + '<span class="etq' + (P.hecha(id) ? " ok" : "") + '" id="estado-l">' + (P.hecha(id) ? "✓ " + T.completada : T.pendiente) + "</span></p>";
    if (L.pregunta) h += '<div class="caja pregunta"><b>' + T.preguntaInicial + ":</b> " + E(L.pregunta) + "</div>";
    if (L.objetivos.length) h += '<div class="caja obj"><h3>' + T.objetivos + ":</h3><ul>" + L.objetivos.map(function (o) { return "<li>" + E(o) + "</li>"; }).join("") + "</ul></div>";
    L.secciones.forEach(function (s) { h += (s.t ? "<h2>" + E(s.t) + "</h2>" : "") + s.b.map(bloque).join(""); });
    if (L.clave) h += '<div class="caja clave"><h3>' + T.conceptoClave + ": " + E(L.clave.t) + "</h3><p>" + E(L.clave.d) + "</p></div>";
    if (L.viaje) h += '<div class="caja viaje"><h3>🚚 ' + T.viaje + "</h3><p>" + E(L.viaje) + "</p><small class='fuente'>" + T.viajeNota + "</small></div>";
    L.casos.forEach(function (c) { h += '<div class="caja caso"><h3>' + T.casoReal + ": " + E(c.t) + "</h3><p>" + E(c.p) + "</p>" + (c.fuente ? '<small class="fuente">' + T.fuente + ": " + E(c.fuente) + "</small>" : "") + "</div>"; });
    if (L.tablas.length) h += "<h2>" + T.datosContexto + "</h2>" + L.tablas.map(tablaHTML).join("");
    L.debates.forEach(function (d) { h += '<div class="caja debate"><h3>⚖ ' + T.debate + ": " + E(d.t) + "</h3><ul>" + d.posturas.map(function (p) { return "<li>" + E(p) + "</li>"; }).join("") + "</ul></div>"; });
    if (L.mitos.length) h += '<div class="caja mitos"><h3>' + T.mitos + "</h3><ul>" + L.mitos.map(function (x) { return "<li>" + E(x) + "</li>"; }).join("") + "</ul></div>";
    if (L.actividad) h += "<h2>" + T.actividad + "</h2><p>" + E(L.actividad.e) + "</p>" + (L.actividad.s ? "<details><summary>" + T.verSolucion + "</summary><p>" + E(L.actividad.s) + "</p></details>" : "");
    h += "<h2>" + T.miniQuiz + "</h2><div id='mini'></div>";
    if (L.resumen.length) h += "<h2>" + T.resumen + "</h2><ul>" + L.resumen.map(function (x) { return "<li>" + E(x) + "</li>"; }).join("") + "</ul>";
    if (L.terminos.length) h += "<h3>" + T.terminos + "</h3><p>" + L.terminos.map(function (t) { var gid = glosarioId(t); return gid ? '<a class="etq" href="#/glosario/' + gid + '">' + esc(t) + "</a>" : '<a class="etq" href="#/buscar?q=' + encodeURIComponent(t) + '">' + esc(t) + "</a>"; }).join("") + "</p>";
    h += '<div class="botones"><button class="btn" id="marcar" type="button">' + (P.hecha(id) ? T.desmarcar : T.marcarHecha) + "</button></div>";
    h += '<div class="navlecc">' + (ant ? '<a class="btn" href="#/l/' + ant + '">← ' + T.anterior + ": " + ant + "</a>" : "") +
      (L.id === m.lecciones[m.lecciones.length - 1].id ? '<a class="btn primario" href="#/quiz/' + m.id + '">' + T.quizModulo + " M" + m.id + "</a>" : "") +
      (sig ? '<a class="btn' + (L.id === m.lecciones[m.lecciones.length - 1].id ? "" : " primario") + '" href="#/l/' + sig + '">' + T.siguiente + ": " + sig + " →</a>" : "") + "</div></article>";
    app.innerHTML = h;
    function mini() {
      g.QUIZ.montar(document.getElementById("mini"), L.quiz.slice(), { alTerminar: function (r) { P.miniQuiz(id, r.aciertos, r.total); estado(); }, repetir: mini });
    }
    function estado() { var e = document.getElementById("estado-l"); var ok = P.hecha(id); e.className = "etq" + (ok ? " ok" : ""); e.textContent = ok ? "✓ " + T.completada : T.pendiente; document.getElementById("marcar").textContent = ok ? T.desmarcar : T.marcarHecha; }
    mini();
    document.getElementById("marcar").addEventListener("click", function () { P.marcar(id, !P.hecha(id)); estado(); });
  }

  function pQuiz(id) {
    var m = D.porId[+id]; if (!m) return p404();
    titulo(T.quizModulo + " M" + m.id);
    app.innerHTML = migas([[T.curso, "#/curso"], ["M" + m.id, "#/m/" + m.id], [T.quizModulo]]) + "<h1>" + T.quizModulo + " " + m.id + ". " + esc(m.titulo) + "</h1><p>" + nQuiz(m) + " preguntas al azar de un banco de " + m.banco.length + " · aprueba con " + C.quizAprobar + " %. Cada intento trae preguntas distintas.</p><div id='qz'></div>";
    function iniciar() { g.QUIZ.montar(document.getElementById("qz"), g.QUIZ.elegir(m.banco, nQuiz(m)), { aprobar: C.quizAprobar, alTerminar: function (r) { P.quiz(m.id, r.pct, r.aprobado); }, repetir: iniciar }); }
    iniciar();
  }
  function pExamen(k) {
    var esFinal = k === "final", n = esFinal ? null : nivel(+k);
    if (!esFinal && !n) return p404();
    var banco = [];
    (esFinal ? D.modulos : modsNivel(n)).forEach(function (m) { banco = banco.concat(m.banco); });
    var num = esFinal ? C.examenFinalPreguntas : C.examenNivelPreguntas, min = esFinal ? C.examenFinalMin : C.examenNivelMin, apr = esFinal ? C.examenFinalAprobar : C.examenNivelAprobar;
    var nombre = esFinal ? T.examenFinal : T.examenNivel + " " + n.id;
    titulo(nombre);
    var prev = P.datos().examenes[k];
    app.innerHTML = migas([[T.curso, "#/curso"], [nombre]]) + "<h1>" + nombre + "</h1><p>" + num + " preguntas al azar de un banco de " + banco.length + " · " + min + " min · aprueba con " + apr + " %. " + (prev ? T.mejor + ": <b>" + prev.mejor + " %</b>" + (prev.aprobado ? " ✓" : "") : "") + "</p><div class='botones' id='arranque'><button class='btn primario' id='iniciar' type='button'>Empezar (el reloj comienza al pulsar)</button></div><div id='qz'></div>";
    function iniciar() {
      document.getElementById("arranque").hidden = true;
      g.QUIZ.montar(document.getElementById("qz"), g.QUIZ.elegir(banco, num), { aprobar: apr, tiempo: min, alTerminar: function (r) { P.examen(k, r.pct, r.aprobado); }, repetir: iniciar });
      window.scrollTo(0, 0);
    }
    document.getElementById("iniciar").addEventListener("click", iniciar);
  }

  function proyectoOk() { var p = P.datos().proyecto; return !!(p && p.total >= C.proyectoAprobar); }
  function pProyecto() {
    titulo(T.proyecto);
    var p = P.datos().proyecto || { opcion: "A", puntos: {}, notas: "" };
    var h = migas([[T.curso, "#/curso"], [T.proyecto]]) + "<h1>" + T.proyecto + " · 6 h</h1><p>Elige una de las tres opciones, haz tu entregable (en papel, documento o presentación) y después califícate con la rúbrica. Aprueba con <b>" + C.proyectoAprobar + " de 20 puntos</b>. Sé honesto: la rúbrica es para aprender, no para presumir.</p>";
    h += "<div class='rejilla tres'>" + C.proyecto.opciones.map(function (o) {
      return '<div class="tarjeta"><h3>Opción ' + o.id + ". " + esc(o.titulo) + "</h3><p>" + esc(o.desc) + "</p><ul>" + o.entregables.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + '</ul><label class="opcion"><input type="radio" name="opc" value="' + o.id + '"' + (p.opcion === o.id ? " checked" : "") + "> <span>Elijo esta opción</span></label></div>";
    }).join("") + "</div>";
    h += "<h2>Rúbrica de autoevaluación (20 puntos)</h2><form id='rub' class='tarjeta'>" + C.proyecto.rubrica.map(function (r) {
      return '<fieldset class="preg"><legend>' + esc(r.nombre) + " (máx. " + r.max + ")</legend>" + r.niveles.map(function (nv, i) {
        return '<label class="opcion"><input type="radio" name="' + r.id + '" value="' + i + '"' + (p.puntos[r.id] === i ? " checked" : "") + "> <span>" + esc(nv) + " <b>→ " + r.puntos[i] + " pt</b></span></label>";
      }).join("") + "</fieldset>";
    }).join("") + '<div class="campo"><label for="notas">Notas sobre tu entregable (dónde lo guardaste, qué mejorarías)</label><textarea id="notas" rows="3">' + esc(p.notas || "") + '</textarea></div><div class="botones"><button class="btn primario" type="submit">Guardar mi autoevaluación</button></div><div id="rubres" aria-live="polite"></div></form>';
    app.innerHTML = h;
    var form = document.getElementById("rub");
    function calc() {
      var tot = 0, pts = {}, completo = true;
      C.proyecto.rubrica.forEach(function (r) { var x = form.querySelector('input[name="' + r.id + '"]:checked'); if (x) { pts[r.id] = +x.value; tot += r.puntos[+x.value]; } else completo = false; });
      return { tot: tot, pts: pts, completo: completo };
    }
    function mostrar() { var c = calc(); document.getElementById("rubres").innerHTML = '<div class="resultado ' + (c.tot >= C.proyectoAprobar ? "ok" : "no") + '"><p class="grande">' + c.tot + " / 20</p><p>" + (c.completo ? (c.tot >= C.proyectoAprobar ? "Proyecto aprobado." : "Aún no llegas a " + C.proyectoAprobar + " puntos: mejora tu entregable y vuelve a calificarte.") : "Califica los 5 criterios.") + "</p></div>"; }
    form.addEventListener("change", mostrar);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault(); var c = calc(); var o = document.querySelector('input[name="opc"]:checked');
      if (!c.completo) { mostrar(); return; }
      P.proyecto({ opcion: o ? o.value : "A", puntos: c.pts, total: c.tot, notas: document.getElementById("notas").value, fecha: new Date().toISOString() });
      mostrar(); document.getElementById("rubres").insertAdjacentHTML("beforeend", "<p>Guardado.</p>");
    });
    if (P.datos().proyecto) mostrar();
  }

  function requisitos() {
    var r = [];
    D.modulos.forEach(function (m) { r.push({ t: "Quiz M" + m.id, ok: quizOk(m.id), url: "#/quiz/" + m.id }); });
    C.niveles.forEach(function (n) { r.push({ t: "Examen del Nivel " + n.id, ok: examOk(String(n.id)), url: "#/examen/" + n.id }); });
    r.push({ t: T.examenFinal, ok: examOk("final"), url: "#/examen/final" });
    r.push({ t: T.proyecto, ok: proyectoOk(), url: "#/proyecto" });
    return r;
  }
  function pCertificado() {
    titulo(T.certificado);
    var r = requisitos(), faltan = r.filter(function (x) { return !x.ok; });
    var h = migas([[T.inicio, "#/"], [T.certificado]]) + "<h1>" + T.certificado + "</h1>";
    if (faltan.length) {
      h += "<p>Para obtener el certificado debes aprobar los 33 quizzes de módulo, los 7 exámenes de nivel, el examen final y el proyecto final. Te faltan <b>" + faltan.length + "</b> de " + r.length + ":</p><div class='tarjeta'><ul class='lista-lecc'>" + r.map(function (x) { return '<li><span class="estado' + (x.ok ? " ok" : "") + '">' + (x.ok ? "✓" : "") + '</span><div><a href="' + x.url + '">' + esc(x.t) + "</a></div></li>"; }).join("") + "</ul></div>";
    } else {
      var d = P.datos();
      h += '<div class="campo no-imprimir"><label for="nom">Tu nombre como quieres que aparezca</label><input id="nom" value="' + esc(d.nombre) + '"></div><div class="botones"><button class="btn primario" id="imp" type="button">Imprimir o guardar como PDF</button></div>' +
        '<div class="certificado"><p>Certificado de finalización</p><h1>' + esc(T.sitioLargo) + '</h1><p>Se otorga a</p><p class="nombre" id="cnom">' + esc(d.nombre || "Tu nombre") + "</p><p>por completar los 7 niveles, 33 módulos y " + totalLecc() + " lecciones (" + dur(durTotal()) + "), aprobar los quizzes, los exámenes y el proyecto final.</p><p>Examen final: " + d.examenes.final.mejor + " % · Proyecto: " + d.proyecto.total + "/20</p><p>Fecha: " + new Date().toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" }) + "</p></div>";
    }
    app.innerHTML = h;
    var nom = document.getElementById("nom");
    if (nom) {
      nom.addEventListener("input", function () { P.nombre(nom.value); document.getElementById("cnom").textContent = nom.value || "Tu nombre"; });
      document.getElementById("imp").addEventListener("click", function () { window.print(); });
    }
  }

  function insignias() {
    var hechas = hechasDe(D.orden);
    return C.insignias.map(function (b) {
      var ok = b.niveles ? b.niveles.every(function (n) { return nivelCompleto(nivel(n)); }) : hechas >= b.lecciones;
      return { b: b, ok: ok };
    });
  }
  function pProgreso() {
    titulo(T.progreso);
    var d = P.datos(), hechas = hechasDe(D.orden);
    var h = migas([[T.inicio, "#/"], [T.progreso]]) + "<h1>Mi progreso</h1>" + (P.disponible() ? "<p>Tu progreso se guarda automáticamente en este navegador.</p>" : "<p><b>" + T.almacenNo + "</b></p>") +
      '<div class="tarjeta"><p><b>' + hechas + "</b> de " + totalLecc() + " lecciones (" + pct(hechas, totalLecc()) + " %)</p>" + barra(pct(hechas, totalLecc())) + "<p>Quizzes aprobados: <b>" + D.modulos.filter(function (m) { return quizOk(m.id); }).length + "</b> de " + D.modulos.length + " · Exámenes de nivel: <b>" + C.niveles.filter(function (n) { return examOk(String(n.id)); }).length + "</b> de 7 · Examen final: " + (examOk("final") ? "✓" : "pendiente") + " · Proyecto: " + (d.proyecto ? d.proyecto.total + "/20" : "pendiente") + '</p><p><a href="#/certificado">Ver el certificado y lo que falta</a></p></div>';
    h += "<h2>Por nivel</h2>" + C.niveles.map(function (n) {
      var ids = idsNivel(n), hh = hechasDe(ids);
      return '<div class="tarjeta"><h3><a class="titulo" href="#/nivel/' + n.id + '">Nivel ' + n.id + ". " + esc(n.nombre) + "</a></h3><p>" + hh + "/" + ids.length + " lecciones · examen: " + (d.examenes[n.id] ? d.examenes[n.id].mejor + " %" + (d.examenes[n.id].aprobado ? " ✓" : "") : "pendiente") + "</p>" + barra(pct(hh, ids.length)) + "</div>";
    }).join("");
    h += "<h2>" + T.insignias + "</h2><div class='rejilla tres'>" + insignias().map(function (x) { return '<div class="tarjeta insignia' + (x.ok ? " ganada" : "") + '"><span class="ic" aria-hidden="true">' + x.b.icono + "</span><b>" + esc(x.b.nombre) + "</b><br><small>" + esc(x.b.desc) + "</small><br><span class='etq" + (x.ok ? " ok" : "") + "'>" + (x.ok ? "Ganada" : "Por ganar") + "</span></div>"; }).join("") + "</div>";
    h += '<h2>Copia de seguridad</h2><div class="tarjeta"><p>Puedes exportar tu progreso a un archivo y cargarlo en otro navegador o dispositivo.</p><div class="botones"><button class="btn" id="exp" type="button">' + T.exportar + '</button><label class="btn">' + T.importar + '<input type="file" id="imp" accept="application/json,.json" class="sr"></label><button class="btn" id="rei" type="button">' + T.reiniciar + '</button></div><p id="msgp" aria-live="polite"></p></div>';
    app.innerHTML = h;
    document.getElementById("exp").addEventListener("click", function () {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([P.exportar()], { type: "application/json" }));
      a.download = "progreso-ecosistema-tecnologia.json"; document.body.appendChild(a); a.click(); a.remove();
    });
    document.getElementById("imp").addEventListener("change", function (ev) {
      var f = ev.target.files[0]; if (!f) return; var r = new FileReader();
      r.onload = function () { try { P.importar(r.result); pProgreso(); document.getElementById("msgp").textContent = T.importado; } catch (e) { document.getElementById("msgp").textContent = T.importError; } };
      r.readAsText(f);
    });
    document.getElementById("rei").addEventListener("click", function () { if (confirm(T.confirmarReinicio)) { P.reiniciar(); pProgreso(); } });
  }

  // ---------- Buscador ----------
  var indiceListo = false;
  function indice() {
    if (indiceListo) return;
    var docs = [];
    D.modulos.forEach(function (m) {
      docs.push({ tipo: "modulo", titulo: "M" + m.id + ". " + m.titulo, url: "#/m/" + m.id, texto: m.desc + " " + m.objetivos.join(" "), nivel: m.nivel, sub: "Módulo · Nivel " + m.nivel });
      m.lecciones.forEach(function (L) {
        var t = [L.pregunta, L.objetivos.join(" "), L.clave ? L.clave.t + " " + L.clave.d : "", L.viaje];
        L.secciones.forEach(function (s) { t.push(s.t); s.b.forEach(function (b) { if (b.p) t.push(b.p); if (b.li) t.push(b.li.join(" ")); }); });
        L.casos.forEach(function (c) { t.push(c.t + " " + c.p); });
        L.mitos.forEach(function (x) { t.push(x); });
        docs.push({ tipo: "leccion", titulo: L.id + ". " + L.titulo, url: "#/l/" + L.id, texto: t.join(" "), claves: L.terminos.join(" ") + " " + (L.clave ? L.clave.t : ""), nivel: L.nivel, sub: "Lección · M" + m.id + ". " + m.titulo, resumen: L.clave ? L.clave.d : L.pregunta });
      });
    });
    (g.GLOSARIO || []).forEach(function (t) { docs.push({ tipo: "glosario", titulo: t.t, url: "#/glosario/" + t.id, texto: t.d, claves: (t.a || []).join(" "), sub: "Glosario", resumen: t.d }); });
    (g.EMPRESAS || []).forEach(function (e) { docs.push({ tipo: "empresa", titulo: e.nombre, url: "#/empresa/" + e.id, texto: [e.resumen, e.modelo, e.organizacion, e.relacion, (e.productos || []).join(" ")].join(" "), claves: e.claves || "", sub: "Ficha de empresa", resumen: e.resumen }); });
    (g.PERSONAS || []).forEach(function (p, i) { docs.push({ tipo: "persona", titulo: p.n, url: "#/personas/" + i, texto: p.rol + " " + p.d, sub: "Persona clave · " + p.rol, resumen: p.d }); });
    (g.LINEA || []).forEach(function (x) { docs.push({ tipo: "hito", titulo: x.a + ": " + x.t, url: "#/linea-de-tiempo", texto: x.d, sub: "Línea de tiempo", resumen: x.d }); });
    C.herramientas.forEach(function (x) { docs.push({ tipo: "herramienta", titulo: x.nombre, url: "#/h/" + x.id, texto: x.desc, sub: "Herramienta interactiva", resumen: x.desc }); });
    g.BUSCADOR.construir(docs); indiceListo = true;
  }
  var TIPOS = [["", T.todos], ["leccion", T.tipoLeccion], ["modulo", T.tipoModulo], ["glosario", T.tipoGlosario], ["empresa", T.tipoEmpresa], ["persona", T.tipoPersona], ["hito", T.tipoHito], ["herramienta", T.tipoHerramienta]];
  function pBuscar(q, tipo) {
    titulo(T.buscar);
    indice();
    var h = migas([[T.inicio, "#/"], [T.buscar]]) + '<h1>Buscar</h1><form id="bform" class="search" role="search"><label class="sr" for="bq">' + T.buscar + '</label><input id="bq" type="search" value="' + esc(q) + '" placeholder="' + T.buscarPh + '"></form>';
    h += '<div class="filtros" role="group" aria-label="Filtrar por tipo">' + TIPOS.map(function (t) { return '<button type="button" class="btn" data-t="' + t[0] + '" aria-pressed="' + ((tipo || "") === t[0]) + '">' + t[1] + "</button>"; }).join("") + "</div><div id='bres' aria-live='polite'></div>";
    app.innerHTML = h;
    var inp = document.getElementById("bq");
    function pintar() {
      var res = q ? g.BUSCADOR.buscar(q, tipo ? { tipo: tipo } : null) : [];
      document.getElementById("bres").innerHTML = !q ? "<p>Escribe una o varias palabras: por ejemplo «litografía», «VRAM», «TSMC» o «cómo gana dinero Amazon».</p>" :
        (res.length ? "<p>" + res.length + " " + T.resultados + "</p>" + res.slice(0, 60).map(function (r) { return '<div class="tarjeta res"><a class="titulo" href="' + r.doc.url + '">' + esc(r.doc.titulo) + "</a><small>" + esc(r.doc.sub || "") + "</small>" + (r.doc.resumen ? "<p>" + E(String(r.doc.resumen).slice(0, 220)) + "</p>" : "") + "</div>"; }).join("") : "<p>" + T.sinResultados + "</p>");
    }
    pintar();
    document.getElementById("bform").addEventListener("submit", function (ev) { ev.preventDefault(); q = inp.value; history.replaceState(null, "", "#/buscar?q=" + encodeURIComponent(q) + (tipo ? "&t=" + tipo : "")); pintar(); });
    inp.addEventListener("input", function () { q = inp.value; pintar(); });
    [].forEach.call(document.querySelectorAll(".filtros button"), function (b) {
      b.addEventListener("click", function () { tipo = b.getAttribute("data-t"); [].forEach.call(document.querySelectorAll(".filtros button"), function (x) { x.setAttribute("aria-pressed", x === b); }); pintar(); });
    });
    if (!q) inp.focus();
  }
  function cabeceraBuscador() {
    var f = document.getElementById("searchform"), inp = document.getElementById("q"), sug = document.getElementById("sugerencias"), sel = -1;
    inp.placeholder = T.buscarPh;
    function cerrar() { sug.hidden = true; sel = -1; inp.setAttribute("aria-expanded", "false"); }
    g.addEventListener("hashchange", cerrar);
    inp.addEventListener("input", function () {
      indice();
      var res = inp.value.trim().length >= 2 ? g.BUSCADOR.buscar(inp.value).slice(0, 8) : [];
      if (!res.length) { cerrar(); return; }
      sug.innerHTML = res.map(function (r, i) { return '<a role="option" id="sg' + i + '" href="' + r.doc.url + '">' + esc(r.doc.titulo) + "<small>" + esc(r.doc.sub || "") + "</small></a>"; }).join("") + '<a role="option" href="#/buscar?q=' + encodeURIComponent(inp.value) + '"><b>Ver todos los resultados</b></a>';
      sug.hidden = false; sel = -1; inp.setAttribute("aria-expanded", "true");
    });
    inp.addEventListener("keydown", function (ev) {
      var items = sug.querySelectorAll("a");
      if (ev.key === "ArrowDown" && !sug.hidden) { ev.preventDefault(); sel = Math.min(items.length - 1, sel + 1); }
      else if (ev.key === "ArrowUp" && !sug.hidden) { ev.preventDefault(); sel = Math.max(0, sel - 1); }
      else if (ev.key === "Escape") { cerrar(); return; }
      else return;
      [].forEach.call(items, function (a, i) { a.classList.toggle("sel", i === sel); });
      if (items[sel]) inp.setAttribute("aria-activedescendant", items[sel].id || "");
    });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); var items = sug.querySelectorAll("a");
      if (sel >= 0 && items[sel]) location.hash = items[sel].getAttribute("href");
      else location.hash = "#/buscar?q=" + encodeURIComponent(inp.value);
      cerrar(); inp.blur();
    });
    sug.addEventListener("click", function () { cerrar(); inp.value = ""; });
    document.addEventListener("click", function (ev) { if (!f.contains(ev.target)) cerrar(); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { ev.preventDefault(); inp.focus(); }
    });
  }

  // ---------- Secciones extra ----------
  function pGlosario(id) {
    titulo(T.glosario);
    var lista = (g.GLOSARIO || []).slice().sort(function (a, b) { return g.BUSCADOR.norm(a.t).localeCompare(g.BUSCADOR.norm(b.t)); });
    var letras = [];
    lista.forEach(function (t) { var l = g.BUSCADOR.norm(t.t).charAt(0).toUpperCase(); if (letras.indexOf(l) < 0) letras.push(l); });
    var h = migas([[T.inicio, "#/"], [T.glosario]]) + "<h1>Glosario</h1><p>" + lista.length + ' términos. Cada uno indica el módulo donde se explica a fondo.</p><div class="campo"><label for="gf">Filtrar términos</label><input id="gf" type="search" placeholder="Escribe para filtrar…"></div><nav class="letras" aria-label="Letras">' + letras.map(function (l) { return '<a href="#/glosario/letra-' + l + '">' + l + "</a>"; }).join("") + '</nav><dl class="glosario tarjeta">';
    var actual = "";
    lista.forEach(function (t) {
      var l = g.BUSCADOR.norm(t.t).charAt(0).toUpperCase();
      h += '<div class="gt" data-n="' + esc(g.BUSCADOR.norm(t.t + " " + (t.a || []).join(" ") + " " + t.d)) + '">' + (l !== actual ? '<span id="letra-' + l + '"></span>' : "") + '<dt id="g-' + t.id + '">' + esc(t.t) + ((t.a && t.a.length) ? " <small>(" + esc(t.a.join(", ")) + ")</small>" : "") + "</dt><dd>" + E(t.d) + (t.m ? ' <a href="#/m/' + t.m + '">Módulo ' + t.m + "</a>" : "") + "</dd></div>";
      actual = l;
    });
    app.innerHTML = h + "</dl>";
    document.getElementById("gf").addEventListener("input", function (ev) {
      var q = g.BUSCADOR.norm(ev.target.value.trim());
      [].forEach.call(document.querySelectorAll(".gt"), function (x) { x.hidden = q && x.getAttribute("data-n").indexOf(q) < 0; });
    });
    if (id) { var el = document.getElementById(id.indexOf("letra-") === 0 ? id : "g-" + id); if (el) { el.scrollIntoView(); if (el.tagName === "DT") el.style.background = "var(--claveBg)"; } }
  }
  function pEmpresas() {
    titulo(T.empresas);
    app.innerHTML = migas([[T.inicio, "#/"], [T.empresas]]) + "<h1>Fichas de empresas</h1><p>Las 11 empresas del curso con la misma ficha: fundación y personas clave, productos, ingresos por segmento con fecha, modelo de negocio, organización y relación con NVIDIA. Las cifras son de informes anuales públicos; revisa la fecha de cada una.</p><div class='rejilla dos'>" + (g.EMPRESAS || []).map(function (e) {
      return '<div class="tarjeta"><h3><a class="titulo" href="#/empresa/' + e.id + '">' + esc(e.nombre) + "</a></h3><p>" + E(e.resumen) + "</p><span class='etq'>" + esc(e.sede) + "</span><span class='etq'>Fundada en " + esc(e.fundacion) + "</span></div>";
    }).join("") + "</div>";
  }
  function pEmpresa(id) {
    var e = (g.EMPRESAS || []).filter(function (x) { return x.id === id; })[0]; if (!e) return p404();
    titulo(e.nombre);
    var h = migas([[T.empresas, "#/empresas"], [e.nombre]]) + "<h1>" + esc(e.nombre) + "</h1><p>" + E(e.resumen) + "</p><div class='tabla'><table><tbody>" +
      [["Fundación", e.fundacion], ["Sede", e.sede], ["Personas clave", e.personas], ["Empleados", e.empleados]].map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + E(r[1] || "—") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    h += "<h2>Productos y servicios</h2><ul>" + e.productos.map(function (p) { return "<li>" + E(p) + "</li>"; }).join("") + "</ul>";
    if (e.ingresos) h += "<h2>Ingresos por segmento</h2>" + tablaHTML(e.ingresos);
    h += "<h2>Modelo de negocio</h2><p>" + E(e.modelo) + "</p><h2>Cómo se organiza</h2><p>" + E(e.organizacion) + "</p><h2>Relación con NVIDIA</h2><p>" + E(e.relacion) + "</p>";
    if (e.modulos) h += "<p>Se estudia en: " + e.modulos.map(function (m) { return '<a class="etq" href="#/m/' + m + '">M' + m + "</a>"; }).join("") + "</p>";
    app.innerHTML = h;
  }
  function pLinea() {
    titulo(T.lineaTiempo);
    var cats = { gpu: "GPU y productos", empresa: "Empresas", fabricacion: "Fabricación", ia: "IA y software", mercado: "Mercado y geopolítica" };
    var h = migas([[T.inicio, "#/"], [T.lineaTiempo]]) + "<h1>Línea de tiempo 1968–2026</h1><div class='filtros' role='group' aria-label='Filtrar por tema'><button class='btn' type='button' data-c='' aria-pressed='true'>" + T.todos + "</button>" + Object.keys(cats).map(function (c) { return "<button class='btn' type='button' data-c='" + c + "' aria-pressed='false'>" + cats[c] + "</button>"; }).join("") + "</div><div class='tarjeta'>" +
      (g.LINEA || []).map(function (x) { return '<div class="hito" data-c="' + x.cat + '"><b class="anio">' + x.a + "</b> · <b>" + E(x.t) + "</b> <span class='etq'>" + cats[x.cat] + "</span><br>" + E(x.d) + "</div>"; }).join("") + "</div>";
    app.innerHTML = h;
    [].forEach.call(document.querySelectorAll(".filtros button"), function (b) {
      b.addEventListener("click", function () {
        var c = b.getAttribute("data-c");
        [].forEach.call(document.querySelectorAll(".filtros button"), function (x) { x.setAttribute("aria-pressed", x === b); });
        [].forEach.call(document.querySelectorAll(".hito"), function (x) { x.hidden = c && x.getAttribute("data-c") !== c; });
      });
    });
  }
  function pArquitecturas() {
    titulo(T.arquitecturas);
    app.innerHTML = migas([[T.inicio, "#/"], [T.arquitecturas]]) + "<h1>Arquitecturas de NVIDIA</h1><p>Cada arquitectura lleva el nombre de una persona de la ciencia. Las cifras son las publicadas por NVIDIA en sus documentos técnicos (fechas de lanzamiento aproximadas al trimestre). Se estudian en la <a href='#/l/4.6'>lección 4.6</a>.</p>" +
      tablaHTML({ t: "Arquitecturas principales", fecha: "nov. 2026", fuente: "Documentos técnicos (whitepapers) y comunicados de NVIDIA", filas: [["Arquitectura", "Año", "Nombrada por", "Proceso", "Ejemplos", "Novedad principal"]].concat((g.ARQUITECTURAS || []).map(function (a) { return [a.n, a.a, a.p, a.nodo, a.ej, a.nov]; })) });
  }
  function pPersonas(i) {
    titulo(T.personas);
    app.innerHTML = migas([[T.inicio, "#/"], [T.personas]]) + "<h1>Personas clave</h1><div class='rejilla dos'>" + (g.PERSONAS || []).map(function (p, k) { return '<div class="tarjeta" id="p-' + k + '"><h3>' + esc(p.n) + "</h3><p><span class='etq'>" + esc(p.rol) + "</span></p><p>" + E(p.d) + "</p></div>"; }).join("") + "</div>";
    if (i != null) { var el = document.getElementById("p-" + i); if (el) { el.scrollIntoView(); el.style.outline = "3px solid var(--acento)"; } }
  }
  function pFuentes() {
    titulo(T.fuentes);
    app.innerHTML = migas([[T.inicio, "#/"], [T.fuentes]]) + "<h1>Fuentes y fechas de los datos</h1><p>" + E(T.aviso) + "</p><p>Las cifras de empresas vienen de sus informes anuales (en EE. UU. se llaman «10-K»; en Taiwán y Corea, «informe anual») y de sus presentaciones de resultados. Los años fiscales no siempre coinciden con el calendario: el año fiscal 2025 de NVIDIA terminó el 26 de enero de 2025; el de Apple, en septiembre; el de Microsoft, en junio.</p>" +
      (g.FUENTES || []).map(function (gr) { return "<h2>" + esc(gr.grupo) + "</h2><ul class='tarjeta'>" + gr.items.map(function (f) { return "<li><b>" + esc(f.t) + "</b>" + (f.d ? ". " + E(f.d) : "") + (f.url ? ' <small class="fuente">' + esc(f.url) + "</small>" : "") + "</li>"; }).join("") + "</ul>"; }).join("");
  }
  function pRutas() {
    titulo(T.rutas);
    var h = migas([[T.inicio, "#/"], [T.rutas]]) + "<h1>Rutas de estudio</h1><p>Puedes estudiar en cualquier orden: nada se bloquea. Estas rutas te ayudan a elegir.</p><div class='caja obj'><h3>Dependencias recomendadas</h3><ul>" + C.dependencias.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul></div>";
    C.rutas.forEach(function (r) {
      var mods = r.modulos === "todos" || r.modulos === "esenciales" ? D.modulos : r.modulos.map(function (id) { return D.porId[id]; });
      var lecc = r.modulos === "esenciales" ? D.orden.filter(function (id) { return D.lecciones[id].esencial; }) : null;
      var min = lecc ? lecc.reduce(function (a, id) { return a + D.lecciones[id].min; }, 0) + D.modulos.reduce(function (a, m) { return a + m.quizMin; }, 0) : mods.reduce(function (a, m) { return a + durMod(m); }, 0);
      h += '<div class="tarjeta"><h2 style="margin-top:0">' + esc(r.nombre) + " <small class='etq'>" + dur(min) + "</small></h2><p>" + esc(r.desc) + "</p>" +
        (lecc ? "<p>" + lecc.length + " lecciones esenciales más los quizzes de módulo.</p><details><summary>Ver las lecciones</summary><ul>" + lecc.map(function (id) { return '<li><a href="#/l/' + id + '">' + id + ". " + esc(D.lecciones[id].titulo) + "</a></li>"; }).join("") + "</ul></details>" :
          "<p>" + mods.map(function (m) { return '<a class="etq" href="#/m/' + m.id + '">M' + m.id + "</a>"; }).join("") + "</p>") + "</div>";
    });
    app.innerHTML = h;
  }
  function pHerramientas() {
    titulo(T.herramientas);
    app.innerHTML = migas([[T.inicio, "#/"], [T.herramientas]]) + "<h1>Herramientas interactivas</h1><p>Catorce herramientas para practicar lo que aprendes. Funcionan sin internet.</p><div class='rejilla tres'>" + C.herramientas.map(tarjetaHerr).join("") + "</div>";
  }
  function pHerramienta(id) {
    var h = C.herramientas.filter(function (x) { return x.id === id; })[0]; if (!h || !g.HERR[id]) return p404();
    titulo(h.nombre);
    app.innerHTML = migas([[T.herramientas, "#/herramientas"], [h.nombre]]) + "<h1>" + h.n + ". " + esc(h.nombre) + "</h1><p>" + esc(h.desc) + ' Se usa en el <a href="#/m/' + h.modulo + '">módulo ' + h.modulo + '</a>.</p><div class="herr" id="herr"></div>';
    g.HERR[id](document.getElementById("herr"));
  }
  function pMas() {
    titulo(T.mas);
    var items = [["#/herramientas", T.herramientas, "Las 14 herramientas interactivas"], ["#/glosario", T.glosario, "Unos 200 términos explicados"], ["#/empresas", T.empresas, "Fichas de 11 empresas"], ["#/linea-de-tiempo", T.lineaTiempo, "De 1968 a 2026"], ["#/arquitecturas", T.arquitecturas, "De Tesla a Rubin"], ["#/personas", T.personas, "Quién es quién"], ["#/rutas", T.rutas, "Elige por dónde empezar"], ["#/proyecto", T.proyecto, "Rúbrica de autoevaluación"], ["#/examen/final", T.examenFinal, "50 preguntas, 90 min"], ["#/certificado", T.certificado, "Imprimible"], ["#/fuentes", T.fuentes, "De dónde salen los datos"]];
    app.innerHTML = "<h1>Más secciones</h1><div class='menu-mas'>" + items.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + "<small>" + x[2] + "</small></a>"; }).join("") + "</div>";
  }
  function p404() { titulo(T.noEncontrado); app.innerHTML = "<h1>" + T.noEncontrado + '</h1><p><a class="btn primario" href="#/">' + T.volverInicio + "</a></p>"; }

  // ---------- Rutas ----------
  function enrutar() {
    var hash = location.hash.replace(/^#\/?/, ""), qs = "";
    var k = hash.indexOf("?"); if (k >= 0) { qs = hash.slice(k + 1); hash = hash.slice(0, k); }
    var par = {}; qs.split("&").forEach(function (x) { var kv = x.split("="); if (kv[0]) par[kv[0]] = decodeURIComponent((kv[1] || "").replace(/\+/g, " ")); });
    var s = hash.split("/").map(decodeURIComponent), r = s[0] || "";
    var rutas = {
      "": pInicio, curso: pCurso, nivel: function () { pNivel(s[1]); }, m: function () { pModulo(s[1]); }, l: function () { pLeccion(s[1]); },
      quiz: function () { pQuiz(s[1]); }, examen: function () { pExamen(s[1]); }, proyecto: pProyecto, certificado: pCertificado, progreso: pProgreso,
      buscar: function () { pBuscar(par.q || "", par.t || ""); }, glosario: function () { pGlosario(s[1]); }, empresas: pEmpresas, empresa: function () { pEmpresa(s[1]); },
      "linea-de-tiempo": pLinea, arquitecturas: pArquitecturas, personas: function () { pPersonas(s[1]); }, fuentes: pFuentes, rutas: pRutas,
      herramientas: pHerramientas, h: function () { pHerramienta(s[1]); }, mas: pMas
    };
    try { (rutas[r] || p404)(); }
    catch (e) { app.innerHTML = "<h1>Algo salió mal</h1><p>" + esc(e.message) + "</p>"; if (g.console) console.error(e); }
    [].forEach.call(document.querySelectorAll(".bottombar a, .mainnav a"), function (a) { a.classList.toggle("activo", a.getAttribute("data-r") === r); });
    if (!(r === "glosario" && s[1]) && !(r === "personas" && s[1])) window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  function tema() {
    var b = document.getElementById("tema");
    function actual() { var t = document.documentElement.getAttribute("data-theme"); if (t) return t; return g.matchMedia && g.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
    function pintar() { var t = actual(); b.textContent = t === "dark" ? "☀" : "☾"; b.setAttribute("aria-label", t === "dark" ? T.temaClaro : T.temaOscuro); b.title = b.getAttribute("aria-label"); }
    b.addEventListener("click", function () { var n = actual() === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("ecosistema-tema", n); } catch (e) {} pintar(); document.dispatchEvent(new CustomEvent("tema")); });
    pintar();
  }

  document.getElementById("mainnav").innerHTML = [["", T.inicio], ["curso", T.curso], ["herramientas", T.herramientas], ["glosario", T.glosario], ["empresas", T.empresas], ["progreso", T.progreso]].map(function (x) { return '<a href="#/' + x[0] + '" data-r="' + x[0] + '">' + x[1] + "</a>"; }).join("");
  document.getElementById("aviso-legal").textContent = T.aviso;
  if (!P.disponible()) { var av = document.getElementById("aviso-almacen"); av.textContent = T.almacenNo; av.hidden = false; }
  tema(); cabeceraBuscador();
  g.addEventListener("hashchange", enrutar);
  enrutar();
  g.APP = { dur: dur, durMod: durMod, durTotal: durTotal, indice: indice };
})(window);
