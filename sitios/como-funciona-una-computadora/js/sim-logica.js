// Simuladores de lógica: S4 Puertas lógicas, S5 Sumador binario, S6 CPU de juguete.
(function () {
  "use strict";
  var U = window.SIMU, SIMS = window.SIMS, esc = U.esc;

  var PUERTAS = {
    NOT: { f: function (a) { return a ? 0 : 1; }, una: true, d: "Invierte la entrada: si entra 1 sale 0 y al revés." },
    AND: { f: function (a, b) { return a & b; }, d: "Sale 1 solo si A y B valen 1 (como una puerta con dos llaves)." },
    OR: { f: function (a, b) { return a | b; }, d: "Sale 1 si A o B (o ambas) valen 1 (como un timbre con dos botones)." },
    NAND: { f: function (a, b) { return (a & b) ? 0 : 1; }, d: "Es un AND invertido. Con puertas NAND se puede construir cualquier otra puerta." },
    NOR: { f: function (a, b) { return (a | b) ? 0 : 1; }, d: "Es un OR invertido: sale 1 solo cuando ninguna entrada vale 1." },
    XOR: { f: function (a, b) { return a ^ b; }, d: "Sale 1 si las entradas son distintas (como el interruptor de escalera)." }
  };
  U.PUERTAS = PUERTAS;

  // ---------- S4 Puertas lógicas ----------
  SIMS.S4 = function (cont) {
    var g = "AND", A = 1, B = 0, M = U.marco(cont, "0 0 420 170", "Puerta lógica con dos entradas y un foco");
    function pintar() {
      var P = PUERTAS[g], s = P.una ? P.f(A) : P.f(A, B);
      M.svg.innerHTML = '<rect x="20" y="30" width="70" height="40" rx="8" style="fill:' + (A ? "var(--ok-bg)" : "var(--panel2)") + ';stroke:var(--line)"/><text x="55" y="56" text-anchor="middle" font-size="15" fill="currentColor">A = ' + A + "</text>" +
        (P.una ? "" : '<rect x="20" y="100" width="70" height="40" rx="8" style="fill:' + (B ? "var(--ok-bg)" : "var(--panel2)") + ';stroke:var(--line)"/><text x="55" y="126" text-anchor="middle" font-size="15" fill="currentColor">B = ' + B + "</text>") +
        '<line x1="90" y1="50" x2="160" y2="' + (P.una ? 85 : 70) + '" stroke="currentColor" stroke-width="2"/>' + (P.una ? "" : '<line x1="90" y1="120" x2="160" y2="100" stroke="currentColor" stroke-width="2"/>') +
        '<rect x="160" y="50" width="110" height="70" rx="14" style="fill:var(--accent-soft);stroke:currentColor" stroke-width="2"/><text x="215" y="92" text-anchor="middle" font-size="18" fill="currentColor">' + g + "</text>" +
        '<line x1="270" y1="85" x2="330" y2="85" stroke="currentColor" stroke-width="2"/><circle cx="360" cy="85" r="' + (s ? 34 : 0) + '" fill="#facc15" opacity=".45"/><circle cx="360" cy="85" r="22" style="fill:' + (s ? "#facc15" : "var(--panel2)") + ';stroke:currentColor" stroke-width="2"/><text x="360" y="91" text-anchor="middle" font-size="16" fill="#111">' + s + "</text>";
      var filas = P.una ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
      M.lec.innerHTML = esc(P.d) + '<div class="tabla"><table><thead><tr><th>A</th>' + (P.una ? "" : "<th>B</th>") + "<th>Salida</th></tr></thead><tbody>" + filas.map(function (f) { var o = P.una ? P.f(f[0]) : P.f(f[0], f[1]), act = f[0] === A && (P.una || f[1] === B); return "<tr" + (act ? ' style="background:var(--accent-soft)"' : "") + "><td>" + f[0] + "</td>" + (P.una ? "" : "<td>" + f[1] + "</td>") + "<td><b>" + o + "</b></td></tr>"; }).join("") + "</tbody></table></div>";
    }
    U.chips(M.ctr, "Puerta", Object.keys(PUERTAS).map(function (k) { return [k, k]; }), g, function (v) { g = v; pintar(); });
    var bb = U.el("div", "botones"); M.ctr.appendChild(bb);
    U.boton(bb, "Cambiar A", function () { A = 1 - A; pintar(); });
    U.boton(bb, "Cambiar B", function () { B = 1 - B; pintar(); });
    pintar();
  };

  // ---------- S5 Sumador binario ----------
  U.sumar4 = function (a, b) { var acarreo = 0, pasos = [], res = []; for (var i = 3; i >= 0; i--) { var x = a[i], y = b[i], s = x ^ y ^ acarreo, c = (x & y) | (acarreo & (x ^ y)); pasos.unshift({ x: x, y: y, cin: acarreo, s: s, cout: c }); res.unshift(s); acarreo = c; } res.unshift(acarreo); return { res: res, pasos: pasos }; };
  SIMS.S5 = function (cont) {
    var a = [0, 1, 1, 0], b = [0, 0, 1, 1];
    var w = U.el("div", "", '<div class="sumador"></div><div class="sim-lectura" aria-live="polite"></div>'); cont.appendChild(w);
    var sd = w.querySelector(".sumador"), lec = w.querySelector(".sim-lectura");
    function val(x) { return x.reduce(function (s, v) { return s * 2 + v; }, 0); }
    function fila(arr, n) { return arr.map(function (v, i) { return '<button type="button" class="bit' + (v ? " on" : "") + '" data-n="' + n + '" data-i="' + i + '" aria-pressed="' + !!v + '" aria-label="Número ' + n + ", bit de valor " + Math.pow(2, 3 - i) + '"><b>' + v + "</b><small>" + Math.pow(2, 3 - i) + "</small></button>"; }).join(""); }
    function pintar() {
      var r = U.sumar4(a, b);
      sd.innerHTML = '<p class="estado">Acarreos: <span class="mono">' + r.pasos.map(function (p) { return p.cout; }).join(" ") + '</span></p><div class="bits"><span class="bit-et">A</span>' + fila(a, "A") + '</div><div class="bits"><span class="bit-et">B</span>' + fila(b, "B") + '</div><div class="bits res"><span class="bit-et">=</span>' + r.res.map(function (v) { return '<span class="bit on-res"><b>' + v + "</b></span>"; }).join("") + "</div>";
      lec.textContent = val(a) + " + " + val(b) + " = " + val(r.res) + "\n" + r.pasos.slice().reverse().map(function (p, k) { return "Columna " + (k + 1) + " (derecha a izquierda): " + p.x + " + " + p.y + " + acarreo " + p.cin + " → escribe " + p.s + ", lleva " + p.cout; }).join("\n");
    }
    sd.addEventListener("click", function (e) { var t = e.target.closest("button.bit"); if (!t) return; var arr = t.getAttribute("data-n") === "A" ? a : b, i = +t.getAttribute("data-i"); arr[i] = 1 - arr[i]; pintar(); });
    pintar();
  };

  // ---------- S6 CPU de juguete ----------
  var INS = {
    CARGAR_A: "A ← memoria[x]", CARGAR_B: "B ← memoria[x]", SUMAR: "A ← A + B", RESTAR: "A ← A − B",
    GUARDAR: "memoria[x] ← A", SALTAR: "ir a la instrucción x", SALTAR_SI_CERO: "si A = 0, ir a la instrucción x", PARAR: "detener el programa"
  };
  var PROGRAMAS = {
    suma: { n: "Sumar 5 + 3", mem: [5, 3, 0, 0, 0, 0, 0, 0], prog: [["CARGAR_A", 0], ["CARGAR_B", 1], ["SUMAR"], ["GUARDAR", 2], ["PARAR"]], fin: "El resultado 8 quedó en la memoria[2]." },
    cuenta: { n: "Cuenta regresiva desde 5", mem: [5, 1, 0, 0, 0, 0, 0, 0], prog: [["CARGAR_A", 0], ["CARGAR_B", 1], ["RESTAR"], ["GUARDAR", 0], ["SALTAR_SI_CERO", 6], ["SALTAR", 2], ["PARAR"]], fin: "A llegó a 0: el bucle se repitió 5 veces." },
    mult: { n: "Multiplicar 4 × 3 sumando", mem: [4, 3, 0, 1, 0, 0, 0, 0], prog: [["CARGAR_A", 2], ["CARGAR_B", 0], ["SUMAR"], ["GUARDAR", 2], ["CARGAR_A", 1], ["CARGAR_B", 3], ["RESTAR"], ["GUARDAR", 1], ["SALTAR_SI_CERO", 10], ["SALTAR", 0], ["PARAR"]], fin: "La memoria[2] tiene 12: la CPU multiplicó sumando 4 tres veces." }
  };
  U.PROGRAMAS = PROGRAMAS; U.INS = INS;
  U.cpuNuevo = function (k) { var p = PROGRAMAS[k]; return { mem: p.mem.slice(), prog: p.prog, A: 0, B: 0, PC: 0, IR: null, fase: 0, parado: false, ciclos: 0 }; };
  // Avanza una fase: 0 buscar, 1 decodificar, 2 ejecutar
  U.cpuPaso = function (e) {
    if (e.parado) return "El programa terminó.";
    var msg;
    if (e.fase === 0) { e.IR = e.prog[e.PC]; msg = "BUSCAR: la unidad de control lee la instrucción " + e.PC + ": " + e.IR.join(" "); e.PC++; e.fase = 1; return msg; }
    if (e.fase === 1) { msg = "DECODIFICAR: «" + e.IR[0] + "» significa " + INS[e.IR[0]].replace("x", e.IR[1]); e.fase = 2; return msg; }
    var op = e.IR[0], x = e.IR[1];
    if (op === "CARGAR_A") e.A = e.mem[x]; else if (op === "CARGAR_B") e.B = e.mem[x]; else if (op === "SUMAR") e.A = (e.A + e.B) & 255; else if (op === "RESTAR") e.A = (e.A - e.B + 256) & 255;
    else if (op === "GUARDAR") e.mem[x] = e.A; else if (op === "SALTAR") e.PC = x; else if (op === "SALTAR_SI_CERO") { if (e.A === 0) e.PC = x; } else if (op === "PARAR") e.parado = true;
    e.fase = 0; e.ciclos++;
    return "EJECUTAR: " + (op === "SUMAR" || op === "RESTAR" ? "la ALU calcula y " : "") + "A = " + e.A + ", B = " + e.B + (op === "GUARDAR" ? ", memoria[" + x + "] = " + e.A : "") + (e.parado ? " · fin del programa" : "");
  };
  U.cpuCorrer = function (k) { var e = U.cpuNuevo(k), n = 0; while (!e.parado && n < 1000) { U.cpuPaso(e); n++; } return e; };
  SIMS.S6 = function (cont) {
    var k = "suma", e = U.cpuNuevo(k), hist = [], auto = null;
    var w = U.el("div", "", '<div class="cpu-vista"></div><div class="sim-controles"></div><div class="sim-lectura" aria-live="polite"></div>'); cont.appendChild(w);
    var vista = w.querySelector(".cpu-vista"), ctr = w.querySelector(".sim-controles"), lec = w.querySelector(".sim-lectura");
    function pintar() {
      var f = ["Buscar", "Decodificar", "Ejecutar"][e.fase];
      vista.innerHTML = '<div class="cpu-cols"><div class="panel"><h4>Programa</h4><ol start="0" class="mono cpu-prog">' + e.prog.map(function (p, i) { var act = (e.fase === 0 ? e.PC : e.PC - 1) === i && !e.parado; return "<li" + (act ? ' class="act"' : "") + ">" + esc(p.join(" ")) + "</li>"; }).join("") + '</ol></div><div class="panel"><h4>Dentro de la CPU</h4><p class="mono">PC (contador) = ' + e.PC + "<br>IR (instrucción) = " + esc(e.IR ? e.IR.join(" ") : "—") + "<br>Registro A = " + e.A + "<br>Registro B = " + e.B + "<br>Siguiente fase: " + (e.parado ? "—" : f) + "<br>Ciclos completos: " + e.ciclos + '</p><h4>Memoria RAM</h4><div class="tabla"><table><thead><tr>' + e.mem.map(function (_, i) { return "<th>" + i + "</th>"; }).join("") + "</tr></thead><tbody><tr>" + e.mem.map(function (v) { return "<td>" + v + "</td>"; }).join("") + "</tr></tbody></table></div></div></div>";
      lec.textContent = hist.slice(-4).join("\n") + (e.parado ? "\n✓ " + PROGRAMAS[k].fin : "");
    }
    function paso() { hist.push(U.cpuPaso(e)); pintar(); if (e.parado && auto) { clearInterval(auto); auto = null; } }
    U.chips(ctr, "Programa", Object.keys(PROGRAMAS).map(function (x) { return [x, PROGRAMAS[x].n]; }), k, function (v) { k = v; e = U.cpuNuevo(k); hist = []; pintar(); });
    var bb = U.el("div", "botones"); ctr.appendChild(bb);
    U.boton(bb, "Siguiente fase", paso, "");
    U.boton(bb, "Ejecutar todo", function () { if (auto) return; auto = setInterval(function () { if (!document.body.contains(w)) { clearInterval(auto); return; } paso(); }, U.reducido ? 60 : 350); });
    U.boton(bb, "Reiniciar", function () { if (auto) { clearInterval(auto); auto = null; } e = U.cpuNuevo(k); hist = []; pintar(); });
    pintar();
  };
})();
