// Quizzes: opción múltiple, verdadero/falso, numérica, ordenar pasos, relacionar y señalar en diagrama.
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]; }); }
  function inl(s) { return window.App ? window.App.inline(s) : esc(s); }
  function barajar(a, rnd) { a = a.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Lee un número escrito con coma o punto, con prefijos opcionales (k, M) y unidades que se ignoran.
  function leerNumero(txt) {
    var s = String(txt || "").trim().replace(/\s/g, "");
    if (!s) return NaN;
    s = s.replace(/(\d)\.(\d{3})(?!\d)/g, "$1$2").replace(",", ".");
    var m = s.match(/^(-?\d*\.?\d+(?:e-?\d+)?)([a-zA-Zµ°%\/·²³]*)$/);
    if (!m) return NaN;
    var v = parseFloat(m[1]);
    if (m[2] === "k" || m[2] === "mil") v *= 1000;
    return v;
  }
  function comprobarNum(q, txt) {
    var v = leerNumero(txt); if (isNaN(v)) return false;
    var tol = q.tol !== undefined ? q.tol : 0.02;
    return Math.abs(v - q.r) <= Math.abs(q.r) * tol + 1e-9;
  }
  function fmt(n) { return window.App ? window.App.num(n) : String(n); }
  // Pinta una pregunta y llama a alResponder(correcta) una vez.
  function pintar(cont, q, num, alResponder, opciones) {
    opciones = opciones || {};
    var div = document.createElement("div"); div.className = "preg-q";
    var cab = '<h3>' + (num ? num + ". " : "") + inl(q.p) + (q.critica ? ' <span class="critica">· pregunta crítica de seguridad</span>' : "") + '</h3>';
    var cuerpo = "";
    if (q.t === "om") {
      var orden = opciones.sinBarajar ? q.o.map(function (_, i) { return i; }) : barajar(q.o.map(function (_, i) { return i; }));
      cuerpo = orden.map(function (i) { return '<button type="button" class="opc" data-i="' + i + '">' + inl(q.o[i]) + '</button>'; }).join("");
    } else if (q.t === "vf") {
      cuerpo = '<button type="button" class="opc" data-v="1">' + T.verdadero + '</button><button type="button" class="opc" data-v="0">' + T.falso + '</button>';
    } else if (q.t === "num") {
      cuerpo = '<div class="botones"><input type="text" inputmode="decimal" aria-label="Tu respuesta" placeholder="Tu respuesta' + (q.u ? " en " + esc(q.u) : "") + '"> <button type="button" class="btn peq comp">' + T.comprobar + '</button></div>';
    } else if (q.t === "ord") {
      var ord = barajar(q.o.map(function (_, i) { return i; }));
      if (ord.every(function (v, i) { return v === i; }) && ord.length > 1) ord.reverse();
      cuerpo = '<p class="lead" style="font-size:.9rem">Ordena con las flechas del primero al último.</p><ol class="ordenar">' + ord.map(function (i) {
        return '<li data-i="' + i + '"><span>' + inl(q.o[i]) + '</span><button type="button" class="iconbtn arr" aria-label="Subir">↑</button><button type="button" class="iconbtn abj" aria-label="Bajar">↓</button></li>';
      }).join("") + '</ol><button type="button" class="btn peq comp">' + T.comprobar + '</button>';
    } else if (q.t === "rel") {
      var der = barajar(q.pares.map(function (p) { return p[1]; }));
      cuerpo = '<div class="relacionar">' + q.pares.map(function (p, i) {
        return '<div class="fila"><span>' + inl(p[0]) + '</span><select data-i="' + i + '" aria-label="Relaciona con"><option value="">Elige…</option>' + der.map(function (d) { return '<option>' + esc(d) + '</option>'; }).join("") + '</select></div>';
      }).join("") + '</div><button type="button" class="btn peq comp">' + T.comprobar + '</button>';
    } else if (q.t === "sen") {
      var svg = window.Diagramas && window.Diagramas[q.dia] ? window.Diagramas[q.dia]({ hot: true }) : "";
      cuerpo = '<div class="dia lienzo">' + svg + '</div><p class="lead" style="font-size:.9rem">Toca la pieza en el diagrama.</p>';
    }
    div.innerHTML = cab + cuerpo + '<div class="fb" hidden aria-live="polite"></div>';
    cont.appendChild(div);
    var fb = div.querySelector(".fb"), hecho = false;
    function terminar(ok, extra) {
      if (hecho) return; hecho = true;
      fb.hidden = false; fb.className = "fb " + (ok ? "ok" : "no");
      fb.innerHTML = "<b>" + (ok ? T.correcto : T.incorrecto) + "</b> " + (extra || "") + " " + inl(q.e || "") + (q.lec && !ok ? ' <a href="#/leccion/' + q.lec + '">Repasa la lección ' + q.lec + '</a>.' : "");
      div.querySelectorAll("button,input,select").forEach(function (b) { b.disabled = true; });
      if (alResponder) alResponder(ok);
    }
    if (q.t === "om") div.querySelectorAll(".opc").forEach(function (b) {
      b.addEventListener("click", function () { var i = +b.dataset.i, ok = i === q.c; b.classList.add(ok ? "ok" : "no"); if (!ok) div.querySelector('.opc[data-i="' + q.c + '"]').classList.add("ok"); terminar(ok); });
    });
    if (q.t === "vf") div.querySelectorAll(".opc").forEach(function (b) {
      b.addEventListener("click", function () { var v = b.dataset.v === "1", ok = v === q.c; b.classList.add(ok ? "ok" : "no"); terminar(ok, "La afirmación es " + (q.c ? "verdadera." : "falsa.")); });
    });
    if (q.t === "num") {
      var inp = div.querySelector("input"), bt = div.querySelector(".comp");
      function ev() { if (!inp.value.trim()) return; var ok = comprobarNum(q, inp.value); terminar(ok, "Respuesta: " + fmt(q.r) + (q.u ? " " + q.u : "") + "."); }
      bt.addEventListener("click", ev); inp.addEventListener("keydown", function (e) { if (e.key === "Enter") ev(); });
    }
    if (q.t === "ord") {
      var ol = div.querySelector("ol");
      ol.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return; var li = b.closest("li");
        if (b.classList.contains("arr") && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
        if (b.classList.contains("abj") && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
      });
      div.querySelector(".comp").addEventListener("click", function () {
        var act = Array.prototype.map.call(ol.children, function (li) { return +li.dataset.i; });
        var ok = act.every(function (v, i) { return v === i; });
        terminar(ok, ok ? "" : "Orden correcto: " + q.o.map(function (x, i) { return (i + 1) + ") " + x; }).join(" · ") + ".");
      });
    }
    if (q.t === "rel") div.querySelector(".comp").addEventListener("click", function () {
      var ok = true;
      div.querySelectorAll("select").forEach(function (s) { var bien = s.value === q.pares[+s.dataset.i][1]; s.style.borderColor = bien ? "var(--ok)" : "var(--no)"; if (!bien) ok = false; });
      terminar(ok, ok ? "" : "Relación correcta: " + q.pares.map(function (p) { return p[0] + " → " + p[1]; }).join(" · ") + ".");
    });
    if (q.t === "sen") div.querySelectorAll(".hot").forEach(function (h) {
      h.addEventListener("click", function () { var ok = h.getAttribute("data-p") === q.c; h.classList.add("sel"); terminar(ok, ok ? "" : "La pieza correcta es: " + (q.cn || q.c) + "."); });
    });
    return div;
  }
  // Generadores de preguntas numéricas con valores aleatorios.
  var GEN = {
    cilindrada: function (r) { var d = [72, 76, 81, 86, 89, 96][r(6)], c = [78, 83, 86, 88, 92, 95][r(6)], n = [3, 4, 6, 8][r(4)]; var v = Math.PI / 4 * Math.pow(d / 10, 2) * (c / 10) * n;
      return { t:"num", p:"Un motor de " + n + " cilindros tiene un diámetro de " + d + " mm y una carrera de " + c + " mm. ¿Cuál es su cilindrada en cm³ (cc)?", r:Math.round(v), tol:0.02, u:"cc", e:"Cilindrada = π/4 × D² × carrera × cilindros (en cm).", lec:"3.6" }; },
    potencia: function (r) { var par = [150, 200, 250, 320, 400][r(5)], rpm = [3000, 4000, 4500, 5000, 5500][r(5)]; var kw = par * rpm / 9549;
      return { t:"num", p:"Un motor entrega " + par + " N·m a " + rpm + " rpm. ¿Cuántos kW entrega a ese régimen?", r:Math.round(kw * 10) / 10, tol:0.02, u:"kW", e:"kW = N·m × rpm / 9549.", lec:"2.4" }; },
    compresion: function (r) { var vd = [400, 450, 500, 550][r(4)], vc = [40, 45, 50, 55, 60][r(5)];
      return { t:"num", p:"Un cilindro desplaza " + vd + " cc y su cámara de combustión mide " + vc + " cc. ¿Cuál es la relación de compresión (el primer número de «x:1»)?", r:Math.round((vd + vc) / vc * 10) / 10, tol:0.02, e:"RC = (volumen desplazado + volumen de la cámara) / volumen de la cámara.", lec:"3.6" }; },
    frenado: function (r) { var v = [50, 60, 80, 100, 120][r(5)], mu = [0.7, 0.8][r(2)]; var ms = v / 3.6, d = ms * 1 + ms * ms / (2 * mu * 9.81);
      return { t:"num", p:"A " + v + " km/h, con 1 s de reacción y un coeficiente de agarre de " + String(mu).replace(".", ",") + ", ¿cuántos metros recorre el carro hasta detenerse (reacción + frenado)?", r:Math.round(d), tol:0.04, u:"m", e:"d = v·t + v²/(2·μ·g), con v en m/s y g = 9,81 m/s².", lec:"11.9" }; },
    llanta: function (r) { var a = [185, 195, 205, 215, 225][r(5)], p = [50, 55, 60, 65][r(4)], rin = [15, 16, 17][r(3)]; var d = rin * 25.4 + 2 * a * p / 100;
      return { t:"num", p:"¿Cuál es el diámetro total, en milímetros, de una llanta " + a + "/" + p + " R" + rin + "?", r:Math.round(d * 10) / 10, tol:0.01, u:"mm", e:"Diámetro = rin × 25,4 + 2 × ancho × perfil / 100.", lec:"13.2" }; },
    rendimiento: function (r) { var km = [300, 420, 500, 640][r(4)], l = [25, 30, 35, 40][r(4)];
      return { t:"num", p:"Recorriste " + km + " km y cargaste " + l + " L para volver a llenar el tanque. ¿Cuántos L/100 km consumió el carro?", r:Math.round(l / km * 1000) / 10, tol:0.02, u:"L/100 km", e:"L/100 km = litros / km × 100.", lec:"2.8" }; },
    marcha: function (r) { var rel = [3.5, 2.0, 1.4, 1.0, 0.8][r(5)], fin = [3.9, 4.1, 4.3][r(3)], rpm = [2000, 3000][r(2)], diam = 0.63;
      var v = rpm / (rel * fin) * Math.PI * diam * 60 / 1000;
      return { t:"num", p:"Con una relación de marcha de " + String(rel).replace(".", ",") + ":1, una relación final de " + String(fin).replace(".", ",") + ":1 y llantas de 0,63 m de diámetro, ¿a qué velocidad (km/h) va el carro a " + rpm + " rpm?", r:Math.round(v), tol:0.03, u:"km/h", e:"Velocidad = rpm / (marcha × final) × π × diámetro × 60 / 1000.", lec:"9.5" }; }
  };
  window.Quizzes = { pintar: pintar, barajar: barajar, leerNumero: leerNumero, comprobarNum: comprobarNum, GEN: GEN };
})();
