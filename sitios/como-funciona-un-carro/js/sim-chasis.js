// Simulaciones del chasis: S12 frenos y ABS, S13 suspensión, S14 dirección y Ackermann, S15 alineación.
(function () {
  var S = window.SIMS = window.SIMS || {};
  function n(x, d) { return window.App.num(x, d); }
  var red = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // S12 · Frenos hidráulicos y ABS
  S.S12 = function (el) {
    el.innerHTML = '<div class="controles"><label>Fuerza en el pedal (N) <input type="range" id="s12p" min="0" max="500" value="200"></label><label><input type="checkbox" id="s12s" checked> Servofreno funcionando</label><label><input type="checkbox" id="s12a"> Aire en el líquido</label></div><div class="lectura" id="s12h" aria-live="polite"></div><h3>Frenada de emergencia a 80 km/h</h3><div class="controles"><label>Piso <select id="s12m"><option value="0.8">Seco</option><option value="0.5">Mojado</option><option value="0.2">Nieve o grava suelta</option></select></label><button class="btn peq" id="s12sin">Frenar sin ABS</button><button class="btn peq" id="s12con">Frenar con ABS</button></div><div class="lienzo"><svg id="s12c" viewBox="0 0 420 110" role="img" aria-label="Frenada"></svg></div><div class="lectura" id="s12o" aria-live="polite">Elige una frenada.</div>';
    function hid() {
      var F = +el.querySelector("#s12p").value, servo = el.querySelector("#s12s").checked, aire = el.querySelector("#s12a").checked;
      var Fmc = F * 4 * (servo ? 3.5 : 1), Amc = Math.PI * 1.1 * 1.1, P = Fmc / Amc / 10, Pef = aire ? P * 0.45 : P, Acal = Math.PI * 2.7 * 2.7, Fcal = Pef * 10 * Acal;
      el.querySelector("#s12h").innerHTML = "Palanca del pedal ×4" + (servo ? " · servofreno ×3,5" : " · <b>sin servofreno: hay que pisar muchísimo más</b>") + " → fuerza en el cilindro maestro: " + n(Fmc, 0) + " N<br>Presión en las líneas: <b>" + n(Pef, 0) + " bar</b>" + (aire ? " (⚠️ el aire se comprime: el pedal se hunde y se pierde más de la mitad)" : "") + " · fuerza de cada pistón del caliper: <b>" + n(Fcal, 0) + " N</b> (pistón de 54 mm frente a 22 mm del cilindro maestro).";
    }
    function frenar(abs) {
      var mu = +el.querySelector("#s12m").value, v = 80 / 3.6, reac = v * 1, muEf = abs ? mu * 0.95 : mu * 0.72, d = reac + v * v / (2 * muEf * 9.81);
      var t = 0, svg = el.querySelector("#s12c"), escala = 380 / 110;
      var dib = function (x, bloq) { svg.innerHTML = '<line x1="10" y1="80" x2="410" y2="80" stroke="currentColor"/><line x1="' + (10 + reac * escala) + '" y1="60" x2="' + (10 + reac * escala) + '" y2="95" stroke="var(--amarillo)" stroke-dasharray="3 3"/><text x="' + (10 + reac * escala) + '" y="105" font-size="9" fill="currentColor" text-anchor="middle">empieza a frenar</text><rect x="' + (10 + x * escala - 20) + '" y="55" width="40" height="20" rx="5" fill="var(--accent)"/>' + (bloq ? '<text x="' + (10 + x * escala) + '" y="50" font-size="10" text-anchor="middle" fill="var(--rojo)">ruedas bloqueadas: no gira</text>' : "") + '<text x="10" y="20" font-size="11" fill="currentColor">' + (abs ? "Con ABS: las ruedas siguen girando y puedes esquivar" : "Sin ABS: si bloqueas las ruedas, patinas de frente") + "</text>"; };
      el.querySelector("#s12o").innerHTML = "Distancia total: <b>" + n(d, 0) + " m</b> (reacción " + n(reac, 0) + " m + frenado " + n(d - reac, 0) + " m)." + (abs ? " El ABS suelta y aprieta cada rueda hasta 15 veces por segundo (el pedal vibra: sigue pisando fuerte)." : " Las llantas bloqueadas usan la fricción dinámica, menor, y el carro no se puede dirigir.");
      if (red) { dib(d, !abs); return; }
      var dur = 2.5; window.SimUtil.animar(svg, function (dt) { if (t > dur) return; t += dt; var f = Math.min(1, t / dur); dib(d * (1 - Math.pow(1 - f, 2)), !abs && f > reac / d); });
    }
    el.addEventListener("input", hid); el.addEventListener("change", hid); hid();
    el.querySelector("#s12sin").addEventListener("click", function () { frenar(false); });
    el.querySelector("#s12con").addEventListener("click", function () { frenar(true); });
  };

  // S13 · Suspensión en baches
  S.S13 = function (el) {
    el.innerHTML = '<div class="controles"><label>Dureza del resorte <input type="range" id="s13k" min="10" max="60" value="25"></label><label>Amortiguación <input type="range" id="s13c" min="0" max="100" value="45"></label><button class="btn peq" id="s13b">Pasar un bache</button></div><div class="lienzo"><svg id="s13s" viewBox="0 0 420 180" role="img" aria-label="Suspensión pasando un bache"></svg></div><div class="lectura" id="s13o" aria-live="polite">Pulsa «Pasar un bache».</div>';
    var y = 0, vy = 0, yr = 0, vr = 0, t = 99, maxY = 0, rebotes = 0, perdido = 0, signo = 0, hist = [];
    function dibujar() {
      var cy = 70 - y * 300, ry = 140 - yr * 300, s = '<line x1="0" y1="165" x2="420" y2="165" stroke="currentColor"/>';
      s += '<rect x="140" y="' + (cy - 30) + '" width="140" height="40" rx="8" fill="var(--accent)" opacity=".8"/><text x="210" y="' + (cy - 5) + '" text-anchor="middle" font-size="11" fill="#fff">carrocería</text>';
      var top = cy + 10, bot = ry - 22, path = "M210 " + top; for (var i = 1; i <= 8; i++) path += " L" + (i % 2 ? 198 : 222) + " " + (top + (bot - top) * i / 8); path += " L210 " + bot;
      s += '<path d="' + path + '" fill="none" stroke="var(--verde)" stroke-width="3"/><rect x="232" y="' + (top + 5) + '" width="10" height="' + Math.max(5, bot - top - 10) + '" fill="var(--metal)"/>';
      s += '<circle cx="210" cy="' + ry + '" r="22" fill="#333"/><circle cx="210" cy="' + ry + '" r="9" fill="var(--metal)"/>';
      s += '<polyline points="' + hist.map(function (h, k) { return (10 + k * 2) + "," + (40 - h * 200); }).join(" ") + '" fill="none" stroke="var(--acero)" stroke-width="2"/><text x="10" y="12" font-size="10" fill="currentColor">movimiento de la carrocería</text>';
      el.querySelector("#s13s").innerHTML = s;
    }
    el.querySelector("#s13b").addEventListener("click", function () { t = 0; maxY = 0; rebotes = 0; perdido = 0; signo = 0; hist = []; });
    window.SimUtil.animar(el, function (dt) {
      if (!dt) return; dt = Math.min(dt, 0.02);
      var k = +el.querySelector("#s13k").value * 1000, c = +el.querySelector("#s13c").value * 60, m = 350, mr = 40, kt = 200000;
      var piso = t < 0.15 ? 0.06 * Math.sin(t / 0.15 * Math.PI) : 0; t += dt;
      for (var i = 0; i < 10; i++) { var h = dt / 10, fs = k * (yr - y) + c * (vr - vy), ft = kt * Math.max(-0.5, piso - yr); vy += fs / m * h; vr += (ft - fs) / mr * h; y += vy * h; yr += vr * h; if (piso - yr < -0.002) perdido += h; }
      if (t < 4) { hist.push(y); if (hist.length > 200) hist.shift(); if (Math.abs(y) > maxY) maxY = Math.abs(y); var sg = vy > 0 ? 1 : -1; if (sg !== signo && Math.abs(y) > 0.003) { rebotes++; signo = sg; } }
      dibujar();
      if (t > 0.5 && t < 4.1) {
        var cc = +el.querySelector("#s13c").value, kk = +el.querySelector("#s13k").value;
        el.querySelector("#s13o").innerHTML = "Movimiento máximo de la carrocería: " + n(maxY * 1000, 0) + " mm · oscilaciones: " + Math.ceil(rebotes / 2) + " · tiempo con la llanta sin tocar bien el piso: " + n(perdido * 1000, 0) + " ms<br>" + (cc < 20 ? "⚠️ Amortiguador gastado: la carrocería rebota varias veces y la llanta pierde contacto (menos frenado y control)." : cc > 85 ? "Amortiguación muy dura: casi no rebota, pero transmite los golpes a la carrocería (incómodo)." : "✓ Amortiguación adecuada: uno o dos movimientos y se estabiliza.") + (kk > 45 ? " Resorte muy duro: menos balanceo en curvas, más golpes." : kk < 15 ? " Resorte muy suave: cómodo, pero se hunde mucho con carga y en curvas." : "");
      }
    });
    dibujar();
  };

  // S14 · Dirección y Ackermann
  S.S14 = function (el) {
    el.innerHTML = '<div class="controles"><label>Giro del volante (°) <input type="range" id="s14v" min="-540" max="540" step="10" value="180"></label><label>Relación de la dirección <select id="s14r"><option value="16">16:1 (carro)</option><option value="20">20:1 (pickup)</option><option value="12">12:1 (deportivo)</option></select></label></div><div class="lienzo"><svg id="s14s" viewBox="0 0 300 220" role="img" aria-label="Ruedas delanteras girando"></svg></div><div class="lectura" id="s14o" aria-live="polite"></div>';
    function act() {
      var vol = +el.querySelector("#s14v").value, rel = +el.querySelector("#s14r").value, L = 2.6, via = 1.5;
      var medio = Math.max(-38, Math.min(38, vol / rel)), R = Math.abs(medio) < 0.5 ? Infinity : L / Math.tan(Math.abs(medio) * Math.PI / 180);
      var ai = R === Infinity ? 0 : Math.atan(L / (R - via / 2)) * 180 / Math.PI, ae = R === Infinity ? 0 : Math.atan(L / (R + via / 2)) * 180 / Math.PI, sg = medio < 0 ? -1 : 1;
      var izq = sg > 0 ? ai : ae, der = sg > 0 ? ae : ai;
      var s = '<rect x="90" y="40" width="120" height="160" rx="14" fill="var(--panel2)" stroke="currentColor"/><line x1="100" y1="70" x2="200" y2="70" stroke="var(--metal)" stroke-width="5"/>';
      s += '<g transform="rotate(' + (sg * izq) + ' 95 70)"><rect x="84" y="50" width="22" height="40" rx="4" fill="#333"/></g><g transform="rotate(' + (sg * der) + ' 205 70)"><rect x="194" y="50" width="22" height="40" rx="4" fill="#333"/></g>';
      s += '<rect x="84" y="160" width="22" height="40" rx="4" fill="#333"/><rect x="194" y="160" width="22" height="40" rx="4" fill="#333"/>';
      s += '<g transform="translate(150 125) rotate(' + vol + ')"><circle r="22" fill="none" stroke="currentColor" stroke-width="5"/><line x1="0" y1="-22" x2="0" y2="0" stroke="currentColor" stroke-width="4"/></g><text x="150" y="160" text-anchor="middle" font-size="10" fill="currentColor">volante</text>';
      el.querySelector("#s14s").innerHTML = s;
      el.querySelector("#s14o").innerHTML = "Volante: " + vol + "° · ángulo medio de las ruedas: " + n(Math.abs(medio), 1) + "°<br>" + (R === Infinity ? "En línea recta, las dos ruedas apuntan igual." : "Rueda interior: <b>" + n(ai, 1) + "°</b> · exterior: <b>" + n(ae, 1) + "°</b>. La interior gira más porque recorre un círculo más pequeño (geometría de Ackermann). Radio de giro ≈ <b>" + n(R, 1) + " m</b>.") + (Math.abs(vol / rel) >= 38 ? "<br>Llegaste al tope: no lo mantengas forzado con dirección hidráulica (la bomba trabaja al máximo)." : "");
    }
    el.addEventListener("input", act); el.addEventListener("change", act); act();
  };

  // S15 · Alineación
  S.S15 = function (el) {
    el.innerHTML = '<div class="controles"><label>Convergencia total (mm, + hacia adentro) <input type="range" id="s15t" min="-8" max="8" step="0.5" value="1"></label><label>Camber (°, − hacia adentro arriba) <input type="range" id="s15c" min="-4" max="3" step="0.25" value="-0.5"></label><label>Caster (°) <input type="range" id="s15k" min="0" max="8" step="0.5" value="4"></label></div><div class="lienzo"><svg id="s15s" viewBox="0 0 420 170" role="img" aria-label="Ángulos de alineación y desgaste"></svg></div><div class="lectura" id="s15o" aria-live="polite"></div>';
    function act() {
      var to = +el.querySelector("#s15t").value, ca = +el.querySelector("#s15c").value, k = +el.querySelector("#s15k").value;
      var s = '<text x="60" y="15" text-anchor="middle" font-size="11" fill="currentColor">vista superior</text><text x="200" y="15" text-anchor="middle" font-size="11" fill="currentColor">vista frontal</text><text x="340" y="15" text-anchor="middle" font-size="11" fill="currentColor">desgaste de la banda</text>';
      var at = to * 1.6;
      s += '<g transform="rotate(' + at + ' 35 85)"><rect x="25" y="55" width="20" height="60" rx="4" fill="#333"/></g><g transform="rotate(' + (-at) + ' 85 85)"><rect x="75" y="55" width="20" height="60" rx="4" fill="#333"/></g><text x="60" y="140" text-anchor="middle" font-size="10" fill="currentColor">frente ↑</text>';
      s += '<line x1="200" y1="30" x2="200" y2="150" stroke="currentColor" stroke-dasharray="3 3"/><g transform="rotate(' + (-ca * 4) + ' 200 140)"><rect x="185" y="60" width="30" height="80" rx="5" fill="#333"/></g><text x="235" y="150" font-size="9" fill="currentColor">← centro del carro</text>';
      var dentro = Math.max(0, -ca - 0.5) * 18 + Math.max(0, -to - 1) * 8, fuera = Math.max(0, ca) * 18 + Math.max(0, to - 2) * 8;
      for (var i = 0; i < 8; i++) { var pos = i / 7, gasto = 0.25 + dentro * (1 - pos) + fuera * pos; s += '<rect x="' + (300 + i * 10) + '" y="' + (40 + Math.min(70, gasto * 6)) + '" width="9" height="' + (110 - Math.min(70, gasto * 6)) + '" fill="var(--metal)"/>'; }
      s += '<text x="300" y="165" font-size="9" fill="currentColor">interior</text><text x="380" y="165" font-size="9" fill="currentColor" text-anchor="end">exterior</text>';
      el.querySelector("#s15s").innerHTML = s;
      var t = [];
      t.push(Math.abs(to - 1) <= 1.5 ? "✓ Convergencia dentro de lo normal." : to > 2.5 ? "⚠️ Demasiada convergencia: desgaste en «escalón» o en la orilla exterior, más consumo." : "⚠️ Divergencia: desgaste en la orilla interior y dirección nerviosa.");
      t.push(ca < -1.5 ? "⚠️ Mucho camber negativo: la orilla interior se gasta rápido (típico de un carro muy rebajado)." : ca > 0.5 ? "⚠️ Camber positivo: se gasta la orilla exterior (típico de brazos o rótulas dañados)." : "✓ Camber normal.");
      t.push(k < 2 ? "⚠️ Poco caster: el volante no regresa solo al centro y el carro es inestable en carretera." : k > 7 ? "Mucho caster: muy estable, pero la dirección se siente pesada." : "✓ Caster normal: el volante regresa solo al salir de la curva.");
      el.querySelector("#s15o").innerHTML = t.join("<br>");
    }
    el.addEventListener("input", act); act();
  };
})();
