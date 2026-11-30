// Simulaciones del sueño y la calma: S3 (hipnograma de una noche), S4 (modelo de dos procesos)
// y S8 (respiración guiada). Modelos simplificados con fines educativos.
(function () {
  "use strict";
  var S = window.SIMS;
  function hhmm(min) { min = ((Math.round(min) % 1440) + 1440) % 1440; var h = Math.floor(min / 60), m = min % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }

  // ---------- S3 · Hipnograma ----------
  // Devuelve una lista de tramos {f: fase, d: minutos}. Fases: "D" despierto, "REM", "N1", "N2", "N3".
  function noche(op) {
    var lat = 15 + (op.pantallas ? 15 : 0) + (op.cafeina ? 20 : 0);
    var total = op.despertar - op.acostar; if (total <= 0) total += 1440;
    var dormir = total - lat, tramos = [{ f: "D", d: lat }], t = 0, k = 0;
    var N3 = [40, 30, 15, 5, 0, 0, 0], REM = [10, 15, 22, 28, 32, 35, 35];
    while (t < dormir - 5) {
      var n3 = N3[Math.min(k, 6)] * (op.cafeina ? 0.65 : 1), rem = REM[Math.min(k, 6)] * (op.alcohol && k < 2 ? 0.3 : 1);
      var n2 = 90 - 5 - n3 - rem, ciclo = [{ f: "N1", d: 5 }, { f: "N2", d: n2 * 0.6 }, { f: "N3", d: n3 }, { f: "N2", d: n2 * 0.4 }, { f: "REM", d: rem }];
      if ((op.alcohol && k >= 3) || (op.cafeina && k === 2)) ciclo.push({ f: "D", d: 6 });
      for (var i = 0; i < ciclo.length && t < dormir; i++) { var d = Math.min(ciclo[i].d, dormir - t); if (d > 0.5) { tramos.push({ f: ciclo[i].f, d: d }); t += d; } }
      k++;
    }
    var suma = { D: 0, N1: 0, N2: 0, N3: 0, REM: 0 }; tramos.forEach(function (x) { suma[x.f] += x.d; });
    return { tramos: tramos, suma: suma, total: total, dormido: total - suma.D, ciclos: k, latencia: lat };
  }
  S.noche = noche;
  var NIVEL = { D: 0, REM: 1, N1: 2, N2: 3, N3: 4 };
  S.S3 = function (el) {
    el.innerHTML = '<div class="sim-controles"><div><label for="s3a">Me acuesto a las <span class="s3av"></span></label><input id="s3a" type="range" min="1200" max="1560" step="15" value="1380"></div><div><label for="s3d">Me despierto a las <span class="s3dv"></span></label><input id="s3d" type="range" min="300" max="660" step="15" value="420"></div></div><div class="chip-grupo"><label style="font-weight:400"><input type="checkbox" id="s3c"> Café o bebida energética después de las 16:00</label><label style="font-weight:400"><input type="checkbox" id="s3al"> Alcohol en la noche</label><label style="font-weight:400"><input type="checkbox" id="s3p"> Pantalla brillante en la cama</label></div><svg class="sim-lienzo s3svg" viewBox="0 0 620 210" role="img" aria-label="Hipnograma: fases del sueño a lo largo de la noche"></svg><div class="sim-lectura s3txt" aria-live="polite"></div>';
    function pintar() {
      var a = +el.querySelector("#s3a").value, dsp = +el.querySelector("#s3d").value + 1440;
      el.querySelector(".s3av").textContent = hhmm(a); el.querySelector(".s3dv").textContent = hhmm(dsp);
      var r = noche({ acostar: a, despertar: dsp, cafeina: el.querySelector("#s3c").checked, alcohol: el.querySelector("#s3al").checked, pantallas: el.querySelector("#s3p").checked });
      var x0 = 60, ancho = 540, esc = ancho / r.total, x = x0, path = "", etq = ["Despierto", "REM", "N1", "N2", "N3"];
      var s = etq.map(function (e, i) { return '<text x="4" y="' + (28 + i * 38) + '" font-size="12" fill="currentColor">' + e + '</text><line x1="' + x0 + '" x2="' + (x0 + ancho) + '" y1="' + (24 + i * 38) + '" y2="' + (24 + i * 38) + '" stroke="currentColor" stroke-opacity=".12"/>'; }).join("");
      r.tramos.forEach(function (tr, i) { var y = 24 + NIVEL[tr.f] * 38; path += (i ? "L" : "M") + x.toFixed(1) + " " + y + " L" + (x + tr.d * esc).toFixed(1) + " " + y + " "; if (tr.f === "REM") s += '<rect x="' + x + '" y="' + (y - 5) + '" width="' + (tr.d * esc) + '" height="10" fill="var(--sueno)" opacity=".5"/>'; x += tr.d * esc; });
      s += '<path d="' + path + '" fill="none" stroke="var(--sueno)" stroke-width="2.5"/>';
      for (var h = 0; h <= r.total; h += 60) s += '<text x="' + (x0 + h * esc - 14) + '" y="205" font-size="11" fill="currentColor">' + hhmm(a + h) + "</text>";
      el.querySelector(".s3svg").innerHTML = s;
      var hs = r.dormido / 60;
      el.querySelector(".s3txt").textContent = "Tiempo en la cama: " + (r.total / 60).toFixed(1).replace(".", ",") + " h · dormido: " + hs.toFixed(1).replace(".", ",") + " h · ciclos: " + r.ciclos + " · tardaste " + r.latencia + " min en dormirte\nSueño profundo (N3): " + Math.round(r.suma.N3) + " min · REM: " + Math.round(r.suma.REM) + " min · ligero (N1+N2): " + Math.round(r.suma.N1 + r.suma.N2) + " min · despierto: " + Math.round(r.suma.D) + " min\n" +
        "Fíjate: el sueño profundo se concentra al principio de la noche y el REM al final. Si recortas la mañana, pierdes sobre todo REM." + (hs < 7 ? "\n⚠️ Menos de 7 h: para adolescentes y adultos es poco." : "") + "\nModelo simplificado: cada persona y cada noche son distintas.";
    }
    el.addEventListener("input", pintar); el.addEventListener("change", pintar); pintar();
  };

  // ---------- S4 · Dos procesos ----------
  // Proceso S (presión de sueño por adenosina) y proceso C (alerta del reloj circadiano), 48 horas.
  function procesos(despertar, acostar, cafe) {
    var pts = [], Sv = 0.2;
    for (var m = 0; m <= 2880; m += 10) {
      var hd = (m % 1440) / 60, despierto = acostar > despertar ? (hd >= despertar && hd < acostar) : (hd >= despertar || hd < acostar);
      Sv = despierto ? Sv + (1 - Sv) * (10 / 60 / 18.2) : Sv * Math.exp(-(10 / 60) / 4.2);
      var C = 0.5 + 0.35 * Math.cos(2 * Math.PI * (hd - 18) / 24);
      var Sp = Sv; if (cafe && despierto) { var desde = (hd - 16 + 24) % 24; if (desde < 10) Sp = Sv - 0.3 * Math.pow(0.5, desde / 5); }
      pts.push({ m: m, S: Sv, Sp: Sp, C: C, despierto: despierto });
    }
    return pts;
  }
  S.procesos = procesos;
  S.S4 = function (el) {
    el.innerHTML = '<div class="sim-controles"><div><label for="s4d">Me despierto a las <span class="s4dv"></span> h</label><input id="s4d" type="range" min="4" max="11" value="7"></div><div><label for="s4a">Me acuesto a las <span class="s4av"></span> h</label><input id="s4a" type="range" min="20" max="27" value="23"></div></div><label style="font-weight:400"><input type="checkbox" id="s4c"> Tomar café a las 16:00</label><svg class="sim-lienzo s4svg" viewBox="0 0 620 220" role="img" aria-label="Gráfica de la presión de sueño y el reloj circadiano en dos días"></svg><div class="sim-lectura s4txt" aria-live="polite"></div>';
    function pintar() {
      var d = +el.querySelector("#s4d").value, a = +el.querySelector("#s4a").value % 24, cafe = el.querySelector("#s4c").checked;
      el.querySelector(".s4dv").textContent = d; el.querySelector(".s4av").textContent = a;
      var p = procesos(d, a, cafe), X = function (m) { return 40 + m / 2880 * 570; }, Y = function (v) { return 190 - v * 170; };
      var s = "", sS = "", sP = "", sC = "";
      p.forEach(function (q, i) { var c = i ? "L" : "M"; sS += c + X(q.m).toFixed(1) + " " + Y(q.S).toFixed(1); sP += c + X(q.m).toFixed(1) + " " + Y(q.Sp).toFixed(1); sC += c + X(q.m).toFixed(1) + " " + Y(q.C).toFixed(1); if (!q.despierto) s += '<rect x="' + X(q.m) + '" y="15" width="2.2" height="175" fill="var(--sueno)" opacity=".12"/>'; });
      for (var h = 0; h <= 48; h += 6) s += '<text x="' + (X(h * 60) - 8) + '" y="210" font-size="11" fill="currentColor">' + (h % 24) + " h</text>";
      s += '<path d="' + sS + '" fill="none" stroke="var(--calido)" stroke-width="2.5"/>' + (cafe ? '<path d="' + sP + '" fill="none" stroke="var(--calido)" stroke-width="2" stroke-dasharray="5 4"/>' : "") + '<path d="' + sC + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
      s += '<text x="44" y="14" font-size="12" fill="var(--calido)">— Presión de sueño (adenosina)</text><text x="300" y="14" font-size="12" fill="var(--accent)">— Alerta del reloj circadiano</text>';
      el.querySelector(".s4svg").innerHTML = s;
      var horas = (a - d + 24) % 24;
      el.querySelector(".s4txt").textContent = "La presión de sueño sube mientras estás despierto y baja al dormir. El reloj circadiano te mantiene alerta en la tarde y se apaga de madrugada.\nTe da sueño cuando la presión es alta y la alerta del reloj baja.\nHoras despierto: " + horas + " · horas en la cama: " + (24 - horas) + (24 - horas < 8 ? " (poco: la presión no alcanza a bajar del todo y arrastras cansancio)" : "") + (cafe ? "\nLa línea punteada es cómo «se siente» la presión con café: la cafeína tapa la adenosina, pero no la elimina; cuando se va, el sueño regresa." : "");
    }
    el.addEventListener("input", pintar); el.addEventListener("change", pintar); pintar();
  };

  // ---------- S8 · Respiración guiada ----------
  var PATRONES = { lenta: { t: "Respiración lenta 4-6", f: [["Inhala", 4], ["Exhala", 6]] }, caja: { t: "Respiración en caja 4-4-4-4", f: [["Inhala", 4], ["Sostén", 4], ["Exhala", 4], ["Sostén", 4]] }, suspiro: { t: "Suspiro doble", f: [["Inhala", 3], ["Inhala un poco más", 1], ["Exhala largo", 6]] } };
  S.S8 = function (el) {
    el.innerHTML = '<div class="campos"><div class="campo"><label for="s8p">Técnica</label><select id="s8p">' + Object.keys(PATRONES).map(function (k) { return '<option value="' + k + '">' + PATRONES[k].t + "</option>"; }).join("") + '</select></div><div class="campo"><label for="s8m">Duración</label><select id="s8m"><option value="1">1 minuto</option><option value="2" selected>2 minutos</option><option value="5">5 minutos</option></select></div></div><div class="burbuja" aria-hidden="true"><span class="s8b">Listo</span></div><p class="sim-lectura s8txt" aria-live="polite">Siéntate cómodo y pulsa «Empezar». Respira por la nariz si puedes.</p><div class="botones"><button type="button" class="btn s8i">Empezar</button><button type="button" class="btn sec s8s">Detener</button></div><p class="sim-nota">Si te mareas, vuelve a respirar normal. Estas técnicas ayudan a calmarse, pero no sustituyen la atención profesional ante ansiedad intensa o frecuente.</p>';
    var timer = null, bur = el.querySelector(".burbuja");
    function parar(msg) { if (timer) clearInterval(timer); timer = null; bur.style.transform = "scale(.6)"; el.querySelector(".s8b").textContent = "Listo"; if (msg) el.querySelector(".s8txt").textContent = msg; }
    el.querySelector(".s8i").onclick = function () {
      parar(); var pat = PATRONES[el.querySelector("#s8p").value].f, fin = +el.querySelector("#s8m").value * 60, t = 0, fase = 0, resta = pat[0][1];
      function mostrar() { var f = pat[fase]; el.querySelector(".s8b").textContent = f[0] + " " + resta; bur.style.transitionDuration = f[1] + "s"; if (resta === f[1]) bur.style.transform = /Inhala/.test(f[0]) ? "scale(1)" : /Exhala/.test(f[0]) ? "scale(.6)" : bur.style.transform; el.querySelector(".s8txt").textContent = f[0] + "… (" + resta + ") · quedan " + Math.max(0, fin - t) + " s"; }
      mostrar();
      timer = S._reg(setInterval(function () { t++; resta--; if (resta <= 0) { fase = (fase + 1) % pat.length; resta = pat[fase][1]; } if (t >= fin) { parar("¡Terminaste! Nota cómo están ahora tus hombros, tu mandíbula y tu respiración."); return; } mostrar(); }, 1000));
    };
    el.querySelector(".s8s").onclick = function () { parar("Detenido."); };
  };
})();
