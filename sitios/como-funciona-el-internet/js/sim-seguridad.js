// Simulaciones de seguridad: S24 (gusano), S25 (¿real o falso?), S26 (contraseñas), S27 (cifrado),
// S28 (casa inteligente), S29 (clasificador de spam). Todo es ficticio y local: nada se envía ni se guarda fuera.
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;

  // ---------- S24. Propagación de un gusano ----------
  S.S24 = function (c) {
    var COL = 8, FIL = 5, N = COL * FIL;
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var act = U.rango(ctrl, "s24-a", "Equipos actualizados", 0, 100, 5, 30, function (v) { return v + " %"; }, reiniciar);
    var seg = U.seleccion(ctrl, "s24-s", "Red", [["plana", "Una sola red (todos se ven)"], ["seg", "Red separada en 2 zonas con cortafuegos"]], "plana", reiniciar);
    var dib = U.el("div"); c.appendChild(dib);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var lec = U.lectura(c);
    var eq, paso, id = null;
    function vecinos(i) {
      var x = i % COL, y = Math.floor(i / COL), r = [];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = x + d[0], ny = y + d[1]; if (nx < 0 || ny < 0 || nx >= COL || ny >= FIL) return; if (seg.value === "seg" && ((x < 4) !== (nx < 4))) return; r.push(ny * COL + nx); });
      return r;
    }
    function reiniciar() {
      if (id) { U.parar(id); id = null; }
      var nAct = Math.round(N * act.valor() / 100), orden = [];
      for (var i = 0; i < N; i++) orden.push(i);
      orden.sort(function () { return Math.random() - 0.5; });
      eq = []; for (var k = 0; k < N; k++) eq.push({ act: false, inf: false });
      orden.slice(0, nAct).forEach(function (i) { eq[i].act = true; });
      // el primer equipo infectado: alguien abrió un adjunto (paciente cero, sin actualizar)
      var cero = orden[N - 1]; eq[cero].act = false; eq[cero].inf = true;
      paso = 0; pintar();
    }
    function avanzar() {
      var nuevos = [];
      eq.forEach(function (e, i) { if (e.inf) vecinos(i).forEach(function (j) { if (!eq[j].inf && !eq[j].act && Math.random() < 0.7) nuevos.push(j); }); });
      nuevos.forEach(function (j) { eq[j].inf = true; }); paso++; pintar();
      if (!nuevos.length && id) { U.parar(id); id = null; }
    }
    function pintar() {
      var sv = U.svg("0 0 430 250", "Red de " + N + " computadoras: verdes actualizadas, grises vulnerables y rojas infectadas");
      if (seg.value === "seg") sv += '<line x1="213" y1="5" x2="213" y2="235" stroke="var(--accent)" stroke-width="3" stroke-dasharray="6 4"/><text x="215" y="248" font-size="10" text-anchor="middle" fill="var(--accent)">cortafuegos</text>';
      eq.forEach(function (e, i) {
        var x = 25 + (i % COL) * 52 + (seg.value === "seg" && i % COL >= 4 ? 6 : 0), y = 25 + Math.floor(i / COL) * 46;
        vecinos(i).forEach(function (j) { if (j > i) { var x2 = 25 + (j % COL) * 52 + (seg.value === "seg" && j % COL >= 4 ? 6 : 0), y2 = 25 + Math.floor(j / COL) * 46; sv += '<line x1="' + x + '" y1="' + y + '" x2="' + x2 + '" y2="' + y2 + '" stroke="var(--line)"/>'; } });
      });
      eq.forEach(function (e, i) {
        var x = 25 + (i % COL) * 52 + (seg.value === "seg" && i % COL >= 4 ? 6 : 0), y = 25 + Math.floor(i / COL) * 46;
        var col = e.inf ? "var(--no)" : e.act ? "var(--ok)" : "var(--muted)";
        sv += '<rect x="' + (x - 14) + '" y="' + (y - 11) + '" width="28" height="20" rx="3" fill="' + col + '" fill-opacity="' + (e.inf ? ".85" : ".35") + '" stroke="' + col + '"/><text x="' + x + '" y="' + (y + 4) + '" font-size="10" text-anchor="middle">' + (e.inf ? "☣" : e.act ? "✓" : "") + "</text>";
      });
      dib.innerHTML = sv + "</svg>";
      var inf = eq.filter(function (e) { return e.inf; }).length, a = eq.filter(function (e) { return e.act; }).length;
      lec.textContent = "Ronda " + paso + " · infectados: " + inf + " de " + N + " (" + Math.round(inf / N * 100) + " %) · actualizados (inmunes): " + a + "\n" +
        "Verde ✓ = actualizado (la falla está cerrada) · gris = sin actualizar · rojo ☣ = infectado.\n" +
        (paso === 0 ? "Alguien abrió un adjunto infectado. Pulsa «Iniciar» y mira cómo el gusano salta solo a los vecinos vulnerables." : inf / N > 0.5 ? "El gusano llegó a más de la mitad de la red, como WannaCry en 2017. Sube el porcentaje de equipos actualizados o separa la red y vuelve a intentar." : "Los equipos actualizados frenan al gusano: no puede usar la falla en ellos.");
    }
    U.boton(bt, "▶ Iniciar propagación", function () { if (!id) id = U.cada(avanzar, 450); });
    U.boton(bt, "Una ronda", avanzar, true);
    U.boton(bt, "Nueva red", reiniciar, true);
    reiniciar();
  };
})();
