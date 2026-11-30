// Calculadoras C2–C16. Cada una muestra el procedimiento paso a paso.
(function () {
  "use strict";
  var K = window.CALC, T = window.TASAS, H = window.HERRAMIENTAS = window.HERRAMIENTAS || {};
  function m(n) { return window.FMT.m(n); } function u(n) { return window.FMT.u(n); }
  function n2(x) { return Number(x).toLocaleString("es-MX", { maximumFractionDigits: 2 }); }
  function num(v) { return window.QUIZ.numero(v || "0") || 0; }
  function nota() { return '<p class="estimado">Estimación educativa. Verifica las tasas y requisitos vigentes en las fuentes oficiales.</p>'; }

  // Constructor genérico: campos = [nombre, etiqueta, tipo, valor, opciones]
  function calc(id, titulo, desc, campos, fn) {
    H[id] = { titulo: titulo, desc: desc, render: function (cont) {
      var h = '<form class="form" data-calc-form>' + campos.map(function (c) {
        if (c[2] === "select") return "<label>" + c[1] + '<select name="' + c[0] + '">' + c[4].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === c[3] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>";
        if (c[2] === "checks") return '<fieldset><legend>' + c[1] + "</legend>" + c[4].map(function (o, i) { return '<label class="opcion"><input type="checkbox" name="' + c[0] + '" value="' + i + '"> ' + o[0] + "</label>"; }).join("") + "</fieldset>";
        return "<label>" + c[1] + '<input type="text" ' + (c[2] === "text" ? "" : 'inputmode="decimal" ') + 'name="' + c[0] + '" value="' + c[3] + '"></label>';
      }).join("") + '</form><div class="btns noimprimir"><button type="button" class="btn" data-go>Calcular</button></div><div data-out aria-live="polite"></div>';
      cont.innerHTML = h;
      var form = cont.querySelector("form");
      cont.querySelector("[data-go]").onclick = function () {
        var p = {};
        campos.forEach(function (c) {
          if (c[2] === "checks") p[c[0]] = [].filter.call(form.querySelectorAll('[name="' + c[0] + '"]'), function (x) { return x.checked; }).map(function (x) { return +x.value; });
          else { var el = form.elements[c[0]]; p[c[0]] = c[2] === "select" || c[2] === "text" ? el.value : num(el.value); }
        });
        cont.querySelector("[data-out]").innerHTML = fn(p);
      };
      cont.querySelector("[data-go]").click();
    } };
  }
  function pasos(l) { return '<ol class="pasos">' + l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>"; }
  var INC = Object.keys(K.INCOTERMS).map(function (k) { return [k, k + " – " + K.INCOTERMS[k].nombre]; });

  calc("C2", "Valor en aduana", "Suma a la factura los incrementables (flete, seguro y otros hasta el lugar de entrada) y convierte a pesos.",
    [["incoterm", "Incoterm de la factura", "select", "FOB", INC], ["mercancia", "Valor de la factura (USD)", "n", 36000], ["flete", "Flete hasta México (USD) si no está en la factura", "n", 2500], ["seguroPct", "Seguro (%)", "n", 0.3], ["otros", "Comisiones, embalajes, regalías u otros (USD)", "n", 0], ["tc", "Tipo de cambio", "n", T.tcEjemplo.valor]],
    function (p) {
      var v = K.valorAduana(p), falta = K.incrementablesSegunIncoterm(p.incoterm);
      return '<div class="resultado">Valor en aduana: <b>' + u(v.usd) + " = " + m(v.mxn) + "</b></div>" + pasos(["Factura " + p.incoterm + ": " + u(v.mercancia), "+ Flete: " + u(v.flete), "+ Seguro (" + p.seguroPct + " % de mercancía + flete): " + u(v.seguro), "+ Otros: " + u(v.otros), "= " + u(v.usd) + " × " + v.tc + " = " + m(v.mxn)]) +
        (falta.length ? '<div class="aviso">Con ' + p.incoterm + " tu factura no incluye: " + falta.join(", ") + ". Esos costos hasta el lugar de entrada se suman como incrementables.</div>" : '<div class="clave">Con ' + p.incoterm + " el vendedor ya incluye el transporte hasta el lugar acordado. Si incluye conceptos posteriores a la entrada (descarga, transporte interno, impuestos), pueden restarse si están desglosados.</div>") + nota();
    });

  calc("C3", "Comparador de Incoterms", "Ve qué paga cada parte, dónde pasa el riesgo y qué debes sumar al valor en aduana.",
    [["incoterm", "Incoterm", "select", "FOB", INC]],
    function (p) {
      var t = K.INCOTERMS[p.incoterm];
      return '<div class="resultado"><b>' + p.incoterm + " – " + t.nombre + "</b> (" + t.modo + ")</div><p>" + t.nota + '</p><div class="tabla"><table><thead><tr><th>Tramo</th><th>Paga</th></tr></thead><tbody>' +
        K.TRAMOS.map(function (tr, i) { return "<tr><td>" + tr + "</td><td>" + (t.paga[i] === "V" ? "Vendedor" : "Comprador") + (i === t.riesgo ? " · <b>aquí pasa el riesgo</b>" : "") + "</td></tr>"; }).join("") + "</tbody></table></div><p>Suma al valor en aduana: <b>" + (K.incrementablesSegunIncoterm(p.incoterm).join(", ") || "nada adicional hasta el lugar de entrada") + "</b>.</p>" + '<div data-incrustar="D10" class="incrustado"></div>';
    });

  calc("C4", "Marítimo, aéreo o terrestre", "Compara costo y tiempo de tres modos para el mismo envío.",
    [["kg", "Peso bruto (kg)", "n", 800], ["m3", "Volumen (m³)", "n", 4], ["valor", "Valor de la mercancía (USD)", "n", 12000], ["tarM", "Tarifa marítima consolidada (USD por m³)", "n", 95], ["minM", "Mínimo y gastos fijos marítimos (USD)", "n", 450], ["tarA", "Tarifa aérea (USD por kg cobrable)", "n", 5.2], ["tarT", "Tarifa terrestre (USD por envío, si aplica)", "n", 1400], ["dM", "Días puerta a puerta marítimo", "n", 45], ["dA", "Días puerta a puerta aéreo", "n", 7], ["dT", "Días puerta a puerta terrestre", "n", 6], ["costoDia", "Costo de tener el dinero inmovilizado (% anual)", "n", 18]],
    function (p) {
      var cobA = K.pesoCobrable(p.kg, p.m3 * 1e6 / 6000), mar = Math.max(p.minM, p.m3 * p.tarM + p.minM * 0.5), aer = cobA * p.tarA, ter = p.tarT;
      var fin = function (d) { return p.valor * p.costoDia / 100 * d / 365; };
      var filas = [["Marítimo", mar, p.dM], ["Aéreo", aer, p.dA], ["Terrestre", ter, p.dT]];
      return '<div class="tabla"><table><thead><tr><th>Modo</th><th class="n">Flete (USD)</th><th class="n">Días</th><th class="n">Costo financiero (USD)</th><th class="n">Total (USD)</th></tr></thead><tbody>' +
        filas.map(function (f) { return "<tr><td>" + f[0] + '</td><td class="n">' + n2(f[1]) + '</td><td class="n">' + f[2] + '</td><td class="n">' + n2(fin(f[2])) + '</td><td class="n"><b>' + n2(f[1] + fin(f[2])) + "</b></td></tr>"; }).join("") + "</tbody></table></div>" +
        pasos(["Peso volumétrico aéreo = " + p.m3 + " m³ × 1,000,000 / 6,000 = " + n2(p.m3 * 1e6 / 6000) + " kg; se cobra el mayor entre real y volumétrico: " + n2(cobA) + " kg.", "El costo financiero estima lo que te cuesta tener tu dinero invertido mientras la mercancía viaja.", "El terrestre solo aplica si el origen está en Norteamérica (o con un tramo marítimo previo)."]) + nota();
    });

  calc("C5", "Metros cúbicos y contenedor", "Calcula volumen, peso volumétrico y cuántas cajas caben en un contenedor de 20, 40 o 40 pies alto.",
    [["l", "Largo de la caja (cm)", "n", 60], ["a", "Ancho (cm)", "n", 40], ["h", "Alto (cm)", "n", 45], ["kg", "Peso por caja (kg)", "n", 12], ["cajas", "Número de cajas", "n", 500], ["tipo", "Contenedor", "select", "20", [["20", "20 pies"], ["40", "40 pies"], ["40hc", "40 pies alto"]]]],
    function (p) {
      var vol = K.cbm(p.l, p.a, p.h, p.cajas), pv = K.pesoVolumetrico(p.l, p.a, p.h, 6000), c = K.cajasPorContenedor(p.l, p.a, p.h, p.kg, p.tipo);
      return '<div class="resultado">Volumen total: <b>' + n2(vol) + " m³</b> · Peso total: <b>" + n2(p.kg * p.cajas) + " kg</b> · Caben ≈ <b>" + c.cajas + " cajas</b> en un " + c.contenedor.nombre + "</div>" +
        pasos(["Volumen por caja = " + p.l + " × " + p.a + " × " + p.h + " / 1,000,000 = " + n2(p.l * p.a * p.h / 1e6) + " m³", "Total = volumen por caja × " + p.cajas + " = " + n2(vol) + " m³", "Peso volumétrico aéreo por caja = " + p.l + " × " + p.a + " × " + p.h + " / 6,000 = " + n2(pv) + " kg (mensajería suele usar 5,000)", "Por volumen caben " + c.porVolumen + " cajas (≈ " + c.contenedor.m3 + " m³ útiles); por peso, " + (isFinite(c.porPeso) ? c.porPeso : "sin límite") + ". Limita el " + c.limita + ".",
          vol > c.contenedor.m3 ? "Tu carga no cabe en un solo " + c.contenedor.nombre + ": necesitas más contenedores o uno más grande." : vol < 15 ? "Con menos de ≈ 15 m³ suele convenir carga consolidada (LCL); compara cotizaciones." : "Compara el costo del contenedor completo contra el consolidado."]) + '<p class="estimado">El acomodo real (estiba, tarimas, huecos) reduce la capacidad: usa un margen de 10 % a 15 %.</p>';
    });

  calc("C6", "Derecho de trámite aduanero (DTA)", "Calcula el DTA a 8 al millar o con cuota fija.",
    [["va", "Valor en aduana en pesos", "n", 714386.75], ["modo", "Supuesto", "select", "advalorem", [["advalorem", "Sin trato preferencial: al millar"], ["fija", "Con trato preferencial: cuota fija"], ["exento", "Exento"]]], ["millar", "Tasa al millar", "n", T.dtaMillar.valor], ["cuota", "Cuota fija ($)", "n", T.dtaCuota.valor]],
    function (p) {
      var d = K.dta(p.va, p);
      return '<div class="resultado">DTA: <b>' + m(d) + "</b></div>" + pasos([p.modo === "advalorem" ? m(p.va) + " × " + p.millar + " / 1,000 = " + m(d) : p.modo === "fija" ? "Cuota fija: " + m(d) : "Exento: $0"]) +
        '<div class="verifica">⚠️ ' + T.dtaCuota.nombre + ": " + T.dtaCuota.texto + " (" + T.dtaCuota.estado + "). " + T.dtaCuota.nota + "</div>";
    });

  calc("C7", "Tipo de cambio", "Convierte entre pesos y dólares (o la divisa que uses, convertida a dólares).",
    [["monto", "Monto", "n", 1000], ["tc", "Tipo de cambio (pesos por dólar)", "n", T.tcEjemplo.valor], ["sentido", "Sentido", "select", "usd-mxn", [["usd-mxn", "De dólares a pesos"], ["mxn-usd", "De pesos a dólares"]]]],
    function (p) { var r = K.tipoCambio(p.monto, p.tc, p.sentido); return '<div class="resultado"><b>' + (p.sentido === "usd-mxn" ? u(p.monto) + " = " + m(r) : m(p.monto) + " = " + u(r)) + "</b></div>" + '<p>Para facturas en otras monedas (euros, yuanes), la aduana convierte primero a dólares con la equivalencia que publica el Banco de México y luego a pesos. ⚠️ Usa el tipo de cambio que corresponda a la fecha legal, no el de tu banco.</p>'; });

  calc("C8", "Margen y precio de venta", "Calcula el precio a partir del costo y el margen, o el margen a partir del precio.",
    [["costo", "Costo real por pieza puesto en bodega ($, sin IVA)", "n", 465.5], ["margen", "Margen deseado sobre el precio (%)", "n", 35], ["precioMercado", "Precio de venta en el mercado con IVA ($)", "n", 899], ["comision", "Comisión del canal de venta (% del precio)", "n", 15]],
    function (p) {
      var pr = K.precioConMargen(p.costo, p.margen), sinIva = K.precioSinIVA(p.precioMercado, 16), neto = sinIva * (1 - p.comision / 100), mg = K.margenDePrecio(p.costo, neto);
      return '<div class="resultado">Precio sugerido sin IVA: <b>' + m(pr) + "</b> (con IVA: " + m(pr * 1.16) + ") · Margen real al precio de mercado: <b>" + n2(mg) + " %</b></div>" +
        pasos(["Precio = costo / (1 − margen) = " + m(p.costo) + " / (1 − " + p.margen / 100 + ") = " + m(pr), "Precio de mercado sin IVA = " + m(p.precioMercado) + " / 1.16 = " + m(sinIva), "Después de la comisión del canal (" + p.comision + " %): " + m(neto), "Margen real = (" + m(neto) + " − " + m(p.costo) + ") / " + m(neto) + " = " + n2(mg) + " %",
          mg < 20 ? "⚠️ Margen bajo: cualquier aumento de flete, tipo de cambio o arancel puede dejarte en pérdida." : "El margen deja espacio para imprevistos; revisa la sensibilidad en el módulo 22."]);
    });

  calc("C9", "Pedido mínimo y punto de equilibrio", "Cuántas piezas necesitas vender para recuperar los costos fijos del pedido.",
    [["fijos", "Costos fijos del pedido ($): flete, agente, maniobras, muestras", "n", 60000], ["precio", "Precio de venta por pieza sin IVA ($)", "n", 716], ["variable", "Costo variable por pieza ($): mercancía + impuestos no acreditables", "n", 420], ["moq", "Pedido mínimo del proveedor (piezas)", "n", 500]],
    function (p) {
      var e = K.equilibrio(p.fijos, p.precio, p.variable);
      return '<div class="resultado">Punto de equilibrio: <b>' + (isFinite(e) ? e + " piezas" : "no existe (el precio no cubre el costo variable)") + "</b></div>" + pasos(["Contribución por pieza = " + m(p.precio) + " − " + m(p.variable) + " = " + m(p.precio - p.variable), "Equilibrio = " + m(p.fijos) + " / contribución = " + (isFinite(e) ? e : "∞"), isFinite(e) && e > p.moq ? "⚠️ Necesitas vender más piezas que el pedido mínimo: con " + p.moq + " piezas no recuperas los costos fijos." : "Con el pedido mínimo de " + p.moq + " piezas recuperas los costos fijos si vendes al menos " + e + "."]);
    });

  // C10: clasificador didáctico por preguntas.
  var ARBOL = {
    q: "¿Qué tipo de producto es?", op: [
      ["Aparato eléctrico o electrónico", { q: "¿Qué aparato?", op: [["Electrodoméstico de cocina con motor (licuadora, batidora)", "Capítulo 85, partida 85.09 (aparatos electromecánicos de uso doméstico)."], ["Teléfono celular o equipo de red", "Capítulo 85, partida 85.17 (aparatos de telecomunicación). Suele tener NOM de telecomunicaciones."], ["Computadora portátil", "Capítulo 84, partida 84.71 (máquinas automáticas para tratamiento de datos)."], ["Lámpara o luminaria", "Capítulo 94, partida 94.05 (luminarias), o 85.39 si es solo el foco/lámpara."]] }],
      ["Ropa o textil", { q: "¿Cómo está hecho?", op: [["Prenda de punto (tejido elástico, como playeras de algodón)", "Capítulo 61 (prendas de punto). Una playera de algodón suele ir en la partida 61.09."], ["Prenda que no es de punto (camisa de tela plana, pantalón de mezclilla)", "Capítulo 62 (prendas que no son de punto)."], ["Textil para el hogar (sábanas, toallas)", "Capítulo 63, partida 63.02."]] }],
      ["Calzado", "Capítulo 64. La partida depende del material de la suela y de la parte superior. Sector específico en el padrón y posibles cuotas compensatorias."],
      ["Juguete", "Capítulo 95, partida 95.03 (juguetes) en general. Revisa la NOM de seguridad y etiquetado de juguetes."],
      ["Alimento o bebida", { q: "¿Qué tipo?", op: [["Aceite de oliva", "Capítulo 15, partida 15.09."], ["Café", "Capítulo 09, partida 09.01."], ["Dulces sin cacao", "Capítulo 17, partida 17.04."], ["Bebida no alcohólica saborizada", "Capítulo 22, partida 22.02. Paga IEPS por litro."]] }],
      ["Cosmético o artículo de belleza", "Capítulo 33 (aceites esenciales, perfumería y preparaciones de tocador), por ejemplo partida 33.04 (maquillaje y cuidado de la piel). Requiere atención a COFEPRIS y etiquetado."],
      ["Refacción automotriz", "Depende de la pieza: muchas van en el capítulo 87, partida 87.08 (partes de vehículos); filtros en 84.21, bujías en 85.11, llantas en 40.11. La Regla 2 y las notas de sección resuelven las partes."]
    ] };
  H.C10 = { titulo: "Clasificador guiado (didáctico, no oficial)", desc: "Responde preguntas y llega al capítulo y la partida probables de productos comunes, con notas sobre regulaciones.",
    render: function (cont) {
      function paso(n, ruta) {
        if (typeof n === "string") { cont.innerHTML = '<div class="resultado">' + n + '</div><div class="aviso">⚠️ Resultado orientativo. Para la fracción de 8 dígitos y el NICO, lee las notas legales, aplica las Reglas Generales de Interpretación y consulta la TIGIE en SNICE con tu agente aduanal.</div><p>Ruta: ' + ruta.join(" → ") + '</p><button class="btn sec" type="button" data-reset>Empezar de nuevo</button>'; cont.querySelector("[data-reset]").onclick = function () { paso(ARBOL, []); }; return; }
        cont.innerHTML = "<p><b>" + n.q + "</b></p>" + n.op.map(function (o, i) { return '<button type="button" class="opcion" style="width:100%;text-align:left" data-o="' + i + '">' + o[0] + "</button>"; }).join("") + (ruta.length ? '<button class="btn sec peq" type="button" data-reset>Empezar de nuevo</button>' : "");
        [].forEach.call(cont.querySelectorAll("[data-o]"), function (b) { b.onclick = function () { var o = n.op[+b.getAttribute("data-o")]; paso(o[1], ruta.concat(o[0])); }; });
        var r = cont.querySelector("[data-reset]"); if (r) r.onclick = function () { paso(ARBOL, []); };
      }
      paso(ARBOL, []);
    } };

  calc("C11", "Almacenaje y demoras", "Estima cuánto pagas si tu mercancía se queda más días en el recinto o si devuelves tarde el contenedor.",
    [["dias", "Días en el recinto", "n", 12], ["libres", "Días libres de almacenaje", "n", 5], ["tarifa", "Tarifa de almacenaje por día ($)", "n", 950], ["diasCont", "Días con el contenedor en tu poder", "n", 16], ["libresCont", "Días libres de la naviera", "n", 10], ["tarifaCont", "Demora por día de contenedor (USD)", "n", 75], ["tc", "Tipo de cambio", "n", T.tcEjemplo.valor]],
    function (p) {
      var a = K.almacenaje(p.dias, p.libres, p.tarifa), d = K.almacenaje(p.diasCont, p.libresCont, p.tarifaCont), dm = d.total * p.tc;
      return '<div class="resultado">Almacenaje: <b>' + m(a.total) + "</b> · Demoras del contenedor: <b>" + u(d.total) + " = " + m(dm) + "</b> · Total: <b>" + m(a.total + dm) + "</b></div>" + pasos(["Almacenaje: " + a.diasCobrados + " días cobrados × " + m(p.tarifa), "Demoras: " + d.diasCobrados + " días × " + u(p.tarifaCont), "Para evitarlas: documentos completos antes del arribo, revisión previa programada y pago oportuno."]) + '<p class="estimado">Las tarifas reales las fija cada recinto y naviera; pide su tarifario por escrito.</p>';
    });

  calc("C12", "Valor de contenido regional (VCR)", "Calcula el VCR por el método de valor de transacción y por costo neto.",
    [["vt", "Valor de transacción de la mercancía (USD)", "n", 100], ["cn", "Costo neto (USD)", "n", 85], ["vmn", "Valor de los materiales no originarios (USD)", "n", 38], ["req", "Porcentaje exigido por la regla (%)", "n", 60]],
    function (p) {
      var a = K.vcrTransaccion(p.vt, p.vmn), b = K.vcrCostoNeto(p.cn, p.vmn);
      return '<div class="resultado">VCR por valor de transacción: <b>' + n2(a) + " %</b> " + (a >= p.req ? "✔ cumple" : "✘ no cumple") + " · VCR por costo neto: <b>" + n2(b) + " %</b> " + (b >= p.req ? "✔ cumple" : "✘ no cumple") + "</div>" +
        pasos(["Valor de transacción: (VT − VMN) / VT × 100 = (" + p.vt + " − " + p.vmn + ") / " + p.vt + " × 100 = " + n2(a) + " %", "Costo neto: (CN − VMN) / CN × 100 = (" + p.cn + " − " + p.vmn + ") / " + p.cn + " × 100 = " + n2(b) + " %", "Cada tratado y cada regla dicen qué método se permite y qué porcentaje se exige (en el T-MEC el de valor de transacción suele exigir más que el de costo neto)."]) + nota();
    });

  calc("C13", "Paquetería o importación formal", "Compara la tasa global de mensajería con una importación formal con pedimento.",
    [["valor", "Valor de la mercancía (USD)", "n", 1200], ["envio", "Costo del envío (USD)", "n", 150], ["tc", "Tipo de cambio", "n", T.tcEjemplo.valor], ["tasa", "Tasa global de paquetería (%)", "n", T.tasaGlobalSinTratado.valor], ["igi", "IGI de la fracción en importación formal (%)", "n", 15], ["fijos", "Gastos fijos de la importación formal: agente, prevalidación, maniobras ($)", "n", 7500]],
    function (p) {
      var pq = K.paqueteria(p.valor, p.envio, p.tc, p.tasa);
      var f = K.costoImportacion({ mercancia: p.valor, flete: p.envio, seguro: 0, tc: p.tc, igi: p.igi, dtaModo: "advalorem", dtaMillar: 8, iva: 16, prevalidacion: 0, honorarios: p.fijos, ivaAcreditable: false });
      var formal = f.contribuciones + f.gastos;
      return '<div class="resultado">Paquetería: <b>' + m(pq.impuesto) + "</b> de impuestos · Formal: <b>" + m(formal) + "</b> (contribuciones " + m(f.contribuciones) + " + gastos " + m(f.gastos) + ") → conviene <b>" + (pq.impuesto <= formal ? "paquetería" : "importación formal") + "</b></div>" +
        pasos(["Base de paquetería = (" + u(p.valor) + " + " + u(p.envio) + ") × " + p.tc + " = " + m(pq.base), "Tasa global " + p.tasa + " % (incluye IGI e IVA en una sola tasa) = " + m(pq.impuesto), "Formal: IGI " + m(f.igi) + " + DTA " + m(f.dta) + " + IVA " + m(f.iva) + " + gastos fijos " + m(f.gastos), "Si eres empresa y acreditas el IVA, la formal mejora: el IVA de " + m(f.iva) + " se recupera; la tasa global no se acredita igual. ⚠️ Verifica límites (" + T.limitePaqueteria.texto + ") y mercancías excluidas."]);
    });

  calc("C14", "Tiempo total estimado", "Suma las etapas de tu importación para saber cuándo llega a tu bodega.",
    [["prod", "Producción (días)", "n", 30], ["insp", "Inspección y pago del saldo", "n", 4], ["origen", "Traslado al puerto y embarque", "n", 6], ["nav", "Tránsito internacional", "n", 28], ["desp", "Descarga, despacho y liberación", "n", 6], ["nac", "Traslado nacional", "n", 3], ["colchon", "Colchón para imprevistos (%)", "n", 15]],
    function (p) {
      var t = K.tiempoTotal([p.prod, p.insp, p.origen, p.nav, p.desp, p.nac]), c = Math.ceil(t * (1 + p.colchon / 100));
      var hoy = new Date(); hoy.setDate(hoy.getDate() + c);
      return '<div class="resultado">Total: <b>' + t + " días</b>; con colchón: <b>" + c + " días</b> (si pides hoy: alrededor del " + hoy.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }) + ")</div>" + '<p>Planea con el colchón. Temporadas como el Año Nuevo chino (enero–febrero) y el pico de fin de año (agosto–octubre) alargan producción y fletes.</p><div class="incrustado" data-incrustar="D12"></div>';
    });

  var PROD = [["Es alimento, bebida o suplemento", "Aviso de funcionamiento y, según el producto, permiso sanitario de COFEPRIS; NOM-051 de etiquetado; posibles requisitos de SENASICA."], ["Es cosmético o producto de higiene", "Revisa COFEPRIS (aviso de funcionamiento, permisos según el producto) y el etiquetado sanitario."],
    ["Es aparato eléctrico o electrónico", "Certificado NOM de seguridad (por ejemplo NOM-001-SCFI, NOM-003-SCFI o NOM-019-SCFI según el aparato) y NOM-024-SCFI de información comercial; eficiencia energética si aplica."], ["Se conecta a redes (wifi, Bluetooth, celular)", "Certificado de homologación y NOM de telecomunicaciones (por ejemplo NOM-208 o NOM-221)."],
    ["Es ropa o textil", "NOM-004-SE de etiquetado de textiles; padrón de sectores específicos si la fracción está en el Anexo 10; revisa aranceles 2026."], ["Es calzado", "NOM-020-SCFI de etiquetado; padrón de sector calzado; posibles cuotas compensatorias y precios estimados."],
    ["Es juguete", "NOM-015-SCFI (seguridad y etiquetado de juguetes) y NOM-050-SCFI."], ["Es de origen animal o vegetal", "Hoja de requisitos de SENASICA, certificado fitosanitario o zoosanitario del país de origen e inspección en el punto de entrada."],
    ["Es usado o reconstruido", "Revisa si está permitido: muchas mercancías usadas requieren permiso previo o están restringidas (por ejemplo, ropa usada, vehículos, llantas)."], ["Quieres trato preferencial por tratado", "Prueba de origen válida (certificación T-MEC, certificado o declaración según el tratado)."],
    ["Viene en madera (tarimas o cajas)", "Embalaje de madera tratado con la marca de la norma internacional NIMF 15 (verificación de SENASICA)."], ["Contiene sustancias químicas, baterías de litio o peligrosos", "Hoja de datos de seguridad, reglas de transporte de mercancías peligrosas y posibles permisos (SEMARNAT, SEDENA o Salud)."]];
  calc("C15", "Lista de documentos según el producto", "Marca las características de tu producto y obtén la lista de documentos y requisitos a revisar.",
    [["c", "Mi producto…", "checks", "", PROD]],
    function (p) {
      var base = ["Factura comercial", "Lista de empaque", "Conocimiento de embarque o guía aérea", "Encargo conferido al agente aduanal", "Manifestación de valor (electrónica, según su calendario)", "Comprobante de flete y seguro (incrementables)", "Pedimento validado y pagado", "Carta Porte para el traslado en México"];
      return "<h4>Siempre</h4><ul>" + base.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" + (p.c.length ? "<h4>Según tu producto</h4><ul>" + p.c.map(function (i) { return "<li><b>" + PROD[i][0] + ":</b> " + PROD[i][1] + "</li>"; }).join("") + "</ul>" : "<p>Marca características para ver requisitos adicionales.</p>") + '<div class="aviso">⚠️ Lista orientativa. Confirma en SNICE las regulaciones de tu fracción y la versión vigente de cada NOM.</div>';
    });

  var SEN = [["Precio mucho más bajo que el de otros proveedores", 3], ["Solo acepta pago a una cuenta personal o de otra empresa", 4], ["Cambió los datos bancarios por correo", 4], ["No acepta videollamada en la fábrica o almacén", 2], ["La empresa tiene menos de un año o no aparece en registros", 2], ["No acepta muestras o inspección antes del saldo", 3], ["Presiona para pagar ya («la oferta vence hoy»)", 2], ["Pide 100 % de anticipo en un primer pedido grande", 3], ["Fotos de catálogo copiadas de otros sitios", 2], ["Ofrece «facturar por menos» para pagar menos impuestos", 4], ["Dirección que corresponde a una oficina virtual", 1], ["Correo con dominio gratuito o que imita a otra empresa", 2], ["No entrega licencia comercial o la que entrega no coincide", 3], ["Se niega a firmar contrato u orden de compra", 2], ["Ofrece «despacho todo incluido» sin pedimento a tu nombre", 4]];
  calc("C16", "Verificador de proveedor", "Marca las señales de alerta que observes y obtén un nivel de riesgo.",
    [["s", "Señales observadas", "checks", "", SEN]],
    function (p) {
      var r = K.riesgoProveedor(p.s.map(function (i) { return SEN[i][1]; }));
      return '<div class="resultado">Riesgo: <b>' + r.nivel.toUpperCase() + "</b> (" + r.puntos + " puntos)</div><p>" + (r.nivel === "alto" ? "No pagues. Detente y verifica a fondo; varias señales graves juntas son típicas de estafa o de prácticas ilegales." : r.nivel === "medio" ? "Pide más pruebas: videollamada, referencias, muestras pagadas, contrato y pago por etapas con inspección." : "Riesgo bajo con lo marcado, pero sigue el protocolo antifraude completo (D17) antes de cada pedido.") + "</p>" + (p.s.some(function (i) { return SEN[i][1] >= 4; }) ? '<div class="aviso">Marcaste al menos una señal grave (4 puntos). Una sola de ellas basta para detener el pago.</div>' : "");
    });
})();
