// Herramientas personales: H0 (punto de partida), H1 (diario de sueño), H2 (constructor de plato),
// H3 (rutina de 4 semanas), H4 (registro de estrés y ánimo) y H5 (plan de 30 días).
// Todo se guarda solo en el navegador mediante PROGRESO.herr(). Nada de esto es un diagnóstico.
(function () {
  "use strict";
  var H = window.HERR = {};
  function P() { return window.PROGRESO; }
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function minDe(t) { var m = String(t || "").match(/^(\d{1,2}):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : NaN; }

  // ---------- H0 · Mi punto de partida ----------
  var AREAS = [["sueno", "Sueño: duermo lo suficiente y despierto descansado"], ["energia", "Energía: tengo energía durante el día"], ["comida", "Alimentación: como variado y con regularidad"], ["agua", "Hidratación: tomo agua a lo largo del día"], ["movimiento", "Movimiento: me muevo o hago ejercicio casi todos los días"], ["estres", "Estrés: manejo bien las preocupaciones"], ["pantallas", "Pantallas: las uso sin que me quiten sueño ni descanso"]];
  H.H0 = function (el) {
    var d = P().datos(), cual = d.puntoPartida ? "puntoFinal" : "puntoPartida";
    function form(clave, tit) { var v = d[clave] || {}; return "<h4>" + tit + "</h4>" + AREAS.map(function (a) { return '<div class="campo"><label for="h0-' + clave + a[0] + '">' + a[1] + ' <span class="unidad">(1 = nada, 5 = totalmente)</span></label><input type="range" min="1" max="5" id="h0-' + clave + a[0] + '" data-c="' + clave + '" data-a="' + a[0] + '" value="' + (v[a[0]] || 3) + '"></div>'; }).join(""); }
    el.innerHTML = form("puntoPartida", "Al empezar el curso") + (d.puntoPartida ? form("puntoFinal", "Al terminar (o ahora)") : "") + '<div class="botones"><button type="button" class="btn h0g">Guardar</button></div><div class="sim-lectura h0r" aria-live="polite"></div>';
    function resumen() {
      d = P().datos(); var a = d.puntoPartida, b = d.puntoFinal; if (!a) return "Aún no guardas tu punto de partida.";
      return AREAS.map(function (x) { return x[1].split(":")[0] + ": " + a[x[0]] + (b ? " → " + b[x[0]] + (b[x[0]] > a[x[0]] ? " ▲" : b[x[0]] < a[x[0]] ? " ▼" : "") : ""); }).join("\n") + "\n\nElige las 2 o 3 áreas más bajas como prioridad para tu plan de 30 días (lección 11.7).";
    }
    el.querySelector(".h0g").onclick = function () {
      ["puntoPartida", "puntoFinal"].forEach(function (c) { var ins = el.querySelectorAll('input[data-c="' + c + '"]'); if (!ins.length) return; var o = { fecha: new Date().toISOString() }; ins.forEach(function (i) { o[i.getAttribute("data-a")] = +i.value; }); P().set(c, o); });
      el.querySelector(".h0r").textContent = "Guardado.\n" + resumen();
    };
    el.querySelector(".h0r").textContent = resumen();
    void cual;
  };

  // ---------- H1 · Diario de sueño ----------
  H.H1 = function (el) {
    var dat = P().herr("H1") || { dias: [] }; while (dat.dias.length < 7) dat.dias.push({});
    var filas = dat.dias.map(function (x, i) {
      return '<div class="fila-aparato" data-i="' + i + '"><b style="grid-column:1/-1">Noche ' + (i + 1) + '</b><div><label>Me acosté</label><input type="time" data-k="acostar" value="' + esc(x.acostar) + '"></div><div><label>Me levanté</label><input type="time" data-k="levantar" value="' + esc(x.levantar) + '"></div><div><label>Calidad (1–5)</label><input type="number" min="1" max="5" data-k="calidad" value="' + esc(x.calidad) + '"></div><div><label>Cafeína tarde</label><select data-k="cafe"><option value="">No</option><option value="1"' + (x.cafe ? " selected" : "") + '>Sí</option></select></div><div><label>Pantalla en la cama</label><select data-k="pantalla"><option value="">No</option><option value="1"' + (x.pantalla ? " selected" : "") + '>Sí</option></select></div><div><label>Notas</label><input type="text" data-k="nota" value="' + esc(x.nota) + '"></div></div>';
    }).join("");
    el.innerHTML = '<p class="sim-nota">Llénalo cada mañana durante 7 días. Al final mira si hay patrones (lección 4.8).</p>' + filas + '<svg class="grafica h1g" viewBox="0 0 620 170" role="img" aria-label="Horas dormidas por noche"></svg><div class="sim-lectura h1r" aria-live="polite"></div><div class="botones"><button type="button" class="btn sec h1b">Borrar el diario</button></div>';
    function horas(x) { var a = minDe(x.acostar), b = minDe(x.levantar); if (isNaN(a) || isNaN(b)) return null; var h = (b - a + 1440) % 1440 / 60; return h; }
    function analizar() {
      var hs = dat.dias.map(horas), validas = hs.filter(function (h) { return h !== null; });
      var s = '<line x1="40" x2="610" y1="' + (150 - 8 * 15) + '" y2="' + (150 - 8 * 15) + '" stroke="var(--accent)" stroke-dasharray="4 4"/><text x="4" y="' + (150 - 8 * 15 + 4) + '" font-size="11" fill="currentColor">8 h</text>';
      hs.forEach(function (h, i) { if (h === null) return; s += '<rect x="' + (50 + i * 80) + '" y="' + (150 - h * 15) + '" width="50" height="' + (h * 15) + '" fill="var(--sueno)" opacity=".8"/><text x="' + (55 + i * 80) + '" y="166" font-size="11" fill="currentColor">N' + (i + 1) + ": " + h.toFixed(1).replace(".", ",") + "</text>"; });
      el.querySelector(".h1g").innerHTML = s;
      if (!validas.length) { el.querySelector(".h1r").textContent = "Cuando escribas tus horas aparecerá aquí el análisis."; return; }
      var prom = validas.reduce(function (a, b) { return a + b; }, 0) / validas.length, ac = dat.dias.map(function (x) { return minDe(x.acostar); }).filter(function (x) { return !isNaN(x); }).map(function (x) { return x < 720 ? x + 1440 : x; });
      var dif = ac.length ? (Math.max.apply(null, ac) - Math.min.apply(null, ac)) / 60 : 0;
      var cafe = dat.dias.filter(function (x) { return x.cafe && x.calidad; }), sin = dat.dias.filter(function (x) { return !x.cafe && x.calidad; });
      var media = function (l) { return l.length ? l.reduce(function (a, x) { return a + +x.calidad; }, 0) / l.length : null; };
      var t = "Noches registradas: " + validas.length + " · promedio: " + prom.toFixed(1).replace(".", ",") + " h\nDiferencia entre tu hora de acostarte más temprana y más tardía: " + dif.toFixed(1).replace(".", ",") + " h" + (dif > 1.5 ? " (horario irregular: el reloj biológico se desajusta)" : "");
      if (media(cafe) !== null && media(sin) !== null) t += "\nCalidad con cafeína en la tarde: " + media(cafe).toFixed(1).replace(".", ",") + " · sin ella: " + media(sin).toFixed(1).replace(".", ",");
      t += "\nSi duermes mal casi todas las noches durante más de 3 semanas, o roncas fuerte y te sientes agotado de día, consulta a un profesional.";
      el.querySelector(".h1r").textContent = t;
    }
    el.addEventListener("input", function (e) { var f = e.target.closest(".fila-aparato"); if (!f) return; var k = e.target.getAttribute("data-k"); dat.dias[+f.getAttribute("data-i")][k] = e.target.value; P().herr("H1", dat); analizar(); });
    el.querySelector(".h1b").onclick = function () { if (confirm("¿Borrar todo el diario de sueño?")) { P().herr("H1", { dias: [] }); H.H1(el); } };
    analizar();
  };

  // ---------- H2 · Constructor de plato ----------
  var GRUPOS = { verdura: ["Ensalada", "Brócoli", "Calabacita", "Zanahoria", "Nopales", "Espinaca", "Jitomate o tomate"], fruta: ["Manzana", "Plátano", "Naranja", "Papaya", "Fresas"], cereal: ["Arroz", "Tortilla de maíz", "Pan integral", "Pasta", "Avena", "Papa"], proteina: ["Frijoles o lentejas", "Huevo", "Pollo", "Pescado", "Queso", "Carne de res", "Tofu"], grasa: ["Aguacate", "Aceite de oliva", "Nueces o cacahuates"], bebida: ["Agua", "Agua de fruta sin azúcar", "Refresco", "Jugo de caja", "Leche"] };
  var NOMG = { verdura: "Verduras", fruta: "Frutas", cereal: "Cereales y tubérculos", proteina: "Proteínas", grasa: "Grasas saludables", bebida: "Bebida" };
  H.H2 = function (el) {
    var sel = P().herr("H2") || {};
    el.innerHTML = Object.keys(GRUPOS).map(function (g) { return "<h4>" + NOMG[g] + '</h4><div class="chip-grupo">' + GRUPOS[g].map(function (x) { var k = g + ":" + x; return '<button type="button" class="chip' + (sel[k] ? " on" : "") + '" data-k="' + esc(k) + '">' + esc(x) + "</button>"; }).join("") + "</div>"; }).join("") + '<svg class="grafica h2g" viewBox="0 0 220 220" role="img" aria-label="Tu plato" style="max-width:240px"></svg><div class="sim-lectura h2r" aria-live="polite"></div>';
    function analizar() {
      var n = {}; Object.keys(GRUPOS).forEach(function (g) { n[g] = 0; }); Object.keys(sel).forEach(function (k) { if (sel[k]) n[k.split(":")[0]]++; });
      var vf = n.verdura + n.fruta, total = vf + n.cereal + n.proteina || 1;
      var a1 = vf / total * 360, a2 = n.cereal / total * 360;
      function arco(ini, fin, col) { if (fin - ini <= 0) return ""; if (fin - ini >= 359.9) return '<circle cx="110" cy="110" r="90" fill="' + col + '"/>'; var r = Math.PI / 180, x1 = 110 + 90 * Math.sin(ini * r), y1 = 110 - 90 * Math.cos(ini * r), x2 = 110 + 90 * Math.sin(fin * r), y2 = 110 - 90 * Math.cos(fin * r); return '<path d="M110 110 L' + x1 + " " + y1 + " A90 90 0 " + (fin - ini > 180 ? 1 : 0) + " 1 " + x2 + " " + y2 + 'Z" fill="' + col + '"/>'; }
      el.querySelector(".h2g").innerHTML = '<circle cx="110" cy="110" r="100" fill="none" stroke="currentColor" stroke-width="3"/>' + (vf + n.cereal + n.proteina ? arco(0, a1, "#16a34a") + arco(a1, a1 + a2, "#ca8a04") + arco(a1 + a2, 360, "#b91c1c") : '<text x="60" y="114" font-size="13" fill="currentColor">Plato vacío</text>');
      var msg = [];
      msg.push(vf / total >= 0.45 ? "✓ La mitad del plato o más son verduras y frutas." : "• Agrega verduras o fruta hasta llenar cerca de la mitad del plato.");
      msg.push(n.proteina ? "✓ Tiene proteína." : "• Falta una proteína (frijoles, huevo, pollo, pescado…).");
      msg.push(n.cereal ? "✓ Tiene un cereal o tubérculo para energía." : "• Agrega un cereal o tubérculo, de preferencia integral.");
      msg.push(sel["bebida:Refresco"] || sel["bebida:Jugo de caja"] ? "• La bebida aporta mucha azúcar: el agua es la mejor opción diaria." : n.bebida ? "✓ Buena bebida." : "• Elige una bebida: de preferencia agua.");
      el.querySelector(".h2r").textContent = "Verde: verduras y frutas · amarillo: cereales · rojo: proteínas\n" + msg.join("\n") + "\nNo hace falta que cada comida sea perfecta: cuenta lo que comes casi siempre.";
    }
    el.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; var k = b.getAttribute("data-k"); sel[k] = !sel[k]; b.classList.toggle("on", sel[k]); P().herr("H2", sel); analizar(); });
    analizar();
  };

  // ---------- H3 · Rutina de 4 semanas ----------
  var EJ = [["Marcha en el lugar o caminata rápida", "min"], ["Sentadillas a una silla", "rep"], ["Lagartijas apoyadas en la pared o en una mesa", "rep"], ["Puente de glúteos acostado", "rep"], ["Plancha con rodillas apoyadas", "s"], ["Estiramientos suaves", "min"]];
  function rutina(nivel, semana) { var f = [1, 1.3, 1.6, 2][semana - 1] * (nivel === "activo" ? 1.5 : 1); return EJ.map(function (e) { var base = e[1] === "min" ? 5 : e[1] === "rep" ? 6 : 15; return { t: e[0], n: Math.round(base * f), u: e[1] }; }); }
  H.rutina = rutina;
  H.H3 = function (el) {
    var dat = P().herr("H3") || { nivel: "inicio", hechos: {} };
    el.innerHTML = '<div class="campos"><div class="campo"><label for="h3n">¿Cómo estás hoy?</label><select id="h3n"><option value="inicio">Casi no me muevo</option><option value="activo"' + (dat.nivel === "activo" ? " selected" : "") + '>Me muevo un poco</option></select></div><div class="campo"><label for="h3s">Semana</label><select id="h3s"><option>1</option><option>2</option><option>3</option><option>4</option></select></div></div><div class="h3l"></div><p class="franja-medica">Calienta 3–5 minutos antes. Molestia muscular leve es normal; dolor agudo, mareo o dolor en el pecho no: detente y consulta.</p><div class="botones"><button type="button" class="btn h3t">Temporizador de 30 s</button></div><p class="sim-lectura h3r" aria-live="polite">Haz la rutina 3 días por semana, con un día de descanso entre sesiones.</p>';
    function pintar() {
      dat.nivel = el.querySelector("#h3n").value; var s = +el.querySelector("#h3s").value, r = rutina(dat.nivel, s), U = { min: "minutos", rep: "repeticiones × 2 series", s: "segundos × 2" };
      el.querySelector(".h3l").innerHTML = '<ol class="pasos">' + r.map(function (x) { return "<li><b>" + esc(x.t) + "</b>: " + x.n + " " + U[x.u] + "</li>"; }).join("") + '</ol><p><b>Sesiones de la semana ' + s + ":</b> " + [1, 2, 3].map(function (d) { var k = s + "-" + d; return '<label style="display:inline;font-weight:400;margin-right:.8rem"><input type="checkbox" data-k="' + k + '"' + (dat.hechos[k] ? " checked" : "") + "> Día " + d + "</label>"; }).join("") + "</p>";
      P().herr("H3", dat);
    }
    el.addEventListener("change", function (e) { if (e.target.getAttribute("data-k")) { dat.hechos[e.target.getAttribute("data-k")] = e.target.checked; P().herr("H3", dat); var n = Object.keys(dat.hechos).filter(function (k) { return dat.hechos[k]; }).length; el.querySelector(".h3r").textContent = "Sesiones hechas: " + n + " de 12."; } else pintar(); });
    el.querySelector(".h3t").onclick = function () { var t = 30, out = el.querySelector(".h3r"); out.textContent = "30"; var id = window.SIMS._reg(setInterval(function () { t--; out.textContent = t > 0 ? String(t) : "¡Tiempo! Descansa 30 segundos."; if (t <= 0) clearInterval(id); }, 1000)); };
    pintar();
  };

  // ---------- H4 · Registro de estrés y ánimo ----------
  H.H4 = function (el) {
    var dat = P().herr("H4") || { reg: [] };
    el.innerHTML = '<p class="sim-nota">Una anotación por día. Sirve para conocerte, no para diagnosticarte.</p><div class="campos"><div class="campo"><label for="h4e">Estrés (0 = nada, 10 = muchísimo)</label><input id="h4e" type="range" min="0" max="10" value="5"></div><div class="campo"><label for="h4a">Ánimo (0 = muy bajo, 10 = muy bien)</label><input id="h4a" type="range" min="0" max="10" value="5"></div><div class="campo"><label for="h4q">¿Qué ayudó hoy?</label><input id="h4q" type="text" placeholder="Caminar, hablar con alguien, respirar…"></div></div><div class="botones"><button type="button" class="btn h4g">Guardar el día</button><button type="button" class="btn sec h4b">Borrar todo</button></div><svg class="grafica h4svg" viewBox="0 0 620 170" role="img" aria-label="Estrés y ánimo por día"></svg><div class="sim-lectura h4r" aria-live="polite"></div>';
    function pintar() {
      var r = dat.reg.slice(-30), X = function (i) { return 30 + i * (580 / Math.max(1, r.length - 1)); }, Y = function (v) { return 150 - v * 13; };
      function linea(k, col) { return r.length ? '<path d="' + r.map(function (x, i) { return (i ? "L" : "M") + X(i) + " " + Y(x[k]); }).join("") + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>' : ""; }
      el.querySelector(".h4svg").innerHTML = '<text x="30" y="14" font-size="12" fill="var(--sangre)">— estrés</text><text x="100" y="14" font-size="12" fill="var(--accent)">— ánimo</text>' + linea("e", "var(--sangre)") + linea("a", "var(--accent)");
      var ultimos = r.slice(-14), altos = ultimos.filter(function (x) { return x.a <= 3; }).length;
      el.querySelector(".h4r").textContent = "Días registrados: " + dat.reg.length + (r.length ? "\nLo que más te ayudó: " + (r.filter(function (x) { return x.q; }).slice(-3).map(function (x) { return x.q; }).join(" · ") || "—") : "") + (altos >= 10 ? "\n💬 Llevas muchos días con el ánimo muy bajo. Habla con alguien de confianza y busca a un profesional de la salud mental. Si piensas en hacerte daño, pide ayuda ahora: llama al 911 o al 112 o ve a la sección «Pedir ayuda»." : "");
    }
    el.querySelector(".h4g").onclick = function () { dat.reg.push({ f: new Date().toISOString().slice(0, 10), e: +el.querySelector("#h4e").value, a: +el.querySelector("#h4a").value, q: el.querySelector("#h4q").value.slice(0, 120) }); P().herr("H4", dat); el.querySelector("#h4q").value = ""; pintar(); };
    el.querySelector(".h4b").onclick = function () { if (confirm("¿Borrar todo el registro?")) { dat = { reg: [] }; P().herr("H4", dat); pintar(); } };
    pintar();
  };

  // ---------- H5 · Plan de 30 días ----------
  var SUG = ["Acostarme a la misma hora (±30 min)", "Sin pantallas 30 min antes de dormir", "Desayunar algo con proteína", "Tomar agua en cada comida", "Caminar 20 minutos", "Sin bebidas azucaradas", "Sin cafeína después de las 14:00", "5 minutos de respiración lenta", "Comer una verdura en cada comida", "Pausa activa cada hora sentado"];
  H.H5 = function (el) {
    var dat = P().herr("H5") || { habitos: ["", "", ""], marcas: {}, notas: "", inicio: new Date().toISOString().slice(0, 10) };
    el.innerHTML = '<div class="campos">' + [0, 1, 2].map(function (i) { return '<div class="campo"><label for="h5h' + i + '">Hábito ' + (i + 1) + '</label><input id="h5h' + i + '" type="text" list="h5sug" value="' + esc(dat.habitos[i]) + '" placeholder="Elige o escribe un hábito pequeño"></div>'; }).join("") + '<div class="campo"><label for="h5i">Fecha de inicio</label><input id="h5i" type="text" value="' + esc(dat.inicio) + '"></div></div><datalist id="h5sug">' + SUG.map(function (s) { return '<option value="' + esc(s) + '">'; }).join("") + '</datalist><div class="h5cal"></div><svg class="grafica h5g" viewBox="0 0 620 150" role="img" aria-label="Casillas cumplidas por semana"></svg><label for="h5n">Notas: obstáculos y lo que funcionó</label><textarea id="h5n">' + esc(dat.notas) + '</textarea><div class="sim-lectura h5r" aria-live="polite"></div><div class="botones"><button type="button" class="btn sec" onclick="window.print()">Imprimir el plan</button><button type="button" class="btn sec h5b">Empezar de nuevo</button></div>';
    function pintar() {
      el.querySelector(".h5cal").innerHTML = [0, 1, 2].map(function (h) { return "<h4>" + esc(dat.habitos[h] || "Hábito " + (h + 1)) + '</h4><div class="cal30">' + Array.apply(null, Array(30)).map(function (_, d) { var k = h + "-" + d; return '<label class="' + (dat.marcas[k] ? "ok" : "") + '"><input type="checkbox" class="sr-casilla" data-k="' + k + '"' + (dat.marcas[k] ? " checked" : "") + "> " + (d + 1) + "</label>"; }).join("") + "</div>"; }).join("");
      var sem = [0, 0, 0, 0, 0], total = 0; Object.keys(dat.marcas).forEach(function (k) { if (dat.marcas[k]) { total++; sem[Math.min(4, Math.floor(+k.split("-")[1] / 7))]++; } });
      el.querySelector(".h5g").innerHTML = sem.map(function (n, i) { var hgt = n / 21 * 110; return '<rect x="' + (40 + i * 115) + '" y="' + (125 - hgt) + '" width="70" height="' + hgt + '" fill="var(--accent)"/><text x="' + (45 + i * 115) + '" y="143" font-size="12" fill="currentColor">Sem. ' + (i + 1) + ": " + n + "</text>"; }).join("");
      var racha = 0; for (var h = 0; h < 3; h++) { var r = 0, best = 0; for (var d = 0; d < 30; d++) { if (dat.marcas[h + "-" + d]) { r++; best = Math.max(best, r); } else r = 0; } racha = Math.max(racha, best); }
      el.querySelector(".h5r").textContent = "Casillas marcadas: " + total + " de 90 · mejor racha: " + racha + " días seguidos\n" + (total >= 63 ? "¡Excelente constancia! Revisa en la lección 11.8 cómo mantenerlo." : "Si fallas un día, no pasa nada: la regla es «nunca dos días seguidos».");
    }
    el.addEventListener("input", function (e) {
      var id = e.target.id; if (/^h5h\d$/.test(id)) dat.habitos[+id.slice(3)] = e.target.value; else if (id === "h5n") dat.notas = e.target.value; else if (id === "h5i") dat.inicio = e.target.value;
      P().herr("H5", dat); if (/^h5h/.test(id)) pintar();
    });
    el.addEventListener("change", function (e) { var k = e.target.getAttribute("data-k"); if (!k) return; dat.marcas[k] = e.target.checked; P().herr("H5", dat); pintar(); });
    el.querySelector(".h5b").onclick = function () { if (confirm("¿Borrar el plan y empezar de nuevo?")) { P().herr("H5", null); H.H5(el); } };
    pintar();
  };
})();
