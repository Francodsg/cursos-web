// Calculadoras C1–C9. window.CALC tiene las fórmulas puras (se prueban en node); window.CALCS monta la interfaz.
(function () {
  "use strict";
  function num(s) { if (typeof s === "number") return s; var v = parseFloat(String(s).replace(/\s/g, "").replace(",", ".")); return isNaN(v) ? NaN : v; }
  function f(x, d) { if (!isFinite(x)) return "—"; d = d === undefined ? 2 : d; return x.toLocaleString("es", { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
  function pct(x) { return f(x * 100, 1) + " %"; }

  var CALC = {
    metricas: function (vp, fp, fn, vn) {
      var t = vp + fp + fn + vn;
      var prec = vp + fp ? vp / (vp + fp) : NaN, rec = vp + fn ? vp / (vp + fn) : NaN;
      return { exactitud: t ? (vp + vn) / t : NaN, precision: prec, exhaustividad: rec, f1: (prec + rec) ? 2 * prec * rec / (prec + rec) : NaN, especificidad: fp + vn ? vn / (fp + vn) : NaN, total: t };
    },
    tokensTexto: function (texto) { var p = String(texto).trim().split(/\s+/).filter(Boolean).length; var c = String(texto).length; return { palabras: p, caracteres: c, tokens: Math.round(Math.max(p * 1.5, c / 4)) }; },
    costoTokens: function (tokEntrada, tokSalida, solicitudesDia, precioEntradaMillon, precioSalidaMillon, dias) {
      var porSol = tokEntrada * precioEntradaMillon / 1e6 + tokSalida * precioSalidaMillon / 1e6;
      return { porSolicitud: porSol, porDia: porSol * solicitudesDia, porMes: porSol * solicitudesDia * (dias || 30) };
    },
    memoria: function (milesMillones, bytesPorParametro, extra) { var gb = milesMillones * 1e9 * bytesPorParametro / 1e9; return { pesosGB: gb, totalGB: gb * (1 + (extra === undefined ? 0.2 : extra)) }; },
    energia: function (chips, kwPorChip, horas, pue, kwhHogarMes, kgCO2PorKwh) {
      var kwh = chips * kwPorChip * horas * pue;
      return { kwh: kwh, mwh: kwh / 1000, hogaresAnio: kwh / (kwhHogarMes * 12), toneladasCO2: kwh * kgCO2PorKwh / 1000 };
    },
    reorden: function (ventaDiaria, diasEntrega, stockSeguridad, diasCobertura) {
      var pr = ventaDiaria * diasEntrega + stockSeguridad;
      return { puntoReorden: pr, cantidadPedido: Math.ceil(ventaDiaria * (diasCobertura || 7)) };
    },
    promedioMovil: function (serie, n) {
      var pron = [], errores = [];
      for (var i = n; i < serie.length; i++) { var s = 0; for (var j = i - n; j < i; j++) s += serie[j]; var p = s / n; pron.push(p); errores.push(Math.abs(serie[i] - p)); }
      var ult = 0; for (var k = serie.length - n; k < serie.length; k++) ult += serie[k];
      return { siguiente: serie.length >= n ? ult / n : NaN, mae: errores.length ? errores.reduce(function (a, b) { return a + b; }, 0) / errores.length : NaN, pronosticos: pron };
    },
    precio: function (costo, margenPct, redondeo) {
      var m = margenPct / 100; if (m >= 1) return { precio: NaN };
      var p = costo / (1 - m), r = redondeo ? Math.ceil(p / redondeo) * redondeo : p;
      return { precio: p, precioRedondeado: r, ganancia: r - costo, margenReal: r ? (r - costo) / r : NaN, markup: costo ? (r - costo) / costo : NaN };
    },
    roi: function (costoMensual, costoInicial, horasAhorradasMes, valorHora, ventasExtraMes, margenPct) {
      var beneficio = horasAhorradasMes * valorHora + ventasExtraMes * margenPct / 100;
      var neto = beneficio - costoMensual;
      var anual = neto * 12 - costoInicial, inversion = costoMensual * 12 + costoInicial;
      return { beneficioMes: beneficio, netoMes: neto, roiAnual: inversion ? anual / inversion : NaN, mesesRecuperacion: neto > 0 ? costoInicial / neto : Infinity };
    },
    tiempoAhorrado: function (tareas) {
      var min = 0; tareas.forEach(function (t) { min += (t.antes - t.despues) * t.vecesMes; });
      return { minutosMes: min, horasMes: min / 60, horasAnio: min * 12 / 60 };
    }
  };
  window.CALC = CALC;

  // ---------- Interfaz ----------
  function campo(id, et, val, ayuda) { return '<label>' + et + '<input type="text" inputmode="decimal" id="' + id + '" value="' + val + '">' + (ayuda ? '<span class="nota">' + ayuda + "</span>" : "") + "</label>"; }
  function form(el, campos, calcular, extra) {
    el.innerHTML = '<div class="controles">' + campos.map(function (c) { return campo(c[0], c[1], c[2], c[3]); }).join("") + "</div>" + (extra || "") + '<div class="salida calc-res" aria-live="polite"></div>';
    var out = el.querySelector(".calc-res");
    function v(id) { return num(el.querySelector("#" + id).value); }
    function run() { try { out.innerHTML = calcular(v, el); } catch (e) { out.textContent = "Revisa los datos: " + e.message; } }
    el.addEventListener("input", run); run();
  }
  var CALCS = {
    C1: { montar: function (el) { form(el, [["vp", "Verdaderos positivos (VP)", "40", "Spam detectado como spam"], ["fp", "Falsos positivos (FP)", "10", "Correo bueno marcado como spam"], ["fn", "Falsos negativos (FN)", "5", "Spam que se coló"], ["vn", "Verdaderos negativos (VN)", "945", "Correo bueno que llegó bien"]], function (v) {
      var r = CALC.metricas(v("vp"), v("fp"), v("fn"), v("vn"));
      return "Exactitud: <b>" + pct(r.exactitud) + "</b> · Precisión: <b>" + pct(r.precision) + "</b> · Exhaustividad: <b>" + pct(r.exhaustividad) + "</b> · F1: <b>" + f(r.f1, 3) + "</b> · Especificidad: " + pct(r.especificidad) +
        '<p class="pasos">Exactitud = (VP+VN)/total · Precisión = VP/(VP+FP) · Exhaustividad = VP/(VP+FN) · F1 = 2·P·E/(P+E)</p><p>' + (r.precision < r.exhaustividad ? "El modelo encuentra casi todo, pero da bastantes falsas alarmas." : "El modelo casi no da falsas alarmas, pero se le escapan casos.") + (r.total && (v("vp") + v("fn")) / r.total < 0.1 ? " Ojo: la clase positiva es rara; la exactitud alta puede engañar, mira precisión y exhaustividad." : "") + "</p>"; }); } },
    C2: { montar: function (el) { form(el, [["te", "Tokens de entrada por solicitud", "800"], ["ts", "Tokens de salida por solicitud", "300"], ["sd", "Solicitudes al día", "50"], ["pe", "Precio por millón de tokens de entrada ($)", "3", "Consulta la tarifa actual de tu proveedor"], ["ps", "Precio por millón de tokens de salida ($)", "15"], ["di", "Días al mes", "30"]], function (v, e) {
      var t = CALC.tokensTexto(e.querySelector("#texto").value), r = CALC.costoTokens(v("te"), v("ts"), v("sd"), v("pe"), v("ps"), v("di"));
      return "Tu texto: " + t.palabras + " palabras, " + t.caracteres + " caracteres ≈ <b>" + t.tokens + " tokens</b> (estimación).<br>Costo por solicitud: <b>$" + f(r.porSolicitud, 4) + "</b> · por día: <b>$" + f(r.porDia) + "</b> · por mes: <b>$" + f(r.porMes) + '</b><p class="pasos">Costo = tokens de entrada × precio/1 000 000 + tokens de salida × precio/1 000 000. En español un token suele ser algo menos que una palabra; cada modelo tokeniza distinto.</p>'; }, '<label for="texto">Pega un texto para estimar sus tokens:</label><textarea id="texto">Hola, ¿me ayudas a escribir un mensaje para avisar a mis clientes que el abarrotes abre el domingo de 8 a 14 horas?</textarea>'); } },
    C3: { montar: function (el) { el.innerHTML = '<div class="controles"><label>Parámetros (miles de millones)<input type="text" id="p" value="7"></label><label>Precisión numérica<select id="b"><option value="4">32 bits (4 bytes)</option><option value="2" selected>16 bits (2 bytes)</option><option value="1">8 bits (1 byte)</option><option value="0.5">4 bits (0,5 bytes)</option></select></label><label>Extra por caché y activaciones (%)<input type="text" id="x" value="20"></label></div><div class="salida calc-res"></div>';
      function run() { var r = CALC.memoria(num(el.querySelector("#p").value), num(el.querySelector("#b").value), num(el.querySelector("#x").value) / 100); el.querySelector(".calc-res").innerHTML = "Solo los pesos: <b>" + f(r.pesosGB, 1) + " GB</b> · con el extra: <b>" + f(r.totalGB, 1) + ' GB</b><p class="pasos">Memoria ≈ parámetros × bytes por parámetro. ' + (r.totalGB <= 8 ? "Cabría en una computadora o celular potente." : r.totalGB <= 24 ? "Necesita una tarjeta gráfica de gama alta." : "Necesita varios chips de centro de datos.") + " Cuantizar (bajar de 16 a 4 bits) reduce la memoria a una cuarta parte, con algo de pérdida de calidad.</p>"; }
      el.addEventListener("input", run); el.addEventListener("change", run); run(); } },
    C4: { montar: function (el) { form(el, [["c", "Número de chips (GPU)", "1000"], ["k", "Potencia por chip (kW)", "0,7"], ["h", "Horas de entrenamiento", "720", "30 días = 720 h"], ["pue", "PUE del centro de datos", "1,2", "Energía total / energía de los equipos"], ["hg", "Consumo de un hogar (kWh/mes)", "250"], ["co", "Emisiones (kg CO₂ por kWh)", "0,4", "Depende de la red eléctrica"]], function (v) {
      var r = CALC.energia(v("c"), v("k"), v("h"), v("pue"), v("hg"), v("co"));
      return "Energía: <b>" + f(r.mwh, 1) + " MWh</b> (" + f(r.kwh, 0) + " kWh) · equivale al consumo de <b>" + f(r.hogaresAnio, 0) + " hogares durante un año</b> · ≈ <b>" + f(r.toneladasCO2, 0) + ' t de CO₂</b><p class="pasos">kWh = chips × kW × horas × PUE. Los modelos más grandes de 2024–2026 usan decenas de miles de chips; las cifras reales casi nunca se publican completas.</p>'; }); } },
    C5: { montar: function (el) { form(el, [["vd", "Venta diaria promedio (piezas)", "12"], ["de", "Días que tarda el proveedor", "3"], ["ss", "Stock de seguridad (piezas)", "10"], ["dc", "Días que quieres cubrir con cada pedido", "7"]], function (v) {
      var r = CALC.reorden(v("vd"), v("de"), v("ss"), v("dc"));
      return "Pide cuando te queden <b>" + f(r.puntoReorden, 0) + " piezas</b>. Pedido sugerido: <b>" + f(r.cantidadPedido, 0) + ' piezas</b>.<p class="pasos">Punto de reorden = venta diaria × días de entrega + stock de seguridad = ' + f(v("vd")) + " × " + f(v("de")) + " + " + f(v("ss")) + ". Si el producto es perecedero, cubre menos días.</p>"; }); } },
    C6: { montar: function (el) { el.innerHTML = '<label for="serie">Ventas de los últimos días, separadas por espacios o punto y coma:</label><textarea id="serie">120 135 128 150 160 210 190 125 130 140 155 170 220 200</textarea><div class="controles"><label>Días del promedio (n)<input type="text" id="n" value="7"></label></div><div class="salida calc-res"></div>';
      function run() { var s = el.querySelector("#serie").value.split(/[\s;]+/).map(num).filter(function (x) { return !isNaN(x); }), n = Math.max(1, Math.round(num(el.querySelector("#n").value))); var r = CALC.promedioMovil(s, n); el.querySelector(".calc-res").innerHTML = s.length < n ? "Necesitas al menos " + n + " datos." : "Pronóstico para mañana: <b>" + f(r.siguiente, 1) + "</b> · Error medio del método en tus datos: <b>" + f(r.mae, 1) + '</b> unidades<p class="pasos">Promedio de los últimos ' + n + " días. Un promedio de 7 días suaviza el efecto del fin de semana; si tienes picos de quincena, compara contra el mismo día de la quincena anterior.</p>"; }
      el.addEventListener("input", run); run(); } },
    C7: { montar: function (el) { form(el, [["c", "Costo del producto ($)", "18,50"], ["m", "Margen deseado sobre el precio (%)", "20"], ["r", "Redondear hacia arriba a múltiplos de", "0,50"]], function (v) {
      var r = CALC.precio(v("c"), v("m"), v("r"));
      return "Precio exacto: $" + f(r.precio) + " · Precio redondeado: <b>$" + f(r.precioRedondeado) + "</b> · Ganancia: <b>$" + f(r.ganancia) + "</b> · Margen real: " + pct(r.margenReal) + " · Sobre el costo (markup): " + pct(r.markup) + '<p class="pasos">Precio = costo ÷ (1 − margen). Un margen de 20 % sobre el precio no es lo mismo que sumar 20 % al costo.</p>'; }); } },
    C8: { montar: function (el) { form(el, [["cm", "Costo mensual de la herramienta ($)", "400"], ["ci", "Costo inicial (configuración, capacitación) ($)", "1500"], ["ha", "Horas ahorradas al mes", "20"], ["vh", "Valor de una hora de trabajo ($)", "60"], ["ve", "Ventas extra al mes gracias a la IA ($)", "3000"], ["mg", "Margen de esas ventas (%)", "20"]], function (v) {
      var r = CALC.roi(v("cm"), v("ci"), v("ha"), v("vh"), v("ve"), v("mg"));
      return "Beneficio mensual: <b>$" + f(r.beneficioMes) + "</b> · Neto mensual: <b>$" + f(r.netoMes) + "</b> · ROI del primer año: <b>" + pct(r.roiAnual) + "</b> · Recuperas la inversión inicial en: <b>" + (isFinite(r.mesesRecuperacion) ? f(r.mesesRecuperacion, 1) + " meses" : "nunca (el neto es negativo)") + "</b><p>" + (r.netoMes > 0 ? "Con estos supuestos conviene, si de verdad se ahorran esas horas: mídelo durante un mes." : "Con estos supuestos no conviene: busca una opción gratuita o un uso con más impacto.") + "</p>"; }); } },
    C9: { montar: function (el) {
      var filas = [["Responder mensajes de clientes", 60, 25, 30], ["Hacer la lista de pedido al proveedor", 45, 15, 8], ["Escribir promociones para redes", 40, 10, 8], ["Revisar el fiado y mandar recordatorios", 30, 10, 4]];
      el.innerHTML = '<div class="tabla"><table><thead><tr><th>Tarea</th><th>Minutos antes</th><th>Minutos con IA</th><th>Veces al mes</th></tr></thead><tbody>' + filas.map(function (r, i) { return '<tr><td><input type="text" value="' + r[0] + '" aria-label="Tarea ' + (i + 1) + '"></td><td><input type="text" class="a" value="' + r[1] + '" aria-label="Minutos antes"></td><td><input type="text" class="d" value="' + r[2] + '" aria-label="Minutos con IA"></td><td><input type="text" class="v" value="' + r[3] + '" aria-label="Veces al mes"></td></tr>'; }).join("") + '</tbody></table></div><div class="salida calc-res"></div>';
      function run() { var t = []; el.querySelectorAll("tbody tr").forEach(function (tr) { t.push({ antes: num(tr.querySelector(".a").value) || 0, despues: num(tr.querySelector(".d").value) || 0, vecesMes: num(tr.querySelector(".v").value) || 0 }); }); var r = CALC.tiempoAhorrado(t); el.querySelector(".calc-res").innerHTML = "Ahorro: <b>" + f(r.horasMes, 1) + " horas al mes</b> · <b>" + f(r.horasAnio, 0) + ' horas al año</b><p class="pasos">Suma de (minutos antes − minutos con IA) × veces al mes. Cuenta también el tiempo de revisar lo que hace la IA.</p>'; }
      el.addEventListener("input", run); run(); } }
  };
  window.CALCS = CALCS;
  window.NUM = { num: num, f: f, pct: pct };
})();
