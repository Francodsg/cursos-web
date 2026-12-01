// Simulaciones del tren motriz: S9 embrague y caja manual, S10 engranes planetarios, S11 diferencial en curva.
(function () {
  var S = window.SIMS = window.SIMS || {};
  function n(x, d) { return window.App.num(x, d); }

  // S9 · Embrague y caja manual
  var REL = { N:0, "1":3.6, "2":2.1, "3":1.4, "4":1.0, "5":0.8, R:3.4 }, POS = { "1":[40, 30], "2":[40, 130], "3":[100, 30], "4":[100, 130], "5":[160, 30], R:[160, 130], N:[100, 80] };
  S.S9 = function (el) {
    el.innerHTML = '<div class="rejilla dos"><div><p><b>Palanca (patrón en H)</b></p><div class="lienzo"><svg id="s9h" viewBox="0 0 200 160" role="img" aria-label="Palanca de cambios en H"></svg></div></div><div><div class="controles"><label>Pedal del embrague <input type="range" id="s9e" min="0" max="100" value="100"></label><label>Acelerador (rpm del motor) <input type="range" id="s9r" min="800" max="6500" step="100" value="1500"></label></div><div class="lienzo"><svg id="s9g" viewBox="0 0 300 140" role="img" aria-label="Engranes de la caja"></svg></div></div></div><div class="lectura" id="s9o" aria-live="polite"></div>';
    var marcha = "N", v = 0, msg = "";
    function dibujarH() {
      var s = '<path d="M40 30 V130 M100 30 V130 M160 30 V130 M40 80 H160" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none" opacity=".35"/>';
      Object.keys(POS).forEach(function (k) { var p = POS[k]; s += '<g class="hot" data-m="' + k + '" tabindex="0" role="button" aria-label="Marcha ' + k + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="' + (k === marcha ? "var(--accent)" : "var(--panel2)") + '" stroke="currentColor"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="' + (k === marcha ? "#fff" : "currentColor") + '">' + k + "</text></g>"; });
      el.querySelector("#s9h").innerHTML = s;
      el.querySelectorAll("[data-m]").forEach(function (g) { function elegir() { cambiar(g.getAttribute("data-m")); } g.addEventListener("click", elegir); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(); } }); });
    }
    function cambiar(m) {
      var emb = +el.querySelector("#s9e").value;
      if (m !== "N" && emb < 85) { msg = "⚠️ ¡Crrr! Intentaste meter la marcha sin pisar a fondo el embrague: los sincronizadores no alcanzan a igualar velocidades y los engranes rechinan."; act(); return; }
      if (m === "R" && v > 3) { msg = "⚠️ Nunca metas reversa con el carro avanzando: la reversa no tiene sincronizador y puedes romper dientes."; act(); return; }
      marcha = m; msg = ""; dibujarH(); act();
    }
    function act() {
      var emb = +el.querySelector("#s9e").value, rpm = +el.querySelector("#s9r").value, rel = REL[marcha];
      var acople = Math.max(0, Math.min(1, (70 - emb) / 50)); // 0 = pisado (desacoplado), 1 = suelto
      var friccion = acople > 0 && acople < 1 && marcha !== "N";
      var total = rel * 4.1, vObjetivo = marcha === "N" || !acople ? v : rpm / total * Math.PI * 0.63 * 60 / 1000 * (marcha === "R" ? -1 : 1);
      if (marcha !== "N" && acople >= 1 && Math.abs(vObjetivo) < 6 && rpm < 1100 && marcha !== "1" && marcha !== "R") msg = "⚠️ El motor se apaga: soltaste el embrague en una marcha alta con pocas rpm.";
      v = marcha === "N" || acople === 0 ? v * 0.97 : v + (vObjetivo - v) * acople * 0.6;
      var s = "", dientes = marcha === "N" ? [0, 0] : [Math.round(36 / Math.max(rel, 0.5)), 36];
      s += '<circle cx="70" cy="70" r="40" fill="none" stroke="var(--metal)" stroke-width="10" stroke-dasharray="4 4"/><text x="70" y="74" text-anchor="middle" font-size="11" fill="currentColor">motor</text>';
      s += '<rect x="118" y="55" width="16" height="30" fill="' + (acople >= 1 ? "var(--verde)" : acople > 0 ? "var(--amarillo)" : "var(--rojo)") + '"/><text x="126" y="102" text-anchor="middle" font-size="9" fill="currentColor">embrague</text>';
      if (marcha !== "N") { var r1 = 10 + 30 / (rel + 1) * 1.6, r2 = 10 + 30 * rel / (rel + 1) * 1.2; s += '<circle cx="170" cy="70" r="' + r1 + '" fill="var(--acero)" opacity=".8"/><circle cx="' + (172 + r1 + r2) + '" cy="70" r="' + r2 + '" fill="var(--aceite)" opacity=".8"/>'; }
      else s += '<text x="215" y="74" text-anchor="middle" font-size="12" fill="currentColor">neutral: ningún engrane transmite</text>';
      el.querySelector("#s9g").innerHTML = s;
      var t = "Marcha: <b>" + (marcha === "N" ? "neutral" : marcha === "R" ? "reversa" : marcha + "ª") + "</b>" + (rel ? " · relación " + n(rel, 2) + ":1 · reducción total " + n(rel * 4.1, 1) + ":1 · par en las ruedas ≈ " + n(rel * 4.1 * 0.9, 1) + " veces el del motor" : "") + "<br>Embrague: " + (acople === 0 ? "pisado a fondo (motor desconectado)" : acople < 1 ? "en el punto de fricción (patina a propósito)" : "suelto (motor conectado)") + " · velocidad ≈ " + n(Math.abs(v), 0) + " km/h";
      if (friccion && rpm > 3500) t += "<br>⚠️ Mantener el embrague patinando con muchas rpm lo calienta y lo desgasta: huele a quemado.";
      el.querySelector("#s9o").innerHTML = t + (msg ? "<br>" + msg : "");
    }
    el.addEventListener("input", act); dibujarH(); act();
    window.SimUtil.animar(el, function (dt) { if (dt && marcha !== "N") act(); });
  };

  // S10 · Engranes planetarios
  S.S10 = function (el) {
    var Zs = 30, Zr = 78;
    el.innerHTML = '<p>Un conjunto planetario tiene un <b>sol</b> (centro), <b>satélites</b> y una <b>corona</b> (anillo exterior). Fija una pieza, mete el giro por otra y saca el resultado por la tercera.</p><div class="controles"><label>Pieza fija <select id="s10f"><option value="corona">Corona</option><option value="sol">Sol</option><option value="porta">Portasatélites</option><option value="ninguna">Ninguna (dos piezas unidas)</option></select></label><label>Entrada <select id="s10e"><option value="sol">Sol</option><option value="corona">Corona</option><option value="porta">Portasatélites</option></select></label></div><div class="lienzo"><svg id="s10s" viewBox="0 0 240 240" role="img" aria-label="Engranes planetarios"></svg></div><div class="lectura" id="s10o" aria-live="polite"></div>';
    var ang = 0, w = { sol:0, porta:0, corona:0 }, ok = true, texto = "";
    function calc() {
      var f = el.querySelector("#s10f").value, e = el.querySelector("#s10e").value; ok = true;
      // Ecuación de Willis: Zs·ws + Zr·wr = (Zs + Zr)·wp
      w = { sol:0, porta:0, corona:0 };
      if (f === "ninguna") { w = { sol:1, porta:1, corona:1 }; texto = "Con dos piezas unidas, todo el conjunto gira como un bloque: relación <b>1:1</b> (directa)."; return; }
      if (f === e) { ok = false; texto = "La pieza de entrada no puede ser la misma que la fija."; return; }
      w[e] = 1;
      var salida = ["sol", "porta", "corona"].filter(function (k) { return k !== f && k !== e; })[0];
      if (salida === "porta") w.porta = (Zs * w.sol + Zr * w.corona) / (Zs + Zr);
      if (salida === "corona") w.corona = ((Zs + Zr) * w.porta - Zs * w.sol) / Zr;
      if (salida === "sol") w.sol = ((Zs + Zr) * w.porta - Zr * w.corona) / Zs;
      var r = 1 / w[salida], tipo = r < 0 ? "<b>reversa</b>" : Math.abs(r) > 1 ? "<b>reducción</b> (más par, menos velocidad)" : "<b>sobremarcha</b> (más velocidad, menos par)";
      var NOM = { sol:"el sol", porta:"el portasatélites", corona:"la corona" };
      texto = "Fija: " + NOM[f] + ". Entrada por " + NOM[e] + ", salida por " + NOM[salida] + ": relación <b>" + n(Math.abs(r), 2) + ":1</b> → " + tipo + ".";
    }
    function dibujar() {
      var s = '<circle cx="120" cy="120" r="100" fill="none" stroke="var(--aceite)" stroke-width="14"/>';
      var ac = ang * w.corona; for (var i = 0; i < 24; i++) { var a = ac + i * Math.PI / 12; s += '<circle cx="' + (120 + 93 * Math.cos(a)) + '" cy="' + (120 + 93 * Math.sin(a)) + '" r="2.5" fill="currentColor"/>'; }
      var ap = ang * w.porta, wsat = (w.porta - w.corona) * Zr / 24;
      for (var j = 0; j < 3; j++) { var b = ap + j * 2 * Math.PI / 3, cx = 120 + 58 * Math.cos(b), cy = 120 + 58 * Math.sin(b); s += '<circle cx="' + cx + '" cy="' + cy + '" r="27" fill="var(--acero)" opacity=".75"/><line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 22 * Math.cos(ang * wsat * 3 + j)) + '" y2="' + (cy + 22 * Math.sin(ang * wsat * 3 + j)) + '" stroke="#fff" stroke-width="3"/>'; }
      s += '<path d="M' + (120 + 58 * Math.cos(ap)) + " " + (120 + 58 * Math.sin(ap)) + " L" + (120 + 58 * Math.cos(ap + 2.094)) + " " + (120 + 58 * Math.sin(ap + 2.094)) + " L" + (120 + 58 * Math.cos(ap + 4.189)) + " " + (120 + 58 * Math.sin(ap + 4.189)) + ' Z" fill="none" stroke="var(--verde)" stroke-width="3"/>';
      s += '<circle cx="120" cy="120" r="26" fill="var(--rojo)" opacity=".8"/><line x1="120" y1="120" x2="' + (120 + 22 * Math.cos(ang * w.sol)) + '" y2="' + (120 + 22 * Math.sin(ang * w.sol)) + '" stroke="#fff" stroke-width="3"/>';
      s += '<text x="120" y="236" text-anchor="middle" font-size="11" fill="currentColor">rojo: sol · azul: satélites · verde: portasatélites · café: corona</text>';
      el.querySelector("#s10s").innerHTML = s;
    }
    el.addEventListener("change", function () { calc(); el.querySelector("#s10o").innerHTML = texto; });
    calc(); el.querySelector("#s10o").innerHTML = texto;
    var red = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.SimUtil.animar(el, function (dt) { if (dt && ok && !red) { ang += dt * 1.2; dibujar(); } });
    dibujar();
  };

  // S11 · Diferencial en curva
  S.S11 = function (el) {
    el.innerHTML = '<div class="controles"><label>Volante (radio de la curva) <input type="range" id="s11g" min="-30" max="30" value="10"></label><label>Velocidad (km/h) <input type="range" id="s11v" min="5" max="80" value="30"></label><label>Diferencial <select id="s11d"><option value="abierto">Abierto</option><option value="bloqueado">Bloqueado (eje rígido)</option></select></label><label><input type="checkbox" id="s11h"> Una rueda en hielo</label></div><div class="lienzo"><svg id="s11s" viewBox="0 0 300 200" role="img" aria-label="Eje trasero en una curva"></svg></div><div class="lectura" id="s11o" aria-live="polite"></div>';
    function act() {
      var g = +el.querySelector("#s11g").value, v = +el.querySelector("#s11v").value, d = el.querySelector("#s11d").value, hielo = el.querySelector("#s11h").checked;
      var R = g === 0 ? Infinity : 300 / Math.abs(g), via = 1.55, vm = v / 3.6, rueda = 0.63 * Math.PI;
      var vi = R === Infinity ? vm : vm * (R - via / 2) / R, ve = R === Infinity ? vm : vm * (R + via / 2) / R;
      var rpmI = vi / rueda * 60, rpmE = ve / rueda * 60, rpmC = (rpmI + rpmE) / 2;
      var t = "Radio de la curva: " + (R === Infinity ? "línea recta" : n(R, 1) + " m") + ". Rueda interior: <b>" + n(rpmI, 0) + " rpm</b> · exterior: <b>" + n(rpmE, 0) + " rpm</b> · corona del diferencial: " + n(rpmC, 0) + " rpm.<br>";
      if (hielo) t += d === "abierto" ? "⚠️ Con diferencial abierto, la rueda en el hielo gira al doble y la otra se queda quieta: el carro no avanza. El diferencial manda el par por donde hay menos resistencia." : "✓ Bloqueado, las dos ruedas giran igual: la que tiene agarre empuja y el carro sale del hielo.";
      else t += d === "abierto" ? "✓ El diferencial abierto deja que la rueda exterior gire más rápido que la interior, sin arrastrar las llantas." : (R === Infinity ? "En recta no hay diferencia." : "⚠️ Bloqueado en una curva sobre asfalto, una rueda tiene que patinar: desgasta llantas, fuerza el eje y el carro «empuja» de frente. Solo se bloquea en terreno suelto.");
      var ang = g * 1.2, s = '<rect x="70" y="40" width="160" height="120" rx="12" fill="var(--panel2)" stroke="currentColor"/><line x1="90" y1="140" x2="210" y2="140" stroke="var(--metal)" stroke-width="6"/><circle cx="150" cy="140" r="14" fill="var(--aceite)"/>';
      s += '<rect x="66" y="120" width="22" height="40" rx="4" fill="' + (hielo ? "var(--aire)" : "#333") + '"/><rect x="212" y="120" width="22" height="40" rx="4" fill="#333"/>';
      s += '<g transform="rotate(' + ang + ' 77 60)"><rect x="66" y="40" width="22" height="40" rx="4" fill="#333"/></g><g transform="rotate(' + ang + ' 223 60)"><rect x="212" y="40" width="22" height="40" rx="4" fill="#333"/></g>';
      s += '<text x="77" y="185" text-anchor="middle" font-size="11" fill="currentColor">' + n(hielo && d === "abierto" ? rpmC * 2 : rpmI, 0) + '</text><text x="223" y="185" text-anchor="middle" font-size="11" fill="currentColor">' + n(hielo && d === "abierto" ? 0 : rpmE, 0) + "</text>";
      el.querySelector("#s11s").innerHTML = s; el.querySelector("#s11o").innerHTML = t;
    }
    el.addEventListener("input", act); el.addEventListener("change", act); act();
  };
})();
