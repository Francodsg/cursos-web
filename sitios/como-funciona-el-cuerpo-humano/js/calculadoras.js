// Utilidades numéricas (coma decimal) y las 8 calculadoras. Las funciones de cálculo (F) son puras
// y se prueban con node en pruebas/pruebas-calculos.js. Todas dan estimaciones generales, no indicaciones personales.
(function (raiz) {
  "use strict";
  // ---------- Formato y lectura ----------
  function fmt(n, dec) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    if (dec === undefined) dec = Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 10 ? 1 : 2;
    var s = (Math.round(n * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    var p = s.split("."), ent = p[0], neg = ent[0] === "-"; if (neg) ent = ent.slice(1);
    if (ent.length > 4) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "−" : "") + ent + (p[1] ? "," + p[1] : "");
  }
  function parse(txt) {
    if (typeof txt === "number") return txt;
    var s = String(txt || "").trim().replace(/\s+/g, "").replace(/−/g, "-").replace(",", ".");
    if (!s || !/^-?\d*\.?\d+$/.test(s)) return NaN;
    return parseFloat(s);
  }
  function hora(txt) { var m = String(txt || "").trim().match(/^(\d{1,2})[:.h](\d{2})$/); if (!m) return NaN; var h = +m[1], mi = +m[2]; if (h > 23 || mi > 59) return NaN; return h * 60 + mi; }
  function verHora(min) { min = ((Math.round(min) % 1440) + 1440) % 1440; var h = Math.floor(min / 60), m = min % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
  var NUM = { fmt: fmt, parse: parse, hora: hora, verHora: verHora };

  // ---------- Funciones de cálculo ----------
  var BEBIDAS = [
    { id: "cafe", t: "Café de filtro o de olla (taza de 240 mL)", mg: 95 },
    { id: "espresso", t: "Café espresso (30 mL)", mg: 63 },
    { id: "soluble", t: "Café soluble (taza de 240 mL)", mg: 62 },
    { id: "tenegro", t: "Té negro (taza de 240 mL)", mg: 47 },
    { id: "teverde", t: "Té verde (taza de 240 mL)", mg: 28 },
    { id: "mate", t: "Mate (un termo cebado, unos 500 mL)", mg: 130 },
    { id: "cola", t: "Refresco de cola (lata de 355 mL)", mg: 34 },
    { id: "energetica", t: "Bebida energética (lata de 250 mL)", mg: 80 },
    { id: "energetica500", t: "Bebida energética grande (lata de 473–500 mL)", mg: 160 },
    { id: "chocolate", t: "Chocolate oscuro (30 g)", mg: 24 },
    { id: "cacao", t: "Chocolate caliente (taza)", mg: 7 }
  ];
  var F = {
    // C1: ciclos de unos 90 minutos más el tiempo que tardas en dormirte.
    ciclos: function (modo, minutosHora, latencia) {
      if (isNaN(minutosHora)) return { error: "Escribe una hora válida, por ejemplo 06:30." };
      latencia = isNaN(latencia) || latencia < 0 ? 15 : latencia;
      var r = [6, 5, 4].map(function (n) {
        var dur = n * 90;
        var t = modo === "despertar" ? minutosHora - dur - latencia : minutosHora + latencia + dur;
        return { ciclos: n, horasSueno: dur / 60, hora: verHora(t) };
      });
      return { modo: modo, opciones: r, latencia: latencia };
    },
    // C2: Mifflin-St Jeor (adultos) × factor de actividad.
    gasto: function (sexo, edad, peso, altura, actividad) {
      if ([edad, peso, altura].some(isNaN) || edad <= 0 || peso <= 0 || altura <= 0) return { error: "Escribe edad, peso y estatura con números positivos." };
      if (edad < 18) return { error: "Esta fórmula está hecha para adultos. En niños y adolescentes las necesidades de energía cambian con el crecimiento: no la uses para ti." };
      var fac = { sedentario: 1.2, ligero: 1.375, moderado: 1.55, intenso: 1.725, muyintenso: 1.9 }[actividad] || 1.2;
      var basal = 10 * peso + 6.25 * altura - 5 * edad + (sexo === "m" ? -161 : 5);
      return { basal: basal, factor: fac, total: basal * fac, kj: basal * fac * 4.184 };
    },
    // C3: orientación de 30–35 mL por kg más extras por calor y ejercicio.
    agua: function (peso, minEjercicio, calor) {
      if (isNaN(peso) || peso <= 0) return { error: "Escribe tu peso en kilogramos." };
      minEjercicio = isNaN(minEjercicio) || minEjercicio < 0 ? 0 : minEjercicio;
      var extra = minEjercicio / 60 * 500 + (calor ? 500 : 0);
      var min = peso * 30 + extra, max = peso * 35 + extra;
      return { minL: min / 1000, maxL: max / 1000, extraL: extra / 1000, vasosMin: min / 250, vasosMax: max / 250 };
    },
    // C4: suma de cafeína y comparación con límites orientativos.
    cafeina: function (cantidades, grupo, peso) {
      var total = 0, detalle = [];
      BEBIDAS.forEach(function (b) { var n = +(cantidades[b.id] || 0); if (n > 0) { total += n * b.mg; detalle.push({ t: b.t, n: n, mg: n * b.mg }); } });
      var limite = grupo === "embarazo" ? 200 : grupo === "adolescente" ? (isNaN(peso) || peso <= 0 ? 100 : Math.min(100, 2.5 * peso)) : 400;
      return { total: total, detalle: detalle, limite: limite, pct: limite ? total * 100 / limite : 0, alAcostarte: total * Math.pow(0.5, 10 / 5) };
    },
    // C5: gramos de azúcar → cucharaditas (4 g) y % de 50 g (10 %) y 25 g (5 %) de una dieta de 2000 kcal.
    azucar: function (gramos, porciones) {
      if (isNaN(gramos) || gramos < 0) return { error: "Escribe los gramos de azúcar (aparecen en la etiqueta como «azúcares»)." };
      porciones = isNaN(porciones) || porciones <= 0 ? 1 : porciones;
      var g = gramos * porciones;
      return { gramos: g, cucharaditas: g / 4, pct10: g * 100 / 50, pct5: g * 100 / 25, kcal: g * 4 };
    },
    // C6: lectura de una etiqueta por cada 100 g (umbrales tipo «semáforo» usados en Europa).
    etiqueta: function (d) {
      var k = ["azucares", "grasaSat", "sodio", "fibra", "proteina"];
      if (k.some(function (x) { return isNaN(d[x]) || d[x] < 0; })) return { error: "Escribe los cinco datos por cada 100 g (usa 0 si no aparece)." };
      function nivel(v, bajo, alto) { return v <= bajo ? "bajo" : v > alto ? "alto" : "medio"; }
      var sal = d.sodio * 2.5 / 1000;
      return {
        azucares: nivel(d.azucares, 5, 22.5), grasaSat: nivel(d.grasaSat, 1.5, 5), sal: nivel(sal, 0.3, 1.5), salG: sal,
        fibra: d.fibra >= 6 ? "alto" : d.fibra >= 3 ? "fuente" : "poca", proteina: d.proteina >= 12 ? "fuente" : "poca"
      };
    },
    // C7: frecuencia cardiaca máxima estimada (Tanaka: 208 − 0,7 × edad) y zonas de Karvonen.
    zonas: function (edad, reposo) {
      if (isNaN(edad) || edad < 10 || edad > 100) return { error: "Escribe una edad entre 10 y 100 años." };
      if (isNaN(reposo) || reposo < 35 || reposo > 110) return { error: "Escribe tu pulso en reposo (normalmente entre 50 y 100 latidos por minuto)." };
      var max = 208 - 0.7 * edad, res = max - reposo;
      function z(a, b) { return [Math.round(reposo + a * res), Math.round(reposo + b * res)]; }
      return { max: max, reserva: res, zonas: [
        { n: "Muy suave (calentamiento)", r: z(0.5, 0.6) }, { n: "Suave (puedes conversar)", r: z(0.6, 0.7) },
        { n: "Moderada (hablas con frases cortas)", r: z(0.7, 0.8) }, { n: "Intensa (casi no puedes hablar)", r: z(0.8, 0.9) }, { n: "Máxima (solo unos segundos)", r: z(0.9, 1) }] };
    },
    // C8: deuda de sueño frente al mínimo recomendado para la edad.
    necesidad: function (edad) { return edad < 13 ? [9, 12] : edad < 18 ? [8, 10] : edad < 65 ? [7, 9] : [7, 8]; },
    deuda: function (edad, horas) {
      if (isNaN(edad) || edad < 6) return { error: "Escribe tu edad (6 años o más)." };
      if (!horas.length || horas.some(function (h) { return isNaN(h) || h < 0 || h > 16; })) return { error: "Escribe las horas dormidas de cada día (entre 0 y 16)." };
      var nec = F.necesidad(edad), deuda = 0, tot = 0;
      horas.forEach(function (h) { tot += h; deuda += Math.max(0, nec[0] - h); });
      return { necesidad: nec, promedio: tot / horas.length, deuda: deuda, dias: horas.length };
    }
  };

  // ---------- Interfaz ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function campo(id, etq, val, extra) { return '<div class="campo"><label for="' + id + '">' + etq + '</label><input id="' + id + '" type="text" inputmode="decimal" value="' + esc(val === undefined ? "" : val) + '"' + (extra || "") + "></div>"; }
  function sel(id, etq, ops) { return '<div class="campo"><label for="' + id + '">' + etq + '</label><select id="' + id + '">' + ops.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + "</option>"; }).join("") + "</select></div>"; }
  function v(w, id) { return parse(w.querySelector("#" + id).value); }
  var NIV = { bajo: "🟢 bajo", medio: "🟡 medio", alto: "🔴 alto", fuente: "🟢 buena fuente", poca: "⚪ poca" };

  var DEF = {
    C1: function (w) {
      w.innerHTML = '<div class="campos">' + sel("c1m", "¿Qué quieres calcular?", [["despertar", "Tengo que despertar a cierta hora: ¿a qué hora me acuesto?"], ["acostar", "Me voy a acostar a cierta hora: ¿a qué hora despierto?"]]) + campo("c1h", "Hora (por ejemplo 06:30)", "06:30") + campo("c1l", "Minutos que tardas en dormirte", "15") + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var m = w.querySelector("#c1m").value, r = F.ciclos(m, hora(w.querySelector("#c1h").value), v(w, "c1l")), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; p.textContent = ""; return; }
        s.innerHTML = (m === "despertar" ? "Hora de acostarte: " : "Hora de despertar: ") + r.opciones.map(function (o) { return "<b>" + o.hora + "</b> (" + o.ciclos + " ciclos, " + fmt(o.horasSueno) + " h)"; }).join(" · ");
        p.textContent = "Cada ciclo dura unos 90 minutos. Sumé " + r.latencia + " min para quedarte dormido.\nLa primera opción es la mejor: los adolescentes necesitan 8–10 h y los adultos 7–9 h.\nLos ciclos reales varían entre 70 y 120 min: úsalo como guía, no como regla exacta.";
      };
    },
    C2: function (w) {
      w.innerHTML = '<div class="campos">' + sel("c2s", "Sexo biológico (la fórmula lo usa)", [["h", "Hombre"], ["m", "Mujer"]]) + campo("c2e", "Edad (años)", "30") + campo("c2p", "Peso (kg)", "70") + campo("c2a", "Estatura (cm)", "170") + sel("c2f", "Actividad física", [["sedentario", "Sedentaria (casi siempre sentado)"], ["ligero", "Ligera (1–3 días de ejercicio)"], ["moderado", "Moderada (3–5 días)"], ["intenso", "Intensa (6–7 días)"], ["muyintenso", "Muy intensa (trabajo físico + deporte)"]]) + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var r = F.gasto(w.querySelector("#c2s").value, v(w, "c2e"), v(w, "c2p"), v(w, "c2a"), w.querySelector("#c2f").value), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; p.textContent = ""; return; }
        s.innerHTML = "Gasto diario estimado: <b>" + fmt(r.total, 0) + " kcal</b> (" + fmt(r.kj, 0) + " kJ)";
        p.textContent = "Metabolismo basal (Mifflin-St Jeor) ≈ " + fmt(r.basal, 0) + " kcal\n× factor de actividad " + fmt(r.factor, 3) + " = " + fmt(r.total, 0) + " kcal\nEs un promedio: personas con los mismos datos pueden variar ±10 % o más.\nNo lo uses para hacer dietas estrictas: comer bien no es contar cada caloría.";
      };
    },
    C3: function (w) {
      w.innerHTML = '<div class="campos">' + campo("c3p", "Peso (kg)", "60") + campo("c3e", "Minutos de ejercicio hoy", "30") + sel("c3c", "¿Hace calor o sudas mucho?", [["0", "No"], ["1", "Sí"]]) + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var r = F.agua(v(w, "c3p"), v(w, "c3e"), w.querySelector("#c3c").value === "1"), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; p.textContent = ""; return; }
        s.innerHTML = "Orientación: entre <b>" + fmt(r.minL, 1) + " y " + fmt(r.maxL, 1) + " L</b> de líquidos al día (unos " + Math.round(r.vasosMin) + "–" + Math.round(r.vasosMax) + " vasos de 250 mL)";
        p.textContent = "Base: 30–35 mL por kg de peso" + (r.extraL ? " + " + fmt(r.extraL, 1) + " L por ejercicio o calor" : "") + ".\nCerca de una quinta parte del agua llega con la comida (fruta, verdura, sopa).\nLa mejor guía diaria: tener poca sed y orina de color amarillo claro.\nSi tienes una enfermedad del corazón o del riñón, tu médico puede indicarte otra cantidad.";
      };
    },
    C4: function (w) {
      w.innerHTML = '<p class="sim-nota">Escribe cuántas porciones tomaste hoy de cada bebida.</p><div class="campos">' + BEBIDAS.map(function (b) { return campo("c4-" + b.id, esc(b.t) + ' <span class="unidad">(~' + b.mg + " mg)</span>", "0"); }).join("") + sel("c4g", "Grupo", [["adulto", "Adulto"], ["adolescente", "Adolescente (12–17 años)"], ["embarazo", "Embarazo o lactancia"]]) + campo("c4p", "Peso (kg, para adolescentes)", "55") + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var c = {}; BEBIDAS.forEach(function (b) { c[b.id] = v(w, "c4-" + b.id) || 0; });
        var r = F.cafeina(c, w.querySelector("#c4g").value, v(w, "c4p")), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        s.innerHTML = "Cafeína total: <b>" + fmt(r.total, 0) + " mg</b> · " + fmt(r.pct, 0) + " % del límite orientativo (" + fmt(r.limite, 0) + " mg)" + (r.pct > 100 ? ' <span class="error-campo">· por encima del límite</span>' : "");
        p.textContent = (r.detalle.map(function (d) { return d.n + " × " + d.t + " = " + fmt(d.mg, 0) + " mg"; }).join("\n") || "Sin bebidas con cafeína.") + "\nLa vida media de la cafeína es de unas 5 h: si todo lo tomaste a las 12:00, a las 22:00 todavía quedarían unos " + fmt(r.alAcostarte, 0) + " mg.\nLos contenidos son promedios: varían mucho según la marca y la preparación.";
      };
    },
    C5: function (w) {
      w.innerHTML = '<div class="campos">' + campo("c5g", "Gramos de azúcar por porción", "39") + campo("c5n", "Porciones que tomas", "1") + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var r = F.azucar(v(w, "c5g"), v(w, "c5n")), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; p.textContent = ""; return; }
        s.innerHTML = "<b>" + fmt(r.gramos, 0) + " g</b> de azúcar ≈ <b>" + fmt(r.cucharaditas, 1) + " cucharaditas</b> · " + fmt(r.pct10, 0) + " % del máximo diario de 50 g";
        p.textContent = "Cucharaditas = gramos ÷ 4\nLa OMS recomienda que los azúcares libres sean menos del 10 % de la energía (unos 50 g en 2000 kcal) e idealmente menos del 5 % (25 g): esto es el " + fmt(r.pct5, 0) + " % de 25 g.\nAporta unas " + fmt(r.kcal, 0) + " kcal sin fibra ni proteína.";
      };
    },
    C6: function (w) {
      w.innerHTML = '<p class="sim-nota">Copia los datos «por cada 100 g» (o 100 mL) de la etiqueta.</p><div class="campos">' + campo("c6a", "Azúcares (g)", "12") + campo("c6g", "Grasa saturada (g)", "3") + campo("c6s", "Sodio (mg)", "400") + campo("c6f", "Fibra (g)", "2") + campo("c6p", "Proteína (g)", "6") + '</div><button class="btn" type="button">Leer la etiqueta</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var r = F.etiqueta({ azucares: v(w, "c6a"), grasaSat: v(w, "c6g"), sodio: v(w, "c6s"), fibra: v(w, "c6f"), proteina: v(w, "c6p") }), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; p.textContent = ""; return; }
        s.innerHTML = "Azúcares " + NIV[r.azucares] + " · Grasa saturada " + NIV[r.grasaSat] + " · Sal " + NIV[r.sal] + " · Fibra " + NIV[r.fibra] + " · Proteína " + NIV[r.proteina];
        p.textContent = "Sal = sodio × 2,5 = " + fmt(r.salG, 2) + " g por 100 g.\nUmbrales por 100 g: azúcar bajo ≤ 5 g, alto > 22,5 g; grasa saturada baja ≤ 1,5 g, alta > 5 g; sal baja ≤ 0,3 g, alta > 1,5 g; fibra: fuente ≥ 3 g, alta ≥ 6 g.\nUn alimento no es «bueno» o «malo» por un dato: mira cuánto comes y con qué frecuencia.";
      };
    },
    C7: function (w) {
      w.innerHTML = '<div class="campos">' + campo("c7e", "Edad (años)", "25") + campo("c7r", "Pulso en reposo (latidos por minuto)", "70") + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="tabla c7t"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var r = F.zonas(v(w, "c7e"), v(w, "c7r")), s = w.querySelector(".salida"), t = w.querySelector(".c7t"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; t.innerHTML = ""; p.textContent = ""; return; }
        s.innerHTML = "Frecuencia máxima estimada: <b>" + Math.round(r.max) + " latidos por minuto</b>";
        t.innerHTML = "<table><thead><tr><th>Zona</th><th>Latidos por minuto</th></tr></thead><tbody>" + r.zonas.map(function (z) { return "<tr><td>" + z.n + "</td><td>" + z.r[0] + "–" + z.r[1] + "</td></tr>"; }).join("") + "</tbody></table>";
        p.textContent = "Máxima = 208 − 0,7 × edad. Reserva = máxima − reposo = " + Math.round(r.reserva) + ".\nZona = reposo + % × reserva (método de Karvonen).\nLa fórmula puede equivocarse por 10 latidos o más. Si tomas medicamentos para el corazón o la presión, pregunta a tu médico.";
      };
    },
    C8: function (w) {
      var dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
      w.innerHTML = '<div class="campos">' + campo("c8e", "Edad (años)", "16") + dias.map(function (d, i) { return campo("c8d" + i, d + " (horas dormidas)", i < 5 ? "6,5" : "9"); }).join("") + '</div><button class="btn" type="button">Calcular</button><div class="salida" aria-live="polite"></div><div class="salida-pasos"></div>';
      w.querySelector("button").onclick = function () {
        var horas = dias.map(function (_, i) { return v(w, "c8d" + i); }), r = F.deuda(v(w, "c8e"), horas), s = w.querySelector(".salida"), p = w.querySelector(".salida-pasos");
        if (r.error) { s.innerHTML = '<span class="error-campo">' + r.error + "</span>"; p.textContent = ""; return; }
        s.innerHTML = "Deuda de sueño de la semana: <b>" + fmt(r.deuda, 1) + " h</b> · promedio " + fmt(r.promedio, 1) + " h por noche";
        p.textContent = "Recomendado para tu edad: " + r.necesidad[0] + "–" + r.necesidad[1] + " h. Deuda = suma de (" + r.necesidad[0] + " − horas) en los días que dormiste menos.\n" + (r.deuda > 5 ? "Es una deuda alta: no se paga con un solo día de dormir mucho. Lo que funciona es adelantar la hora de acostarte de forma constante." : r.deuda > 0 ? "Una deuda pequeña: intenta acostarte un poco antes entre semana." : "¡Sin deuda! Mantén un horario regular.");
      };
    }
  };
  function render(cont, id) { if (DEF[id]) DEF[id](cont); }
  var API = { F: F, NUM: NUM, DEF: DEF, render: render, BEBIDAS: BEBIDAS };
  raiz.NUM = NUM; raiz.CALC = API;
  if (typeof module !== "undefined") module.exports = API;
})(typeof window !== "undefined" ? window : this);
