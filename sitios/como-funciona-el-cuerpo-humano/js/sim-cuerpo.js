// Diagrama del cuerpo (lo usan los quizzes de «señalar») y simulaciones S1 (mapa de sistemas),
// S2 (termostato de la homeostasis) y S9 (lucha o huida). Todo en SVG con currentColor.
(function () {
  "use strict";
  window.SIMS = window.SIMS || {};
  var temporizadores = [];
  window.SIMS._parar = function () { temporizadores.forEach(function (t) { clearInterval(t); clearTimeout(t); }); temporizadores = []; };
  window.SIMS._reg = function (t) { temporizadores.push(t); return t; };

  // Órganos: [id, forma SVG, zona clicable x,y,w,h]
  var ORG = {
    cerebro: ['<ellipse cx="100" cy="36" rx="20" ry="15"/>', [78, 20, 44, 32]],
    tiroides: ['<path d="M93 76 q7 6 14 0 q-7 -3 -14 0z"/>', [88, 70, 24, 14]],
    pulmones: ['<ellipse cx="80" cy="128" rx="15" ry="26"/><ellipse cx="120" cy="128" rx="15" ry="26"/>', [62, 100, 76, 56]],
    corazon: ['<path d="M104 128 c-6 -10 -18 -4 -12 6 l12 12 l12 -12 c6 -10 -6 -16 -12 -6z"/>', [92, 120, 26, 28]],
    higado: ['<path d="M68 166 q22 -10 40 2 q-10 14 -40 10z"/>', [64, 160, 46, 22]],
    estomago: ['<path d="M112 162 q16 -4 18 10 q0 14 -16 14 q-6 -10 -2 -24z"/>', [108, 158, 26, 30]],
    pancreas: ['<path d="M92 192 q16 -6 30 0 q-14 5 -30 0z"/>', [90, 186, 34, 12]],
    suprarrenales: ['<path d="M76 199 l5 -6 l5 6z"/><path d="M114 199 l5 -6 l5 6z"/>', [72, 191, 56, 9]],
    rinones: ['<ellipse cx="81" cy="208" rx="6" ry="9"/><ellipse cx="119" cy="208" rx="6" ry="9"/>', [72, 200, 56, 18]],
    intestino: ['<path d="M78 222 q22 -8 44 0 q4 18 -6 26 q-16 6 -32 0 q-10 -8 -6 -26z"/>', [74, 216, 52, 36]],
    vejiga: ['<ellipse cx="100" cy="266" rx="9" ry="7"/>', [89, 258, 22, 16]],
    musculo: ['<ellipse cx="82" cy="305" rx="9" ry="22"/>', [72, 282, 20, 46]],
    hueso: ['<rect x="115" y="282" width="6" height="48" rx="3"/>', [110, 282, 16, 46]]
  };
  function silueta() {
    return '<g fill="none" stroke="currentColor" stroke-width="2" opacity=".55"><circle cx="100" cy="38" r="28"/><path d="M90 64 v10 h20 v-10"/><path d="M70 84 q30 -10 60 0 l6 100 q-2 70 -6 90 h-60 q-4 -20 -6 -90z"/><path d="M70 88 q-18 4 -22 30 l-8 90"/><path d="M130 88 q18 4 22 30 l8 90"/><path d="M72 274 l4 110 h16 l6 -100 l4 100 h16 l4 -110"/></g>';
  }
  // opciones: {zonas: bool, colores: {id: color}, etiquetas: bool}
  function svg(op) {
    op = op || {};
    var s = '<svg viewBox="0 0 200 400" role="img" aria-label="Diagrama simplificado del cuerpo humano con sus órganos principales" class="grafica" style="max-width:260px">' + silueta();
    Object.keys(ORG).forEach(function (k) {
      var col = op.colores && op.colores[k] ? op.colores[k] : "currentColor";
      var opac = op.colores ? (op.colores[k] ? ".85" : ".12") : ".35";
      s += '<g class="org" data-o="' + k + '" fill="' + col + '" fill-opacity="' + opac + '" stroke="' + col + '" stroke-width="1">' + ORG[k][0] + "</g>";
    });
    if (op.zonas) Object.keys(ORG).forEach(function (k) { var z = ORG[k][1]; s += '<rect class="zona" data-z="' + k + '" x="' + z[0] + '" y="' + z[1] + '" width="' + z[2] + '" height="' + z[3] + '" rx="5"/>'; });
    return s + "</svg>";
  }
  window.CUERPO = { svg: svg, ORG: ORG };

  // ---------- S1 · Mapa interactivo ----------
  var SISTEMAS = [
    { id: "nervioso", t: "Nervioso", col: "#7c3aed", org: ["cerebro"], d: "Cerebro, médula espinal y nervios. Recibe información de los sentidos, decide y envía órdenes en milisegundos.", con: "Controla a todos los demás; con el endocrino regula el sueño, el hambre y el estrés.", lec: "2-1" },
    { id: "endocrino", t: "Endocrino", col: "#db2777", org: ["tiroides", "pancreas", "suprarrenales"], d: "Glándulas que fabrican hormonas: mensajes químicos que viajan por la sangre (insulina, cortisol, melatonina, hormonas tiroideas).", con: "Usa la sangre del circulatorio como cartero; regula el metabolismo y el crecimiento.", lec: "2-3" },
    { id: "circulatorio", t: "Circulatorio", col: "#dc2626", org: ["corazon"], d: "Corazón, arterias, venas y capilares. Lleva oxígeno, nutrientes, hormonas y defensas a cada célula.", con: "Recoge oxígeno en los pulmones y nutrientes en el intestino; lleva desechos a los riñones.", lec: "2-4" },
    { id: "respiratorio", t: "Respiratorio", col: "#2563eb", org: ["pulmones"], d: "Nariz, tráquea y pulmones. Mete oxígeno a la sangre y saca el dióxido de carbono.", con: "Trabaja en equipo con el circulatorio; el cerebro ajusta la respiración sin que lo pienses.", lec: "2-6" },
    { id: "digestivo", t: "Digestivo", col: "#ea580c", org: ["estomago", "higado", "intestino", "pancreas"], d: "Boca, esófago, estómago, intestinos, hígado y páncreas. Rompe la comida en piezas pequeñas que la sangre puede llevar.", con: "Entrega glucosa, aminoácidos y grasas al circulatorio; el páncreas también es endocrino.", lec: "2-7" },
    { id: "excretor", t: "Urinario y filtros", col: "#ca8a04", org: ["rinones", "vejiga", "higado"], d: "Riñones, vejiga e hígado limpian la sangre y eliminan desechos y exceso de agua y sal.", con: "Regulan el agua del cuerpo junto con hormonas del cerebro (homeostasis).", lec: "2-8" },
    { id: "muscular", t: "Muscular", col: "#be123c", org: ["musculo", "corazon"], d: "Más de 600 músculos. Mueven el esqueleto, bombean la sangre (corazón) y empujan la comida (músculo liso).", con: "Necesita oxígeno y glucosa del circulatorio y órdenes del nervioso.", lec: "1-6" },
    { id: "oseo", t: "Óseo", col: "#64748b", org: ["hueso"], d: "206 huesos en el adulto. Sostienen, protegen órganos y fabrican células de la sangre en la médula ósea.", con: "Los músculos tiran de los huesos para moverte; guardan calcio para todo el cuerpo.", lec: "1-5" },
    { id: "inmunitario", t: "Inmunitario y linfático", col: "#059669", org: ["intestino", "pulmones"], d: "Glóbulos blancos, ganglios, bazo y barreras como la piel y las mucosas. Defienden contra microbios.", con: "Viaja por la sangre y la linfa; el sueño y el estrés cambian cómo funciona.", lec: "2-9" }
  ];
  window.SIMS.S1 = function (el) {
    el.innerHTML = '<div class="chip-grupo" role="group" aria-label="Sistemas del cuerpo">' + SISTEMAS.map(function (s, i) { return '<button type="button" class="chip" data-i="' + i + '">' + s.t + "</button>"; }).join("") + '</div><div style="display:grid;gap:1rem;grid-template-columns:minmax(0,260px) 1fr;align-items:start" class="s1"><div class="s1-svg"></div><div class="sim-lectura s1-txt" aria-live="polite">Toca un sistema para ver sus órganos.</div></div>';
    var cont = el.querySelector(".s1"); if (window.innerWidth < 600) cont.style.gridTemplateColumns = "1fr";
    function pintar(i) {
      var s = SISTEMAS[i], col = {}; if (s) s.org.forEach(function (o) { col[o] = s.col; });
      el.querySelector(".s1-svg").innerHTML = svg(s ? { colores: col } : {});
      el.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", +c.getAttribute("data-i") === i); });
      if (s) el.querySelector(".s1-txt").innerHTML = "<b>Sistema " + s.t.toLowerCase() + "</b>\n" + s.d + "\n\n<b>Trabaja con otros:</b> " + s.con + '\n\n<a href="#/leccion/' + s.lec + '">Ver la lección ' + s.lec.replace("-", ".") + "</a>";
    }
    el.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) pintar(+b.getAttribute("data-i")); });
    pintar(-1);
  };

  // ---------- S2 · Termostato ----------
  window.SIMS.S2 = function (el) {
    el.innerHTML = '<div class="sim-controles"><div><label for="s2t">Temperatura del ambiente: <span class="s2v">22</span> °C</label><input id="s2t" type="range" min="-5" max="45" value="22"></div><div><label for="s2a">Actividad</label><select id="s2a"><option value="0">En reposo</option><option value="1">Caminando</option><option value="2">Corriendo</option></select></div></div><svg class="sim-lienzo s2svg" viewBox="0 0 320 150" role="img" aria-label="Termómetro del cuerpo"></svg><div class="sim-lectura s2txt" aria-live="polite"></div>';
    function pintar() {
      var amb = +el.querySelector("#s2t").value, act = +el.querySelector("#s2a").value; el.querySelector(".s2v").textContent = amb;
      var carga = (amb - 22) * 0.06 + act * 0.6; // tendencia a calentarse o enfriarse
      var resp = [], central = 37;
      if (carga > 0.2) { resp.push("Sudor: el agua se evapora y se lleva calor.", "Vasos de la piel se abren (vasodilatación): te pones rojo.", "Sed: el cerebro pide reponer agua."); central = 37 + Math.min(0.9, carga * 0.25); }
      else if (carga < -0.2) { resp.push("Vasos de la piel se cierran (vasoconstricción): manos frías y pálidas.", "Piel de gallina.", "Escalofríos: los músculos tiemblan para producir calor."); central = 37 + Math.max(-0.8, carga * 0.25); }
      else resp.push("Zona cómoda: el cuerpo casi no tiene que hacer nada.");
      var y = 120 - (central - 35) * 30;
      el.querySelector(".s2svg").innerHTML = '<rect x="30" y="20" width="24" height="100" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="42" cy="128" r="16" fill="var(--sangre)"/><rect x="36" y="' + y + '" width="12" height="' + (128 - y) + '" fill="var(--sangre)"/><text x="64" y="' + (y + 5) + '" font-size="13" fill="currentColor">' + central.toFixed(1).replace(".", ",") + ' °C (centro del cuerpo)</text><line x1="54" y1="60" x2="62" y2="60" stroke="currentColor"/><text x="66" y="64" font-size="11" fill="currentColor">37 °C: punto de ajuste</text><text x="170" y="120" font-size="12" fill="currentColor">Ambiente: ' + amb + ' °C</text>';
      el.querySelector(".s2txt").textContent = "Termostato (hipotálamo): " + (carga > 0.2 ? "detecta calor de más." : carga < -0.2 ? "detecta que te enfrías." : "todo en orden.") + "\n- " + resp.join("\n- ") + "\nLa temperatura del centro del cuerpo casi no cambia: eso es la homeostasis (retroalimentación negativa)." + (amb >= 40 && act === 2 ? "\n⚠️ Con tanto calor y esfuerzo el sistema puede fallar: golpe de calor. Descansa, a la sombra y con agua." : "") + (amb <= 0 && act === 0 ? "\n⚠️ Con frío prolongado y sin abrigo hay riesgo de hipotermia." : "");
    }
    el.addEventListener("input", pintar); pintar();
  };

  // ---------- S9 · Lucha o huida ----------
  var EFECTOS = [
    ["corazon", "Corazón", "late más rápido y más fuerte", "vuelve a su ritmo"],
    ["pulmones", "Pulmones", "respiración rápida; bronquios más abiertos", "respiración lenta y profunda"],
    ["suprarrenales", "Suprarrenales", "liberan adrenalina y cortisol", "bajan la producción"],
    ["higado", "Hígado", "suelta glucosa a la sangre para tener energía rápida", "guarda glucosa"],
    ["estomago", "Estómago", "frena la digestión («nudo en el estómago»)", "reanuda la digestión"],
    ["musculo", "Músculos", "se tensan, listos para moverse", "se relajan"],
    ["cerebro", "Cerebro", "atención en la amenaza; cuesta pensar con calma", "vuelve el pensamiento flexible"],
    ["vejiga", "Vejiga", "a veces dan ganas de orinar", "normal"]
  ];
  window.SIMS.S9 = function (el) {
    el.innerHTML = '<div class="botones"><button type="button" class="btn s9a">⚠️ Activar alarma (un examen sorpresa)</button><button type="button" class="btn sec s9c">🌿 Activar la calma (respiración lenta)</button></div><div style="display:grid;gap:1rem;grid-template-columns:minmax(0,240px) 1fr" class="s9"><div class="s9svg"></div><div class="sim-lectura s9txt" aria-live="polite"></div></div>';
    if (window.innerWidth < 600) el.querySelector(".s9").style.gridTemplateColumns = "1fr";
    function pintar(alarma) {
      var col = {}; EFECTOS.forEach(function (e) { col[e[0]] = alarma ? "var(--sangre)" : "var(--accent)"; });
      el.querySelector(".s9svg").innerHTML = svg({ colores: col });
      el.querySelector(".s9txt").textContent = (alarma ? "SISTEMA SIMPÁTICO ACTIVO (lucha o huida)\n" : "SISTEMA PARASIMPÁTICO ACTIVO (descanso y digestión)\n") + EFECTOS.map(function (e) { return "• " + e[1] + ": " + (alarma ? e[2] : e[3]); }).join("\n") + (alarma ? "\n\nÚtil si hay un peligro real y dura minutos. Si se queda encendida semanas (estrés crónico), cansa al cuerpo." : "\n\nExhalar despacio activa el nervio vago, que frena el corazón y ayuda a salir de la alarma.");
    }
    el.querySelector(".s9a").onclick = function () { pintar(true); };
    el.querySelector(".s9c").onclick = function () { pintar(false); };
    pintar(false);
  };
})();
