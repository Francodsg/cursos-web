// Simulaciones de energía: S5 (sistemas de energía en el ejercicio), S6 (glucosa en sangre según
// la comida) y S7 (cafeína en sangre). Curvas orientativas, no datos de una persona real.
(function () {
  "use strict";
  var S = window.SIMS;
  function f1(n) { return (Math.round(n * 10) / 10).toString().replace(".", ","); }

  // ---------- S5 · Sistemas de energía ----------
  // Aporte relativo de cada sistema según la duración del esfuerzo máximo (en segundos).
  function aportes(seg) {
    var fosf = Math.exp(-seg / 8), gluc = Math.exp(-Math.pow(Math.log(seg / 45), 2) / 1.6), aer = 1 - Math.exp(-seg / 110);
    var tot = fosf + gluc + aer; return { fosfocreatina: fosf / tot, anaerobico: gluc / tot, aerobico: aer / tot };
  }
  S.aportes = aportes;
  var ACT = [["Salto o lanzamiento", 3], ["Carrera de 100 m", 11], ["Subir 4 pisos corriendo", 40], ["Carrera de 400 m", 55], ["Carrera de 1,5 km", 300], ["Carrera de 5 km", 1500], ["Caminata de 1 hora", 3600]];
  S.S5 = function (el) {
    el.innerHTML = '<div class="chip-grupo" role="group" aria-label="Actividad">' + ACT.map(function (a, i) { return '<button type="button" class="chip" data-i="' + i + '">' + a[0] + "</button>"; }).join("") + '</div><svg class="sim-lienzo s5svg" viewBox="0 0 620 160" role="img" aria-label="Aporte de cada sistema de energía"></svg><div class="sim-lectura s5txt" aria-live="polite"></div>';
    var NOM = [["fosfocreatina", "Fosfocreatina (inmediato)", "var(--calido)"], ["anaerobico", "Glucólisis anaeróbica (rápido, produce lactato)", "var(--sangre)"], ["aerobico", "Aeróbico con oxígeno (lento pero casi ilimitado)", "var(--accent)"]];
    function pintar(i) {
      var a = ACT[i], p = aportes(a[1]), x = 20, s = "";
      NOM.forEach(function (n, k) { var w = p[n[0]] * 580; s += '<rect x="' + x + '" y="30" width="' + w + '" height="50" fill="' + n[2] + '"/>' + '<rect x="20" y="' + (95 + k * 20) + '" width="12" height="12" fill="' + n[2] + '"/><text x="38" y="' + (105 + k * 20) + '" font-size="12" fill="currentColor">' + n[1] + ": " + Math.round(p[n[0]] * 100) + " %</text>"; x += w; });
      el.querySelector(".s5svg").innerHTML = '<text x="20" y="20" font-size="13" fill="currentColor">' + a[0] + " (unos " + (a[1] < 120 ? a[1] + " s" : Math.round(a[1] / 60) + " min") + ")</text>" + s;
      el.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", +c.getAttribute("data-i") === i); });
      el.querySelector(".s5txt").textContent = "Los tres sistemas recargan ATP al mismo tiempo; cambia cuál aporta más.\n" + (a[1] < 15 ? "Esfuerzo explosivo: manda la fosfocreatina, que se agota en segundos." : a[1] < 120 ? "Esfuerzo muy intenso de menos de 2 min: la glucólisis anaeróbica da energía rápida, y por eso aparece la sensación de «quemazón»." : "Esfuerzo largo: el sistema aeróbico usa oxígeno para quemar glucosa y grasa en las mitocondrias.") + "\nValores aproximados para un esfuerzo hecho al máximo posible durante ese tiempo.";
    }
    el.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) pintar(+b.getAttribute("data-i")); });
    pintar(1);
  };

  // ---------- S6 · Glucosa ----------
  // Curva de glucosa (mg/dL) en 3 horas: subida según azúcar rápido y bajada; la fibra, la proteína y la grasa la aplanan.
  var COMIDAS = [
    { t: "Refresco de 600 mL solo", rap: 1, lento: 0, freno: 0 },
    { t: "Pan dulce y jugo", rap: 0.85, lento: 0.2, freno: 0.1 },
    { t: "Cereal azucarado con leche", rap: 0.7, lento: 0.25, freno: 0.25 },
    { t: "Huevo con tortilla o pan integral y fruta", rap: 0.25, lento: 0.5, freno: 0.7 },
    { t: "Avena con leche y nueces", rap: 0.2, lento: 0.55, freno: 0.75 },
    { t: "Frijoles con arroz, verdura y pollo", rap: 0.15, lento: 0.6, freno: 0.85 }
  ];
  function curva(c) {
    var pts = [];
    for (var m = 0; m <= 180; m += 5) {
      var picoR = 75 * c.rap * (1 - 0.5 * c.freno), r = picoR * (m / 30) * Math.exp(1 - m / 30);
      var lento = 35 * c.lento * (m / 70) * Math.exp(1 - m / 70);
      var rebote = c.rap > 0.6 && c.freno < 0.3 ? -22 * c.rap * Math.max(0, Math.sin(Math.PI * (m - 80) / 100)) * (m > 80 ? 1 : 0) : 0;
      pts.push({ m: m, g: 90 + r + lento + rebote });
    }
    return pts;
  }
  S.curva = curva; S.COMIDAS = COMIDAS;
  S.S6 = function (el) {
    el.innerHTML = '<div class="campos"><div class="campo"><label for="s6a">Comida A</label><select id="s6a">' + COMIDAS.map(function (c, i) { return '<option value="' + i + '">' + c.t + "</option>"; }).join("") + '</select></div><div class="campo"><label for="s6b">Comida B</label><select id="s6b">' + COMIDAS.map(function (c, i) { return '<option value="' + i + '"' + (i === 3 ? " selected" : "") + ">" + c.t + "</option>"; }).join("") + '</select></div></div><svg class="sim-lienzo s6svg" viewBox="0 0 620 230" role="img" aria-label="Curvas de glucosa en sangre de dos comidas"></svg><div class="sim-lectura s6txt" aria-live="polite"></div>';
    function pintar() {
      var A = COMIDAS[+el.querySelector("#s6a").value], Bc = COMIDAS[+el.querySelector("#s6b").value];
      var X = function (m) { return 50 + m / 180 * 550; }, Y = function (g) { return 200 - (g - 50) * 1.3; };
      var s = [70, 100, 140, 180].map(function (g) { return '<line x1="50" x2="600" y1="' + Y(g) + '" y2="' + Y(g) + '" stroke="currentColor" stroke-opacity=".15"/><text x="8" y="' + (Y(g) + 4) + '" font-size="11" fill="currentColor">' + g + "</text>"; }).join("");
      for (var m = 0; m <= 180; m += 30) s += '<text x="' + (X(m) - 10) + '" y="222" font-size="11" fill="currentColor">' + m + " min</text>";
      function linea(c, col) { var p = curva(c); return '<path d="' + p.map(function (q, i) { return (i ? "L" : "M") + X(q.m).toFixed(1) + " " + Y(q.g).toFixed(1); }).join("") + '" fill="none" stroke="' + col + '" stroke-width="3"/>'; }
      s += linea(A, "var(--sangre)") + linea(Bc, "var(--accent)") + '<text x="60" y="16" font-size="12" fill="var(--sangre)">— A</text><text x="110" y="16" font-size="12" fill="var(--accent)">— B</text><text x="160" y="16" font-size="11" fill="currentColor">glucosa (mg/dL)</text>';
      el.querySelector(".s6svg").innerHTML = s;
      function pico(c) { return Math.max.apply(null, curva(c).map(function (q) { return q.g; })); }
      function min(c) { return Math.min.apply(null, curva(c).map(function (q) { return q.g; })); }
      el.querySelector(".s6txt").textContent = "A: pico " + Math.round(pico(A)) + " mg/dL, mínimo " + Math.round(min(A)) + " · B: pico " + Math.round(pico(Bc)) + " mg/dL, mínimo " + Math.round(min(Bc)) + "\nUna subida rápida provoca mucha insulina; después la glucosa puede bajar por debajo del inicio y aparecen el hambre y el cansancio («bajón»).\nLa fibra, la proteína y la grasa hacen que la glucosa suba más despacio y la energía dure más.\nCurvas ilustrativas de una persona sana; en la diabetes la regulación es distinta.";
    }
    el.addEventListener("change", pintar); pintar();
  };

  // ---------- S7 · Cafeína ----------
  // Suma de dosis con absorción en ~45 min y vida media ajustable (por defecto 5 h).
  function cafeinaEn(dosis, minuto, vida) {
    var k = Math.LN2 / (vida * 60), total = 0;
    dosis.forEach(function (d) { var t = minuto - d.h; if (t <= 0) return; var abs = Math.min(1, t / 45); total += d.mg * abs * Math.exp(-k * Math.max(0, t - 45)); });
    return total;
  }
  S.cafeinaEn = cafeinaEn;
  S.S7 = function (el) {
    var dosis = [{ h: 7 * 60, mg: 95, t: "Café" }];
    el.innerHTML = '<div class="campos"><div class="campo"><label for="s7b">Bebida</label><select id="s7b"><option value="95|Café">Café (95 mg)</option><option value="47|Té negro">Té negro (47 mg)</option><option value="34|Refresco de cola">Refresco de cola (34 mg)</option><option value="80|Bebida energética">Bebida energética (80 mg)</option><option value="160|Bebida energética grande">Bebida energética grande (160 mg)</option><option value="130|Mate">Mate (130 mg)</option></select></div><div class="campo"><label for="s7h">Hora</label><input id="s7h" type="range" min="6" max="22" value="16"><span class="s7hv estado"></span></div><div class="campo"><label for="s7v">Vida media de la cafeína: <span class="s7vv"></span> h</label><input id="s7v" type="range" min="3" max="9" value="5"></div><div class="campo"><label for="s7d">Hora de dormir</label><input id="s7d" type="range" min="20" max="26" value="23"><span class="s7dv estado"></span></div></div><div class="botones"><button type="button" class="btn s7add">Agregar bebida</button><button type="button" class="btn sec s7clr">Borrar todo</button></div><svg class="sim-lienzo s7svg" viewBox="0 0 620 220" role="img" aria-label="Cafeína en sangre a lo largo del día"></svg><div class="sim-lectura s7txt" aria-live="polite"></div>';
    function pintar() {
      var vida = +el.querySelector("#s7v").value, dormir = +el.querySelector("#s7d").value * 60;
      el.querySelector(".s7vv").textContent = vida; el.querySelector(".s7hv").textContent = el.querySelector("#s7h").value + ":00"; el.querySelector(".s7dv").textContent = (dormir / 60 % 24) + ":00";
      var X = function (m) { return 40 + (m - 360) / (1680 - 360) * 570; }, maxv = 0, pts = [];
      for (var m = 360; m <= 1680; m += 10) { var c = cafeinaEn(dosis, m, vida); pts.push([m, c]); if (c > maxv) maxv = c; }
      var top = Math.max(100, maxv * 1.15), Y = function (v) { return 190 - v / top * 170; };
      var s = '<path d="' + pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join("") + '" fill="none" stroke="var(--energia)" stroke-width="3"/>';
      s += '<line x1="' + X(dormir) + '" x2="' + X(dormir) + '" y1="15" y2="190" stroke="var(--sueno)" stroke-width="2" stroke-dasharray="5 4"/><text x="' + (X(dormir) + 4) + '" y="28" font-size="12" fill="var(--sueno)">dormir</text>';
      for (var h = 6; h <= 28; h += 3) s += '<text x="' + (X(h * 60) - 10) + '" y="210" font-size="11" fill="currentColor">' + (h % 24) + " h</text>";
      dosis.forEach(function (d) { s += '<circle cx="' + X(d.h) + '" cy="190" r="5" fill="var(--energia)"/>'; });
      s += '<text x="44" y="14" font-size="11" fill="currentColor">mg de cafeína en el cuerpo (máx. ' + Math.round(maxv) + ")</text>";
      el.querySelector(".s7svg").innerHTML = s;
      var alDormir = cafeinaEn(dosis, dormir, vida);
      el.querySelector(".s7txt").textContent = "Bebidas: " + (dosis.map(function (d) { return d.t + " a las " + (d.h / 60) + ":00"; }).join(", ") || "ninguna") + "\nA la hora de dormir quedan unos " + Math.round(alDormir) + " mg en tu cuerpo." + (alDormir > 50 ? "\n⚠️ Es como tomarte medio café al acostarte: probablemente tardes más en dormirte y tengas menos sueño profundo." : "") + "\nLa vida media cambia entre personas (de 3 a 9 h o más): con el embarazo y algunos medicamentos se alarga; con el tabaco se acorta.";
    }
    el.querySelector(".s7add").onclick = function () { var v = el.querySelector("#s7b").value.split("|"); dosis.push({ h: +el.querySelector("#s7h").value * 60, mg: +v[0], t: v[1] }); pintar(); };
    el.querySelector(".s7clr").onclick = function () { dosis = []; pintar(); };
    el.addEventListener("input", pintar); pintar();
  };
})();
