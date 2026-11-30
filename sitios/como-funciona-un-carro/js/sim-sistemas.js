// Simulaciones de los sistemas del motor: S5 mezcla, S6 turbo, S7 ECU y sensores, S8 refrigeración, S17 escáner OBD-II.
(function () {
  var S = window.SIMS = window.SIMS || {};
  function n(x, d) { return window.App.num(x, d); }
  function barraH(etq, valor, max, color) { var p = Math.max(0, Math.min(100, valor / max * 100)); return '<div style="margin:.3rem 0"><div style="display:flex;justify-content:space-between;font-size:.88rem"><span>' + etq + "</span><b>" + n(valor, valor < 10 ? 1 : 0) + '</b></div><div class="barra"><i style="width:' + p + "%;background:" + (color || "var(--acero)") + '"></i></div></div>'; }

  // S5 · Mezcla aire-combustible
  S.S5 = function (el) {
    el.innerHTML = '<div class="controles"><label>Lambda (λ) <input type="range" id="s5l" min="0.7" max="1.3" step="0.01" value="1"></label><label>Carga del motor <select id="s5c"><option value="0.3">Ciudad (30 %)</option><option value="0.6">Carretera (60 %)</option><option value="1">Acelerador a fondo (100 %)</option></select></label></div><div class="panel" id="s5o" aria-live="polite"></div>';
    function act() {
      var l = +el.querySelector("#s5l").value, c = +el.querySelector("#s5c").value;
      var pot = 100 * c * (l < 0.88 ? 1 - (0.88 - l) * 1.6 : l <= 1 ? 1 - (l - 0.88) * 0.35 : 0.958 - (l - 1) * 1.4);
      var cons = 100 * c / l; var temp = 850 + (l > 0.9 && l < 1.12 ? 150 - Math.abs(l - 1.05) * 600 : 0) - (l < 0.9 ? (0.9 - l) * 900 : 0) + 100 * c;
      var co = l < 1 ? (1 - l) * 40 : 0.2, hc = l < 1 ? (1 - l) * 8 + 0.3 : (l > 1.15 ? (l - 1.15) * 20 : 0.3), nox = 6 * Math.exp(-Math.pow((l - 1.08) / 0.08, 2)) * c + 0.4;
      var cat = Math.abs(l - 1) <= 0.02 ? "✓ El catalizador de tres vías trabaja al máximo (λ ≈ 1)." : "✗ Lejos de λ = 1 el catalizador ya no limpia bien los tres contaminantes a la vez.";
      var txt = l < 0.9 ? "Mezcla **rica**: sobra combustible. Más consumo, hollín y CO; el motor se ahoga si sigues enriqueciendo." : l > 1.1 ? "Mezcla **pobre**: sobra aire. Ahorra algo, pero pierde potencia, sube la temperatura y aparecen tirones y detonación." : "Mezcla cercana a la ideal.";
      el.querySelector("#s5o").innerHTML = '<p class="grande">λ = ' + n(l, 2) + " · relación " + n(14.7 * l, 1) + " : 1</p><p>" + window.App.inline(txt) + "</p>" + barraH("Potencia relativa (%)", Math.max(0, pot), 100, "var(--verde)") + barraH("Consumo relativo (%)", cons, 160, "var(--aceite)") + barraH("Temperatura de escape (°C)", temp, 1100, "var(--fuego)") + barraH("CO (relativo)", co, 12, "var(--metal)") + barraH("HC sin quemar (relativo)", hc, 4, "var(--metal)") + barraH("NOx (relativo)", nox, 7, "var(--rojo)") + "<p>" + cat + "</p>";
    }
    el.addEventListener("input", act); act();
  };

  // S6 · Turbo
  S.S6 = function (el) {
    el.innerHTML = '<div class="controles"><label>rpm del motor <input type="range" id="s6r" min="800" max="6500" step="100" value="2000"></label><label>Acelerador (%) <input type="range" id="s6a" min="0" max="100" value="60"></label><label>Presión máxima de la válvula de alivio (bar) <input type="range" id="s6w" min="0.5" max="1.5" step="0.1" value="1"></label><label><input type="checkbox" id="s6f"> Manguera de presión rota</label></div><div class="lienzo"><svg id="s6s" viewBox="0 0 420 170" role="img" aria-label="Esquema del turbo"></svg></div><div class="lectura" id="s6o" aria-live="polite"></div>';
    function act() {
      var rpm = +el.querySelector("#s6r").value, a = +el.querySelector("#s6a").value / 100, w = +el.querySelector("#s6w").value, fuga = el.querySelector("#s6f").checked;
      var energia = Math.max(0, (rpm - 1200) / 2300) * a, boost = Math.min(w, 1.6 * energia * energia + 0.6 * energia); if (fuga) boost = Math.min(boost, 0.1);
      var alivio = !fuga && 1.6 * energia * energia + 0.6 * energia > w, rpmTurbo = Math.round(boost * 90000 + (energia > 0 ? 20000 : 0));
      var potencia = (rpm / 6500) * a * 100 * (1 + boost * 0.75) / 1.75;
      el.querySelector("#s6s").innerHTML = '<rect x="20" y="60" width="90" height="50" rx="8" fill="var(--metal)"/><text x="65" y="90" text-anchor="middle" font-size="12" fill="#fff">motor</text>' +
        '<circle cx="200" cy="85" r="30" fill="var(--fuego)" opacity="' + (0.3 + energia * 0.7) + '"/><text x="200" y="89" text-anchor="middle" font-size="11" fill="currentColor">turbina</text>' +
        '<circle cx="280" cy="85" r="30" fill="var(--aire)" opacity="' + (0.3 + boost * 0.5) + '"/><text x="280" y="89" text-anchor="middle" font-size="11" fill="currentColor">compresor</text><line x1="230" y1="85" x2="250" y2="85" stroke="currentColor" stroke-width="4"/>' +
        '<path d="M110 100 L170 100" stroke="var(--fuego)" stroke-width="6"/><path d="M200 115 L200 150 L400 150" fill="none" stroke="var(--fuego)" stroke-width="5"/><text x="390" y="143" text-anchor="end" font-size="11" fill="currentColor">al escape</text>' +
        '<path d="M400 30 L280 30 L280 55" fill="none" stroke="var(--aire)" stroke-width="5"/><text x="395" y="24" text-anchor="end" font-size="11" fill="currentColor">aire del filtro</text>' +
        '<path d="M310 85 L360 85 L360 50 L65 50 L65 60" fill="none" stroke="' + (fuga ? "var(--rojo)" : "var(--aire)") + '" stroke-width="5" stroke-dasharray="' + (fuga ? "6 6" : "0") + '"/><rect x="340" y="62" width="40" height="30" fill="var(--acero)" opacity=".6"/><text x="360" y="105" text-anchor="middle" font-size="10" fill="currentColor">intercooler</text>' +
        (alivio ? '<path d="M200 115 Q230 130 260 150" fill="none" stroke="var(--amarillo)" stroke-width="3"/><text x="245" y="128" font-size="10" fill="var(--amarillo)">alivio abierto</text>' : "");
      el.querySelector("#s6o").innerHTML = "Presión de soplado: <b>" + n(boost, 2) + " bar</b> · el turbo gira a unas " + n(rpmTurbo, 0) + " rpm · potencia relativa: " + n(potencia, 0) + " %<br>" +
        (fuga ? "⚠️ Con la manguera rota el aire a presión se escapa: el carro «no jala», silba y se enciende el Check Engine." : energia < 0.15 ? "A pocas rpm o con poco acelerador hay pocos gases: el turbo casi no sopla (<i>turbo lag</i>)." : alivio ? "La válvula de alivio (wastegate) desvía gases para no pasar de " + n(w, 1) + " bar y proteger el motor." : "Más gases → la turbina gira más rápido → el compresor mete más aire.");
    }
    el.addEventListener("input", act); el.addEventListener("change", act); act();
  };

  // S7 · ECU y sensores
  S.S7 = function (el) {
    el.innerHTML = '<div class="controles"><label>Acelerador (%) <input type="range" id="s7a" min="0" max="100" value="20"></label><label>rpm <input type="range" id="s7r" min="700" max="6000" step="100" value="1500"></label><label>Temperatura del motor (°C) <input type="range" id="s7t" min="-10" max="110" value="90"></label><label>Falla simulada <select id="s7f"><option value="">Ninguna</option><option value="maf">Sensor MAF sucio (lee menos aire)</option><option value="ect">Sensor de temperatura desconectado</option><option value="o2">Sensor de oxígeno lento</option><option value="fuga">Toma de aire falsa (manguera de vacío rota)</option></select></label></div><div class="panel" id="s7o" aria-live="polite"></div>';
    function act() {
      var a = +el.querySelector("#s7a").value, rpm = +el.querySelector("#s7r").value, T = +el.querySelector("#s7t").value, f = el.querySelector("#s7f").value;
      var aireReal = (0.5 + rpm / 1000 * (0.15 + a / 100 * 1.3)) * 3.6, aireMedido = f === "maf" ? aireReal * 0.8 : f === "fuga" ? aireReal * 0.88 : aireReal;
      var Tleida = f === "ect" ? -40 : T, enriq = Tleida < 60 ? 1 + (60 - Tleida) / 120 : 1;
      var combus = aireMedido / 14.7 * enriq, lambda = aireReal / (combus * 14.7);
      var stft = 0, cod = [];
      if (f === "maf" || f === "fuga") { stft = Math.min(25, (1 - aireMedido / aireReal) * 100); lambda = 1 + (stft >= 25 ? 0.05 : 0); cod.push(f === "maf" ? "P0101 (rango del MAF) o P0171 (mezcla pobre)" : "P0171 (sistema demasiado pobre, banco 1)"); }
      if (f === "ect") cod.push("P0117/P0118 (circuito del sensor de temperatura)");
      if (f === "o2") cod.push("P0133 (respuesta lenta del sensor de oxígeno)");
      var avance = Math.max(5, Math.min(38, 10 + rpm / 250 - a / 8)), pulso = combus / (rpm / 120) * 12;
      el.querySelector("#s7o").innerHTML = '<div class="rejilla dos"><div><h3>Lo que leen los sensores</h3><ul><li>MAF (aire): ' + n(aireMedido, 1) + " g/s</li><li>TPS (mariposa): " + a + " %</li><li>CKP (rpm): " + rpm + "</li><li>ECT (temperatura): " + Tleida + " °C" + (f === "ect" ? " ⚠️ lectura imposible" : "") + "</li><li>O₂: " + (lambda < 0.98 ? "rico (≈ 0,8 V)" : lambda > 1.02 ? "pobre (≈ 0,1 V)" : "oscila 0,1–0,9 V (λ ≈ 1)") + (f === "o2" ? " · cambia muy despacio" : "") + "</li></ul></div><div><h3>Lo que decide la ECU</h3><ul><li>Tiempo de inyección: " + n(pulso, 1) + " ms</li><li>Avance del encendido: " + n(avance, 0) + "° antes del PMS</li><li>Enriquecimiento en frío: " + (enriq > 1 ? "+" + n((enriq - 1) * 100, 0) + " %" : "no") + "</li><li>Corrección de corto plazo (STFT): " + (stft ? "+" + n(stft, 0) + " %" : "≈ 0 %") + "</li><li>Ventilador: " + (Tleida >= 98 || f === "ect" ? "encendido" + (f === "ect" ? " (modo de seguridad)" : "") : "apagado") + "</li></ul></div></div>" +
        (cod.length ? '<p class="recuadro taller">Check Engine encendido. Código probable: <b>' + cod.join(", ") + '</b>. Pruébalo en el <a href="#/simulacion/S17">escáner virtual</a>.</p>' : "<p>Sin códigos de falla: la ECU mantiene λ ≈ 1 en lazo cerrado.</p>");
    }
    el.addEventListener("input", act); el.addEventListener("change", act); act();
  };

  // S8 · Termostato y refrigeración
  S.S8 = function (el) {
    el.innerHTML = '<div class="controles"><button class="btn peq" id="s8on">Arrancar el motor</button><label>Carga <select id="s8c"><option value="1">Ciudad</option><option value="1.6">Subida con carga</option></select></label><label>Falla <select id="s8f"><option value="">Ninguna</option><option value="fuga">Fuga de refrigerante</option><option value="termo-c">Termostato pegado cerrado</option><option value="termo-a">Termostato pegado abierto</option><option value="vent">Ventilador sin funcionar</option></select></label><label>Velocidad del carro <input type="range" id="s8v" min="0" max="110" value="0"></label></div><div class="lienzo"><svg id="s8s" viewBox="0 0 420 160" role="img" aria-label="Circuito de refrigeración"></svg></div><div class="lectura" id="s8o" aria-live="polite"></div>';
    var T = 25, on = false, nivel = 100, t = 0;
    el.querySelector("#s8on").addEventListener("click", function () { on = !on; this.textContent = on ? "Apagar el motor" : "Arrancar el motor"; });
    window.SimUtil.animar(el, function (dt) {
      if (!dt) return; var f = el.querySelector("#s8f").value, c = +el.querySelector("#s8c").value, v = +el.querySelector("#s8v").value;
      if (f !== "fuga") nivel = Math.min(100, nivel + dt * 0); else if (on) nivel = Math.max(10, nivel - dt * 1.2);
      var abre = f === "termo-a" ? 1 : f === "termo-c" ? 0 : Math.max(0, Math.min(1, (T - 88) / 8));
      var vent = f !== "vent" && T > 98, aire = v / 110 + (vent ? 0.8 : 0.05);
      var calor = on ? 2.2 * c : 0, quita = abre * aire * (T - 25) * 0.09 * (nivel / 100) + (T - 25) * 0.004;
      if (nivel < 30) calor *= 1.5;
      T = Math.max(25, Math.min(135, T + (calor - quita) * dt * 6));
      t += dt; if (t < 0.15) return; t = 0;
      var col = T > 110 ? "var(--rojo)" : T > 100 ? "var(--amarillo)" : "var(--agua)";
      el.querySelector("#s8s").innerHTML = '<rect x="20" y="40" width="110" height="80" rx="10" fill="var(--metal)"/><text x="75" y="85" text-anchor="middle" fill="#fff" font-size="13">motor ' + Math.round(T) + ' °C</text>' +
        '<rect x="300" y="30" width="30" height="100" fill="' + col + '" opacity=".75"/><text x="315" y="148" text-anchor="middle" font-size="11" fill="currentColor">radiador</text>' +
        '<path d="M130 60 L200 60" stroke="' + col + '" stroke-width="7"/><rect x="200" y="50" width="30" height="20" fill="' + (abre > 0.05 ? "var(--verde)" : "var(--rojo)") + '"/><text x="215" y="44" text-anchor="middle" font-size="10" fill="currentColor">termostato ' + Math.round(abre * 100) + ' %</text><path d="M230 60 L300 60" stroke="' + col + '" stroke-width="' + (1 + abre * 6) + '"/>' +
        '<path d="M300 110 L130 110" stroke="var(--agua)" stroke-width="6"/><circle cx="160" cy="110" r="10" fill="var(--acero)"/><text x="160" y="135" text-anchor="middle" font-size="10" fill="currentColor">bomba</text>' +
        '<circle cx="370" cy="80" r="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="370" y="84" text-anchor="middle" font-size="10" fill="currentColor">' + (vent ? "girando" : "apagado") + '</text><text x="370" y="118" text-anchor="middle" font-size="10" fill="currentColor">ventilador</text>' +
        '<rect x="40" y="10" width="60" height="22" fill="none" stroke="currentColor"/><rect x="41" y="' + (11 + 20 * (1 - nivel / 100)) + '" width="58" height="' + (20 * nivel / 100) + '" fill="var(--agua)" opacity=".6"/><text x="110" y="25" font-size="10" fill="currentColor">depósito ' + Math.round(nivel) + " %</text>";
      var msg = T >= 115 ? "🔴 ¡Sobrecalentamiento! Apaga el aire acondicionado, enciende la calefacción, detente con seguridad y apaga el motor. No abras el radiador en caliente." : T >= 103 ? "🟡 La temperatura sube más de lo normal." : !on && T < 30 ? "Motor frío y apagado. Arráncalo." : abre < 0.05 && T < 88 ? "Calentando: el termostato está cerrado y el refrigerante circula solo por el motor." : "Temperatura normal: el termostato regula entre 88 y 96 °C.";
      if (f === "termo-a" && T < 80 && on) msg = "Termostato pegado abierto: el motor tarda mucho en calentarse y se queda frío en carretera (más consumo, calefacción débil).";
      el.querySelector("#s8o").innerHTML = msg;
    });
  };

  // S17 · Escáner OBD-II virtual
  var CASOS = [
    { t:"Compacto 2016 · tiembla en ralentí", codigos:["P0302"], datos:{ "rpm":"720 (inestable)", "Temp. refrigerante":"91 °C", "STFT banco 1":"+3 %", "LTFT banco 1":"+2 %", "Fallos cilindro 2":"38 por 1000 vueltas" }, ff:"Falla registrada a 780 rpm, 92 °C, carga 24 %.", sol:"Intercambia la bobina del cilindro 2 con la del 3. Si el código pasa a P0303, la bobina está mala; si sigue en el 2, revisa la bujía, el inyector o la compresión de ese cilindro." },
    { t:"SUV 2014 · consumo alto y tirones", codigos:["P0171"], datos:{ "rpm":"750", "Temp. refrigerante":"90 °C", "STFT banco 1":"+12 %", "LTFT banco 1":"+18 %", "MAF":"2,1 g/s en ralentí (bajo)" }, ff:"Falla registrada en ralentí, 89 °C.", sol:"La ECU está agregando mucho combustible (ajustes positivos): entra aire que el MAF no mide. Busca una manguera de vacío rota o limpia el sensor MAF con limpiador específico." },
    { t:"Sedán 2012 · solo el testigo encendido", codigos:["P0455"], datos:{ "rpm":"700", "Temp. refrigerante":"90 °C", "STFT banco 1":"0 %", "LTFT banco 1":"+1 %" }, ff:"Falla detectada tras una carga de gasolina.", sol:"Fuga grande del sistema EVAP: lo más común es el tapón de gasolina mal cerrado o con el empaque roto. Apriétalo hasta el clic, borra el código y observa si vuelve." },
    { t:"Pickup 2010 · huele a huevo podrido", codigos:["P0420"], datos:{ "rpm":"650", "O₂ banco 1 sensor 1":"oscila 0,1–0,9 V", "O₂ banco 1 sensor 2":"oscila igual que el sensor 1", "Temp. refrigerante":"92 °C" }, ff:"Falla en carretera, 2100 rpm.", sol:"Si el sensor de después del catalizador copia al de antes, el catalizador ya no almacena oxígeno: está agotado. Antes de cambiarlo, descarta fugas de escape y fallos de encendido que lo hayan dañado." },
    { t:"Hatchback 2018 · se calienta lento, calefacción débil", codigos:["P0128"], datos:{ "rpm":"740", "Temp. refrigerante":"72 °C tras 20 min en carretera", "STFT banco 1":"+2 %" }, ff:"Falla después de 20 minutos de manejo.", sol:"El motor no llega a su temperatura: el termostato está pegado abierto. Se cambia el termostato (y se rellena y purga el refrigerante)." }
  ];
  S.S17 = function (el) {
    el.innerHTML = '<p>Elige un carro, conecta el escáner y diagnostica.</p><div class="filtros">' + CASOS.map(function (c, i) { return '<button class="chip" data-i="' + i + '">' + c.t + "</button>"; }).join("") + '</div><div class="panel" id="s17p" aria-live="polite">Ningún carro seleccionado.</div>';
    var p = el.querySelector("#s17p");
    el.querySelectorAll("[data-i]").forEach(function (b) { b.addEventListener("click", function () {
      el.querySelectorAll("[data-i]").forEach(function (x) { x.classList.toggle("on", x === b); });
      var c = CASOS[+b.dataset.i];
      p.innerHTML = "<h3>" + c.t + '</h3><p>1. El conector OBD-II está bajo el tablero, del lado del conductor. Con la llave en ON, conecta el escáner.</p><div class="botones"><button class="btn peq" id="leer">Leer códigos</button><button class="btn peq sec" id="vivo">Datos en vivo</button><button class="btn peq sec" id="ff">Freeze frame</button><button class="btn peq sec" id="diag">Ver diagnóstico</button><button class="btn peq sec" id="borrar">Borrar códigos</button></div><div class="lectura" id="pant">ESCÁNER LISTO</div>';
      var pant = p.querySelector("#pant");
      p.querySelector("#leer").onclick = function () { pant.innerHTML = c.codigos.map(function (k) { var o = (window.OBD || []).filter(function (x) { return x.c === k; })[0]; return "<b>" + k + "</b> " + (o ? o.t + ' · <a href="#/obd/' + k + '">ver ficha</a>' : ""); }).join("<br>"); };
      p.querySelector("#vivo").onclick = function () { pant.innerHTML = Object.keys(c.datos).map(function (k) { return k + ": <b>" + c.datos[k] + "</b>"; }).join("<br>"); };
      p.querySelector("#ff").onclick = function () { pant.innerHTML = "Freeze frame (condiciones cuando se guardó la falla): " + c.ff; };
      p.querySelector("#diag").onclick = function () { pant.innerHTML = "<b>Interpretación:</b> " + c.sol; };
      p.querySelector("#borrar").onclick = function () { pant.innerHTML = "Códigos borrados. ⚠️ Borrar no repara: si la causa sigue, el testigo volverá a encenderse, y los monitores de preparación quedan «no listos» (en una verificación o al vender el carro se nota)."; };
    }); });
  };
})();
