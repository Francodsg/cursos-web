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
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;
  // ---------- S25. ¿Real o falso? ----------
  S.S25 = function (c) {
    var M = (window.PHISHING || []).slice(), orden, k, aciertos, resp;
    var ICO = { correo: "✉ Correo", sms: "💬 SMS", chat: "💬 Mensajería", llamada: "📞 Llamada", web: "🌐 Página web" };
    var cab = U.el("p", { "class": "sim-nota" }); c.appendChild(cab);
    var tarjeta = U.el("div", { "class": "mensaje-ficticio" }); c.appendChild(tarjeta);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var bReal = U.boton(bt, "✓ Es real", function () { responder(false); });
    var bFalso = U.boton(bt, "✗ Es falso", function () { responder(true); });
    var bSig = U.boton(bt, "Siguiente mensaje →", function () { if (k >= orden.length) nuevo(); else { k++; mostrar(); } }, true);
    var lec = U.lectura(c);
    function nuevo() { orden = M.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; }); k = 0; aciertos = 0; resp = 0; mostrar(); }
    function mostrar() {
      if (k >= orden.length) {
        tarjeta.innerHTML = "<p><b>¡Terminaste los " + orden.length + " mensajes!</b></p><p>Aciertos: " + aciertos + " de " + orden.length + " (" + Math.round(aciertos / orden.length * 100) + " %).</p>";
        lec.textContent = aciertos >= orden.length * 0.9 ? "Excelente ojo. Recuerda: ante la duda, verifica por otro canal." : "Repasa las señales que se te escaparon en las lecciones 21.2 a 21.5 y vuelve a intentarlo.";
        bReal.disabled = bFalso.disabled = true; bSig.textContent = "Empezar de nuevo"; bSig.disabled = false;
        return;
      }
      var m = M[orden[k]];
      cab.textContent = "Mensaje " + (k + 1) + " de " + orden.length + " · aciertos: " + aciertos + " de " + resp + " · todos los mensajes, marcas y dominios son ficticios.";
      tarjeta.innerHTML = '<div class="mf-tipo">' + esc(ICO[m.tipo] || m.tipo) + '</div><div class="mf-de"><b>De:</b> ' + esc(m.de) + "</div>" + (m.asunto ? '<div class="mf-asunto"><b>Asunto:</b> ' + esc(m.asunto) + "</div>" : "") + '<p class="mf-txt">' + esc(m.txt) + "</p>" + (m.enlace ? '<div class="mf-enlace">' + (/^Adjunto/.test(m.enlace) ? "📎 " + esc(m.enlace) : "🔗 Destino real del enlace: <code>" + esc(m.enlace) + "</code>") + "</div>" : "");
      bReal.disabled = bFalso.disabled = false; bSig.disabled = true; bSig.textContent = "Siguiente mensaje →"; lec.textContent = "¿Es un mensaje real o un engaño? Lee el remitente, el tono, lo que pide y el destino del enlace.";
    }
    function responder(diceFalso) {
      var m = M[orden[k]], bien = diceFalso === m.falso; resp++; if (bien) aciertos++;
      bReal.disabled = bFalso.disabled = true; bSig.disabled = false;
      lec.textContent = (bien ? "✓ ¡Correcto! " : "✗ No. ") + "Este mensaje es " + (m.falso ? "FALSO." : "REAL.") + "\n" + (m.falso ? "Señales de engaño:" : "Por qué parece confiable:") + "\n" + m.senales.map(function (s) { return "• " + s; }).join("\n") + "\n" + m.exp;
      cab.textContent = "Mensaje " + (k + 1) + " de " + orden.length + " · aciertos: " + aciertos + " de " + resp;
    }
    nuevo();
  };
})();
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;
  function tiempo(seg) {
    if (!isFinite(seg) || seg > 1e30) return "más que la edad del universo";
    if (seg < 1) return "menos de 1 segundo";
    var a = seg / 31557600;
    if (a >= 1e9) return U.fmt(a / 1e9, 0) + " mil millones de años" + (a > 1.4e10 ? " (más que la edad del universo)" : "");
    if (a >= 1e6) return U.fmt(a / 1e6, 0) + " millones de años";
    if (a >= 1000) return U.fmt(a / 1000, 0) + " mil años";
    if (a >= 1) return U.fmt(a, a < 10 ? 1 : 0) + " años";
    return window.NUM.duracion(seg);
  }
  // ---------- S26. Medidor de contraseñas ----------
  S.S26 = function (c) {
    var F = window.HERR.F;
    var av = U.el("p", { "class": "sim-nota" }, "⚠ Escribe una contraseña de <b>prueba</b>, parecida a las que usas, pero <b>nunca una real</b>. Nada se guarda ni se envía: el cálculo ocurre en tu navegador.");
    c.appendChild(av);
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var d = U.el("div", { "class": "campo" }); d.innerHTML = '<label for="s26-p">Contraseña de prueba</label><input id="s26-p" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="Lupita2010">'; ctrl.appendChild(d);
    var inp = d.querySelector("input");
    var vis = U.seleccion(ctrl, "s26-v", "Mostrar", [["si", "Mostrar lo que escribo"], ["no", "Ocultar con puntos"]], "si", function (v) { inp.type = v === "si" ? "text" : "password"; });
    var ej = U.el("div", { "class": "botones" }); c.appendChild(ej);
    [["123456"], ["P@ssw0rd!"], ["Lupita2010"], ["xK9#mQ2v"], ["tortuga-volcan-mango-faro"], ["tortuga-volcan-mango-faro-lluvia-cedro"]].forEach(function (e) { U.boton(ej, e[0], function () { inp.value = e[0]; pintar(); }, true); });
    var barra = U.el("div", { "class": "barra s26-barra" }, "<i></i>"); c.appendChild(barra);
    var lec = U.lectura(c);
    function pintar() {
      var r = F.fuerza(inp.value), col = ["var(--no)", "var(--no)", "var(--warn-line)", "var(--ok)", "var(--ok)"][r.nivel];
      var i = barra.querySelector("i"); i.style.width = Math.min(100, r.bits / 100 * 100) + "%"; i.style.background = col;
      var esc3 = [["Ataque en línea (el sitio limita los intentos: ~100 por segundo)", 100], ["Base robada con hash lento y sal (~10 000 por segundo)", 1e4], ["Base robada mal protegida, con tarjetas gráficas (~10 000 millones por segundo)", 1e10]];
      lec.textContent = (inp.value ? "Fuerza: " + r.etiqueta + " · " + r.largo + " caracteres · ≈ " + U.fmt(r.bits, 0) + " bits de entropía\n\nTiempo promedio para adivinarla:\n" + esc3.map(function (e) { return "• " + e[0] + ": " + tiempo(Math.pow(2, r.bits) / 2 / e[1]); }).join("\n") + (r.avisos.length ? "\n\nAvisos:\n" + r.avisos.map(function (a) { return "• " + a; }).join("\n") : "\n\nNo se detectaron patrones comunes. Recuerda: además debe ser única y estar en tu gestor.") : "Escribe algo para medirlo.") + "\n\nEstimación educativa: los atacantes reales usan diccionarios y reglas, así que las contraseñas con palabras o datos personales caen mucho antes.";
    }
    inp.addEventListener("input", pintar); pintar();
  };

  // ---------- S27. Cifrado: César y clave pública ----------
  var ABC = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  function quitarAcentos(s) { return s.toUpperCase().replace(/[ÁÀÄ]/g, "A").replace(/[ÉÈË]/g, "E").replace(/[ÍÌÏ]/g, "I").replace(/[ÓÒÖ]/g, "O").replace(/[ÚÙÜ]/g, "U"); }
  function cesar(t, k) { return quitarAcentos(t).split("").map(function (ch) { var i = ABC.indexOf(ch); return i < 0 ? ch : ABC[((i + k) % 27 + 27) % 27]; }).join(""); }
  function potMod(b, e, m) { b = BigInt(b) % BigInt(m); e = BigInt(e); m = BigInt(m); var r = 1n; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return Number(r); }
  S._cesar = cesar; S._potMod = potMod;
  S.S27 = function (c) {
    var mod = U.seleccion(c, "s27-m", "Parte", [["cesar", "1. Cifrado César (simétrico)"], ["pub", "2. Candado público y llave privada"]], "cesar", function () { pintar(); });
    var zona = U.el("div"); c.appendChild(zona); var lec = U.lectura(c);
    function pintar() {
      zona.innerHTML = ""; lec.textContent = "";
      if (mod.value === "cesar") {
        var ct = U.el("div", { "class": "sim-controles" }); zona.appendChild(ct);
        var dm = U.el("div", { "class": "campo" }); dm.innerHTML = '<label for="s27-t">Mensaje</label><input id="s27-t" type="text" value="NOS VEMOS EN LA BIBLIOTECA" autocomplete="off">'; ct.appendChild(dm);
        var t = dm.querySelector("input");
        var k = U.rango(ct, "s27-k", "Clave (desplazamiento)", 1, 26, 1, 3, null, act);
        var bt = U.el("div", { "class": "botones" }); zona.appendChild(bt);
        var out = U.el("div", { "class": "sim-lectura" }); zona.appendChild(out);
        U.boton(bt, "Romper por fuerza bruta (probar las 26 claves)", function () {
          var cif = cesar(t.value, k.valor()), l = [];
          for (var j = 1; j <= 26; j++) l.push((j < 10 ? " " : "") + j + ": " + cesar(cif, -j));
          lec.textContent = "Texto cifrado: " + cif + "\nProbando cada desplazamiento hacia atrás:\n" + l.join("\n") + "\n\n¿Ves el mensaje original en la línea " + k.valor() + "? Con solo 26 claves, una computadora lo rompe al instante.";
        }, true);
        U.boton(bt, "Análisis de frecuencia", function () {
          var cif = cesar(t.value, k.valor()), cnt = {}; cif.split("").forEach(function (ch) { if (ABC.indexOf(ch) >= 0) cnt[ch] = (cnt[ch] || 0) + 1; });
          var top = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 5);
          var sup = top.length ? (ABC.indexOf(top[0]) - ABC.indexOf("E") + 27) % 27 : 0;
          lec.textContent = "Letras más frecuentes en el cifrado: " + top.map(function (x) { return x + " (" + cnt[x] + ")"; }).join(", ") + "\nEn español, las más comunes son E y A. Si la más frecuente (" + (top[0] || "—") + ") fuera una E, la clave sería " + sup + " → " + cesar(cif, -sup) + "\n" + (sup === k.valor() ? "¡Acertó! Así se rompían los cifrados de sustitución." : "No acertó con este mensaje corto; con textos largos funciona casi siempre. Prueba suponer que es una A.");
        }, true);
        function act() { out.textContent = "Cifrado: " + cesar(t.value, k.valor()) + "\nDescifrado con la misma clave: " + cesar(cesar(t.value, k.valor()), -k.valor()); }
        t.addEventListener("input", act); act();
      } else {
        var N = 3233, E = 17, D = 2753;
        zona.innerHTML = '<p class="sim-nota">Versión de juguete del algoritmo RSA con números pequeños. Ana generó su par de claves con los primos 61 y 53: <b>candado público</b> (n = 3233, e = 17) que reparte a todos, y <b>llave privada</b> d = 2753 que nunca comparte. En la vida real los números tienen cientos de dígitos.</p>';
        var ct2 = U.el("div", { "class": "sim-controles" }); zona.appendChild(ct2);
        var m = U.rango(ct2, "s27-n", "Tu número secreto para Ana", 2, 3000, 1, 1234, null, act2);
        var bt2 = U.el("div", { "class": "botones" }); zona.appendChild(bt2);
        var cifr = null, estado = U.el("div", { "class": "sim-lectura" }); zona.appendChild(estado);
        U.boton(bt2, "1. Cerrar con el candado de Ana", function () { cifr = potMod(m.valor(), E, N); act2(); });
        U.boton(bt2, "2. Eva intercepta e intenta abrir", function () { if (cifr === null) return; lec.textContent = "Eva ve el número cifrado " + cifr + " y el candado público (3233, 17).\nSin la llave privada no puede abrirlo. Su única opción: descubrir los dos primos que multiplicados dan 3233.\nCon números pequeños lo logra (3233 = 61 × 53)… pero con números de 600 dígitos, todas las computadoras actuales tardarían miles de años."; }, true);
        U.boton(bt2, "3. Ana abre con su llave privada", function () { if (cifr === null) return; lec.textContent = "Ana calcula " + cifr + "^2753 mod 3233 = " + potMod(cifr, D, N) + "\n" + (potMod(cifr, D, N) === m.valor() ? "✓ ¡Recuperó tu número secreto! Nadie tuvo que compartir una clave secreta antes." : ""); }, true);
        U.boton(bt2, "Firmar en lugar de cifrar", function () { var f = potMod(m.valor(), D, N); lec.textContent = "FIRMA: Ana «firma» el número " + m.valor() + " con su llave PRIVADA: firma = " + f + "\nCualquiera verifica con el candado PÚBLICO: " + f + "^17 mod 3233 = " + potMod(f, E, N) + (potMod(f, E, N) === m.valor() ? " ✓ coincide: lo firmó Ana y no fue alterado." : "") + "\nSi alguien cambia el número o la firma, la verificación falla."; }, true);
        function act2() { cifr = cifr === null ? null : potMod(m.valor(), E, N); estado.textContent = "Mensaje: " + m.valor() + "\nCifrado con el candado público (" + m.valor() + "^17 mod 3233): " + (cifr === null ? "— (pulsa 1)" : cifr); }
        act2();
      }
    }
    pintar();
  };
})();
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;
  // ---------- S28. Casa inteligente ----------
  S.S28 = function (c) {
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var inet = U.seleccion(ctrl, "s28-i", "Internet de la casa", [["si", "Funciona"], ["no", "Caído"]], "si", pintar);
    var modo = U.seleccion(ctrl, "s28-m", "Dónde se ejecutan las reglas", [["nube", "En la nube del fabricante"], ["local", "En una central local (también hay nube para el control remoto)"]], "nube", pintar);
    var pw = U.seleccion(ctrl, "s28-p", "Contraseña de la cámara", [["fab", "La de fábrica (admin / admin)"], ["unica", "Única y larga (en el gestor)"]], "fab", pintar);
    var red = U.seleccion(ctrl, "s28-r", "Red de los aparatos", [["misma", "La misma red que las computadoras"], ["iot", "Red IoT separada"]], "misma", pintar);
    var dib = U.el("div"); c.appendChild(dib);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var lec = U.lectura(c);
    var st, log;
    function reiniciar() { st = { foco: false, aire: true, ventana: false, puerta: "abierta", sala: true, camara: "ok", pc: "ok" }; log = ["Casa lista. Son las 21:00 (de noche)."]; pintar(); }
    function regla(nombre, fn) {
      if (modo.value === "nube" && inet.value === "no") { log.push("✗ Regla «" + nombre + "»: no se ejecutó (las reglas viven en la nube y no hay internet)."); return; }
      fn(); log.push("✓ Regla «" + nombre + "» ejecutada " + (modo.value === "local" ? "en la central local" : "en la nube") + ".");
    }
    function pintar() {
      var on = "var(--warn-line)", off = "var(--muted)";
      var sv = U.svg("0 0 520 230", "Plano de una casa inteligente con foco, aire, ventana, cerradura, cámara y computadora");
      sv += '<rect x="10" y="10" width="500" height="200" rx="10" fill="none" stroke="currentColor"/><line x1="260" y1="10" x2="260" y2="210" stroke="var(--line)"/><text x="20" y="28" font-size="11">Entrada</text><text x="270" y="28" font-size="11">Sala</text>';
      function ap(x, y, ico, etq, col, est) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + col + '" fill-opacity=".25" stroke="' + col + '"/><text x="' + x + '" y="' + (y + 5) + '" font-size="15" text-anchor="middle">' + ico + '</text><text x="' + x + '" y="' + (y + 36) + '" font-size="10" text-anchor="middle">' + esc(etq) + '</text><text x="' + x + '" y="' + (y + 48) + '" font-size="9.5" text-anchor="middle" fill="var(--muted)">' + esc(est) + "</text>"; }
      sv += ap(70, 75, "💡", "Foco entrada", st.foco ? on : off, st.foco ? "encendido" : "apagado");
      sv += ap(190, 75, "🔒", "Cerradura", st.puerta === "cerrada" ? "var(--ok)" : off, st.puerta);
      sv += ap(70, 155, "📷", "Cámara", st.camara === "ok" ? "var(--ok)" : "var(--no)", st.camara === "ok" ? "normal" : "¡en una botnet!");
      sv += ap(320, 75, "❄", "Aire", st.aire ? "var(--senal)" : off, st.aire ? "encendido" : "apagado");
      sv += ap(440, 75, "🪟", "Ventana", st.ventana ? "var(--warn-line)" : off, st.ventana ? "abierta" : "cerrada");
      sv += ap(320, 155, "💡", "Luz sala", st.sala ? on : off, st.sala ? "encendida" : "apagada");
      sv += ap(440, 155, "💻", "Computadora", st.pc === "ok" ? "var(--ok)" : "var(--no)", st.pc === "ok" ? "a salvo" : "atacada");
      sv += '<text x="20" y="225" font-size="10" fill="' + (inet.value === "si" ? "var(--ok)" : "var(--no)") + '">Internet: ' + (inet.value === "si" ? "funciona" : "caído") + "</text>";
      dib.innerHTML = sv + "</svg>";
      lec.textContent = log.slice(-7).join("\n");
    }
    U.boton(bt, "🚶 Movimiento en la entrada", function () { log.push("— El sensor de movimiento detecta a alguien en la entrada."); regla("De noche, si hay movimiento, enciende el foco de la entrada", function () { st.foco = true; }); pintar(); });
    U.boton(bt, "🪟 Abrir la ventana", function () { st.ventana = true; log.push("— Alguien abre la ventana con el aire encendido."); regla("Si la ventana se abre, apaga el aire", function () { st.aire = false; }); pintar(); }, true);
    U.boton(bt, "🚪 Salir de casa", function () { log.push("— Toda la familia sale y pulsa «Salí de casa» en la app."); if (inet.value === "no") { log.push("✗ La app del celular no llega a la casa: no hay internet. Hay que apagar a mano y cerrar con llave."); } else regla("Al salir, apaga luces y cierra la puerta", function () { st.sala = false; st.foco = false; st.puerta = "cerrada"; }); pintar(); }, true);
    U.boton(bt, "🔘 Usar el interruptor de pared", function () { st.sala = !st.sala; log.push("✓ Interruptor manual: la luz de la sala " + (st.sala ? "se encendió" : "se apagó") + " (no necesita internet)."); pintar(); }, true);
    U.boton(bt, "🕷 Un escáner de internet prueba contraseñas", function () {
      log.push("— Un programa automático (como Mirai) recorre internet probando contraseñas de fábrica…");
      if (inet.value === "no") log.push("· Sin internet, el escáner no llega a la casa… pero en cuanto vuelva la conexión, lo intentará de nuevo.");
      else if (pw.value === "unica") log.push("✓ La cámara rechazó admin/admin y las otras 60 contraseñas comunes. Ataque fallido.");
      else { st.camara = "botnet"; log.push("✗ Entró con admin/admin: la cámara ahora forma parte de una botnet y sus imágenes pueden verse.");
        if (red.value === "misma") { st.pc = "atacada"; log.push("✗ Desde la cámara, el atacante ve la computadora de la casa en la misma red e intenta entrar."); }
        else log.push("✓ La red IoT separada contiene el daño: desde la cámara no se ve la computadora."); }
      pintar();
    }, true);
    U.boton(bt, "Reiniciar", reiniciar, true);
    reiniciar();
  };
})();
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;
  // ---------- S29. Un clasificador de spam que aprende (Bayes ingenuo de juguete) ----------
  var BANCO = [
    ["Ganaste un premio, reclama ya tu dinero gratis", 1], ["Oferta exclusiva solo hoy, haz clic aquí", 1], ["Tu cuenta será bloqueada, verifica tu contraseña", 1],
    ["Gana dinero desde casa sin experiencia", 1], ["Felicidades, fuiste seleccionado para un regalo gratis", 1], ["Urgente: confirma tus datos bancarios", 1],
    ["Préstamo inmediato sin buró, haz clic", 1], ["Último aviso: paga ahora para evitar la cancelación", 1], ["Promoción increíble, compra ahora con descuento", 1],
    ["Mañana es la reunión de padres a las 5", 0], ["¿Vamos al cine el sábado?", 0], ["Te mando la tarea de matemáticas que pediste", 0],
    ["La práctica de futbol se cambia al jueves", 0], ["Gracias por la foto, quedó muy bonita", 0], ["El examen de historia es el lunes", 0],
    ["Mamá dice que traigas pan al regresar", 0], ["Ya subí el proyecto a la carpeta compartida", 0], ["Feliz cumpleaños, que pases un gran día", 0]
  ];
  var PRUEBA = [["Reclama tu premio gratis ahora", 1], ["Verifica tu cuenta o será bloqueada hoy", 1], ["Dinero rápido desde casa, haz clic", 1], ["Nos vemos en la práctica del jueves", 0], ["¿Me pasas la tarea de historia?", 0], ["La reunión es mañana a las 5", 0], ["Descuento exclusivo en tu compra de hoy", 1], ["Gracias por el regalo de cumpleaños", 0]];
  var VACIAS = "a al de del el en es la las lo los me mi para por que se su te tu un una y ya o".split(" ");
  function palabras(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9 ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 1 && VACIAS.indexOf(w) < 0; }); }
  function entrenar(ej) {
    var m = { n: [0, 0], c: [{}, {}], tot: [0, 0], voc: {} };
    ej.forEach(function (e) { m.n[e[1]]++; palabras(e[0]).forEach(function (w) { m.c[e[1]][w] = (m.c[e[1]][w] || 0) + 1; m.tot[e[1]]++; m.voc[w] = 1; }); });
    return m;
  }
  function prob(m, t) {
    var V = Object.keys(m.voc).length || 1, lp = [0, 1].map(function (k) { var p = Math.log((m.n[k] + 1) / (m.n[0] + m.n[1] + 2)); palabras(t).forEach(function (w) { p += Math.log(((m.c[k][w] || 0) + 1) / (m.tot[k] + V)); }); return p; });
    return 1 / (1 + Math.exp(lp[0] - lp[1]));
  }
  S._clasificador = { entrenar: entrenar, prob: prob };
  S.S29 = function (c) {
    var ej = [];
    var nota = U.el("p", { "class": "sim-nota" }, "Tú eres quien etiqueta los ejemplos. El modelo cuenta qué palabras aparecen en mensajes de spam y en mensajes normales y, con eso, calcula la probabilidad de que un mensaje nuevo sea spam (un método llamado «Bayes ingenuo»). Todo ocurre en tu navegador."); c.appendChild(nota);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt);
    var tarjeta = U.el("div", { "class": "mensaje-ficticio" }); c.appendChild(tarjeta);
    var bt2 = U.el("div", { "class": "botones" }); c.appendChild(bt2);
    var dib = U.el("div"); c.appendChild(dib);
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var dm = U.el("div", { "class": "campo" }); dm.innerHTML = '<label for="s29-t">Prueba tu propio mensaje</label><input id="s29-t" type="text" value="Gana un regalo gratis, haz clic" autocomplete="off">'; ctrl.appendChild(dm);
    var libre = dm.querySelector("input");
    var lec = U.lectura(c);
    var cola = BANCO.slice().sort(function () { return Math.random() - 0.5; }), k = 0;
    function mostrar() { tarjeta.innerHTML = k < cola.length ? "<b>Ejemplo " + (k + 1) + " de " + cola.length + ":</b> «" + esc(cola[k][0]) + "»" : "<b>Ya etiquetaste todos los ejemplos.</b> Mira la exactitud abajo."; }
    function etiquetar(v) { if (k >= cola.length) return; ej.push([cola[k][0], v]); k++; mostrar(); pintar(); }
    var bS = U.boton(bt2, "🚫 Es spam", function () { etiquetar(1); }); var bN = U.boton(bt2, "✉ Es normal", function () { etiquetar(0); }, true);
    U.boton(bt, "Etiquetar todo correctamente", function () { while (k < cola.length) { ej.push(cola[k]); k++; } mostrar(); pintar(); }, true);
    U.boton(bt, "Etiquetar con errores (datos sesgados)", function () { while (k < cola.length) { var e = cola[k]; ej.push([e[0], /gratis|regalo|descuento|compra/.test(e[0].toLowerCase()) ? 0 : e[1]]); k++; } mostrar(); pintar(); }, true);
    U.boton(bt, "Pocos ejemplos (solo 4)", function () { ej = []; var sp = BANCO.filter(function (e) { return e[1]; }).slice(0, 2), no = BANCO.filter(function (e) { return !e[1]; }).slice(0, 2); ej = sp.concat(no); k = cola.length; mostrar(); pintar(); }, true);
    U.boton(bt, "Borrar y empezar", function () { ej = []; k = 0; cola.sort(function () { return Math.random() - 0.5; }); mostrar(); pintar(); }, true);
    libre.addEventListener("input", pintar);
    function pintar() {
      var m = entrenar(ej), ac = 0;
      var filas = PRUEBA.map(function (p) { var pr = ej.length ? prob(m, p[0]) : 0.5, dice = pr >= 0.5 ? 1 : 0; if (dice === p[1]) ac++; return [p[0], pr, dice === p[1]]; });
      var sv = U.svg("0 0 400 " + (PRUEBA.length * 24 + 26), "Probabilidad de spam que asigna el modelo a mensajes de prueba nuevos");
      sv += '<text x="2" y="12" font-size="11" fill="var(--muted)">Mensajes nuevos · barra = probabilidad de spam</text>';
      filas.forEach(function (f, i) { var y = 22 + i * 24; sv += '<text x="2" y="' + (y + 12) + '" font-size="11">' + (f[2] ? "✓ " : "✗ ") + esc(f[0].length > 27 ? f[0].slice(0, 26) + "…" : f[0]) + '</text><rect x="200" y="' + (y + 3) + '" width="160" height="12" rx="3" fill="var(--panel2)" stroke="var(--line)"/><rect x="200" y="' + (y + 3) + '" width="' + (160 * f[1]).toFixed(1) + '" height="12" rx="3" fill="' + (f[1] >= 0.5 ? "var(--no)" : "var(--ok)") + '" fill-opacity=".75"/><text x="398" y="' + (y + 13) + '" font-size="11" text-anchor="end">' + Math.round(f[1] * 100) + "%</text>"; });
      dib.innerHTML = sv + '<line x1="280" y1="20" x2="280" y2="' + (PRUEBA.length * 24 + 22) + '" stroke="currentColor" stroke-dasharray="3 3"/></svg>';
      var spam = ej.filter(function (e) { return e[1]; }).length;
      var top = Object.keys(m.voc).map(function (w) { return [w, ((m.c[1][w] || 0) + 1) / ((m.c[0][w] || 0) + 1)]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6).map(function (x) { return x[0]; });
      var pl = ej.length ? prob(m, libre.value) : 0.5;
      lec.textContent = "Ejemplos de entrenamiento: " + ej.length + " (" + spam + " spam, " + (ej.length - spam) + " normales)\nExactitud con mensajes nuevos: " + ac + " de " + PRUEBA.length + " (" + Math.round(ac / PRUEBA.length * 100) + " %)\n" + (top.length ? "Palabras que el modelo asocia más con spam: " + top.join(", ") + "\n" : "") + "Tu mensaje «" + libre.value + "»: " + Math.round(pl * 100) + " % de probabilidad de spam → " + (pl >= 0.5 ? "SPAM" : "normal") + "\n" + (ej.length === 0 ? "Etiqueta ejemplos para que el modelo aprenda." : ej.length < 8 ? "Con tan pocos ejemplos el modelo adivina mal: necesita más datos." : ac < PRUEBA.length ? "El modelo se equivoca con algunos mensajes nuevos. Si los ejemplos están mal etiquetados, aprende el error (basura entra, basura sale)." : "Con ejemplos suficientes y bien etiquetados, el modelo generaliza a mensajes que nunca vio.");
    }
    mostrar(); pintar();
  };
})();
