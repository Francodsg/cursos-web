// Secciones de consulta: glosario, testigos, códigos OBD-II, fallas, listas, personajes, línea de tiempo,
// fórmulas, catálogo de prácticas, «Hazlo tú / Taller» y proyectos finales.
(function () {
  var A = window.App, R = A.R, esc = A.esc, inline = A.inline, md = A.md, migas = A.migas, P = window.Progreso, C = window.CURSO;
  function icono(t) {
    var col = { rojo:"var(--rojo)", amarillo:"var(--amarillo)", verde:"var(--verde)", azul:"var(--acero)" }[t.color] || "var(--muted)";
    return '<svg viewBox="0 0 46 46" role="img" aria-label="' + esc(t.t) + '"><rect x="2" y="2" width="42" height="42" rx="10" fill="var(--panel2)" stroke="' + col + '" stroke-width="3"/><text x="23" y="29" text-anchor="middle" font-size="' + (t.ico.length > 3 ? 10 : t.ico.length > 2 ? 12 : 16) + '" font-weight="700" fill="' + col + '" font-family="system-ui,sans-serif">' + esc(t.ico) + "</text></svg>";
  }
  function lecLink(id) { var l = A.leccion(id); return l ? '<a href="#/leccion/' + id + '">' + id + " " + esc(l.t) + "</a>" : ""; }

  R.glosario = function (s) {
    var G = (window.GLOSARIO || []).slice().sort(function (a, b) { return a.t.localeCompare(b.t, "es"); });
    if (s) {
      var g = G.filter(function (x) { return A.slug(x.t) === s; })[0];
      if (g) return { t: g.t, h: migas([["Inicio", "#/"], ["Glosario", "#/glosario"], [g.t]]) + "<h1>" + esc(g.t) + "</h1>" + (g.s && g.s.length ? "<p><b>También se dice:</b> " + g.s.map(esc).join(", ") + "</p>" : "") + '<div class="txt"><p>' + inline(g.d) + "</p></div>" + (g.lec ? "<p>Se explica en la lección " + lecLink(g.lec) + ".</p>" : "") + '<p><a href="#/glosario">← Todo el glosario</a></p>' };
    }
    var letras = {}; G.forEach(function (g) { var l = A.slug(g.t)[0].toUpperCase(); (letras[l] = letras[l] || []).push(g); });
    var h = migas([["Inicio", "#/"], ["Glosario"]]) + "<h1>Glosario</h1><p class=\"lead\">" + G.length + ' términos con sus sinónimos regionales. Filtra escribiendo:</p><input type="search" id="fg" aria-label="Filtrar el glosario" placeholder="Escribe un término" style="width:100%"><div class="filtros">' + Object.keys(letras).sort().map(function (l) { return '<a class="chip" href="#/glosario" data-l="' + l + '">' + l + "</a>"; }).join("") + "</div>";
    h += Object.keys(letras).sort().map(function (l) { return '<h2 id="letra-' + l + '">' + l + "</h2><dl>" + letras[l].map(function (g) { return '<div class="gl" data-n="' + esc(window.Buscador.norm(g.t + " " + (g.s || []).join(" "))) + '"><dt><b><a href="#/glosario/' + A.slug(g.t) + '">' + esc(g.t) + "</a></b>" + (g.s && g.s.length ? ' <small style="color:var(--muted)">(' + g.s.map(esc).join(", ") + ")</small>" : "") + "</dt><dd>" + inline(g.d) + "</dd></div>"; }).join("") + "</dl>"; }).join("");
    return { t: "Glosario", h: h, despues: function () {
      var f = document.getElementById("fg"); f.addEventListener("input", function () { var v = window.Buscador.norm(f.value); document.querySelectorAll(".gl").forEach(function (d) { d.hidden = v && d.dataset.n.indexOf(v) < 0; }); });
      document.querySelectorAll("[data-l]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); var el = document.getElementById("letra-" + a.dataset.l); if (el) el.scrollIntoView(); }); });
    } };
  };

  R.testigos = function (id) {
    var TS = window.TESTIGOS || [], nom = { rojo:"Rojo: detente en cuanto sea seguro", amarillo:"Amarillo: revisa pronto", verde:"Verde: informativo", azul:"Azul: informativo" };
    if (id) { var t = TS.filter(function (x) { return x.id === id; })[0]; if (!t) return null;
      return { t: t.t, h: migas([["Inicio", "#/"], ["Testigos", "#/testigos"], [t.t]]) + '<div class="testigo">' + icono(t) + "<div><h1>" + esc(t.t) + '</h1><p><span class="etq">' + esc(nom[t.color]) + "</span></p></div></div><p>" + inline(t.d) + '</p><div class="recuadro taller"><h2>Qué hacer</h2><p>' + inline(t.que) + "</p></div>" + (t.lec ? "<p>Lección relacionada: " + lecLink(t.lec) + ".</p>" : "") + '<p><a href="#/testigos">← Todos los testigos</a></p>' };
    }
    var h = migas([["Inicio", "#/"], ["Testigos del tablero"]]) + '<h1>Testigos del tablero</h1><p class="lead">' + TS.length + " testigos comunes. El dibujo exacto cambia según la marca: confirma siempre en el manual de tu carro. Regla general por color:</p><ul><li><b style=\"color:var(--rojo)\">Rojo</b>: peligro, detente en cuanto sea seguro.</li><li><b style=\"color:var(--amarillo)\">Amarillo o ámbar</b>: falla o aviso, revisa pronto.</li><li><b style=\"color:var(--verde)\">Verde</b> o <b style=\"color:var(--acero)\">azul</b>: un sistema está encendido.</li></ul>";
    ["rojo", "amarillo", "verde", "azul"].forEach(function (c) {
      var g = TS.filter(function (t) { return t.color === c; }); if (!g.length) return;
      h += "<h2>" + esc(nom[c]) + '</h2><div class="rejilla">' + g.map(function (t) { return '<a class="tarjeta testigo" href="#/testigos/' + t.id + '">' + icono(t) + "<div><h3>" + esc(t.t) + "</h3><p>" + esc(t.d.slice(0, 110)) + (t.d.length > 110 ? "…" : "") + "</p></div></a>"; }).join("") + "</div>";
    });
    return { t: "Testigos del tablero", h: h };
  };

  R.obd = function (cod) {
    var O = window.OBD || [];
    if (cod) { var o = O.filter(function (x) { return x.c === cod; })[0]; if (!o) return null;
      return { t: o.c, h: migas([["Inicio", "#/"], ["Códigos OBD-II", "#/obd"], [o.c]]) + "<h1>" + esc(o.c) + ": " + esc(o.t) + '</h1><p><span class="etq">Sistema: ' + esc(o.s) + '</span><span class="etq">Urgencia: ' + esc(o.u) + "</span></p><p>" + inline(o.d) + "</p><h2>Causas probables (de la más a la menos común)</h2><ol>" + o.causas.map(function (c) { return "<li>" + inline(c) + "</li>"; }).join("") + "</ol>" + (o.prueba ? '<div class="recuadro"><h2>Cómo empezar a revisar</h2><p>' + inline(o.prueba) + "</p></div>" : "") + '<p>Recuerda: borrar el código no repara nada. Lecciones: ' + lecLink("6.6") + " y " + lecLink("6.7") + '.</p><p><a href="#/obd">← Todos los códigos</a></p>' };
    }
    var h = migas([["Inicio", "#/"], ["Códigos OBD-II"]]) + '<h1>Códigos OBD-II</h1><p class="lead">' + O.length + ' códigos comunes. La letra indica el sistema: <b>P</b> tren motriz, <b>B</b> carrocería, <b>C</b> chasis y <b>U</b> red de comunicación. Explicación completa en la lección ' + lecLink("6.7") + '.</p><input type="search" id="fo" aria-label="Filtrar códigos" placeholder="Escribe un código o una palabra" style="width:100%"><div class="tabla"><table><thead><tr><th>Código</th><th>Significado</th><th>Urgencia</th></tr></thead><tbody>' +
      O.map(function (o) { return '<tr data-n="' + esc(window.Buscador.norm(o.c + " " + o.t + " " + o.s)) + '"><td><a href="#/obd/' + o.c + '"><b>' + o.c + "</b></a></td><td>" + esc(o.t) + "</td><td>" + esc(o.u) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    return { t: "Códigos OBD-II", h: h, despues: function () { var f = document.getElementById("fo"); f.addEventListener("input", function () { var v = window.Buscador.norm(f.value); document.querySelectorAll("tr[data-n]").forEach(function (r) { r.hidden = v && r.dataset.n.indexOf(v) < 0; }); }); } };
  };

  R.fallas = function (id) {
    var F = window.FALLAS || [];
    if (id) { var f = F.filter(function (x) { return x.id === id; })[0]; if (!f) return null;
      return { t: f.t, h: migas([["Inicio", "#/"], ["Fallas resueltas", "#/fallas"], [f.t]]) + "<h1>" + esc(f.t) + '</h1><p><span class="etq">' + esc(f.sist) + '</span><span class="etq">Urgencia: ' + esc(f.urg) + "</span></p><p><b>Síntoma:</b> " + inline(f.sintoma) + "</p><h2>Causas probables (de la más a la menos común)</h2><ol>" + f.causas.map(function (c) { return "<li>" + inline(c) + "</li>"; }).join("") + '</ol><div class="recuadro"><h2>Cómo probarlo</h2><p>' + inline(f.prueba) + '</p></div><div class="recuadro taller"><h2>Costo de referencia</h2><p>' + inline(f.costo) + " Los precios cambian mucho por país y modelo: pide siempre un presupuesto por escrito.</p></div>" + (f.lec ? "<p>Lección relacionada: " + lecLink(f.lec) + ".</p>" : "") + '<p><a href="#/fallas">← Todas las fallas</a></p>' };
    }
    var sis = {}; F.forEach(function (f) { (sis[f.sist] = sis[f.sist] || []).push(f); });
    var h = migas([["Inicio", "#/"], ["Fallas resueltas"]]) + '<h1>Fallas resueltas</h1><p class="lead">' + F.length + ' fichas por síntoma: causas probables, cómo probarlas, urgencia y costo. Para un diagnóstico guiado usa la simulación <a href="#/simulacion/S19">S19</a>.</p>';
    Object.keys(sis).forEach(function (s) { h += "<h2>" + esc(s) + '</h2><div class="rejilla">' + sis[s].map(function (f) { return '<a class="tarjeta" href="#/fallas/' + f.id + '"><h3>' + esc(f.t) + "</h3><p>" + esc(f.sintoma.slice(0, 120)) + '</p><p><span class="etq">Urgencia: ' + esc(f.urg) + "</span></p></a>"; }).join("") + "</div>"; });
    return { t: "Fallas resueltas", h: h };
  };

  R.listas = function (id) {
    var L = window.LISTAS || [];
    if (id) { var l = L.filter(function (x) { return x.id === id; })[0]; if (!l) return null;
      var marc = P.lista(l.id), total = 0;
      var h = migas([["Inicio", "#/"], ["Listas", "#/listas"], [l.t]]) + "<h1>" + esc(l.t) + '</h1><p class="lead">' + inline(l.desc) + '</p><div class="botones noimprimir"><button class="btn peq" id="impl">Imprimir</button><button class="btn peq sec" id="limpl">Desmarcar todo</button></div><p id="cuenta" aria-live="polite"></p>';
      l.grupos.forEach(function (g, gi) { h += "<h2>" + esc(g.t) + '</h2><ul class="check">' + g.items.map(function (it, ii) { total++; var k = gi + "-" + ii; return '<li><label><input type="checkbox" data-k="' + k + '"' + (marc[k] ? " checked" : "") + "> <span>" + inline(it) + "</span></label></li>"; }).join("") + "</ul>"; });
      if (l.lec) h += "<p>Lección relacionada: " + lecLink(l.lec) + ".</p>";
      return { t: l.t, h: h, despues: function () {
        function contar() { var n = document.querySelectorAll("[data-k]:checked").length; document.getElementById("cuenta").textContent = "Marcados: " + n + " de " + total + "."; }
        document.querySelectorAll("[data-k]").forEach(function (c) { c.addEventListener("change", function () { var m = P.lista(l.id); if (c.checked) m[c.dataset.k] = 1; else delete m[c.dataset.k]; P.lista(l.id, m); contar(); }); });
        document.getElementById("impl").addEventListener("click", function () { window.print(); });
        document.getElementById("limpl").addEventListener("click", function () { P.lista(l.id, {}); document.querySelectorAll("[data-k]").forEach(function (c) { c.checked = false; }); contar(); });
        contar();
      } };
    }
    return { t: "Listas imprimibles", h: migas([["Inicio", "#/"], ["Listas imprimibles"]]) + '<h1>Listas imprimibles</h1><p class="lead">Marca los puntos en pantalla (se guardan en tu navegador) o imprímelas.</p><div class="rejilla dos">' + L.map(function (l) { var n = l.grupos.reduce(function (s, g) { return s + g.items.length; }, 0); return '<a class="tarjeta" href="#/listas/' + l.id + '"><h3>📋 ' + esc(l.t) + "</h3><p>" + esc(l.desc) + '</p><p><span class="etq">' + n + " puntos</span></p></a>"; }).join("") + "</div>" };
  };

  R.personajes = function (id) {
    var PS = window.PERSONAJES || [];
    if (id) { var p = PS.filter(function (x) { return x.id === id; })[0]; if (!p) return null;
      return { t: p.n, h: migas([["Inicio", "#/"], ["Personajes", "#/personajes"], [p.n]]) + "<h1>" + esc(p.n) + '</h1><p><span class="etq">' + esc(p.f) + "</span></p><p class=\"lead\">" + inline(p.d) + '</p><div class="txt">' + md(p.txt) + "</div>" + (p.lec ? "<p>Aparece en la lección " + lecLink(p.lec) + ".</p>" : "") + '<p><a href="#/personajes">← Todos los personajes</a></p>' };
    }
    return { t: "Personajes", h: migas([["Inicio", "#/"], ["Personajes"]]) + '<h1>Personajes</h1><p class="lead">Las personas detrás de los inventos que usas cada vez que manejas.</p><div class="rejilla">' + PS.map(function (p) { return '<a class="tarjeta" href="#/personajes/' + p.id + '"><h3>' + esc(p.n) + '</h3><p><span class="etq">' + esc(p.f) + "</span></p><p>" + esc(p.d) + "</p></a>"; }).join("") + "</div>" };
  };
  R["linea-de-tiempo"] = function () {
    return { t: "Línea de tiempo", h: migas([["Inicio", "#/"], ["Línea de tiempo"]]) + '<h1>Línea de tiempo del automóvil</h1><div class="timeline">' + (window.LINEA || []).map(function (x) { return "<div><b>" + esc(x.a) + "</b> — " + inline(x.t) + "</div>"; }).join("") + "</div>" };
  };
  R.formulas = function () {
    var F = window.FORMULAS || [];
    return { t: "Hoja de fórmulas", h: migas([["Inicio", "#/"], ["Hoja de fórmulas"]]) + '<h1>Hoja de fórmulas</h1><p class="lead">Todas las fórmulas del curso en un solo lugar. Imprímela y tenla en tu caja de herramientas.</p><div class="botones noimprimir"><button class="btn peq" onclick="window.print()">Imprimir</button></div><div class="tabla"><table><thead><tr><th>Qué calcula</th><th>Fórmula</th><th>Notas</th><th>Herramienta</th></tr></thead><tbody>' + F.map(function (f) { return "<tr><td><b>" + esc(f.t) + '</b></td><td class="mono">' + esc(f.f) + "</td><td>" + inline(f.d) + "</td><td>" + (f.calc ? '<a href="#/calculadora/' + f.calc + '">' + f.calc + "</a> " : "") + (f.lec ? '<a href="#/leccion/' + f.lec + '">' + f.lec + "</a>" : "") + "</td></tr>"; }).join("") + "</tbody></table></div>" };
  };
  R.practicas = function (filtro) {
    var ls = A.todas().filter(function (l) { return l.prac; }); filtro = filtro || "";
    var cuenta = { v:0, a:0, r:0 }; ls.forEach(function (l) { cuenta[l.prac.s]++; });
    var vis = filtro ? ls.filter(function (l) { return l.prac.s === filtro; }) : ls;
    var h = migas([["Inicio", "#/"], ["Catálogo de prácticas"]]) + '<h1>Catálogo de prácticas</h1><p class="lead">' + ls.length + ' prácticas del curso con su semáforo de seguridad. Antes de cualquier práctica 🟡 haz las lecciones <a href="#/leccion/17.1">17.1</a> y <a href="#/leccion/17.2">17.2</a>.</p><div class="recuadro clave"><p>' + T.reglaOro + '</p></div><div class="filtros"><a class="chip' + (filtro ? "" : " on") + '" href="#/practicas">Todas (' + ls.length + ')</a><a class="chip' + (filtro === "v" ? " on" : "") + '" href="#/practicas/v">' + T.semV + " (" + cuenta.v + ')</a><a class="chip' + (filtro === "a" ? " on" : "") + '" href="#/practicas/a">' + T.semA + " (" + cuenta.a + ')</a><a class="chip' + (filtro === "r" ? " on" : "") + '" href="#/practicas/r">' + T.semR + " (" + cuenta.r + ")</a></div>";
    h += '<div class="tabla"><table><thead><tr><th>Práctica</th><th>Semáforo</th><th>Lección</th></tr></thead><tbody>' + vis.map(function (l) { return "<tr><td>" + inline(l.prac.t) + "</td><td>" + A.semaforo(l.prac.s) + '</td><td><a href="#/leccion/' + l.id + '">' + l.id + "</a></td></tr>"; }).join("") + "</tbody></table></div>";
    return { t: "Catálogo de prácticas", h: h };
  };
  R["hazlo-tu"] = function () {
    var H = window.HAZLO || [];
    return { t: "Hazlo tú / Taller", h: migas([["Inicio", "#/"], ["Hazlo tú / Taller"]]) + '<h1>Hazlo tú / Taller</h1><p class="lead">Qué tareas puedes hacer tú, cuáles con precaución y cuáles conviene dejar a un taller profesional, y por qué.</p><div class="tabla"><table><thead><tr><th>Tarea</th><th>Semáforo</th><th>Por qué</th><th>Lección</th></tr></thead><tbody>' + H.map(function (x) { return "<tr><td><b>" + esc(x.t) + "</b></td><td>" + A.semaforo(x.s) + "</td><td>" + inline(x.p) + '</td><td><a href="#/leccion/' + x.lec + '">' + x.lec + "</a></td></tr>"; }).join("") + "</tbody></table></div>" };
  };
  R.proyectos = function (id) {
    var PR = window.PROYECTOS || [];
    if (id) { var p = PR.filter(function (x) { return x.id === id; })[0]; if (!p) return null;
      var g = P.proyecto(p.id) || { notas: "", r: {} };
      var h = migas([["Inicio", "#/"], ["Proyectos", "#/proyectos"], [p.t]]) + "<h1>" + esc(p.t) + '</h1><div class="txt">' + md(p.txt) + '</div><h2>Tu entrega</h2><textarea id="pnotas" rows="10" aria-label="Escribe aquí tu proyecto">' + esc(g.notas) + '</textarea><p style="font-size:.88rem;color:var(--muted)">Se guarda solo en tu navegador mientras escribes.</p><h2>Rúbrica (autoevaluación)</h2><div class="tabla"><table><thead><tr><th>Criterio</th><th>Básico (1)</th><th>Bueno (2)</th><th>Excelente (3)</th><th>Tu nivel</th></tr></thead><tbody>' +
        p.rubrica.map(function (c, i) { return "<tr><td><b>" + esc(c[0]) + "</b></td><td>" + esc(c[1]) + "</td><td>" + esc(c[2]) + "</td><td>" + esc(c[3]) + '</td><td><select data-c="' + i + '" aria-label="Tu nivel en ' + esc(c[0]) + '"><option value="">—</option><option value="1"' + (g.r[i] == 1 ? " selected" : "") + '>1</option><option value="2"' + (g.r[i] == 2 ? " selected" : "") + '>2</option><option value="3"' + (g.r[i] == 3 ? " selected" : "") + ">3</option></select></td></tr>"; }).join("") + '</tbody></table></div><p id="ptot" aria-live="polite"></p><div class="botones noimprimir"><button class="btn peq" onclick="window.print()">Imprimir el proyecto</button></div>';
      return { t: p.t, h: h, despues: function () {
        function guardar() { var r = {}; document.querySelectorAll("[data-c]").forEach(function (s) { if (s.value) r[s.dataset.c] = +s.value; }); var o = { notas: document.getElementById("pnotas").value, r: r }; P.proyecto(p.id, o);
          var pts = Object.keys(r).reduce(function (s, k) { return s + r[k]; }, 0), max = p.rubrica.length * 3; document.getElementById("ptot").textContent = "Puntos: " + pts + " de " + max + (Object.keys(r).length === p.rubrica.length ? (pts >= max * 0.7 ? ". ¡Proyecto aprobado!" : ". Mejora los criterios con 1 punto para llegar al 70 %.") : "."); }
        document.getElementById("pnotas").addEventListener("input", guardar); document.querySelectorAll("[data-c]").forEach(function (s) { s.addEventListener("change", guardar); }); guardar();
      } };
    }
    return { t: "Proyectos finales", h: migas([["Inicio", "#/"], ["Proyectos finales"]]) + '<h1>Proyectos finales</h1><p class="lead">Elige al menos uno. Cada proyecto tiene instrucciones, un espacio para tu entrega y una rúbrica para autoevaluarte (se aprueba con el 70 % de los puntos).</p><div class="rejilla">' + PR.map(function (p) { return '<a class="tarjeta" href="#/proyectos/' + p.id + '"><h3>' + esc(p.t) + "</h3><p>" + esc(p.d) + "</p></a>"; }).join("") + "</div>" };
  };
})();
