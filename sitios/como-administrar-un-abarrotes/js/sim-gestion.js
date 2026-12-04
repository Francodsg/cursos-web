// Simuladores de gestión: S11 (detecta la fuga), S12 (turnos), S14 (franquicia, comisionista o independiente), S15 (gerente por 12 semanas).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, $ = function (n) { return window.NUM.pesos(n); }, f = function (n, d) { return window.NUM.fmt(n, d); };
  function ent(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function kpis(items) { return '<div class="kpis">' + items.map(function (k) { return '<div class="kpi"><small>' + U.esc(k[0]) + "</small><b>" + U.esc(k[1]) + "</b></div>"; }).join("") + "</div>"; }

  // ---------- S11. Detecta la fuga ----------
  var CAUSAS = [["externo", "Robo externo"], ["interno", "Robo interno"], ["error", "Error de proceso"], ["merma", "Merma (caducidad o daño)"], ["fraude", "Fraude en el cobro"]];
  var CASOS = [
    ["Faltan 3 paquetes de rastrillos del anaquel junto a la puerta. Nadie recuerda haberlos vendido.", "externo", "Pasar los productos pequeños y caros detrás del mostrador o a la vista de la caja."],
    ["El usuario del turno de la tarde tiene 15 cancelaciones esta semana; en varias, la cámara muestra que el cliente se llevó su producto.", "interno", "Cancelaciones solo con autorización y revisión semanal de la bitácora."],
    ["Faltan 12 litros de leche; la nota del proveedor dice 4 cajas de 12 y en el sistema se capturaron 5.", "error", "Capturar la recepción contra la nota firmada."],
    ["Faltan 6 refrescos de 600 ml y sobran 6 de 2 L.", "error", "Escanear cada producto; no teclear códigos de memoria."],
    ["Hay 9 botes de yogur menos; en la basura de la bodega hay botes caducados.", "merma", "PEPS, revisión de fechas y registro de merma antes de tirar."],
    ["Un cliente mostró una transferencia de $1,500 en su celular; el dinero nunca llegó a la cuenta.", "fraude", "Entregar solo con el depósito reflejado en tu banca."],
    ["Faltan $500 en la caja; el cliente insistió en que pagó con billete de $500 y se le dio cambio de más.", "fraude", "Dejar el billete a la vista hasta terminar de dar el cambio."],
    ["Faltan cajetillas de cigarros cada sábado en la tarde, cuando hay mucha gente y una sola persona en caja.", "externo", "Cigarros detrás del mostrador y apoyo en horas pico."],
    ["La caja tiene faltante de $245 y en los vouchers de la terminal hay una venta de $245 que no aparece como tarjeta.", "error", "Revisar vouchers contra el corte; capturar la forma de pago correcta."],
    ["Un repartidor siempre entrega 2 cajas menos de botanas y la persona que recibe firma sin contar.", "interno", "Separar funciones: quien recibe cuenta y anota; quien paga revisa."],
    ["El congelador marcó −8 °C toda la noche y se descongelaron helados.", "merma", "Bitácora de temperatura y mantenimiento."],
    ["Se pagó con un billete de $500 que al día siguiente el banco rechazó por falso.", "fraude", "Revisar billetes con «toca, mira y gira»."]
  ];
  S.S11 = function (c) {
    c.innerHTML = '<p class="sim-nota">Doce casos ficticios. Para cada uno, elige la causa más probable. Después verás el control que lo evita.</p>' +
      CASOS.map(function (k, i) { return '<div class="panel" style="margin:.5rem 0"><p><b>' + (i + 1) + ".</b> " + k[0] + '</p><label for="s11-' + i + '" class="sr">Causa</label><select id="s11-' + i + '" data-i="' + i + '"><option value="">— elige la causa —</option>' + CAUSAS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + "</option>"; }).join("") + '</select><p class="estado s11-r" data-r="' + i + '"></p></div>'; }).join("");
    var b = U.el("div", { "class": "botones" }); c.appendChild(b); var out = U.lectura(c);
    U.boton(b, "Revisar mis respuestas", function () {
      var ok = 0;
      CASOS.forEach(function (k, i) { var v = c.querySelector("#s11-" + i).value, r = c.querySelector('[data-r="' + i + '"]'), bien = v === k[1]; if (bien) ok++; r.innerHTML = (bien ? "✓ " : "✗ Era: " + CAUSAS.filter(function (x) { return x[0] === k[1]; })[0][1] + ". ") + "Control: " + k[2]; });
      out.innerHTML = "<b>" + ok + " de 12 correctas.</b> " + (ok >= 10 ? "Excelente ojo de administrador." : "Recuerda: antes de pensar en robo, revisa el proceso (lección 23.3).");
    });
  };

  // ---------- S12. Turnos y horario ----------
  var TURNOS = { d: ["Descanso", null], m: ["Mañana 7–15", [7, 15]], t: ["Tarde 14–22", [14, 22]], mt: ["Medio tiempo 16–22", [16, 22]], c: ["Completo 7–22 (solo dueño)", [7, 22]] };
  var DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  S.S12 = function (c) {
    var gente = [["Doña Lupe (dueña)", "dueno"], ["Mari (empleada)", "emp"], ["Toño (empleado)", "emp"]];
    var plan = [["m", "m", "m", "m", "m", "m", "c"], ["t", "t", "t", "t", "t", "t", "d"], ["d", "mt", "mt", "mt", "mt", "mt", "m"]];
    var anio = "2026";
    function pintar() {
      c.innerHTML = '<p class="sim-nota">La tienda abre de 7:00 a 22:00 todos los días (105 horas). Asigna un turno a cada persona cada día. Los empleados no deben pasar de la jornada máxima del año y necesitan al menos un día de descanso. De 19 a 21 h conviene tener 2 personas.</p>' +
        '<div class="campo"><label for="s12-a">Año (jornada máxima)</label><select id="s12-a">' + [["2026", "2026 · 48 h"], ["2027", "2027 · 46 h"], ["2028", "2028 · 44 h"], ["2029", "2029 · 42 h"], ["2030", "2030 · 40 h"]].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === anio ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></div>" +
        '<div class="tabla"><table class="mini-tabla"><thead><tr><th>Persona</th>' + DIAS.map(function (d) { return "<th>" + d + "</th>"; }).join("") + "</tr></thead><tbody>" +
        gente.map(function (g, p) { return "<tr><td>" + g[0] + "</td>" + DIAS.map(function (_, d) { return '<td><select data-p="' + p + '" data-d="' + d + '" aria-label="' + g[0] + " " + DIAS[d] + '">' + Object.keys(TURNOS).filter(function (k) { return k !== "c" || g[1] === "dueno"; }).map(function (k) { return '<option value="' + k + '"' + (plan[p][d] === k ? " selected" : "") + ">" + TURNOS[k][0] + "</option>"; }).join("") + "</select></td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      var out = U.lectura(c);
      c.querySelector("#s12-a").addEventListener("change", function (e) { anio = e.target.value; evaluar(out); });
      c.querySelectorAll("select[data-p]").forEach(function (s) { s.addEventListener("change", function () { plan[+s.getAttribute("data-p")][+s.getAttribute("data-d")] = s.value; evaluar(out); }); });
      evaluar(out);
    }
    function evaluar(out) {
      var max = { 2026: 48, 2027: 46, 2028: 44, 2029: 42, 2030: 40 }[anio], hueco = 0, pico = 0, msgs = [];
      for (var d = 0; d < 7; d++) for (var h = 7; h < 22; h++) {
        var n = 0; plan.forEach(function (pl) { var r = TURNOS[pl[d]][1]; if (r && h >= r[0] && h < r[1]) n++; });
        if (!n) hueco++; if (h >= 19 && h < 21 && n < 2) pico++;
      }
      gente.forEach(function (g, p) {
        var horas = plan[p].reduce(function (s, k) { var r = TURNOS[k][1]; return s + (r ? r[1] - r[0] : 0); }, 0), desc = plan[p].filter(function (k) { return k === "d"; }).length;
        msgs.push(g[0] + ": " + horas + " h" + (g[1] === "emp" ? (horas > max ? " ✗ pasa de " + max + " h" : " ✓") + (desc < 1 ? " ✗ sin día de descanso" : "") : desc < 1 ? " · ¡también necesitas descansar!" : ""));
      });
      out.innerHTML = kpis([["Horas sin nadie", f(hueco, 0)], ["Horas pico con 1 persona", f(pico, 0)]]) + "<p>" + msgs.join("<br>") + "</p><p>" + (hueco ? "Hay horas sin cobertura: ajusta los turnos." : "Toda la semana está cubierta.") + "</p>";
    }
    pintar();
  };

  // ---------- S14. ¿Franquicia, comisionista o independiente? ----------
  S.S14 = function (c) {
    var campos = U.el("div", {}); c.appendChild(campos);
    function campo(id, etq, val) { return '<div class="campo"><label for="' + id + '">' + etq + '</label><input id="' + id + '" inputmode="decimal" value="' + val + '"></div>'; }
    campos.innerHTML = '<p class="sim-nota">Datos de ejemplo, no de marcas reales. Reemplázalos con la circular de oferta, el contrato o tu propio plan.</p>' +
      "<h4>Independiente (crecer tu tienda)</h4><div class=\"campos\">" + campo("i-inv", "Inversión ($)", "380000") + campo("i-ven", "Ventas al mes ($)", "300000") + campo("i-mar", "Margen bruto (%)", "23") + campo("i-fij", "Gastos fijos al mes ($)", "55000") + "</div>" +
      "<h4>Comisionista</h4><div class=\"campos\">" + campo("c-ven", "Ventas al mes de la tienda ($)", "900000") + campo("c-com", "Comisión (% de ventas)", "4") + campo("c-gas", "Gastos que pagas tú al mes: nómina, etc. ($)", "26000") + campo("c-mer", "Merma de la que respondes (% de ventas)", "0.5") + "</div>" +
      "<h4>Franquicia</h4><div class=\"campos\">" + campo("f-inv", "Inversión total ($)", "1500000") + campo("f-ven", "Ventas al mes ($)", "700000") + campo("f-mar", "Margen bruto (%)", "25") + campo("f-fij", "Gastos fijos al mes ($)", "120000") + campo("f-reg", "Regalía + publicidad (% de ventas)", "5") + campo("f-val", "Valor de reventa del negocio a 5 años (% de la inversión)", "50") + "</div>" +
      '<div class="campo"><label for="s14-cr">Crecimiento anual de ventas (%)</label><input id="s14-cr" inputmode="decimal" value="5"></div>';
    var b = U.el("div", { "class": "botones" }); c.appendChild(b); var out = U.lectura(c);
    function v(id) { return window.NUM.parse(c.querySelector("#" + id).value) || 0; }
    function cinco(fn, cr) { var tot = 0, mal = 0; for (var a = 0; a < 5; a++) { var g = Math.pow(1 + cr / 100, a); tot += fn(g) * 12; mal += fn(g * 0.8) * 12; } return [tot, mal]; }
    function calc() {
      var cr = v("s14-cr");
      var ind = cinco(function (g) { return v("i-ven") * g * v("i-mar") / 100 - v("i-fij"); }, cr);
      var com = cinco(function (g) { return v("c-ven") * g * (v("c-com") - v("c-mer")) / 100 - v("c-gas"); }, cr);
      var fra = cinco(function (g) { var ve = v("f-ven") * g; return ve * (v("f-mar") - v("f-reg")) / 100 - v("f-fij"); }, cr);
      var patI = v("i-inv") * 0.6, patF = v("f-inv") * v("f-val") / 100;
      var filas = [["Independiente", v("i-inv"), ind[0], ind[1], patI, ind[0] - v("i-inv") + patI], ["Comisionista", 0, com[0], com[1], 0, com[0]], ["Franquicia", v("f-inv"), fra[0], fra[1], patF, fra[0] - v("f-inv") + patF]];
      out.innerHTML = '<div class="tabla"><table class="mini-tabla"><thead><tr><th>Camino</th><th>Inversión</th><th>Utilidad o ingreso en 5 años</th><th>Escenario malo (−20 % ventas)</th><th>Valor del negocio que es tuyo</th><th>Resultado neto</th></tr></thead><tbody>' +
        filas.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + $(r[1]) + "</td><td>" + $(r[2]) + "</td><td" + (r[3] < 0 ? ' style="color:var(--no)"' : "") + ">" + $(r[3]) + "</td><td>" + $(r[4]) + "</td><td><b>" + $(r[5]) + "</b></td></tr>"; }).join("") + "</tbody></table></div>" +
        "<p class=\"sim-nota\">Resultado neto = utilidad de 5 años − inversión + valor del negocio. En la tienda independiente se supone un valor de reventa de 60 % de la inversión. La utilidad es antes de impuestos y no incluye tu sueldo en el modelo de comisionista ni el costo de tu tiempo. Revisa el escenario malo: si es negativo, el riesgo es alto.</p>";
    }
    U.boton(b, "Comparar a 5 años", calc); calc();
  };

  // ---------- S15. Gerente por 12 semanas ----------
  S.S15 = function (c) {
    var st;
    function reiniciar() { st = { sem: 1, clientes: 620, ticket: 78, margen: 22, merma: 1.8, efectivo: 20000, utilAcum: 0, satis: 0, hist: [] }; pintar(); }
    function sel(id, lab, ops) { return '<div class="campo"><label for="' + id + '">' + lab + '</label><select id="' + id + '">' + ops.map(function (o, i) { return '<option value="' + o[0] + '"' + (i === 1 ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></div>"; }
    function pintar(msg) {
      if (st.sem > 12) return final();
      var ultimo = st.hist[st.hist.length - 1];
      c.innerHTML = "<h4>Semana " + st.sem + " de 12</h4>" + kpis([["Clientes por semana", f(st.clientes, 0)], ["Ticket", $(st.ticket)], ["Margen bruto", f(st.margen, 1) + " %"], ["Merma", f(st.merma, 1) + " %"], ["Efectivo", $(st.efectivo)], ["Utilidad acumulada", $(st.utilAcum)]]) +
        (ultimo ? '<p class="sim-nota">Semana anterior: ventas ' + $(ultimo.ventas) + " · utilidad " + $(ultimo.util) + "</p>" : "") +
        '<div class="campos">' +
        sel("s15-pre", "Precios", [["bajar", "Bajar 3 % los de tráfico"], ["igual", "Mantener y actualizar con el costo"], ["subir", "Subir 3 % en todo"]]) +
        sel("s15-ped", "Pedidos", [["corto", "Justos (riesgo de faltantes)"], ["normal", "Con punto de reorden"], ["grande", "Grandes por descuento"]]) +
        sel("s15-pro", "Promoción", [["ninguna", "Sin promoción"], ["apoyo", "Promoción pagada por el proveedor"], ["propia", "Descuento propio de 15 %"]]) +
        sel("s15-per", "Personal", [["solo", "Solo la dueña"], ["normal", "Dueña + medio tiempo en horas pico"], ["extra", "Dueña + dos personas"]]) +
        sel("s15-fec", "Revisión de caducidades y PEPS", [["no", "No hay tiempo"], ["si", "Sí, con calendario"]]) +
        '</div><div class="botones s15-b"></div><div class="sim-lectura" aria-live="polite">' + (msg || "Toma tus decisiones y cierra la semana.") + "</div>";
      U.boton(c.querySelector(".s15-b"), "Cerrar la semana", semana);
    }
    function semana() {
      var q = function (id) { return c.querySelector(id).value; }, pre = q("#s15-pre"), ped = q("#s15-ped"), pro = q("#s15-pro"), per = q("#s15-per"), fec = q("#s15-fec");
      var cl = st.clientes, tk = st.ticket, mg = st.margen, me = st.merma, gastos = 9800, msg = [];
      if (pre === "bajar") { cl *= 1.03; mg -= 1.2; } if (pre === "subir") { cl *= 0.95; mg += 1.5; } if (pre === "igual") mg = Math.max(mg, 22);
      if (ped === "corto") { cl *= 0.96; msg.push("Hubo faltantes en productos A."); me -= 0.2; } if (ped === "grande") { mg += 0.5; me += 0.6; st.efectivo -= 6000; msg.push("El pedido grande detuvo efectivo y subió la caducidad."); }
      if (pro === "apoyo") { cl *= 1.04; tk *= 1.01; } if (pro === "propia") { cl *= 1.05; mg -= 1.8; }
      if (per === "solo") { cl *= 0.94; gastos -= 2400; msg.push("Sin apoyo hubo filas y clientes que se fueron."); } if (per === "extra") { gastos += 2600; cl *= 1.02; }
      if (fec === "si") me = Math.max(0.6, me - 0.25); else me += 0.15;
      cl = Math.round(cl * (0.97 + Math.random() * 0.06));
      var ventas = cl * tk, util = ventas * (mg - me) / 100 - gastos;
      st.clientes = Math.round((st.clientes * 2 + cl) / 3); st.ticket = tk; st.margen = Math.min(30, Math.max(14, mg)); st.merma = Math.max(0.4, me);
      st.efectivo += util; st.utilAcum += util; st.hist.push({ ventas: ventas, util: util });
      if (ped === "grande") st.efectivo += 3000;
      st.sem++;
      pintar("Semana cerrada: ventas " + $(ventas) + ", utilidad " + $(util) + ". " + msg.join(" "));
    }
    function final() {
      var mx = Math.max.apply(null, st.hist.map(function (h) { return Math.abs(h.util); }).concat([1]));
      c.innerHTML = "<h4>Resultado de 12 semanas</h4>" + kpis([["Utilidad acumulada", $(st.utilAcum)], ["Efectivo final", $(st.efectivo)], ["Margen final", f(st.margen, 1) + " %"], ["Merma final", f(st.merma, 1) + " %"]]) +
        '<div class="grafica-barras" aria-label="Utilidad semanal">' + st.hist.map(function (h) { return '<i class="' + (h.util < 0 ? "neg" : "") + '" style="height:' + (Math.abs(h.util) / mx * 100) + '%" title="' + $(h.util) + '"></i>'; }).join("") + "</div>" +
        '<div class="sim-lectura">' + (st.utilAcum > 60000 ? "¡Gran administración! Equilibraste precio, disponibilidad, personal y merma." : st.utilAcum > 0 ? "Terminaste con utilidad. Revisa qué semanas bajaron y por qué." : "Terminaste con pérdida: revisa promociones propias, pedidos grandes y personal.") + "</div>";
      if (window.PROGRESO) window.PROGRESO.sim("S15", { utilidad: Math.round(st.utilAcum), fecha: new Date().toISOString() });
      U.boton(c, "Jugar otra vez", reiniciar);
    }
    reiniciar();
  };
})();
