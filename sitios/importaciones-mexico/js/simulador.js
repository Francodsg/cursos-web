// S1: simulador de costo de importación (hasta 3 escenarios). S2: simulador de despacho aduanero.
(function () {
  "use strict";
  var K = window.CALC, T = window.TASAS;
  window.HERRAMIENTAS = window.HERRAMIENTAS || {};
  function m(n) { return "$" + Number(n).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function u(n) { return Number(n).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " USD"; }
  window.FMT = { m: m, u: u };

  var CAMPOS = [
    ["Mercancía", [["desc", "Descripción", "text", "Licuadoras de uso doméstico"], ["piezas", "Piezas", "number", 2000], ["mercancia", "Valor de la mercancía en factura (USD)", "number", 36000],
      ["incoterm", "Incoterm de la factura", "select", "FOB", Object.keys(K.INCOTERMS)]]],
    ["Transporte hasta el lugar de entrada a México (incrementables)", [["flete", "Flete internacional (USD)", "number", 2500], ["seguroPct", "Seguro (% de mercancía + flete)", "number", 0.3], ["otros", "Otros incrementables (USD)", "number", 0]]],
    ["Tipo de cambio", [["tc", "Pesos por dólar (⚠️ usa el vigente)", "number", T.tcEjemplo.valor]]],
    ["Contribuciones (⚠️ verifica las tasas de tu fracción)", [["igi", "IGI ad valorem (%)", "number", 20], ["igiEspecifico", "IGI específico ($ por pieza)", "number", 0],
      ["dtaModo", "DTA", "select", "advalorem", [["advalorem", "8 al millar (sin trato preferencial)"], ["fija", "Cuota fija (con tratado)"], ["exento", "Exento"]]],
      ["dtaMillar", "DTA al millar", "number", T.dtaMillar.valor], ["dtaCuota", "DTA cuota fija ($)", "number", T.dtaCuota.valor],
      ["iepsPct", "IEPS (%)", "number", 0], ["cuotaCompPct", "Cuota compensatoria (%)", "number", 0], ["iva", "IVA (%)", "number", T.iva.valor],
      ["prevalidacion", "Prevalidación ($)", "number", T.prevalidacion.valor], ["ivaAcreditable", "El IVA de importación es acreditable para mí", "checkbox", true]]],
    ["Gastos en México", [["honorarios", "Honorarios del agente aduanal ($)", "number", 6500], ["maniobras", "Maniobras y gastos de terminal ($)", "number", 9000],
      ["almacenDias", "Días de almacenaje cobrados", "number", 0], ["almacenTarifa", "Tarifa de almacenaje por día ($)", "number", 800], ["fleteNacional", "Flete nacional hasta tu bodega ($)", "number", 28000], ["otrosGastos", "Otros gastos ($)", "number", 0]]],
    ["Precio de venta", [["margen", "Margen deseado sobre el precio (%)", "number", 35]]]
  ];
  var CASOS = {
    c261: { desc: "Caso 26.1: licuadoras de China", piezas: 2000, mercancia: 36000, incoterm: "FOB", flete: 2500, seguroPct: 0.3, otros: 0, tc: 18.5, igi: 20, igiEspecifico: 0, dtaModo: "advalorem", dtaMillar: 8, dtaCuota: 461.61, iepsPct: 0, cuotaCompPct: 0, iva: 16, prevalidacion: 350, ivaAcreditable: true, honorarios: 6500, maniobras: 9000, almacenDias: 0, almacenTarifa: 800, fleteNacional: 28000, otrosGastos: 0, margen: 35 },
    c262: { desc: "Caso 26.2: refacciones de Texas (T-MEC)", piezas: 340, mercancia: 8500, incoterm: "DAP", flete: 0, seguroPct: 0, otros: 0, tc: 18.5, igi: 0, igiEspecifico: 0, dtaModo: "exento", dtaMillar: 8, dtaCuota: 461.61, iepsPct: 0, cuotaCompPct: 0, iva: 16, prevalidacion: 350, ivaAcreditable: true, honorarios: 3500, maniobras: 1800, almacenDias: 0, almacenTarifa: 0, fleteNacional: 4500, otrosGastos: 0, margen: 30 }
  };
  window.CASOS_SIMULADOR = CASOS;

  function formulario(pref) {
    var h = '<form class="form f3" data-sim>';
    CAMPOS.forEach(function (g) {
      h += "<fieldset><legend>" + g[0] + '</legend><div class="form f3">';
      g[1].forEach(function (c) {
        var v = pref && pref[c[0]] !== undefined ? pref[c[0]] : c[3];
        if (c[2] === "select") h += "<label>" + c[1] + '<select name="' + c[0] + '">' + c[4].map(function (o) { var val = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o + " – " + K.INCOTERMS[o].nombre; return '<option value="' + val + '"' + (val === v ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></label>";
        else if (c[2] === "checkbox") h += '<label style="flex-direction:row;align-items:center"><input type="checkbox" name="' + c[0] + '"' + (v ? " checked" : "") + "> " + c[1] + "</label>";
        else h += "<label>" + c[1] + '<input type="' + (c[2] === "number" ? "text" : "text") + '" ' + (c[2] === "number" ? 'inputmode="decimal" ' : "") + 'name="' + c[0] + '" value="' + v + '"></label>';
      });
      h += "</div></fieldset>";
    });
    return h + "</form>";
  }
  function leer(form) {
    var p = {};
    [].forEach.call(form.elements, function (e) {
      if (!e.name) return;
      if (e.type === "checkbox") p[e.name] = e.checked;
      else if (e.tagName === "SELECT" || e.name === "desc") p[e.name] = e.value;
      else p[e.name] = window.QUIZ.numero(e.value || "0") || 0;
    });
    return p;
  }
  function resultadoHTML(p, r) {
    var inc = K.incrementablesSegunIncoterm(p.incoterm);
    var filas = [
      ["Valor de la mercancía", u(r.va.mercancia)], ["+ Flete internacional", u(r.va.flete)], ["+ Seguro", u(r.va.seguro)], ["+ Otros incrementables", u(r.va.otros)],
      ["= Valor en aduana (USD)", u(r.va.usd)], ["× Tipo de cambio", r.va.tc], ["<b>= Valor en aduana (MXN)</b>", "<b>" + m(r.va.mxn) + "</b>"],
      ["IGI", m(r.igi)], ["DTA", m(r.dta)], ["Cuota compensatoria", m(r.cuotaComp)], ["IEPS (base: valor en aduana + IGI = " + m(r.baseIEPS) + ")", m(r.ieps)],
      ["Base del IVA (valor en aduana + IGI + DTA + cuota + IEPS)", m(r.baseIVA)], ["IVA (" + p.iva + " %)", m(r.iva)], ["Prevalidación", m(r.prevalidacion)],
      ["<b>Total de contribuciones del pedimento</b>", "<b>" + m(r.contribuciones) + "</b>"],
      ["Honorarios, maniobras, almacenaje (" + m(r.almacenaje) + "), flete nacional y otros", m(r.gastos)],
      ["<b>Dinero que sale de tu bolsillo</b> (mercancía + flete y seguro + contribuciones + gastos)", "<b>" + m(r.desembolso) + "</b>"],
      ["− IVA acreditable" + (p.ivaAcreditable ? "" : " (no aplica)"), p.ivaAcreditable ? m(r.iva) : m(0)],
      ["<b>Costo real puesto en bodega</b>", "<b>" + m(r.costoReal) + "</b>"], ["<b>Costo por pieza</b> (" + r.piezas + " piezas)", "<b>" + m(r.porPieza) + "</b>"],
      ["Precio de venta sugerido sin IVA (margen " + p.margen + " %)", m(r.precio)], ["Precio con IVA (16 %)", m(r.precio * 1.16)],
      ["Costos de importar sobre el valor en aduana", r.pctSobreMercancia + " %"]
    ];
    var h = '<div class="tabla"><table><tbody>' + filas.map(function (f) { return "<tr><td>" + f[0] + '</td><td class="n">' + f[1] + "</td></tr>"; }).join("") + "</tbody></table></div>";
    var partes = [["Mercancía", r.va.mercancia * r.va.tc], ["Flete y seguro", (r.va.flete + r.va.seguro + r.va.otros) * r.va.tc], ["IGI", r.igi], ["DTA, IEPS, cuota y prevalidación", r.dta + r.ieps + r.cuotaComp + r.prevalidacion], ["Gastos en México", r.gastos]];
    var max = Math.max.apply(null, partes.map(function (x) { return x[1]; })) || 1;
    h += '<div class="barras" aria-label="Composición del costo real">' + partes.map(function (x) { return '<div class="barra"><span class="t">' + x[0] + '</span><span class="b" style="width:' + Math.max(1, x[1] / max * 60) + '%"></span> ' + m(x[1]) + "</div>"; }).join("") + "</div>";
    if (inc.length) h += '<div class="aviso">Con <b>' + p.incoterm + "</b> la factura no incluye: " + inc.join(", ") + ". Asegúrate de sumar el flete y el seguro hasta el lugar de entrada a México como incrementables.</div>";
    if (p.incoterm === "DDP") h += '<div class="aviso">DDP: el vendedor dice pagar los impuestos, pero en México el importador debe tener RFC y padrón. Revisa quién aparece como importador en el pedimento.</div>';
    h += '<p class="estimado">Estimación educativa. El pedimento real redondea a pesos y puede incluir otros conceptos. Verifica tasas, cuotas y tipo de cambio vigentes antes de decidir.</p>';
    return h;
  }

  function renderS1(cont, pref) {
    var esc = window.PROGRESO.get("escenarios") || [];
    cont.innerHTML = '<div class="aviso">⚠️ Las tasas precargadas son de ejemplo o de noviembre de 2026. Cámbialas por las vigentes para tu fracción. <a href="#/verificar">Ver datos que debes verificar</a>.</div>' +
      formulario(pref) + '<div class="btns noimprimir"><button type="button" class="btn" data-calc>Calcular</button><button type="button" class="btn sec" data-caso="c261">Cargar caso 26.1</button><button type="button" class="btn sec" data-caso="c262">Cargar caso 26.2</button><button type="button" class="btn sec" data-guardar>Guardar como escenario</button></div>' +
      '<div data-res aria-live="polite"></div><h3>Escenarios guardados (hasta 3)</h3><div class="escenarios" data-esc></div>';
    var form = cont.querySelector("[data-sim]"), res = cont.querySelector("[data-res]");
    function calcular() { var p = leer(form), r = K.costoImportacion(p); res.innerHTML = '<div class="resultado">Costo real por pieza: <b>' + m(r.porPieza) + "</b> · Precio sugerido sin IVA: <b>" + m(r.precio) + "</b></div>" + resultadoHTML(p, r); return { p: p, r: r }; }
    function pintarEsc() {
      var e = window.PROGRESO.get("escenarios") || [];
      cont.querySelector("[data-esc]").innerHTML = e.length ? e.map(function (s, i) {
        return '<div class="tarjeta"><h4>' + (i + 1) + ". " + window.FORMATO.esc(s.p.desc || "Escenario") + "</h4><p>Valor en aduana: " + m(s.r.va.mxn) + "<br>Contribuciones: " + m(s.r.contribuciones) + "<br>Costo real: " + m(s.r.costoReal) + "<br><b>Por pieza: " + m(s.r.porPieza) + "</b><br>Precio sugerido: " + m(s.r.precio) + '</p><button type="button" class="btn sec peq" data-cargar="' + i + '">Cargar</button> <button type="button" class="btn sec peq" data-borrar="' + i + '">Borrar</button></div>';
      }).join("") : "<p>Aún no guardas escenarios. Calcula y pulsa «Guardar como escenario» para comparar, por ejemplo, marítimo frente a aéreo, o China frente a EE. UU.</p>";
    }
    cont.onclick = function (e) {
      var t = e.target;
      if (t.matches("[data-calc]")) calcular();
      if (t.matches("[data-caso]")) { renderS1(cont, CASOS[t.getAttribute("data-caso")]); cont.querySelector("[data-calc]").click(); }
      if (t.matches("[data-guardar]")) { var x = calcular(), arr = window.PROGRESO.get("escenarios") || []; arr.push(x); while (arr.length > 3) arr.shift(); window.PROGRESO.set("escenarios", arr); pintarEsc(); }
      if (t.matches("[data-cargar]")) { var s = (window.PROGRESO.get("escenarios") || [])[+t.getAttribute("data-cargar")]; if (s) { renderS1(cont, s.p); cont.querySelector("[data-calc]").click(); } }
      if (t.matches("[data-borrar]")) { var a = window.PROGRESO.get("escenarios") || []; a.splice(+t.getAttribute("data-borrar"), 1); window.PROGRESO.set("escenarios", a); pintarEsc(); }
    };
    pintarEsc();
    void esc;
  }

  window.HERRAMIENTAS.S1 = { titulo: "Simulador de costo de importación", desc: "Calcula valor en aduana, IGI, DTA, IEPS, cuota compensatoria, IVA, prevalidación, gastos, costo por pieza y precio de venta; compara hasta 3 escenarios.", render: function (c) { renderS1(c); } };

  // S2: simulador de despacho.
  var PASOS = ["Arribo del buque y transmisión del manifiesto", "Descarga e ingreso al recinto fiscalizado", "Revisión previa de la mercancía (opcional)", "El agente aduanal elabora el pedimento", "Validación y prevalidación electrónica", "Pago de contribuciones en el banco", "Modulación en el mecanismo de selección automatizado", "Liberación y salida del recinto con Carta Porte"];
  var DOCS = [["Factura comercial", true], ["Lista de empaque", true], ["Conocimiento de embarque (BL)", true], ["Encargo conferido al agente aduanal", true], ["Manifestación de valor", true], ["Certificado NOM o constancia (si la fracción lo exige)", true], ["Fotografía del dueño del proveedor", false], ["Acta de nacimiento del importador", false], ["Estado de cuenta personal del agente aduanal", false]];
  var INCIDENCIAS = [
    { t: "En el reconocimiento se cuentan 2,040 licuadoras; el pedimento declara 2,000.", ops: ["Ignorarlo: son pocas piezas", "Aclarar con el agente: corresponde pagar contribuciones de las 40 excedentes y la multa que proceda; revisar por qué el proveedor envió de más", "Pedir que se escondan las 40 piezas"], ok: 1, exp: "La mercancía excedente no declarada genera omisión de contribuciones y puede derivar en un procedimiento (PAMA). Lo correcto es regularizar con tu agente aduanal." },
    { t: "La etiqueta de las licuadoras no tiene la información comercial en español que exige la NOM aplicable.", ops: ["Despegar las etiquetas", "Verificar si procede etiquetar en un almacén general de depósito con unidad de verificación, o regresar la mercancía; corregir con el proveedor para el siguiente pedido", "Decir que son para uso personal"], ok: 1, exp: "Sin cumplir la NOM de etiquetado no puede liberarse para venta. Según el caso, se puede corregir bajo las reglas aplicables antes de comercializar." },
    { t: "La aduana considera que la fracción declarada no es la correcta y la nueva tiene un arancel mayor.", ops: ["Pagar la diferencia sin revisar nada", "Revisar la clasificación con el agente y, si la autoridad tiene razón, pagar diferencias y multa; si no, defenderse con argumentos técnicos (fichas, notas explicativas)", "Ofrecer un pago informal al verificador"], ok: 1, exp: "Una clasificación incorrecta genera diferencias de contribuciones y multas. Ofrecer pagos indebidos es un delito." }
  ];
  function renderS2(cont) {
    var r = window.QUIZ.azar(), orden = window.QUIZ.mezclar(PASOS.map(function (_, i) { return i; }), r), puntos = 0;
    cont.innerHTML = '<h3>Paso 1. Ordena el despacho</h3><p>Usa las flechas para poner las etapas en orden.</p><ol class="orden" data-s2>' + orden.map(function (k) { return '<li data-k="' + k + '"><span>' + PASOS[k] + '</span><button type="button" class="iconbtn" data-mover="-1" aria-label="Subir">↑</button><button type="button" class="iconbtn" data-mover="1" aria-label="Bajar">↓</button></li>'; }).join("") + '</ol><button type="button" class="btn" data-ver1>Comprobar orden</button><div class="retro" hidden data-r1></div>' +
      '<div data-p2 hidden><h3>Paso 2. ¿Qué documentos necesitas en el expediente?</h3>' + DOCS.map(function (d, i) { return '<label class="opcion"><input type="checkbox" value="' + i + '"> ' + d[0] + "</label>"; }).join("") + '<button type="button" class="btn" data-ver2>Comprobar documentos</button><div class="retro" hidden data-r2></div></div>' +
      '<div data-p3 hidden><h3>Paso 3. Modulación</h3><button type="button" class="btn" data-modular>Modular el pedimento</button><div data-r3 aria-live="polite"></div></div><div class="resultado" hidden data-fin></div>';
    var lista = cont.querySelector("[data-s2]");
    cont.onclick = function (e) {
      var b = e.target.closest("[data-mover]");
      if (b) { var li = b.closest("li"), d = +b.getAttribute("data-mover"); if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); return; }
      if (e.target.matches("[data-ver1]")) {
        var ks = [].map.call(lista.querySelectorAll("li"), function (li) { return +li.getAttribute("data-k"); }), ok = ks.every(function (k, i) { return k === i; }), r1 = cont.querySelector("[data-r1]");
        r1.hidden = false; r1.className = "retro " + (ok ? "ok" : "mal");
        r1.innerHTML = ok ? "✔ Orden correcto." : "✘ Aún no. Orden correcto: " + PASOS.map(function (p, i) { return (i + 1) + ") " + p; }).join(" · ");
        if (ok) puntos++; cont.querySelector("[data-p2]").hidden = false; e.target.disabled = true;
      }
      if (e.target.matches("[data-ver2]")) {
        var bien = true; [].forEach.call(cont.querySelectorAll("[data-p2] input"), function (c) { if (c.checked !== DOCS[+c.value][1]) bien = false; });
        var r2 = cont.querySelector("[data-r2]"); r2.hidden = false; r2.className = "retro " + (bien ? "ok" : "mal");
        r2.innerHTML = bien ? "✔ Correcto: factura, lista de empaque, BL, encargo conferido, manifestación de valor y, si aplica, el documento que acredita la NOM." : "✘ Revisa: los necesarios son " + DOCS.filter(function (d) { return d[1]; }).map(function (d) { return d[0]; }).join(", ") + ". Los demás no forman parte del despacho.";
        if (bien) puntos++; cont.querySelector("[data-p3]").hidden = false; e.target.disabled = true;
      }
      if (e.target.matches("[data-modular]")) {
        e.target.disabled = true; var rojo = Math.random() < 0.5, r3 = cont.querySelector("[data-r3]");
        if (!rojo) { r3.innerHTML = '<div class="retro ok">🟢 Verde: desaduanamiento libre. La mercancía sale del recinto. (Aquí el rojo tiene probabilidad didáctica de 50 %).</div>'; puntos++; terminar(); }
        else {
          var inc = INCIDENCIAS[Math.floor(Math.random() * INCIDENCIAS.length)];
          r3.innerHTML = '<div class="retro mal">🔴 Rojo: reconocimiento aduanero.</div><p><b>Incidencia:</b> ' + inc.t + " ¿Qué haces?</p>" + inc.ops.map(function (o, i) { return '<button type="button" class="opcion" style="width:100%;text-align:left" data-inc="' + i + '">' + o + "</button>"; }).join("") + '<div data-rinc></div>';
          r3.addEventListener("click", function (ev) {
            var bt = ev.target.closest("[data-inc]"); if (!bt) return;
            var ok = +bt.getAttribute("data-inc") === inc.ok; if (ok) puntos++;
            r3.querySelector("[data-rinc]").innerHTML = '<div class="retro ' + (ok ? "ok" : "mal") + '">' + (ok ? "✔ " : "✘ ") + inc.exp + "</div>";
            [].forEach.call(r3.querySelectorAll("[data-inc]"), function (x) { x.disabled = true; }); terminar();
          });
        }
      }
    };
    function terminar() { var f = cont.querySelector("[data-fin]"); f.hidden = false; f.innerHTML = "Resultado: <b>" + puntos + " de 3</b> decisiones correctas. " + (puntos === 3 ? "¡Despacho completo sin errores! 🏅" : "Repasa el módulo 11 y vuelve a intentarlo.") + ' <button type="button" class="btn sec peq" data-otra>Otra vez</button>'; if (puntos === 3) window.PROGRESO.registrarQuiz("sim-S2", 100); f.querySelector("[data-otra]").onclick = function () { renderS2(cont); }; }
  }
  window.HERRAMIENTAS.S2 = { titulo: "Simulador de despacho aduanero", desc: "Ordena las etapas del despacho, arma el expediente, modula el pedimento y resuelve una incidencia del reconocimiento.", render: renderS2 };
})();
