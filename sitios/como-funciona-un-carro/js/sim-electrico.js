// S16 · Circuito eléctrico del carro: batería, marcha, alternador y consumos.
(function () {
  var S = window.SIMS = window.SIMS || {};
  function n(x, d) { return window.App.num(x, d); }
  S.S16 = function (el) {
    el.innerHTML = '<div class="controles"><label>Estado de la batería <select id="s16b"><option value="1">Cargada (12,6 V)</option><option value="0.6">Media carga (12,3 V)</option><option value="0.25">Descargada (12,0 V)</option><option value="0.05">Muy descargada (11,7 V)</option></select></label><label>Bornes <select id="s16t"><option value="0">Limpios y apretados</option><option value="0.03">Sulfatados</option></select></label><label>Alternador <select id="s16a"><option value="1">Funciona</option><option value="0">No carga</option></select></label></div><div class="controles"><label><input type="checkbox" id="s16f"> Faros</label><label><input type="checkbox" id="s16c"> A/C y ventilador</label><label><input type="checkbox" id="s16d"> Desempañador trasero</label><label><input type="checkbox" id="s16r"> Audio potente</label></div><div class="botones"><button class="btn peq" id="s16m">Dar marcha</button><button class="btn peq sec" id="s16o">Apagar el motor</button></div><div class="lienzo"><svg id="s16s" viewBox="0 0 420 170" role="img" aria-label="Circuito eléctrico del carro"></svg></div><div class="lectura" id="s16l" aria-live="polite"></div>';
    var motor = false, msg = "Motor apagado. Elige el estado de la batería y da marcha.";
    function consumos() { var c = 3; if (el.querySelector("#s16f").checked) c += 10; if (el.querySelector("#s16c").checked) c += 20; if (el.querySelector("#s16d").checked) c += 15; if (el.querySelector("#s16r").checked) c += 25; return c; }
    function dibujar() {
      var soc = +el.querySelector("#s16b").value, rt = +el.querySelector("#s16t").value, alt = +el.querySelector("#s16a").value, I = consumos();
      var Vbat = 11.7 + 0.9 * soc, Rint = 0.010 + (1 - soc) * 0.015 + rt, V, Ialt = 0, carga = "";
      if (motor && alt) { V = 14.2 - Math.max(0, I - 90) * 0.02; Ialt = I + (1 - soc) * 30; carga = "El alternador da " + n(Ialt, 0) + " A: alimenta los consumos y recarga la batería."; }
      else { V = Vbat - I * Rint; carga = motor ? "⚠️ El alternador no carga: todo sale de la batería. Testigo de batería encendido; el carro se apagará cuando la batería se agote." : "Motor apagado: los consumos salen de la batería (" + n(I, 0) + " A)."; }
      var svg = '<rect x="20" y="60" width="80" height="50" rx="6" fill="var(--acero)"/><text x="60" y="90" text-anchor="middle" fill="#fff" font-size="12">batería</text><text x="40" y="55" font-size="12" fill="var(--rojo)">+</text><text x="76" y="55" font-size="14" fill="currentColor">−</text>';
      svg += '<rect x="170" y="15" width="80" height="40" rx="20" fill="' + (motor && alt ? "var(--verde)" : "var(--metal)") + '"/><text x="210" y="40" text-anchor="middle" fill="#fff" font-size="11">alternador</text>';
      svg += '<rect x="170" y="115" width="80" height="40" rx="6" fill="var(--metal)"/><text x="210" y="139" text-anchor="middle" fill="#fff" font-size="11">marcha</text>';
      svg += '<rect x="320" y="60" width="85" height="50" rx="6" fill="var(--aceite)"/><text x="362" y="82" text-anchor="middle" fill="#fff" font-size="11">consumos</text><text x="362" y="98" text-anchor="middle" fill="#fff" font-size="11">' + n(I, 0) + ' A</text>';
      svg += '<path d="M40 60 L40 35 L170 35" stroke="var(--rojo)" stroke-width="3" fill="none"/><path d="M40 110 L40 135 L170 135" stroke="var(--rojo)" stroke-width="4" fill="none"/><path d="M250 35 L362 35 L362 60" stroke="var(--rojo)" stroke-width="3" fill="none"/><path d="M80 110 L80 160 L400 160 L400 110" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="4 3"/><text x="240" y="168" font-size="9" fill="currentColor">tierra al chasis (−)</text>';
      svg += '<text x="110" y="100" font-size="13" font-weight="700" fill="currentColor">' + n(V, 2) + " V</text>";
      el.querySelector("#s16s").innerHTML = svg;
      el.querySelector("#s16l").innerHTML = msg + "<br>Voltaje en el sistema: <b>" + n(V, 2) + " V</b>. " + carga + (V < 12.2 && !motor ? "<br>Con este voltaje, la batería quedará descargada pronto si dejas los consumos encendidos." : "") + (motor && alt && V > 13.5 ? "<br>✓ Entre 13,8 y 14,7 V con el motor encendido: el sistema de carga funciona." : "");
    }
    el.querySelector("#s16m").addEventListener("click", function () {
      var soc = +el.querySelector("#s16b").value, rt = +el.querySelector("#s16t").value, Vbat = 11.7 + 0.9 * soc, Rint = 0.010 + (1 - soc) * 0.015 + rt, Iarr = 180, Varr = Vbat - Iarr * Rint;
      if (motor) { msg = "El motor ya está encendido: no des marcha de nuevo (dañas la marcha y la corona del volante)."; dibujar(); return; }
      if (Varr < 8.5) { msg = "Dar marcha pide unos 180 A. El voltaje cae a <b>" + n(Math.max(Varr, 0), 1) + " V</b>: se oye «clic-clic» y la marcha no gira (o gira muy lento). " + (rt ? "Los bornes sulfatados impiden el paso de la corriente: límpialos." : "La batería no tiene carga suficiente: pasa corriente o cárgala (lección 14.7)."); }
      else if (Varr < 9.6) { msg = "La marcha gira lento (voltaje durante el arranque: " + n(Varr, 1) + " V) y el motor arranca con dificultad. Batería débil: revísala pronto."; motor = true; }
      else { msg = "La marcha gira con fuerza (voltaje durante el arranque: " + n(Varr, 1) + " V) y el motor arranca. ✓"; motor = true; }
      dibujar();
    });
    el.querySelector("#s16o").addEventListener("click", function () { motor = false; msg = "Motor apagado."; dibujar(); });
    el.addEventListener("change", dibujar); dibujar();
  };
})();
