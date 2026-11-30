// Cómo funciona un carro — aplicación principal: rutas con #, páginas, lecciones, quizzes y herramientas.
(function () {
  var C = window.CURSO, P = window.Progreso, $app = document.getElementById("app");
  window.SIMS = window.SIMS || {}; window.CALCS = window.CALCS || {};

  // ---------- utilidades ----------
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]; }); }
  function num(n, dec) {
    if (typeof n !== "number" || !isFinite(n)) return "—";
    if (dec === undefined) dec = Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 10 ? 1 : 2;
    var s = n.toFixed(dec);
    if (dec > 0) s = s.replace(/\.?0+$/, "");
    var partes = s.split("."), ent = partes[0], neg = ent[0] === "-"; if (neg) ent = ent.slice(1);
    if (ent.length > 4) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "−" : "") + ent + (partes[1] ? "," + partes[1] : "");
  }
  function duracion(min) { var h = Math.floor(min / 60), m = min % 60; return (h ? h + " h" : "") + (h && m ? " " : "") + (m ? m + " min" : (h ? "" : "0 min")); }
  function slug(s) { return window.Buscador.norm(s).replace(/ /g, "-"); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, function (_, t, l) { return '<a class="glo" href="#/glosario/' + slug(t) + '" title="Ver en el glosario">' + l + '</a>'; });
    s = s.replace(/\[\[([^\]]+)\]\]/g, function (_, t) { return '<a class="glo" href="#/glosario/' + slug(t) + '" title="Ver en el glosario">' + t + '</a>'; });
    s = s.replace(/\[([^\]]+)\]\((#[^)\s]*|\.\.\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(«])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>").replace(/`([^`]+)`/g, "<code>$1</code>");
    return s;
  }
  function diagrama(nombre, pie) {
    var f = window.Diagramas && window.Diagramas[nombre];
    return '<figure class="dia">' + (f ? f({}) : "") + (pie ? '<figcaption>' + inline(pie) + '</figcaption>' : "") + '</figure>';
  }
  // Markdown sencillo: títulos, listas, tablas, citas, diagramas y avisos.
  function md(txt) {
    if (!txt) return "";
    var lineas = String(txt).replace(/\r/g, "").split("\n"), html = "", i = 0;
    function parrafo(buf) { if (buf.length) html += "<p>" + inline(buf.join(" ")) + "</p>"; }
    var buf = [];
    while (i < lineas.length) {
      var l = lineas[i], t = l.trim();
      if (!t) { parrafo(buf); buf = []; i++; continue; }
      var mdia = t.match(/^\{\{dia:([a-z0-9-]+)(?:\|(.*))?\}\}$/);
      if (mdia) { parrafo(buf); buf = []; html += diagrama(mdia[1], mdia[2]); i++; continue; }
      if (/^#{2,3} /.test(t)) { parrafo(buf); buf = []; var nv = t.indexOf(" "); html += "<h" + (nv + 0) + ">" + inline(t.slice(nv + 1)) + "</h" + nv + ">"; i++; continue; }
      if (/^!! /.test(t)) { parrafo(buf); buf = []; html += '<div class="recuadro taller"><p>⚠️ ' + inline(t.slice(3)) + "</p></div>"; i++; continue; }
      if (/^> /.test(t)) { parrafo(buf); buf = []; var q = []; while (i < lineas.length && /^> /.test(lineas[i].trim())) { q.push(lineas[i].trim().slice(2)); i++; } html += "<blockquote><p>" + inline(q.join(" ")) + "</p></blockquote>"; continue; }
      if (/^[-•] /.test(t)) { parrafo(buf); buf = []; html += "<ul>"; while (i < lineas.length && /^[-•] /.test(lineas[i].trim())) { html += "<li>" + inline(lineas[i].trim().slice(2)) + "</li>"; i++; } html += "</ul>"; continue; }
      if (/^\d+[.)] /.test(t)) { parrafo(buf); buf = []; html += "<ol>"; while (i < lineas.length && /^\d+[.)] /.test(lineas[i].trim())) { html += "<li>" + inline(lineas[i].trim().replace(/^\d+[.)] /, "")) + "</li>"; i++; } html += "</ol>"; continue; }
      if (/^\|/.test(t)) {
        parrafo(buf); buf = []; var filas = [];
        while (i < lineas.length && /^\|/.test(lineas[i].trim())) { filas.push(lineas[i].trim()); i++; }
        var celdas = filas.filter(function (f) { return !/^\|[\s:|-]+\|$/.test(f); }).map(function (f) { return f.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); });
        html += '<div class="tabla"><table><thead><tr>' + celdas[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          celdas.slice(1).map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
        continue;
      }
      buf.push(t); i++;
    }
    parrafo(buf);
    return html;
  }
  function todasLecciones() { var a = []; C.modulos.forEach(function (m) { m.lecciones.forEach(function (l) { a.push(l); }); }); return a; }
  var MAPA = {};
  function indexar() { MAPA = {}; C.modulos.forEach(function (m) { m.lecciones.forEach(function (l, i) { l._m = m; l._i = i; MAPA[l.id] = l; }); }); }
  function modulo(id) { return C.modulos.filter(function (m) { return m.id === id; })[0]; }
  function minModulo(m) { return m.lecciones.reduce(function (s, l) { return s + l.min; }, 0) + m.quizMin; }
  function minNivel(n) { return C.modulos.filter(function (m) { return m.nivel === n; }).reduce(function (s, m) { return s + minModulo(m); }, 0); }
  function semaforo(s) { return '<span class="sem ' + s + '">' + (s === "v" ? T.semV : s === "a" ? T.semA : T.semR) + "</span>"; }
  function rutaActual() { var id = P.ruta(); return C.rutas.filter(function (r) { return r.id === id; })[0] || C.rutas[0]; }
  function leccionesDeRuta() {
    var r = rutaActual(), ls = todasLecciones();
    if (r.soloEsenciales) return ls.filter(function (l) { return l.e; });
    if (r.modulos) return ls.filter(function (l) { return r.modulos.indexOf(l._m.id) >= 0; });
    return ls;
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function barra(p) { return '<div class="barra" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + p + '%"></i></div>'; }
  function nivelCertificado(n) { var ms = C.modulos.filter(function (m) { return m.nivel === n && m.n !== 24; }); return ms.length > 0 && ms.every(function (m) { var q = P.quiz(m.id); return q && q.ok; }); }
  function migas(arr) { return '<nav class="migas" aria-label="Ruta">' + arr.map(function (a) { return a[1] ? '<a href="' + a[1] + '">' + esc(a[0]) + "</a>" : esc(a[0]); }).join(" › ") + "</nav>"; }
  window.App = { esc: esc, num: num, inline: inline, md: md, duracion: duracion, slug: slug, modulo: modulo, leccion: function (id) { return MAPA[id]; }, todas: todasLecciones, minModulo: minModulo };

  // ---------- formulario genérico de calculadora ----------
  window.App.calc = function (el, campos, fn, nota) {
    var form = '<div class="campos">' + campos.map(function (c) {
      if (c.tipo === "sel") return '<label>' + esc(c.l) + '<select data-id="' + c.id + '">' + c.ops.map(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(c.v) ? " selected" : "") + ">" + esc(t) + "</option>"; }).join("") + "</select></label>";
      return '<label>' + esc(c.l) + '<input type="text" inputmode="decimal" data-id="' + c.id + '" value="' + esc(String(c.v).replace(".", ",")) + '"></label>';
    }).join("") + '</div><div class="salida" aria-live="polite"></div><details><summary>Ver el paso a paso</summary><div class="pasos"></div></details>' + (nota ? '<p class="lead" style="font-size:.9rem">' + inline(nota) + "</p>" : "");
    el.innerHTML = form;
    var sal = el.querySelector(".salida"), pas = el.querySelector(".pasos");
    function correr() {
      var v = {}, malo = null;
      el.querySelectorAll("[data-id]").forEach(function (x) {
        var c = campos.filter(function (k) { return k.id === x.dataset.id; })[0];
        if (c.tipo === "sel") v[c.id] = x.value; else if (c.tipo === "txt") v[c.id] = x.value; else { var n = window.Quizzes.leerNumero(x.value); if (isNaN(n)) malo = c.l; v[c.id] = n; }
      });
      if (malo) { sal.innerHTML = "Revisa el dato: <b>" + esc(malo) + "</b>. Escribe un número (puedes usar coma o punto)."; pas.textContent = ""; return; }
      try { var r = fn(v); sal.innerHTML = r.res; pas.textContent = r.pasos || ""; } catch (e) { sal.innerHTML = esc(e.message); pas.textContent = ""; }
    }
    el.addEventListener("input", correr); el.addEventListener("change", correr); correr();
  };

  // ---------- páginas ----------
  var R = {};
  R[""] = function () {
    var ls = leccionesDeRuta(), hechas = ls.filter(function (l) { return P.leccionHecha(l.id); }).length, d = P.datos();
    var ult = d.ultima && MAPA[d.ultima];
    var h = '<section class="hero"><h1>Cómo funciona un carro</h1><p class="lead">Un curso completo, en español y sin conocimientos previos: desde qué es un carro y cómo funciona el motor, hasta el mantenimiento que tú mismo puedes hacer, cómo revisar un carro usado, el tuning legal y seguro y la restauración de pickups clásicas.</p>' +
      '<div class="cifras"><div class="cifra"><b>7</b><span>niveles</span></div><div class="cifra"><b>' + C.modulos.length + '</b><span>módulos</span></div><div class="cifra"><b>' + todasLecciones().length + '</b><span>lecciones</span></div><div class="cifra"><b>' + duracion(C.modulos.reduce(function (s, m) { return s + minModulo(m); }, 0)) + '</b><span>de estudio</span></div><div class="cifra"><b>' + Object.keys(C.sims).length + '</b><span>simulaciones</span></div><div class="cifra"><b>' + Object.keys(C.calcs).length + '</b><span>calculadoras</span></div></div>' +
      '<div class="botones">' + (ult ? '<a class="btn" href="#/leccion/' + ult.id + '">' + T.continuar + ': ' + esc(ult.id + " " + ult.t) + '</a>' : '<a class="btn" href="#/leccion/0.1">' + T.empezar + ' el curso</a>') + '<a class="btn sec" href="#/curso">Ver todos los módulos</a><a class="btn sec" href="#/garaje">Mi garaje</a></div>' +
      '<p>Tu avance en la ' + esc(rutaActual().nombre.toLowerCase()) + ': <b>' + hechas + " de " + ls.length + "</b> lecciones (" + pct(hechas, ls.length) + " %)</p>" + barra(pct(hechas, ls.length)) + "</section>";
    h += '<div class="recuadro clave"><p><b>Regla de oro:</b> ' + T.reglaOro + "</p></div>";
    h += "<h2>Los 7 niveles</h2><div class=\"rejilla\">" + C.niveles.map(function (n) {
      var ms = C.modulos.filter(function (m) { return m.nivel === n.n; });
      return '<a class="tarjeta" href="#/curso#nivel-' + n.n + '"><h3>Nivel ' + n.n + ". " + esc(n.nombre) + "</h3><p>" + esc(n.desc) + '</p><p><span class="etq">' + ms.length + " módulos</span><span class=\"etq\">" + duracion(minNivel(n.n)) + "</span></p></a>";
    }).join("") + "</div>";
    h += "<h2>Herramientas</h2><div class=\"rejilla\">" + [
      ["#/simulaciones", "🕹️ Simulaciones", "Motor de 4 tiempos, caja manual, diferencial, frenos, suspensión, escáner OBD-II y más."],
      ["#/calculadoras", "🧮 Calculadoras", "Cilindrada, potencia, llantas, frenado, rendimiento, VIN, costo total y más, con el paso a paso."],
      ["#/testigos", "🚨 Testigos del tablero", "Qué significa cada luz del tablero y qué hacer."],
      ["#/obd", "🔌 Códigos OBD-II", "60 códigos comunes con causas y urgencia."],
      ["#/fallas", "🔧 Fallas resueltas", "40 síntomas con sus causas probables y cómo probarlas."],
      ["#/listas", "📋 Listas imprimibles", "Revisión semanal, kit de emergencia, carro usado y pickup clásica."],
      ["#/practicas", "🧰 Catálogo de prácticas", "Todas las prácticas del curso con su semáforo de seguridad."],
      ["#/hazlo-tu", "⚖️ Hazlo tú / Taller", "Qué puedes hacer tú y qué conviene dejar al taller."],
      ["#/glosario", "📖 Glosario", "Términos con sus sinónimos regionales."]
    ].map(function (x) { return '<a class="tarjeta" href="' + x[0] + '"><h3>' + x[1] + "</h3><p>" + x[2] + "</p></a>"; }).join("") + "</div>";
    return { t: "Inicio", h: h };
  };

  R.curso = function () {
    var h = migas([["Inicio", "#/"], ["Curso"]]) + "<h1>El curso completo</h1><p class=\"lead\">" + C.modulos.length + " módulos, " + todasLecciones().length + " lecciones y " + duracion(C.modulos.reduce(function (s, m) { return s + minModulo(m); }, 0)) + '. Ruta actual: <b>' + esc(rutaActual().nombre) + '</b> (<a href="#/rutas">cambiar</a>). Las lecciones marcadas con <span class="estrella">★</span> son esenciales.</p>';
    C.niveles.forEach(function (n) {
      var ms = C.modulos.filter(function (m) { return m.nivel === n.n; }); if (!ms.length) return;
      h += '<h2 id="nivel-' + n.n + '">Nivel ' + n.n + ". " + esc(n.nombre) + ' <span class="etq">' + duracion(minNivel(n.n)) + "</span>" + (nivelCertificado(n.n) ? ' <a class="etq" href="#/certificado/n' + n.n + '">🎓 certificado</a>' : "") + "</h2><p>" + esc(n.desc) + '</p><div class="rejilla">';
      ms.forEach(function (m) {
        var hechas = m.lecciones.filter(function (l) { return P.leccionHecha(l.id); }).length, q = P.quiz(m.id);
        h += '<a class="tarjeta" href="#/modulo/' + m.id + '"><h3>M' + m.n + ". " + esc(m.t) + "</h3><p>" + esc(m.obj) + '</p><p><span class="etq">' + m.lecciones.length + ' lecciones</span><span class="etq">' + duracion(minModulo(m)) + "</span>" + (q && q.ok ? '<span class="etq hecho">quiz ✓</span>' : "") + "</p>" + barra(pct(hechas, m.lecciones.length)) + "</a>";
      });
      h += "</div>";
    });
    return { t: "Curso", h: h };
  };

  R.modulo = function (id) {
    var m = modulo(id); if (!m) return null;
    var r = rutaActual(), q = P.quiz(m.id);
    var h = migas([["Inicio", "#/"], ["Curso", "#/curso"], ["M" + m.n]]) + "<h1>M" + m.n + ". " + esc(m.t) + '</h1><p><span class="etq">Nivel ' + m.nivel + '</span><span class="etq">' + duracion(minModulo(m)) + '</span><span class="etq">' + m.lecciones.length + " lecciones</span></p>";
    h += '<div class="recuadro asi"><p><b>Objetivo:</b> ' + inline(m.obj) + "</p></div>";
    h += '<h2>Lecciones</h2><ul class="lista-lec">' + m.lecciones.map(function (l) {
      var fuera = r.soloEsenciales && !l.e;
      return '<li' + (fuera ? ' style="opacity:.55"' : "") + '><a href="#/leccion/' + l.id + '"><span class="num">' + l.id + '</span><span>' + (l.e ? '<span class="estrella" aria-label="esencial">★</span> ' : "") + esc(l.t) + '<br><small style="color:var(--muted)">' + esc(l.d) + '</small></span><span class="min">' + (P.leccionHecha(l.id) ? '<span class="hecho" aria-label="completada">✓</span> ' : "") + l.min + " min</span></a></li>";
    }).join("") + "</ul>";
    if (m.acts && m.acts.length) h += "<h2>Actividades prácticas</h2><ul>" + m.acts.map(function (a) { return "<li>" + inline(a) + "</li>"; }).join("") + "</ul>";
    var herr = (m.sims || []).map(function (s) { return '<a class="chip" href="#/simulacion/' + s + '">🕹️ ' + s + " " + esc(C.sims[s].t) + "</a>"; }).concat((m.calcs || []).map(function (c) { return '<a class="chip" href="#/calculadora/' + c + '">🧮 ' + c + " " + esc(C.calcs[c].t) + "</a>"; }));
    if (herr.length) h += "<h2>Simulaciones y calculadoras</h2><p>" + herr.join(" ") + "</p>";
    h += "<h2>Evaluación</h2><p>" + inline(m.eval) + "</p>";
    if (m.n === 24) h += '<div class="botones"><a class="btn" href="#/examen">Presentar el examen final</a><a class="btn sec" href="#/proyectos">Proyectos finales y rúbricas</a></div>';
    else h += '<div class="botones"><a class="btn" href="#/quiz/' + m.id + '">' + (m.diag ? "Hacer el quiz diagnóstico" : "Presentar el quiz del módulo") + "</a>" + (q ? '<span class="etq">' + (m.diag ? "hecho" : "mejor resultado: " + q.best + " %" + (q.ok ? " ✓" : "")) + "</span>" : "") + "</div>";
    return { t: "M" + m.n + ". " + m.t, h: h };
  };

  R.leccion = function (id) {
    var l = MAPA[id]; if (!l) return null;
    var m = l._m, ls = todasLecciones(), k = ls.indexOf(l), ant = ls[k - 1], sig = ls[k + 1];
    P.visitar(l.id);
    var h = '<div class="con-indice"><nav class="indice" aria-label="Lecciones del módulo"><b>M' + m.n + ". " + esc(m.t) + "</b>" + m.lecciones.map(function (x) { return '<a href="#/leccion/' + x.id + '"' + (x.id === l.id ? ' class="on" aria-current="page"' : "") + ">" + (P.leccionHecha(x.id) ? "✓ " : "") + x.id + " " + esc(x.t) + "</a>"; }).join("") + "</nav><article class=\"leccion\">";
    h += migas([["Curso", "#/curso"], ["M" + m.n + ". " + m.t, "#/modulo/" + m.id], ["Lección " + l.id]]);
    h += "<h1>" + l.id + " " + (l.e ? '<span class="estrella" title="Lección esencial">★</span> ' : "") + esc(l.t) + '</h1><p><span class="etq">' + l.min + " min</span>" + (P.leccionHecha(l.id) ? '<span class="etq hecho">' + T.completada + " ✓</span>" : "") + "</p>";
    h += '<div class="recuadro preg"><h2>' + T.pregInicial + "</h2><p>" + inline(l.preg) + "</p></div>";
    h += '<div class="recuadro"><h2>' + T.objetivos + "</h2><ul>" + l.obj.map(function (o) { return "<li>" + inline(o) + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="txt">' + md(l.txt) + "</div>";
    if (l.asi) h += '<div class="recuadro asi"><h2>🚗 ' + T.asi + "</h2>" + md(l.asi) + "</div>";
    if (l.form) h += '<div class="recuadro"><h2>📐 ' + T.datos + "</h2>" + md(l.form) + "</div>";
    if (l.ej) h += '<div class="recuadro"><h2>✍️ ' + (l.ejT || T.ejemplo) + "</h2>" + md(l.ej) + "</div>";
    if (l.prac) h += practica(l.prac);
    if (l.mitos && l.mitos.length) h += '<div class="recuadro clave"><h2>' + T.mitos + "</h2><ul>" + l.mitos.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul></div>";
    if (l.taller) h += '<div class="recuadro taller"><h2>🔧 ' + T.taller + "</h2>" + md(l.taller) + "</div>";
    h += "<h2>" + T.miniquiz + '</h2><div id="mini"></div>';
    h += '<div class="recuadro resumen"><h2>' + T.resumen + "</h2><ol>" + l.res.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ol></div>";
    h += '<div class="botones"><button type="button" class="btn sec" id="marcar">' + (P.leccionHecha(l.id) ? "Desmarcar la lección" : T.marcar) + "</button></div>";
    h += '<nav class="navlec" aria-label="Lecciones">' + (ant ? '<a class="btn sec" href="#/leccion/' + ant.id + '">← ' + ant.id + " " + esc(ant.t) + "</a>" : "<span></span>") + (sig ? '<a class="btn" href="#/leccion/' + sig.id + '">' + sig.id + " " + esc(sig.t) + " →</a>" : '<a class="btn" href="#/examen">Examen final →</a>') + "</nav>";
    h += "</article></div>";
    return { t: l.id + " " + l.t, h: h, despues: function () {
      var cont = document.getElementById("mini"), buenas = 0, resp = 0;
      l.q.forEach(function (q, i) { window.Quizzes.pintar(cont, q, i + 1, function (ok) {
        resp++; if (ok) buenas++;
        if (resp === l.q.length) {
          var nota = pct(buenas, l.q.length); P.completar(l.id, nota);
          var d = document.createElement("div"); d.className = "resultado " + (nota >= 60 ? "ok" : "no");
          d.innerHTML = "Acertaste <b>" + buenas + " de " + l.q.length + "</b>. " + (nota >= 60 ? "¡Bien! La lección quedó marcada como completada." : "La lección quedó marcada, pero conviene repasarla.") + (sig ? ' <a href="#/leccion/' + sig.id + '">Sigue con la ' + sig.id + "</a>." : "");
          cont.appendChild(d); document.getElementById("marcar").textContent = "Desmarcar la lección";
        }
      }); });
      document.getElementById("marcar").addEventListener("click", function () {
        if (P.leccionHecha(l.id)) { P.desmarcar(l.id); this.textContent = T.marcar; } else { P.completar(l.id); this.textContent = "Desmarcar la lección"; }
      });
    } };
  };
  function practica(p) {
    var h = '<section class="practica ' + p.s + '"><h2>🧰 ' + T.practica + ": " + inline(p.t) + "</h2><p>" + semaforo(p.s) + " " + (p.tiempo ? '<span class="etq">⏱ ' + esc(p.tiempo) + "</span>" : "") + "</p>";
    if (p.s === "r") h += '<p class="recuadro taller">🔴 <b>Esto no se hace en casa.</b> ' + inline(p.porque || "Requiere equipo, capacitación y medidas de seguridad de un taller profesional.") + "</p>";
    if (p.h) h += "<p><b>Herramientas y materiales:</b> " + inline(p.h) + "</p>";
    if (p.seg) h += '<p><b>Preparación de seguridad:</b> ' + inline(p.seg) + "</p>";
    if (p.pasos && p.pasos.length) h += "<ol>" + p.pasos.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ol>";
    if (p.obs) h += "<p><b>Qué observar y cómo saber que quedó bien:</b> " + inline(p.obs) + "</p>";
    if (p.residuos) h += "<p><b>Residuos:</b> " + inline(p.residuos) + "</p>";
    if (p.alt) h += "<p><b>Sin carro propio:</b> " + inline(p.alt) + "</p>";
    var links = [];
    if (p.sim) links.push('<a class="btn peq sec" href="#/simulacion/' + p.sim + '">🕹️ Abrir ' + esc(C.sims[p.sim] ? C.sims[p.sim].t : p.sim) + "</a>");
    if (p.calc) links.push('<a class="btn peq sec" href="#/calculadora/' + p.calc + '">🧮 Abrir ' + esc(C.calcs[p.calc] ? C.calcs[p.calc].t : p.calc) + "</a>");
    if (links.length) h += '<div class="botones">' + links.join("") + "</div>";
    return h + "</section>";
  }

  // ---------- quiz de módulo y examen final ----------
  function semilla(n) { return function () { n = (n * 9301 + 49297) % 233280; return n / 233280; }; }
  function armarQuiz(preguntas, n, gens) {
    var crit = preguntas.filter(function (q) { return q.critica; }), resto = window.Quizzes.barajar(preguntas.filter(function (q) { return !q.critica; }));
    var g = (gens || []).map(function (k) { var r = Math.random; return window.Quizzes.GEN[k] ? window.Quizzes.GEN[k](function (x) { return Math.floor(r() * x); }) : null; }).filter(Boolean);
    var sel = crit.slice(0, n).concat(g.slice(0, Math.max(0, n - crit.length)));
    sel = sel.concat(resto.slice(0, Math.max(0, n - sel.length)));
    return window.Quizzes.barajar(sel);
  }
  function pintarQuiz(cont, preguntas, alTerminar) {
    var resp = 0, buenas = 0, critMal = 0;
    preguntas.forEach(function (q, i) { window.Quizzes.pintar(cont, q, i + 1, function (ok) {
      resp++; if (ok) buenas++; else if (q.critica) critMal++;
      if (resp === preguntas.length) alTerminar(buenas, critMal);
    }); });
  }
  R.quiz = function (id) {
    var m = modulo(id); if (!m) return null;
    if (m.n === 24) { location.hash = "#/examen"; return { t: "", h: "" }; }
    var pool = []; m.lecciones.forEach(function (l) { l.q.forEach(function (q) { var c = Object.assign({}, q); if (!c.lec) c.lec = l.id; pool.push(c); }); });
    (m.extra || []).forEach(function (q) { pool.push(q); });
    var qs = armarQuiz(pool, m.quizN, m.gen);
    var h = migas([["Curso", "#/curso"], ["M" + m.n, "#/modulo/" + m.id], [m.diag ? "Quiz diagnóstico" : "Quiz del módulo"]]) + '<div class="quiz"><h1>' + (m.diag ? "Quiz diagnóstico" : "Quiz de M" + m.n + ". " + esc(m.t)) + '</h1><p class="lead">' + qs.length + " preguntas · unos " + m.quizMin + " min · " + (m.diag ? "sin calificación: solo para saber de dónde partes." : "se aprueba con el 70 %" + (qs.some(function (q) { return q.critica; }) ? " y acertando todas las preguntas críticas de seguridad." : ".")) + ' Cada intento saca preguntas distintas.</p><div id="qz"></div><div id="qres" aria-live="polite"></div></div>';
    return { t: "Quiz M" + m.n, h: h, despues: function () {
      pintarQuiz(document.getElementById("qz"), qs, function (b, cm) {
        var p = pct(b, qs.length), ok = m.diag ? true : p >= 70 && cm === 0;
        P.guardarQuiz(m.id, p, ok);
        var nivelOk = !m.diag && nivelCertificado(m.nivel);
        document.getElementById("qres").innerHTML = '<div class="resultado ' + (ok ? "ok" : "no") + '">' + (m.diag ? "Acertaste " + b + " de " + qs.length + ". No importa el resultado: el curso empieza desde cero y te llevará paso a paso." :
          "Resultado: <b>" + p + " %</b> (" + b + " de " + qs.length + "). " + (ok ? "¡Aprobado!" : cm ? "Fallaste " + cm + " pregunta(s) crítica(s) de seguridad: repásalas y vuelve a intentarlo." : "Necesitas el 70 %. Repasa las lecciones señaladas y vuelve a intentarlo.")) +
          (nivelOk ? ' <a href="#/certificado/n' + m.nivel + '">🎓 Ya puedes ver tu certificado del Nivel ' + m.nivel + "</a>." : "") + '</div><div class="botones"><a class="btn sec" href="#/quiz/' + m.id + '" onclick="location.reload()">Otro intento</a><a class="btn" href="#/modulo/' + m.id + '">Volver al módulo</a></div>';
      });
    } };
  };
  R.examen = function () {
    var pool = []; C.modulos.forEach(function (m) { if (m.n === 0) return; m.lecciones.forEach(function (l) { l.q.forEach(function (q) { var c = Object.assign({}, q); if (!c.lec) c.lec = l.id; c._m = m.n; pool.push(c); }); }); (m.extra || []).forEach(function (q) { pool.push(Object.assign({ _m: m.n }, q)); }); });
    // Dos preguntas por módulo (M1–M23) más cuatro al azar = 50.
    var sel = [];
    for (var n = 1; n <= 23; n++) { var deM = window.Quizzes.barajar(pool.filter(function (q) { return q._m === n && q.t !== "sen"; })); sel = sel.concat(deM.slice(0, 2)); }
    var resto = window.Quizzes.barajar(pool.filter(function (q) { return sel.indexOf(q) < 0 && q.t !== "sen"; }));
    sel = window.Quizzes.barajar(sel.concat(resto.slice(0, 50 - sel.length)));
    var e = P.datos().examen;
    var h = migas([["Curso", "#/curso"], ["M24", "#/modulo/m24"], ["Examen final"]]) + '<div class="quiz"><h1>Examen final</h1><p class="lead">' + sel.length + " preguntas de todo el curso · 60 min · se aprueba con el 75 %." + (e ? " Tu mejor resultado: " + e.best + " %." : "") + '</p><div id="qz"></div><div id="qres" aria-live="polite"></div></div>';
    return { t: "Examen final", h: h, despues: function () {
      pintarQuiz(document.getElementById("qz"), sel, function (b) {
        var p = pct(b, sel.length), ok = p >= 75; P.guardarExamen(p, ok);
        document.getElementById("qres").innerHTML = '<div class="resultado ' + (ok ? "ok" : "no") + '">Resultado: <b>' + p + " %</b> (" + b + " de " + sel.length + "). " + (ok ? '¡Aprobaste el examen final! <a href="#/certificado/final">Ver tu certificado del curso</a>.' : "Necesitas el 75 %. Repasa las lecciones señaladas.") + "</div>";
      });
    } };
  };
  R.certificado = function (cual) {
    var d = P.datos(), nombre = d.nombre || "", titulo, ok;
    if (cual === "final") { ok = !!(d.examen && d.examen.ok); titulo = "el curso completo «Cómo funciona un carro» (25 módulos, 213 lecciones, 139 h 40 min)"; }
    else { var n = +String(cual).replace("n", ""); var niv = C.niveles[n]; if (!niv || n === 0) return null; ok = nivelCertificado(n); titulo = "el Nivel " + n + ": «" + niv.nombre + "» (" + duracion(minNivel(n)) + ")"; }
    var h = migas([["Inicio", "#/"], ["Progreso", "#/progreso"], ["Certificado"]]);
    if (!ok) return { t: "Certificado", h: h + "<h1>Certificado</h1><p>Todavía no cumples los requisitos: " + (cual === "final" ? "aprueba el examen final con al menos 75 %." : "aprueba los quizzes de todos los módulos de este nivel.") + ' <a href="#/progreso">Ver mi progreso</a>.</p>' };
    h += '<div class="noimprimir"><label>Tu nombre para el certificado: <input type="text" id="nom" value="' + esc(nombre) + '"></label> <button class="btn peq" id="impr">Imprimir</button></div>';
    h += '<div class="certificado"><p>Curso en línea</p><h1>Cómo funciona un carro</h1><p>Se reconoce a</p><h2 id="nomcert">' + (esc(nombre) || "(escribe tu nombre arriba)") + "</h2><p>por haber completado " + esc(titulo) + ".</p><p>Fecha: " + P.hoy().split("-").reverse().join("/") + '</p><p style="font-size:.85rem;color:var(--muted)">Certificado de estudio personal, sin validez oficial.</p></div>';
    return { t: "Certificado", h: h, despues: function () {
      var i = document.getElementById("nom"); i.addEventListener("input", function () { P.datos().nombre = i.value; document.getElementById("nomcert").textContent = i.value || "(escribe tu nombre arriba)"; try { localStorage.setItem("carro-progreso-v1", JSON.stringify(P.datos())); } catch (e) {} });
      document.getElementById("impr").addEventListener("click", function () { window.print(); });
    } };
  };

  // ---------- búsqueda ----------
  function construirIndice() {
    var B = window.Buscador; B.vaciar();
    todasLecciones().forEach(function (l) { B.agregar({ tipo: "leccion", titulo: l.id + " " + l.t, desc: l.d, clave: l._m.t, texto: [l.preg, l.txt, l.asi, l.ej, (l.mitos || []).join(" "), l.taller, (l.res || []).join(" ")].join(" "), href: "#/leccion/" + l.id, sub: "Lección · M" + l._m.n + ". " + l._m.t, peso: 1.1 });
      if (l.prac) B.agregar({ tipo: "practica", titulo: l.prac.t, desc: (l.prac.pasos || []).join(" "), clave: "practica " + (l.prac.s === "v" ? "verde" : l.prac.s === "a" ? "amarillo" : "rojo"), texto: l.prac.h || "", href: "#/leccion/" + l.id, sub: "Práctica · lección " + l.id, peso: 0.8 }); });
    C.modulos.forEach(function (m) { B.agregar({ tipo: "modulo", titulo: "M" + m.n + ". " + m.t, desc: m.obj, href: "#/modulo/" + m.id, sub: "Módulo · Nivel " + m.nivel, peso: 1.2 }); });
    Object.keys(C.sims).forEach(function (k) { B.agregar({ tipo: "herramienta", titulo: C.sims[k].t, desc: C.sims[k].d, clave: "simulacion " + k, href: "#/simulacion/" + k, sub: "Simulación " + k }); });
    Object.keys(C.calcs).forEach(function (k) { B.agregar({ tipo: "herramienta", titulo: C.calcs[k].t, desc: C.calcs[k].d, clave: "calculadora " + k, href: "#/calculadora/" + k, sub: "Calculadora " + k }); });
    (window.GLOSARIO || []).forEach(function (g) { B.agregar({ tipo: "glosario", titulo: g.t, desc: g.d, clave: (g.s || []).join(" "), href: "#/glosario/" + slug(g.t), sub: "Glosario", peso: 1.05 }); });
    (window.TESTIGOS || []).forEach(function (t) { B.agregar({ tipo: "testigo", titulo: t.t, desc: t.d, clave: "testigo luz tablero " + t.color, texto: t.que, href: "#/testigos/" + t.id, sub: "Testigo del tablero" }); });
    (window.OBD || []).forEach(function (o) { B.agregar({ tipo: "obd", titulo: o.c + " " + o.t, desc: o.d, clave: "codigo obd " + o.c, texto: (o.causas || []).join(" "), href: "#/obd/" + o.c, sub: "Código OBD-II" }); });
    (window.FALLAS || []).forEach(function (f) { B.agregar({ tipo: "falla", titulo: f.t, desc: f.sintoma, clave: f.sist, texto: (f.causas || []).join(" ") + " " + f.prueba, href: "#/fallas/" + f.id, sub: "Falla resuelta · " + f.sist }); });
    (window.PERSONAJES || []).forEach(function (p) { B.agregar({ tipo: "extra", titulo: p.n, desc: p.d, texto: p.txt, href: "#/personajes/" + p.id, sub: "Personaje" }); });
  }
  var TIPOS = { leccion: "Lecciones", modulo: "Módulos", practica: "Prácticas", herramienta: "Herramientas", glosario: "Glosario", testigo: "Testigos", obd: "Códigos OBD", falla: "Fallas", extra: "Personajes" };
  R.buscar = function (q, tipo) {
    q = decodeURIComponent(q || ""); tipo = tipo || "";
    var h = migas([["Inicio", "#/"], ["Buscar"]]) + '<h1>Buscar</h1><form id="fbus" role="search"><div class="botones"><input type="search" id="qb" value="' + esc(q) + '" aria-label="Qué quieres buscar" placeholder="Por ejemplo: balatas, P0300, sobrecalentamiento" style="flex:1;min-width:0"><button class="btn">Buscar</button></div></form>';
    if (q) {
      var resp = window.Buscador.respuesta(q);
      if (resp) h += '<div class="recuadro clave"><h2>Respuesta rápida: ' + esc(resp.titulo) + "</h2><p>" + inline(resp.texto) + ' <a href="' + resp.href + '">Ver más</a></p></div>';
      var todos = window.Buscador.buscar(q, "", 200), res = tipo ? todos.filter(function (d) { return d.tipo === tipo; }) : todos;
      var cuenta = {}; todos.forEach(function (d) { cuenta[d.tipo] = (cuenta[d.tipo] || 0) + 1; });
      h += '<div class="filtros"><a class="chip' + (tipo ? "" : " on") + '" href="#/buscar/' + encodeURIComponent(q) + '">Todo (' + todos.length + ")</a>" + Object.keys(TIPOS).filter(function (k) { return cuenta[k]; }).map(function (k) { return '<a class="chip' + (tipo === k ? " on" : "") + '" href="#/buscar/' + encodeURIComponent(q) + "/" + k + '">' + TIPOS[k] + " (" + cuenta[k] + ")</a>"; }).join("") + "</div>";
      h += res.length ? '<ul class="lista-lec">' + res.map(function (d) { return '<li><a href="' + d.href + '"><span>' + esc(d.titulo) + '<br><small style="color:var(--muted)">' + esc(d.sub) + (d.desc ? " — " + esc(String(d.desc).slice(0, 140)) : "") + "</small></span></a></li>"; }).join("") + "</ul>" : "<p>" + T.sinResultados + "</p>";
    }
    return { t: "Buscar", h: h, despues: function () {
      var f = document.getElementById("fbus"); f.addEventListener("submit", function (e) { e.preventDefault(); location.hash = "#/buscar/" + encodeURIComponent(document.getElementById("qb").value.trim()); });
      if (!q) document.getElementById("qb").focus();
    } };
  };

  // ---------- herramientas ----------
  R.simulaciones = function () {
    return { t: "Simulaciones", h: migas([["Inicio", "#/"], ["Simulaciones"]]) + "<h1>Simulaciones</h1><p class=\"lead\">" + Object.keys(C.sims).length + " simulaciones interactivas. Funcionan con ratón y en pantallas táctiles.</p><div class=\"rejilla\">" + Object.keys(C.sims).map(function (k) { var s = C.sims[k], m = modulo(s.m); return '<a class="tarjeta" href="#/simulacion/' + k + '"><h3>' + k + ". " + esc(s.t) + "</h3><p>" + esc(s.d) + "</p>" + (m ? '<p><span class="etq">M' + m.n + "</span></p>" : "") + "</a>"; }).join("") + "</div>" };
  };
  R.simulacion = function (k) {
    var s = C.sims[k]; if (!s) return null; var m = modulo(s.m);
    return { t: s.t, h: migas([["Inicio", "#/"], ["Simulaciones", "#/simulaciones"], [k]]) + '<div class="sim"><h1>' + k + ". " + esc(s.t) + '</h1><p class="lead">' + esc(s.d) + "</p>" + (m ? '<p>Se usa en <a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.t) + "</a>.</p>" : "") + '<div id="simbox"></div></div>', despues: function () {
      var box = document.getElementById("simbox"); P.usarSim(k);
      if (window.SIMS[k]) window.SIMS[k](box); else box.innerHTML = "<p>Esta simulación se añade en una fase posterior del curso.</p>";
    } };
  };
  R.calculadoras = function () {
    return { t: "Calculadoras", h: migas([["Inicio", "#/"], ["Calculadoras"]]) + "<h1>Calculadoras</h1><p class=\"lead\">" + Object.keys(C.calcs).length + " calculadoras con el paso a paso. Aceptan coma o punto decimal.</p><div class=\"rejilla\">" + Object.keys(C.calcs).map(function (k) { return '<a class="tarjeta" href="#/calculadora/' + k + '"><h3>' + k + ". " + esc(C.calcs[k].t) + "</h3><p>" + esc(C.calcs[k].d) + "</p></a>"; }).join("") + "</div>" };
  };
  R.calculadora = function (k) {
    var c = C.calcs[k]; if (!c) return null;
    var usos = todasLecciones().filter(function (l) { return l.prac && l.prac.calc === k; });
    return { t: c.t, h: migas([["Inicio", "#/"], ["Calculadoras", "#/calculadoras"], [k]]) + '<div class="calc"><h1>' + k + ". " + esc(c.t) + '</h1><p class="lead">' + esc(c.d) + '</p><div id="calcbox" class="panel"></div>' + (usos.length ? "<p>Se usa en las lecciones: " + usos.map(function (l) { return '<a href="#/leccion/' + l.id + '">' + l.id + "</a>"; }).join(", ") + ".</p>" : "") + "</div>", despues: function () {
      P.usarCalc(k); var box = document.getElementById("calcbox");
      if (window.CALCS[k]) window.CALCS[k](box); else box.innerHTML = "<p>Calculadora no disponible.</p>";
    } };
  };
  R.herramientas = function () {
    return { t: "Herramientas", h: migas([["Inicio", "#/"], ["Herramientas"]]) + "<h1>Herramientas y secciones</h1><div class=\"rejilla\">" + [
      ["#/simulaciones", "🕹️ Simulaciones"], ["#/calculadoras", "🧮 Calculadoras"], ["#/garaje", "🏠 Mi garaje"], ["#/testigos", "🚨 Testigos del tablero"], ["#/obd", "🔌 Códigos OBD-II"], ["#/fallas", "🔧 Fallas resueltas"],
      ["#/listas", "📋 Listas imprimibles"], ["#/practicas", "🧰 Catálogo de prácticas"], ["#/hazlo-tu", "⚖️ Hazlo tú / Taller"], ["#/simulacion/ESC", "🚧 ¿Qué harías?"], ["#/glosario", "📖 Glosario"], ["#/formulas", "📐 Hoja de fórmulas"],
      ["#/personajes", "👤 Personajes"], ["#/linea-de-tiempo", "🕰️ Línea de tiempo"], ["#/rutas", "🧭 Rutas"], ["#/proyectos", "🏁 Proyectos finales"], ["#/ajustes", "⚙️ Ajustes"], ["#/acerca", "ℹ️ Acerca del curso"]
    ].map(function (x) { return '<a class="tarjeta" href="' + x[0] + '"><h3>' + x[1] + "</h3></a>"; }).join("") + "</div>" };
  };

  // ---------- progreso ----------
  function insignias() {
    var d = P.datos(), g = window.Garaje.carros(), ok = {};
    ok.primera = Object.keys(d.lec).some(function (k) { return d.lec[k].c; });
    ok.seguro = P.leccionHecha("0.3") && P.leccionHecha("17.2");
    ok.motor = !!(P.quiz("m3") && P.quiz("m3").ok && P.quiz("m4") && P.quiz("m4").ok);
    for (var n = 1; n <= 6; n++) ok["n" + n] = nivelCertificado(n);
    ok.garaje = g.some(function (c) { return c.servicios && c.servicios.length; });
    ok.calcs = d.calcs.length >= 10; ok.sims = d.sims.length >= 10;
    ok.perfecto = Object.keys(d.quiz).some(function (k) { return d.quiz[k].best === 100 && k !== "m0"; });
    ok.racha = d.dias.length >= 7; ok.final = !!(d.examen && d.examen.ok);
    return ok;
  }
  R.progreso = function () {
    var d = P.datos(), ls = leccionesDeRuta(), hechas = ls.filter(function (l) { return P.leccionHecha(l.id); });
    var minH = hechas.reduce(function (s, l) { return s + l.min; }, 0), ins = insignias();
    var h = migas([["Inicio", "#/"], ["Mi progreso"]]) + "<h1>Mi progreso</h1><p>Ruta: <b>" + esc(rutaActual().nombre) + '</b> (<a href="#/rutas">cambiar</a>). Completaste <b>' + hechas.length + " de " + ls.length + "</b> lecciones (" + pct(hechas.length, ls.length) + " %), unas " + duracion(minH) + " de estudio. Días con estudio: " + d.dias.length + ".</p>" + barra(pct(hechas.length, ls.length));
    h += '<div class="tabla"><table><thead><tr><th>Módulo</th><th>Lecciones</th><th>Quiz</th></tr></thead><tbody>' + C.modulos.map(function (m) {
      var q = P.quiz(m.id), hh = m.lecciones.filter(function (l) { return P.leccionHecha(l.id); }).length;
      return '<tr><td><a href="#/modulo/' + m.id + '">M' + m.n + ". " + esc(m.t) + "</a></td><td>" + hh + "/" + m.lecciones.length + "</td><td>" + (m.n === 24 ? (d.examen ? d.examen.best + " %" + (d.examen.ok ? " ✓" : "") : "—") : q ? (m.diag ? "hecho" : q.best + " %" + (q.ok ? " ✓" : "")) : "—") + "</td></tr>";
    }).join("") + "</tbody></table></div>";
    h += "<h2>Certificados</h2><p>" + [1, 2, 3, 4, 5, 6].map(function (n) { return nivelCertificado(n) ? '<a class="chip on" href="#/certificado/n' + n + '">🎓 Nivel ' + n + "</a>" : '<span class="chip">Nivel ' + n + " (pendiente)</span>"; }).join(" ") + " " + (d.examen && d.examen.ok ? '<a class="chip on" href="#/certificado/final">🏁 Curso completo</a>' : '<span class="chip">Curso completo (pendiente)</span>') + "</p>";
    h += "<h2>Insignias</h2><div>" + C.insignias.map(function (x) { return '<div class="insignia' + (ins[x.id] ? "" : " off") + '" title="' + esc(x.d) + '"><b aria-hidden="true">' + x.e + "</b>" + esc(x.t) + "<small>" + esc(x.d) + "</small></div>"; }).join("") + "</div>";
    h += '<h2>Guardar y recuperar</h2><p>El progreso se guarda solo en este navegador. Puedes exportarlo a un archivo e importarlo en otro equipo.</p><div class="botones"><button class="btn sec" id="exp">Exportar progreso</button><label class="btn sec">Importar progreso<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn sec" id="rei">Reiniciar progreso</button></div><p id="msgp" aria-live="polite"></p>';
    return { t: "Mi progreso", h: h, despues: function () {
      document.getElementById("exp").addEventListener("click", function () { var b = new Blob([P.exportar()], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "progreso-como-funciona-un-carro.json"; document.body.appendChild(a); a.click(); a.remove(); });
      document.getElementById("imp").addEventListener("change", function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { P.importar(r.result); document.getElementById("msgp").textContent = "Progreso importado."; render(); } catch (e) { document.getElementById("msgp").textContent = "No se pudo importar: " + e.message; } }; r.readAsText(f); });
      document.getElementById("rei").addEventListener("click", function () { if (confirm("¿Seguro que quieres borrar todo tu progreso? Esto no se puede deshacer.")) { P.reiniciar(); render(); } });
    } };
  };
  R.rutas = function () {
    var h = migas([["Inicio", "#/"], ["Rutas"]]) + '<h1>Rutas de estudio</h1><p class="lead">Elige cómo quieres recorrer el curso. Puedes cambiar de ruta cuando quieras; tu progreso no se pierde. Todo el contenido queda abierto (modo libre); solo te recomendamos hacer las lecciones 17.1 y 17.2 antes de cualquier práctica 🟡.</p><div class="rejilla dos">' + C.rutas.map(function (r) {
      var ls = r.soloEsenciales ? todasLecciones().filter(function (l) { return l.e; }) : r.modulos ? todasLecciones().filter(function (l) { return r.modulos.indexOf(l._m.id) >= 0; }) : todasLecciones();
      return '<div class="tarjeta"><h3>' + esc(r.nombre) + (P.ruta() === r.id ? " ✓" : "") + "</h3><p>" + esc(r.desc) + '</p><p><span class="etq">' + ls.length + ' lecciones</span><span class="etq">' + duracion(ls.reduce(function (s, l) { return s + l.min; }, 0)) + "</span></p>" + (r.modulos ? "<p>" + r.modulos.map(function (id) { var m = modulo(id); return m ? "M" + m.n : ""; }).join(", ") + "</p>" : "") + '<button class="btn peq" data-r="' + r.id + '"' + (P.ruta() === r.id ? " disabled" : "") + ">Elegir esta ruta</button></div>";
    }).join("") + "</div>";
    return { t: "Rutas", h: h, despues: function () { $app.querySelectorAll("[data-r]").forEach(function (b) { b.addEventListener("click", function () { P.ruta(b.dataset.r); render(); }); }); } };
  };
  R.ajustes = function () {
    var h = migas([["Inicio", "#/"], ["Ajustes"]]) + '<h1>Ajustes</h1><div class="panel"><h2>Tema</h2><div class="botones"><button class="btn sec" data-t="light">☀ Claro</button><button class="btn sec" data-t="dark">☾ Oscuro</button><button class="btn sec" data-t="auto">Automático (según el sistema)</button></div></div>' +
      '<div class="panel"><h2>Moneda de las calculadoras</h2><p>Los precios del curso son de referencia y editables. Escribe el símbolo que usas.</p><input type="text" id="mon" value="' + esc(P.datos().moneda || "$") + '" maxlength="4" aria-label="Símbolo de moneda"></div>' +
      '<div class="panel"><h2>Progreso</h2><p><a href="#/progreso">Exportar, importar o reiniciar el progreso</a>.</p></div>';
    return { t: "Ajustes", h: h, despues: function () {
      $app.querySelectorAll("[data-t]").forEach(function (b) { b.addEventListener("click", function () { ponerTema(b.dataset.t); }); });
      document.getElementById("mon").addEventListener("input", function () { P.datos().moneda = this.value || "$"; try { localStorage.setItem("carro-progreso-v1", JSON.stringify(P.datos())); } catch (e) {} });
    } };
  };
  R.acerca = function () {
    return { t: "Acerca del curso", h: migas([["Inicio", "#/"], ["Acerca"]]) + "<h1>Acerca del curso</h1>" + md("**Cómo funciona un carro** es un curso gratuito, en español, para personas desde 14 años y sin conocimientos previos.\n\n## Cómo está hecho\n- 7 niveles, 25 módulos y 213 lecciones con texto completo (139 h 40 min).\n- Cada lección tiene: pregunta inicial, objetivos, explicación con diagramas, «Así se ve en tu carro», datos y fórmulas cuando aplican, ejemplo resuelto, práctica con semáforo de seguridad, mitos y errores, cuándo ir al taller, mini-quiz de 5 preguntas y resumen.\n- 20 simulaciones, 17 calculadoras, glosario, testigos del tablero, códigos OBD-II, fallas resueltas, listas imprimibles, personajes y línea de tiempo.\n\n## Seguridad\n- 🟢 cualquiera puede hacerlo · 🟡 con precaución y de preferencia con alguien con experiencia · 🔴 solo un taller profesional.\n- " + T.reglaOro + "\n- En una emergencia llama al **911** (gran parte de América) o al **112** (Europa).\n\n## Límites\n- Los intervalos de mantenimiento, presiones, pares de apriete y precios son de referencia: **manda siempre el manual de tu carro** y la normativa de tu país.\n- El curso no sustituye la capacitación de un mecánico ni la revisión de un profesional.\n- Pendiente recomendado: revisión técnica por un mecánico certificado.\n\n## Privacidad\nTu progreso y «Mi garaje» se guardan solo en tu navegador. Nada se envía a internet.") };
  };

  // ---------- Mi garaje ----------
  R.garaje = function (id) {
    var G = window.Garaje, mon = P.datos().moneda || "$";
    var h = migas([["Inicio", "#/"], ["Mi garaje"]]) + '<h1>Mi garaje</h1><p class="lead">Registra tus carros, su kilometraje y cada servicio. El curso calcula los próximos mantenimientos con intervalos de referencia (manda el manual de tu carro). Todo se guarda solo en este navegador.</p>';
    var cs = G.carros();
    if (cs.length) h += '<div class="filtros">' + cs.map(function (c) { return '<a class="chip' + (c.id === id ? " on" : "") + '" href="#/garaje/' + c.id + '">🚗 ' + esc(c.alias || c.marca + " " + c.modelo) + "</a>"; }).join("") + '<a class="chip' + (!id ? " on" : "") + '" href="#/garaje">+ Agregar carro</a></div>';
    var c = id ? G.carro(id) : null;
    if (!c) {
      h += '<form class="panel" id="fcarro"><h2>Agregar un carro</h2><div class="campos">' +
        '<label>Nombre o apodo<input type="text" name="alias" placeholder="El rojo" required></label><label>Marca<input type="text" name="marca"></label><label>Modelo<input type="text" name="modelo"></label><label>Año<input type="number" name="anio" min="1900" max="2100"></label><label>Kilometraje actual (km)<input type="number" name="km" min="0" required></label>' +
        '<label>Combustible<select name="comb"><option>Gasolina</option><option>Diésel</option><option>Híbrido</option><option>Eléctrico</option><option>Gas LP o GNV</option></select></label><label>Transmisión<select name="trans"><option>Manual</option><option>Automática</option><option>CVT</option><option>Doble embrague</option></select></label>' +
        '<label>Uso<select name="uso"><option value="normal">Normal (carretera, viajes largos)</option><option value="severo">Severo (ciudad, tráfico, polvo, viajes cortos, carga)</option></select></label><label>VIN (opcional)<input type="text" name="vin" maxlength="17"></label></div><div class="botones"><button class="btn">Guardar carro</button></div></form>';
      return { t: "Mi garaje", h: h, despues: function () {
        document.getElementById("fcarro").addEventListener("submit", function (e) { e.preventDefault(); var f = new FormData(this), o = {}; f.forEach(function (v, k) { o[k] = v; }); o.km = +o.km || 0; o.anio = +o.anio || ""; var n = G.agregar(o); location.hash = "#/garaje/" + n.id; });
      } };
    }
    var prox = G.proximos(c.km || 0, c.uso === "severo", G.ultimos(c), P.hoy());
    var colores = { "vencido": "var(--no-bg)", "pronto": "var(--warn-bg)", "al-dia": "var(--ok-bg)", "sin-registro": "transparent" };
    var nombres = { "vencido": "Vencido", "pronto": "Pronto", "al-dia": "Al día", "sin-registro": "Sin registro" };
    h += '<div class="panel"><h2>🚗 ' + esc(c.alias) + "</h2><p>" + esc([c.marca, c.modelo, c.anio].filter(Boolean).join(" ")) + " · " + esc(c.comb) + " · " + esc(c.trans) + " · uso " + esc(c.uso) + (c.vin ? ' · VIN <a href="#/calculadora/C16">' + esc(c.vin) + "</a>" : "") + '</p><div class="botones"><label>Kilometraje actual <input type="number" id="kmact" value="' + (c.km || 0) + '" min="0"></label><button class="btn peq" id="gkm">Actualizar</button><button class="btn peq sec" id="borrarc">Borrar este carro</button></div></div>';
    h += '<h2>Próximos mantenimientos</h2><div class="tabla"><table><thead><tr><th>Servicio</th><th>Cada</th><th>Próximo a los</th><th>Faltan</th><th>Estado</th></tr></thead><tbody>' + prox.map(function (p) {
      return '<tr style="background:' + colores[p.estado] + '"><td><a href="#/leccion/' + p.lec + '">' + esc(p.t) + "</a></td><td>" + num(p.intervaloKm, 0) + " km o " + p.intervaloMeses + " meses</td><td>" + num(p.kmProx, 0) + " km</td><td>" + (p.faltaKm > 0 ? num(p.faltaKm, 0) + " km" : "ya") + (p.faltaMeses !== null ? " · " + (p.faltaMeses > 0 ? p.faltaMeses + " meses" : "por tiempo, ya") : "") + "</td><td>" + nombres[p.estado] + "</td></tr>";
    }).join("") + '</tbody></table></div><p style="font-size:.88rem;color:var(--muted)">«Sin registro»: aún no anotas ese servicio; el cálculo supone el siguiente múltiplo del intervalo.</p>';
    h += '<form class="panel" id="fserv"><h2>Anotar un servicio</h2><div class="campos"><label>Fecha<input type="date" name="fecha" value="' + P.hoy() + '" required></label><label>Kilometraje<input type="number" name="km" value="' + (c.km || 0) + '" min="0" required></label><label>Costo (' + esc(mon) + ')<input type="number" name="costo" min="0" step="any"></label><label>Taller o quién lo hizo<input type="text" name="quien"></label></div><fieldset style="border:0;padding:0;margin:.6rem 0"><legend>¿Qué se hizo?</legend><ul class="check">' + window.PLAN_MANT.map(function (p) { return '<li><label><input type="checkbox" name="tipos" value="' + p.id + '"> ' + esc(p.t) + "</label></li>"; }).join("") + '</ul></fieldset><label>Notas<textarea name="nota" rows="2"></textarea></label><div class="botones"><button class="btn">Guardar servicio</button></div></form>';
    var serv = (c.servicios || []).slice().sort(function (a, b) { return b.km - a.km; }), totalCosto = serv.reduce(function (s, x) { return s + (+x.costo || 0); }, 0);
    h += "<h2>Bitácora</h2>" + (serv.length ? '<div class="tabla"><table><thead><tr><th>Fecha</th><th>km</th><th>Servicios</th><th>Costo</th><th></th></tr></thead><tbody>' + serv.map(function (s) {
      return "<tr><td>" + esc(s.fecha) + "</td><td>" + num(s.km, 0) + "</td><td>" + (s.tipos || []).map(function (t) { var p = window.PLAN_MANT.filter(function (x) { return x.id === t; })[0]; return p ? esc(p.t) : t; }).join(", ") + (s.nota ? "<br><small>" + esc(s.nota) + "</small>" : "") + (s.quien ? "<br><small>" + esc(s.quien) + "</small>" : "") + "</td><td>" + (s.costo ? esc(mon) + " " + num(+s.costo, 0) : "") + '</td><td><button class="iconbtn" data-bs="' + s.id + '" aria-label="Borrar servicio">✕</button></td></tr>';
    }).join("") + "</tbody></table></div><p>Gasto total registrado: <b>" + esc(mon) + " " + num(totalCosto, 0) + "</b>.</p>" : "<p>Aún no hay servicios anotados.</p>");
    return { t: "Mi garaje", h: h, despues: function () {
      document.getElementById("gkm").addEventListener("click", function () { G.actualizar(c.id, { km: +document.getElementById("kmact").value || 0 }); render(); });
      document.getElementById("borrarc").addEventListener("click", function () { if (confirm("¿Borrar este carro y toda su bitácora?")) { G.borrar(c.id); location.hash = "#/garaje"; } });
      document.getElementById("fserv").addEventListener("submit", function (e) { e.preventDefault(); var f = new FormData(this); var s = { fecha: f.get("fecha"), km: +f.get("km") || 0, costo: f.get("costo"), quien: f.get("quien"), nota: f.get("nota"), tipos: f.getAll("tipos") }; if (!s.tipos.length) { alert("Marca al menos un servicio."); return; } G.servicio(c.id, s); render(); });
      $app.querySelectorAll("[data-bs]").forEach(function (b) { b.addEventListener("click", function () { G.borrarServicio(c.id, b.dataset.bs); render(); }); });
    } };
  };

  window.App.R = R; window.App.migas = migas; window.App.semaforo = semaforo; window.App.practica = practica; window.App.render = function () { render(); };

  // ---------- enrutador ----------
  function render() {
    var hash = location.hash.replace(/^#\/?/, "").split("#")[0], partes = hash.split("/"), nombre = partes[0] || "";
    var f = R[nombre], r = null;
    try { r = f ? f.apply(null, partes.slice(1)) : null; } catch (e) { console.error(e); r = { t: "Error", h: "<h1>Algo salió mal</h1><p>" + esc(e.message) + '</p><p><a href="#/">Volver al inicio</a></p>' }; }
    if (!r) r = { t: "No encontrado", h: '<h1>Página no encontrada</h1><p>Esa dirección no existe en el curso. <a href="#/">Volver al inicio</a> o <a href="#/buscar">buscar</a>.</p>' };
    $app.innerHTML = r.h; document.title = (r.t ? r.t + " · " : "") + "Cómo funciona un carro";
    if (r.despues) r.despues();
    document.querySelectorAll(".mainnav a,.bottombar a").forEach(function (a) { var dr = a.getAttribute("data-r"); a.classList.toggle("on", dr === nombre || (dr === "curso" && (nombre === "modulo" || nombre === "leccion" || nombre === "quiz"))); });
    cerrarMenu(); window.scrollTo(0, 0); $app.focus({ preventScroll: true });
  }
  // ---------- tema ----------
  function ponerTema(t) {
    try { if (t === "auto") localStorage.removeItem("carro-tema"); else localStorage.setItem("carro-tema", t); } catch (e) {}
    if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t);
    iconoTema();
  }
  function temaActual() { var a = document.documentElement.getAttribute("data-theme"); if (a) return a; return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function iconoTema() { var b = document.getElementById("tema"); if (b) b.textContent = temaActual() === "dark" ? "☀" : "☾"; }
  // ---------- menú y búsqueda en vivo ----------
  function cerrarMenu() { var m = document.getElementById("menu"), b = document.getElementById("menubtn"); if (m) m.hidden = true; if (b) b.setAttribute("aria-expanded", "false"); }
  function iniciar() {
    indexar(); construirIndice();
    document.getElementById("mainnav").innerHTML = [["curso", "Curso"], ["simulaciones", "Simulaciones"], ["calculadoras", "Calculadoras"], ["garaje", "Mi garaje"], ["testigos", "Testigos"], ["herramientas", "Más"], ["progreso", "Progreso"]].map(function (x) { return '<a href="#/' + x[0] + '" data-r="' + x[0] + '">' + x[1] + "</a>"; }).join("");
    document.getElementById("menu").innerHTML = '<div class="grupo">Curso</div><a href="#/curso">Todos los módulos</a><a href="#/rutas">Rutas</a><a href="#/progreso">Mi progreso</a><a href="#/examen">Examen final</a>' +
      C.niveles.map(function (n) { return '<a href="#/curso#nivel-' + n.n + '">Nivel ' + n.n + ". " + esc(n.nombre) + "</a>"; }).join("") +
      '<div class="grupo">Herramientas</div><a href="#/simulaciones">Simulaciones</a><a href="#/calculadoras">Calculadoras</a><a href="#/garaje">Mi garaje</a><a href="#/testigos">Testigos del tablero</a><a href="#/obd">Códigos OBD-II</a><a href="#/fallas">Fallas resueltas</a><a href="#/listas">Listas imprimibles</a><a href="#/practicas">Catálogo de prácticas</a><a href="#/hazlo-tu">Hazlo tú / Taller</a>' +
      '<div class="grupo">Consulta</div><a href="#/glosario">Glosario</a><a href="#/formulas">Hoja de fórmulas</a><a href="#/personajes">Personajes</a><a href="#/linea-de-tiempo">Línea de tiempo</a><a href="#/ajustes">Ajustes</a><a href="#/acerca">Acerca del curso</a>';
    var mb = document.getElementById("menubtn"), menu = document.getElementById("menu");
    mb.addEventListener("click", function () { var abrir = menu.hidden; menu.hidden = !abrir; mb.setAttribute("aria-expanded", String(abrir)); });
    document.getElementById("tema").addEventListener("click", function () { ponerTema(temaActual() === "dark" ? "light" : "dark"); });
    iconoTema();
    if (!P.disponible()) document.getElementById("aviso-almacen").hidden = false;
    var q = document.getElementById("q"), sug = document.getElementById("sugerencias"), sel = -1;
    function cerrarSug() { sug.hidden = true; sel = -1; q.setAttribute("aria-expanded", "false"); }
    q.addEventListener("input", function () {
      var v = q.value.trim(); if (v.length < 2) { cerrarSug(); return; }
      var r = window.Buscador.buscar(v, "", 8), resp = window.Buscador.respuesta(v);
      var items = (resp ? [{ href: resp.href, titulo: "Respuesta rápida: " + resp.titulo, sub: resp.texto.slice(0, 90) }] : []).concat(r);
      sug.innerHTML = items.length ? items.map(function (d, i) { return '<a role="option" id="sug' + i + '" href="' + d.href + '">' + esc(d.titulo) + "<small>" + esc(d.sub) + "</small></a>"; }).join("") + '<a href="#/buscar/' + encodeURIComponent(v) + '"><b>Ver todos los resultados →</b></a>' : '<a href="#/buscar/' + encodeURIComponent(v) + '">' + T.sinResultados + "</a>";
      sug.hidden = false; sel = -1; q.setAttribute("aria-expanded", "true");
    });
    q.addEventListener("keydown", function (e) {
      var as = sug.querySelectorAll("a"); if (sug.hidden || !as.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + as.length) % as.length; as.forEach(function (a, i) { a.classList.toggle("sel", i === sel); }); q.setAttribute("aria-activedescendant", as[sel].id || ""); }
      if (e.key === "Escape") cerrarSug();
      if (e.key === "Enter" && sel >= 0) { e.preventDefault(); location.hash = as[sel].getAttribute("href"); q.value = ""; cerrarSug(); }
    });
    document.getElementById("searchform").addEventListener("submit", function (e) { e.preventDefault(); var v = q.value.trim(); if (v) { location.hash = "#/buscar/" + encodeURIComponent(v); q.value = ""; cerrarSug(); q.blur(); } });
    sug.addEventListener("click", function () { q.value = ""; cerrarSug(); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) cerrarSug(); });
    document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });
    window.addEventListener("hashchange", function () {
      var h = location.hash; var mm = h.match(/^#\/curso#(nivel-\d)$/);
      if (mm) { if (!document.getElementById(mm[1])) render(); var el = document.getElementById(mm[1]); if (el) el.scrollIntoView(); cerrarMenu(); return; }
      render();
    });
    render();
    var mm0 = location.hash.match(/^#\/curso#(nivel-\d)$/); if (mm0) { var el0 = document.getElementById(mm0[1]); if (el0) el0.scrollIntoView(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
