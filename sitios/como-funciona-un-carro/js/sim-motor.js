// Simulaciones del motor: S1 mapa del carro, S2 motor de 4 tiempos, S3 gasolina frente a diésel, S4 configuraciones.
(function () {
  var S = window.SIMS = window.SIMS || {}, D = window.Diagramas;
  function n(x, d) { return window.App.num(x, d); }
  function animar(el, paso) { // bucle de animación que se detiene al salir de la página
    var ultimo = null, vivo = true;
    function bucle(t) { if (!vivo || !document.body.contains(el)) return; var dt = ultimo === null ? 0 : Math.min(0.05, (t - ultimo) / 1000); ultimo = t; paso(dt); requestAnimationFrame(bucle); }
    requestAnimationFrame(bucle); return function () { vivo = false; };
  }
  window.SimUtil = { animar: animar };
  var reducido = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // S1 · Mapa interactivo
  var INFO = {
    motor: ["Motor", "Quema la mezcla de aire y combustible y convierte el calor en giro del cigüeñal.", "3.1"],
    radiador: ["Radiador", "Enfría el refrigerante que sale caliente del motor, con ayuda del aire y del ventilador.", "7.4"],
    bateria: ["Batería", "Guarda energía eléctrica para arrancar y alimenta la electrónica con el motor apagado.", "14.2"],
    transmision: ["Transmisión (caja)", "Cambia la relación entre las vueltas del motor y las de las ruedas: fuerza para arrancar, velocidad en carretera.", "9.1"],
    flecha: ["Flecha cardán", "Lleva el giro de la caja al diferencial trasero en carros de tracción trasera y 4x4.", "10.8"],
    escape: ["Escape", "Saca los gases del motor, los limpia en el catalizador y reduce el ruido en el silenciador.", "8.1"],
    tanque: ["Tanque de combustible", "Guarda la gasolina o el diésel; dentro está la bomba que lo envía al motor.", "5.1"],
    "rueda-del": ["Rueda delantera", "Llanta y rin. Aquí también están el freno, la suspensión y la dirección.", "13.1"],
    "rueda-tra": ["Rueda trasera", "En este carro recibe la fuerza del motor a través del diferencial.", "10.7"],
    frenos: ["Frenos", "Convierten el movimiento en calor por fricción para detener el carro.", "11.1"],
    suspension: ["Suspensión", "Resortes y amortiguadores que mantienen la llanta pegada al piso y absorben los baches.", "12.1"],
    direccion: ["Dirección", "El volante mueve la cremallera o la caja de dirección, que gira las ruedas delanteras.", "12.6"],
    "tapon-aceite": ["Tapón de llenado de aceite", "Por aquí se agrega aceite al motor. Suele tener el dibujo de una aceitera.", "18.3"],
    bayoneta: ["Bayoneta (varilla del aceite)", "Sirve para medir el nivel del aceite con el motor apagado y en piso plano. Suele tener el mango amarillo.", "7.1"],
    banda: ["Banda de accesorios", "Mueve el alternador, la bomba de agua, el compresor del aire acondicionado y a veces la dirección hidráulica.", "18.10"],
    fusibles: ["Caja de fusibles", "Protege los circuitos eléctricos. La tapa trae el diagrama de cada fusible.", "14.5"],
    refrigerante: ["Depósito de refrigerante", "Muestra el nivel del refrigerante entre MIN y MAX. Se revisa en frío.", "7.4"],
    "liq-frenos": ["Depósito de líquido de frenos", "Normalmente está frente al conductor, sobre el cilindro maestro. El nivel debe estar entre MIN y MAX.", "11.5"],
    limpiadores: ["Depósito de los limpiadores", "Agua con limpiador para el parabrisas. Tiene el dibujo de un parabrisas con chorro.", "18.3"],
    "filtro-aire": ["Caja del filtro de aire", "Limpia el aire antes de que entre al motor.", "5.5"]
  };
  S.S1 = function (el) {
    el.innerHTML = '<div class="botones"><button class="btn peq" data-v="carro-sistemas">Vista lateral</button><button class="btn peq sec" data-v="bajo-cofre">Bajo el cofre</button></div><div class="lienzo" id="s1d"></div><div class="lectura" id="s1i" aria-live="polite">Toca una parte del dibujo.</div>';
    var cont = el.querySelector("#s1d"), info = el.querySelector("#s1i");
    function ver(v) {
      cont.innerHTML = D[v]({ hot: true });
      el.querySelectorAll("[data-v]").forEach(function (b) { b.classList.toggle("sec", b.dataset.v !== v); });
      cont.querySelectorAll(".hot").forEach(function (h) { h.setAttribute("tabindex", "0"); h.setAttribute("role", "button");
        function elegir() { cont.querySelectorAll(".hot").forEach(function (x) { x.classList.remove("sel"); }); h.classList.add("sel"); var i = INFO[h.getAttribute("data-p")]; if (i) info.innerHTML = "<b>" + i[0] + ":</b> " + i[1] + ' <a href="#/leccion/' + i[2] + '">Lección ' + i[2] + "</a>"; }
        h.addEventListener("click", elegir); h.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(); } });
        var i = INFO[h.getAttribute("data-p")]; if (i) h.setAttribute("aria-label", i[0]);
      });
    }
    el.querySelectorAll("[data-v]").forEach(function (b) { b.addEventListener("click", function () { ver(b.dataset.v); info.textContent = "Toca una parte del dibujo."; }); });
    ver("carro-sistemas");
  };

  // S2 · Motor de 4 tiempos
  S.S2 = function (el) {
    el.innerHTML = '<div class="lienzo"><svg id="s2" viewBox="0 0 300 330" role="img" aria-label="Cilindro animado del motor"></svg></div><div class="controles"><label>Velocidad de la animación <input type="range" id="s2v" min="0" max="100" value="' + (reducido ? 0 : 25) + '"></label><button class="btn peq sec" id="s2p">' + (reducido ? "▶ Reproducir" : "⏸ Pausa") + '</button><button class="btn peq sec" id="s2s">Avanzar 45°</button></div><div class="lectura" id="s2l" aria-live="polite"></div><p>La animación va muy lenta a propósito: a 3000 rpm real, cada ciclo completo dura solo 0,04 segundos.</p>';
    var svg = el.querySelector("#s2"), ang = 0, pausa = reducido, vel = el.querySelector("#s2v");
    var NOM = ["Admisión: el pistón baja, la válvula de admisión está abierta y entra la mezcla de aire y combustible.", "Compresión: las dos válvulas cerradas; el pistón sube y comprime la mezcla.", "Explosión (trabajo): la bujía enciende la mezcla, los gases empujan el pistón hacia abajo. Es el único tiempo que produce fuerza.", "Escape: la válvula de escape se abre y el pistón sube empujando los gases quemados hacia fuera."];
    function dibujar() {
      var a = ang % 720, th = a * Math.PI / 180, r = 40, l = 110, cx = 150, cy = 270;
      var y = cy - (r * Math.cos(th) + Math.sqrt(l * l - Math.pow(r * Math.sin(th), 2)));
      var px = cx + r * Math.sin(th), py = cy - r * Math.cos(th), fase = Math.floor(a / 180);
      var adm = fase === 0 ? 10 : 0, esc = fase === 3 ? 10 : 0, chispa = a >= 350 && a <= 380;
      var gas = fase === 0 ? "var(--aire)" : fase === 1 ? "var(--aire)" : fase === 2 ? "var(--fuego)" : "#888";
      var op = fase === 2 ? 0.55 : 0.3;
      svg.innerHTML = '<rect x="95" y="40" width="110" height="170" fill="var(--panel2)" stroke="currentColor" stroke-width="3"/>' +
        '<rect x="98" y="44" width="104" height="' + (y - 44) + '" fill="' + gas + '" opacity="' + op + '"/>' +
        '<path d="M60 30 L110 30 L110 44" fill="none" stroke="var(--aire)" stroke-width="10"/><path d="M190 44 L190 30 L240 30" fill="none" stroke="var(--fuego)" stroke-width="10"/>' +
        '<line x1="118" y1="' + (10 + adm) + '" x2="118" y2="' + (44 + adm) + '" stroke="var(--aire)" stroke-width="5"/><line x1="106" y1="' + (44 + adm) + '" x2="130" y2="' + (44 + adm) + '" stroke="var(--aire)" stroke-width="5"/>' +
        '<line x1="182" y1="' + (10 + esc) + '" x2="182" y2="' + (44 + esc) + '" stroke="var(--fuego)" stroke-width="5"/><line x1="170" y1="' + (44 + esc) + '" x2="194" y2="' + (44 + esc) + '" stroke="var(--fuego)" stroke-width="5"/>' +
        '<rect x="144" y="14" width="12" height="32" fill="#ddd" stroke="#555"/>' + (chispa ? '<circle cx="150" cy="52" r="10" fill="#ffd400"/>' : "") +
        '<rect x="100" y="' + y + '" width="100" height="40" rx="4" fill="var(--metal)"/><line x1="150" y1="' + (y + 22) + '" x2="' + px + '" y2="' + py + '" stroke="#555" stroke-width="10" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#444" stroke-width="6"/><circle cx="' + px + '" cy="' + py + '" r="7" fill="#444"/>' +
        '<text x="35" y="22" font-size="11" fill="var(--aire)">admisión</text><text x="215" y="22" font-size="11" fill="var(--fuego)">escape</text><text x="150" y="325" font-size="12" text-anchor="middle" fill="currentColor">cigüeñal</text>';
      el.querySelector("#s2l").innerHTML = "<b>Tiempo " + (fase + 1) + " de 4.</b> " + NOM[fase] + "<br>Ángulo del cigüeñal: " + Math.round(a) + "° de 720° (dos vueltas por ciclo).";
    }
    el.querySelector("#s2p").addEventListener("click", function () { pausa = !pausa; this.textContent = pausa ? "▶ Reproducir" : "⏸ Pausa"; });
    el.querySelector("#s2s").addEventListener("click", function () { ang = (Math.floor(ang / 45) + 1) * 45; dibujar(); });
    animar(el, function (dt) { if (!pausa && dt) { ang += dt * (+vel.value) * 3; dibujar(); } });
    dibujar();
  };

  // S3 · Gasolina frente a diésel
  S.S3 = function (el) {
    el.innerHTML = '<div class="controles"><label>Relación de compresión <input type="range" id="s3r" min="6" max="22" step="0.5" value="10"></label><label>Octanaje de la gasolina <select id="s3o"><option value="87">87 (regular)</option><option value="91">91–92 (premium)</option></select></label></div><div class="lienzo"><svg id="s3" viewBox="0 0 420 230" role="img" aria-label="Curvas de par de gasolina y diésel"></svg></div><div class="lectura" id="s3l" aria-live="polite"></div>';
    var svg = el.querySelector("#s3");
    // Curvas de par típicas (porcentaje del máximo) para motores de tamaño parecido.
    var gas = [[1000, 70], [2000, 85], [3000, 95], [4000, 100], [5000, 97], [6000, 85], [6500, 78]], die = [[1000, 72], [1500, 95], [2000, 100], [2500, 100], [3000, 94], [4000, 78], [4500, 65]];
    function pts(c, f) { return c.map(function (p) { return (40 + (p[0] - 1000) / 5500 * 360) + "," + (200 - p[1] * f * 1.5); }).join(" "); }
    function act() {
      var rc = +el.querySelector("#s3r").value, oct = +el.querySelector("#s3o").value;
      var T = (25 + 273.15) * Math.pow(rc, 0.35) - 273.15; // aproximación con pérdidas de calor
      var detona = rc > (oct >= 91 ? 13 : 11.5), autoign = T > 480;
      svg.innerHTML = '<line x1="40" y1="200" x2="400" y2="200" stroke="currentColor"/><line x1="40" y1="200" x2="40" y2="20" stroke="currentColor"/><text x="220" y="225" font-size="11" text-anchor="middle" fill="currentColor">rpm (1000 a 6500)</text><text x="12" y="110" font-size="11" fill="currentColor" transform="rotate(-90 12 110)">par</text>' +
        '<polyline points="' + pts(gas, 0.9) + '" fill="none" stroke="var(--acero)" stroke-width="3"/><polyline points="' + pts(die, 1.25) + '" fill="none" stroke="var(--aceite)" stroke-width="3"/>' +
        '<text x="300" y="60" font-size="12" fill="var(--aceite)">diésel: mucho par abajo</text><text x="290" y="110" font-size="12" fill="var(--acero)">gasolina: sube de vueltas</text>';
      var t = "Con una compresión de " + n(rc, 1) + ":1 el aire llega a unos <b>" + n(T, 0) + " °C</b> al final de la compresión. ";
      if (rc < 14) t += detona ? "⚠️ Con gasolina de " + oct + " octanos hay riesgo de <b>detonación</b> (cascabeleo): la mezcla se enciende sola antes de la chispa." : "✓ Rango típico de un motor de <b>gasolina</b>: la mezcla no se enciende sola y espera la chispa de la bujía.";
      else t += autoign ? "✓ Rango de un <b>diésel</b>: el aire está tan caliente que el combustible inyectado se enciende solo, sin bujía." : "Compresión alta, pero todavía insuficiente para un diésel fiable en frío (por eso los diésel usan bujías incandescentes al arrancar).";
      el.querySelector("#s3l").innerHTML = t + "<br>Gasolina: 9–13:1 y encendido por chispa · Diésel: 15–22:1 y encendido por compresión.";
    }
    el.addEventListener("input", act); act();
  };

  // S4 · Configuraciones y orden de encendido
  var CONF = {
    L3: { t:"3 en línea", ord:[1, 2, 3], pos:function (i) { return [80 + i * 90, 100]; } },
    L4: { t:"4 en línea", ord:[1, 3, 4, 2], pos:function (i) { return [60 + i * 75, 100]; } },
    L6: { t:"6 en línea", ord:[1, 5, 3, 6, 2, 4], pos:function (i) { return [40 + i * 58, 100]; } },
    V6: { t:"V6", ord:[1, 2, 3, 4, 5, 6], pos:function (i) { return [80 + Math.floor(i / 2) * 100, i % 2 ? 140 : 60]; } },
    V8: { t:"V8 (orden de un V8 clásico de pickup)", ord:[1, 8, 4, 3, 6, 5, 7, 2], pos:function (i) { return [60 + (i % 4) * 85, i < 4 ? 60 : 140]; } },
    B4: { t:"Bóxer de 4 (cilindros opuestos)", ord:[1, 3, 2, 4], pos:function (i) { return [110 + Math.floor(i / 2) * 130, i % 2 ? 150 : 50]; } }
  };
  S.S4 = function (el) {
    el.innerHTML = '<div class="filtros">' + Object.keys(CONF).map(function (k, i) { return '<button class="chip' + (i === 1 ? " on" : "") + '" data-k="' + k + '">' + CONF[k].t + "</button>"; }).join("") + '</div><div class="lienzo"><svg id="s4" viewBox="0 0 420 200" role="img" aria-label="Cilindros encendiendo en orden"></svg></div><div class="controles"><label>Velocidad <input type="range" id="s4v" min="0" max="10" value="' + (reducido ? 0 : 3) + '"></label></div><div class="lectura" id="s4l" aria-live="polite"></div>';
    var k = "L4", t = 0, svg = el.querySelector("#s4");
    function dibujar() {
      var c = CONF[k], z = c.ord.length, act = c.ord[Math.floor(t) % z], s = "";
      if (k === "V6" || k === "V8") s += '<text x="10" y="64" font-size="11" fill="currentColor">banco A</text><text x="10" y="144" font-size="11" fill="currentColor">banco B</text>';
      for (var i = 0; i < z; i++) { var p = c.pos(i), num = i + 1, on = num === act;
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="' + (on ? "var(--fuego)" : "var(--panel2)") + '" stroke="currentColor" stroke-width="2"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + (on ? "#fff" : "currentColor") + '">' + num + "</text>"; }
      svg.innerHTML = s + '<line x1="20" y1="100" x2="400" y2="100" stroke="var(--metal)" stroke-width="4" opacity=".4"/>';
      el.querySelector("#s4l").innerHTML = "<b>" + c.t + "</b> · orden de encendido: " + c.ord.join("-") + " · ahora explota el cilindro <b>" + act + "</b>. En un motor de 4 tiempos cada cilindro explota una vez cada 2 vueltas, así que hay una explosión cada " + (720 / z) + "° de giro del cigüeñal.";
    }
    el.querySelectorAll("[data-k]").forEach(function (b) { b.addEventListener("click", function () { k = b.dataset.k; t = 0; el.querySelectorAll("[data-k]").forEach(function (x) { x.classList.toggle("on", x === b); }); dibujar(); }); });
    animar(el, function (dt) { var v = +el.querySelector("#s4v").value; if (v && dt) { var antes = Math.floor(t); t += dt * v * 0.6; if (Math.floor(t) !== antes) dibujar(); } });
    dibujar();
  };
})();
