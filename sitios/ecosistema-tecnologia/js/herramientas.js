// Herramientas de cálculo e interactivas (1, 3, 4, 6, 7, 11, 12 y la calculadora de la 14).
(function (g) {
  "use strict";
  var C = g.CALC, H = g.HERR = g.HERR || {};
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function campo(id, et, val, extra) { return '<div class="campo"><label for="' + id + '">' + et + '</label><input id="' + id + '" inputmode="decimal" value="' + esc(val) + '"' + (extra || "") + "></div>"; }
  function sel(id, et, ops, val) { return '<div class="campo"><label for="' + id + '">' + et + '</label><select id="' + id + '">' + ops.map(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(val) ? " selected" : "") + ">" + esc(t) + "</option>"; }).join("") + "</select></div>"; }
  function num(el, id) { var v = C.numero(el.querySelector("#" + id).value); return isNaN(v) ? 0 : v; }
  function f(n, d) { return C.fmt(n, d == null ? 1 : d); }
  g.HTOOL = { campo: campo, sel: sel, num: num, f: f, esc: esc };

  // 1. Desarma una tarjeta
  var PIEZAS = {
    chip: "El **chip GPU** es el cerebro: miles de núcleos que calculan en paralelo. Lo diseña NVIDIA y lo fabrica TSMC.",
    vram: "La **VRAM** es la memoria propia de la tarjeta (GDDR6, GDDR7). Guarda texturas, modelos 3D o los pesos de una IA. Rodea al chip para acortar el camino de los datos.",
    vrm: "Las **etapas de energía (VRM)** convierten los 12 V de la fuente en el voltaje bajo (cerca de 1 V) que necesita el chip, con corrientes de cientos de amperes.",
    pcie: "El **conector PCIe x16** une la tarjeta con la placa base: por ahí viajan datos con la CPU y la RAM, y hasta 75 W de energía.",
    salidas: "Las **salidas de video** (HDMI y DisplayPort) envían la imagen terminada al monitor.",
    conector: "El **conector de energía** (8 pines o 12V-2x6) trae de la fuente el resto de la energía: una tarjeta tope de gama consume más de 500 W.",
    pcb: "La **placa de circuito impreso (PCB)** tiene de 10 a 14 capas de cobre que conectan todas las piezas. La diseña la marca socia o NVIDIA en la Founders Edition.",
    ventilador: "El **disipador y los ventiladores** van encima: el calor pasa del chip a una base de cobre, de ahí a tubos de calor y aletas, y el aire lo saca."
  };
  H.desarma = function (el) {
    var d = g.DIAGRAMAS.tarjeta;
    el.innerHTML = '<div class="botones"><button class="btn primario" id="dm-exp" type="button">Explorar</button><button class="btn" id="dm-ex" type="button">Ponme a prueba</button></div><div class="zona-diag" id="dm-d">' + d.svg + '</div><div class="salida" id="dm-s" aria-live="polite">Toca o selecciona con el teclado cualquier pieza del diagrama.</div>';
    var modo = "exp", objetivo = null, aciertos = 0, intentos = 0, out = el.querySelector("#dm-s");
    var claves = Object.keys(PIEZAS);
    function pedir() { objetivo = claves[Math.floor(Math.random() * claves.length)]; out.innerHTML = "<b>Busca: " + d.zonas[objetivo] + "</b> · aciertos " + aciertos + " de " + intentos; }
    el.querySelector("#dm-exp").onclick = function () { modo = "exp"; out.textContent = "Toca cualquier pieza del diagrama."; };
    el.querySelector("#dm-ex").onclick = function () { modo = "ex"; aciertos = intentos = 0; pedir(); };
    function elegir(z) {
      [].forEach.call(el.querySelectorAll("[data-zona]"), function (x) { x.classList.toggle("elegida", x.getAttribute("data-zona") === z); });
      if (modo === "exp") out.innerHTML = "<b>" + d.zonas[z] + ".</b> " + g.enlinea(PIEZAS[z]);
      else { intentos++; if (z === objetivo) { aciertos++; out.innerHTML = "✓ ¡Correcto! "; } else out.innerHTML = "✗ Eso es: " + d.zonas[z] + ". "; setTimeout(pedir, 900); }
    }
    el.querySelector("#dm-d").addEventListener("click", function (ev) { var z = ev.target.closest("[data-zona]"); if (z) elegir(z.getAttribute("data-zona")); });
    el.querySelector("#dm-d").addEventListener("keydown", function (ev) { var z = ev.target.closest("[data-zona]"); if (z && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); elegir(z.getAttribute("data-zona")); } });
  };

  // 3. Densidad de transistores
  var CHIPS = [["TU102 (Turing, 12 nm, 2018)", 18.6, 754], ["GA102 (Ampere, 8 nm Samsung, 2020)", 28.3, 628], ["GH100 (Hopper, TSMC 4N, 2022)", 80, 814], ["AD102 (Ada Lovelace, TSMC 4N, 2022)", 76.3, 608.5], ["GB202 (Blackwell, TSMC 4NP, 2025)", 92.2, 750], ["Apple M1 (TSMC N5, 2020)", 16, 119]];
  H.densidad = function (el) {
    el.innerHTML = "<p>Densidad = transistores ÷ área. Elige un chip real o escribe tus propios datos.</p>" + sel("de-c", "Chip", CHIPS.map(function (c, i) { return [i, c[0]]; }).concat([["x", "Otro (escribe los datos)"]]), 3) +
      '<div class="campos">' + campo("de-t", "Transistores (miles de millones)", "76,3") + campo("de-a", "Área del chip (mm²)", "608,5") + '</div><div class="salida" id="de-s" aria-live="polite"></div><h3>Comparación</h3><div class="barras-h" id="de-b"></div><p><small class="fuente">Fuente: documentos técnicos de NVIDIA y Apple (cifras publicadas por los fabricantes).</small></p>';
    var s = el.querySelector("#de-c");
    function calc() {
      var t = num(el, "de-t"), a = num(el, "de-a"), d = a ? C.densidad(t, a) : 0;
      el.querySelector("#de-s").innerHTML = "Densidad: <b class='grande'>" + f(d, 1) + "</b> millones de transistores por mm².<br>Paso a paso: " + f(t, 1) + " mil millones × 1.000 = " + f(t * 1000, 0) + " millones ÷ " + f(a, 1) + " mm² = " + f(d, 1) + ".";
      var max = Math.max.apply(null, CHIPS.map(function (c) { return C.densidad(c[1], c[2]); }).concat([d]));
      el.querySelector("#de-b").innerHTML = CHIPS.map(function (c) { var v = C.densidad(c[1], c[2]); return "<div><span>" + esc(c[0].split(" (")[0]) + '</span><span class="b" style="width:' + (v / max * 100) + '%"></span><span>' + f(v, 0) + "</span></div>"; }).join("");
    }
    s.onchange = function () { if (s.value !== "x") { var c = CHIPS[+s.value]; el.querySelector("#de-t").value = f(c[1], 1); el.querySelector("#de-a").value = f(c[2], 1); } calc(); };
    el.addEventListener("input", calc); calc();
  };

  // 4. Ancho de banda
  var TARJ = [["RTX 5090 (GDDR7)", 512, 28], ["RTX 5080 (GDDR7)", 256, 30], ["RTX 4090 (GDDR6X)", 384, 21], ["RTX 3060 12 GB (GDDR6)", 192, 15], ["RTX 4060 (GDDR6)", 128, 17], ["Radeon RX 7900 XTX (GDDR6)", 384, 20], ["H100 SXM (HBM3, referencia)", 5120, 5.23]];
  H["ancho-banda"] = function (el) {
    el.innerHTML = "<p><b>Ancho de banda (GB/s) = ancho del bus (bits) × velocidad por pin (Gbps) ÷ 8.</b> Se divide entre 8 porque 8 bits forman 1 byte.</p>" + sel("ab-c", "Tarjeta", TARJ.map(function (c, i) { return [i, c[0]]; }), 0) +
      '<div class="campos">' + campo("ab-b", "Ancho del bus (bits)", "512") + campo("ab-v", "Velocidad por pin (Gbps)", "28") + '</div><div class="salida" id="ab-s" aria-live="polite"></div><h3>Las seis tarjetas (y una de centro de datos)</h3><div class="tabla"><table><thead><tr><th>Tarjeta</th><th>Bus</th><th>Gbps</th><th>GB/s</th></tr></thead><tbody>' +
      TARJ.map(function (c) { return "<tr><td>" + c[0] + "</td><td>" + c[1] + "</td><td>" + f(c[2], 2) + "</td><td>" + f(C.anchoBanda(c[1], c[2]), 0) + "</td></tr>"; }).join("") + "</tbody></table></div><p><small class='fuente'>Fuente: especificaciones publicadas por NVIDIA y AMD.</small></p>";
    var s = el.querySelector("#ab-c");
    function calc() { var b = num(el, "ab-b"), v = num(el, "ab-v"), r = C.anchoBanda(b, v); el.querySelector("#ab-s").innerHTML = f(b, 0) + " × " + f(v, 2) + " ÷ 8 = <b class='grande'>" + f(r, 1) + " GB/s</b> (" + f(r / 1000, 2) + " TB/s): es como mover unas " + f(r / 4, 0) + " películas de 4 GB cada segundo entre la memoria y el chip."; }
    s.onchange = function () { var c = TARJ[+s.value]; el.querySelector("#ab-b").value = c[1]; el.querySelector("#ab-v").value = f(c[2], 2); calc(); };
    el.addEventListener("input", calc); calc();
  };

  // 6. Fuente y costo eléctrico
  H.fuente = function (el) {
    el.innerHTML = "<p>Suma lo que consume cada pieza, agrega un margen para picos y para que la fuente trabaje cómoda, y redondea a un tamaño comercial. Las tarifas son ejemplos editables: revisa tu recibo.</p><div class='campos'>" +
      campo("fu-g", "Tarjeta gráfica: potencia total (TGP, W)", "250") + campo("fu-c", "Procesador (W)", "120") + campo("fu-r", "Resto: placa, RAM, discos, ventiladores (W)", "75") + campo("fu-m", "Margen (%)", "30") +
      campo("fu-h", "Horas de uso al día", "4") + campo("fu-uso", "Consumo real jugando (% del máximo)", "80") + sel("fu-mon", "Moneda", [["MXN", "Pesos mexicanos (MXN)"], ["EUR", "Euros (EUR)"]], "MXN") + campo("fu-t", "Tarifa por kWh", "3,0") +
      '</div><div class="salida" id="fu-s" aria-live="polite"></div>';
    var mon = el.querySelector("#fu-mon");
    mon.onchange = function () { el.querySelector("#fu-t").value = mon.value === "EUR" ? "0,25" : "3,0"; calc(); };
    function calc() {
      var r = C.fuenteRecomendada([num(el, "fu-g"), num(el, "fu-c"), num(el, "fu-r")], num(el, "fu-m") / 100);
      var w = r.total * num(el, "fu-uso") / 100, e = C.costoElectrico(w, num(el, "fu-h"), num(el, "fu-t")), sim = mon.value === "EUR" ? " €" : " MXN";
      el.querySelector("#fu-s").innerHTML = "Consumo máximo del equipo: <b>" + f(r.total, 0) + " W</b>. Fuente recomendada: <b class='grande'>" + r.recomendada + " W</b> (con " + f(num(el, "fu-m"), 0) + " % de margen), de buena calidad (certificación 80 PLUS Gold o mejor) y con los conectores que pide la tarjeta.<br>Consumo al mes: " + f(w, 0) + " W × " + f(num(el, "fu-h"), 1) + " h × 30 días = <b>" + f(e.kwh, 1) + " kWh</b> → <b>" + f(e.costo, 2) + sim + "</b> al mes, unos " + f(e.costo * 12, 0) + sim + " al año.";
    }
    el.addEventListener("input", calc); calc();
  };

  // 7. Chips por oblea y rendimiento
  H.oblea = function (el) {
    el.innerHTML = "<p>Una oblea de 300 mm es un disco. Los chips son rectángulos: los del borde salen incompletos y cada defecto puede arruinar un chip. Cuanto más grande el chip, peor.</p><div class='campos'>" +
      campo("ob-a", "Área de cada chip (mm²)", "600") + campo("ob-d", "Defectos por cm² (0,05 = proceso maduro; 0,3 = nuevo)", "0,1") + campo("ob-c", "Costo de la oblea (USD, estimación)", "17000") + campo("ob-di", "Diámetro de la oblea (mm)", "300") +
      '</div><div class="salida" id="ob-s" aria-live="polite"></div><canvas class="lienzo" id="ob-cv" width="420" height="420" aria-label="Dibujo de la oblea con sus chips"></canvas><p><small class="fuente">Fórmula de chips brutos: π·(d/2)²/A − π·d/√(2A). Rendimiento con el modelo de Poisson: e^(−D·A). El costo de una oblea de 4–5 nm no es público; las estimaciones de analistas rondan 15.000–20.000 USD (2024–2025).</small></p>';
    function calc() {
      var a = num(el, "ob-a"), d = num(el, "ob-d"), c = num(el, "ob-c"), di = num(el, "ob-di") || 300;
      var br = C.chipsPorOblea(di, a), y = C.rendimiento(d, a), bu = C.chipsBuenos(di, a, d), cpc = C.costoPorChip(c, di, a, d);
      el.querySelector("#ob-s").innerHTML = "Chips brutos: <b>" + br + "</b> · rendimiento: <b>" + f(y * 100, 1) + " %</b> · chips buenos: <b class='grande'>" + bu + "</b> · costo por chip bueno: <b>" + (isFinite(cpc) ? f(cpc, 0) + " USD" : "—") + "</b>.";
      dibujar(a, d, di);
    }
    function dibujar(a, d, di) {
      var cv = el.querySelector("#ob-cv"), x = cv.getContext("2d"), W = 420, R = 200, esc2 = 2 * R / di, lado = Math.sqrt(a) * esc2, st = getComputedStyle(document.documentElement);
      x.clearRect(0, 0, W, W); x.fillStyle = st.getPropertyValue("--sup2"); x.beginPath(); x.arc(210, 210, R, 0, 7); x.fill();
      if (lado < 3) return;
      var semilla = 7; function azar() { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; }
      var py = C.rendimiento(d, a);
      for (var yy = 10; yy + lado <= 410; yy += lado) for (var xx = 10; xx + lado <= 410; xx += lado) {
        var esq = [[xx, yy], [xx + lado, yy], [xx, yy + lado], [xx + lado, yy + lado]], dentro = esq.every(function (p) { return Math.pow(p[0] - 210, 2) + Math.pow(p[1] - 210, 2) <= R * R; });
        if (!dentro) continue;
        x.fillStyle = azar() < py ? st.getPropertyValue("--acento") : st.getPropertyValue("--mal");
        x.fillRect(xx + 1, yy + 1, lado - 2, lado - 2);
      }
    }
    el.addEventListener("input", calc); calc();
    document.addEventListener("tema", calc);
  };

  // 11. Desglose de costo
  H.costo = function (el) {
    el.innerHTML = "<p>Recorre la cadena: costo del chip en TSMC → precio que cobra NVIDIA → costo de la marca socia → tienda → impuestos. <b>Todos los valores son estimaciones editables</b>: las empresas no publican sus costos por producto. La «RTX Ejemplo» es ficticia.</p><div class='campos'>" +
      campo("co-ob", "Costo de la oblea (USD)", "17000") + campo("co-a", "Área del chip (mm²)", "380") + campo("co-d", "Defectos por cm²", "0,08") + campo("co-em", "Empaque y prueba por chip (USD)", "25") +
      campo("co-gb", "Memoria (GB)", "16") + campo("co-cgb", "Costo por GB de GDDR7 (USD)", "8") + campo("co-pl", "Placa y componentes (USD)", "45") + campo("co-di", "Disipador y ventiladores (USD)", "35") +
      campo("co-ot", "Caja, cables y accesorios (USD)", "12") + campo("co-en", "Ensamblaje y prueba de la tarjeta (USD)", "15") + campo("co-mn", "Margen bruto de NVIDIA (%)", "60") + campo("co-mm", "Margen de la marca socia (%)", "10") +
      campo("co-lo", "Logística y aranceles (% del precio de la marca)", "5") + campo("co-mt", "Margen de la tienda (%)", "8") + campo("co-iva", "Impuesto al consumidor (%) (IVA: 16 % México, 21 % España)", "16") + campo("co-tc", "Pesos por dólar (aprox., edita)", "18,5") +
      campo("co-te", "Euros por dólar (aprox., edita)", "0,87") + '</div><div class="salida" id="co-s" aria-live="polite"></div><div class="barras-h" id="co-b"></div>';
    function calc() {
      var r = C.desglose({ costoOblea: num(el, "co-ob"), area: num(el, "co-a"), defectos: num(el, "co-d"), empaque: num(el, "co-em"), gbMemoria: num(el, "co-gb"), costoGB: num(el, "co-cgb"), placa: num(el, "co-pl"), disipador: num(el, "co-di"), otros: num(el, "co-ot"), ensamblaje: num(el, "co-en"), margenNvidia: num(el, "co-mn") / 100, margenMarca: num(el, "co-mm") / 100, logistica: num(el, "co-lo") / 100, margenTienda: num(el, "co-mt") / 100, impuesto: num(el, "co-iva") / 100 });
      var tc = num(el, "co-tc"), te = num(el, "co-te");
      el.querySelector("#co-s").innerHTML = "Chip fabricado: <b>" + f(r.chip, 0) + " USD</b> → NVIDIA lo vende en <b>" + f(r.precioChipNvidia, 0) + " USD</b> → la marca gasta <b>" + f(r.costoMarca, 0) + " USD</b> y vende en <b>" + f(r.precioMarca, 0) + " USD</b> → la tienda vende en <b>" + f(r.precioTienda, 0) + " USD</b> → con impuestos pagas <b class='grande'>" + f(r.precioFinal, 0) + " USD</b> ≈ " + f(r.precioFinal * tc, 0) + " MXN ≈ " + f(r.precioFinal * te, 0) + " €.";
      var partes = [["Fabricación del chip", r.chip], ["Ganancia bruta de NVIDIA", r.precioChipNvidia - r.chip], ["Memoria", r.memoria], ["Placa, disipador, accesorios y ensamblaje", r.costoMarca - r.precioChipNvidia - r.memoria], ["Ganancia de la marca", r.precioMarca - r.costoMarca], ["Logística", r.logistica], ["Ganancia de la tienda", r.precioTienda - r.precioMarca - r.logistica], ["Impuestos", r.precioFinal - r.precioTienda]];
      el.querySelector("#co-b").innerHTML = "<h3>¿A dónde va cada dólar?</h3>" + partes.map(function (p) { return "<div><span>" + p[0] + '</span><span class="b" style="width:' + Math.max(1, p[1] / r.precioFinal * 100) + '%"></span><span>' + f(p[1] / r.precioFinal * 100, 0) + " %</span></div>"; }).join("");
    }
    el.addEventListener("input", calc); calc();
  };

  // 12. Asistente de elección
  var GAMAS = {
    entrada: { n: "Gama de entrada", vram: 8, ej: "GeForce RTX 5050 o 5060, Intel Arc B580, Radeon RX 9060 XT 8 GB", usd: [249, 329], tgp: 145, largo: 230 },
    media: { n: "Gama media", vram: 12, ej: "GeForce RTX 5060 Ti 16 GB o RTX 5070, Radeon RX 9060 XT 16 GB o RX 9070", usd: [349, 599], tgp: 250, largo: 280 },
    alta: { n: "Gama alta", vram: 16, ej: "GeForce RTX 5070 Ti o RTX 5080, Radeon RX 9070 XT", usd: [599, 999], tgp: 330, largo: 320 },
    entusiasta: { n: "Gama entusiasta", vram: 32, ej: "GeForce RTX 5090", usd: [1999, 2500], tgp: 575, largo: 340 }
  };
  H.asistente = function (el) {
    var guardadas = []; try { guardadas = JSON.parse(localStorage.getItem("ecosistema-asistente") || "[]"); } catch (e) { guardadas = []; }
    el.innerHTML = "<p>Responde y te sugerimos una gama con ejemplos de tres fabricantes. Los precios son de lista de lanzamiento en EE. UU. (2025) y cambian mucho; compara siempre en tiendas de tu país.</p><div class='campos'>" +
      sel("as-n", "Nombre de esta configuración", [["Gamer de presupuesto bajo", "Gamer de presupuesto bajo"], ["Creador de contenido", "Creador de contenido"], ["IA local", "IA local"], ["Mi configuración", "Mi configuración"]], "Gamer de presupuesto bajo") +
      sel("as-u", "Uso principal", [["juegos", "Videojuegos"], ["creador", "Edición de video, 3D, streaming"], ["ia", "Inteligencia artificial local"], ["oficina", "Oficina y estudio"]], "juegos") +
      sel("as-r", "Resolución del monitor", [["1080", "1080p (Full HD)"], ["1440", "1440p (2K)"], ["2160", "4K"]], "1080") +
      sel("as-mon", "Moneda", [["MXN", "Pesos mexicanos"], ["EUR", "Euros"]], "MXN") + campo("as-p", "Presupuesto para la tarjeta", "7000") + campo("as-tc", "Unidades de tu moneda por dólar (edita)", "18,5") +
      campo("as-f", "Potencia de tu fuente actual (W)", "550") + campo("as-l", "Espacio libre para la tarjeta en el gabinete (mm)", "300") +
      '</div><div class="salida" id="as-s" aria-live="polite"></div><div class="botones"><button class="btn primario" id="as-g" type="button">Guardar esta configuración (máx. 3)</button></div><div id="as-lista"></div>';
    var mon = el.querySelector("#as-mon");
    mon.onchange = function () { el.querySelector("#as-tc").value = mon.value === "EUR" ? "0,87" : "18,5"; el.querySelector("#as-p").value = mon.value === "EUR" ? "400" : "7000"; calc(); };
    var ultimo = null;
    function calc() {
      var uso = el.querySelector("#as-u").value, res = +el.querySelector("#as-r").value, usd = num(el, "as-p") / (num(el, "as-tc") || 1), fu = num(el, "as-f"), largo = num(el, "as-l");
      var gama = usd >= 1999 ? "entusiasta" : usd >= 599 ? "alta" : usd >= 349 ? "media" : "entrada";
      if (uso === "oficina") gama = "entrada";
      var G = GAMAS[gama], vramMin = uso === "ia" ? (gama === "entusiasta" ? 32 : 16) : res >= 2160 ? 16 : res >= 1440 ? 12 : 8;
      var avisos = [];
      if (uso === "oficina") avisos.push("Para oficina y estudio una GPU integrada suele bastar; ahorra o invierte en más RAM o un buen monitor.");
      if (res >= 2160 && gama !== "alta" && gama !== "entusiasta") avisos.push("Para 4K con buenos ajustes este presupuesto se queda corto: usa DLSS/FSR o baja la resolución.");
      if (uso === "ia") avisos.push("En IA la VRAM importa más que la velocidad: busca al menos " + vramMin + " GB. CUDA tiene el mayor soporte de software; ROCm (AMD) mejora pero tiene menos programas compatibles.");
      if (uso === "creador") avisos.push("Para video, revisa que el codificador soporte AV1 (NVENC en RTX 40/50, también AMD e Intel recientes).");
      var minFu = Math.ceil((G.tgp + 200) * 1.3 / 50) * 50;
      avisos.push(fu >= minFu ? "✓ Tu fuente de " + fu + " W alcanza (se recomiendan unos " + minFu + " W para esta gama)." : "✗ Tu fuente de " + fu + " W podría quedarse corta: se recomiendan unos " + minFu + " W.");
      avisos.push(largo >= G.largo ? "✓ Cabe: muchos modelos de esta gama miden hasta " + G.largo + " mm." : "✗ Revisa el largo: muchos modelos de esta gama miden hasta " + G.largo + " mm; busca versiones compactas.");
      ultimo = { nombre: el.querySelector("#as-n").value, gama: G.n, ej: G.ej, vram: vramMin, presupuesto: f(num(el, "as-p"), 0) + " " + mon.value };
      el.querySelector("#as-s").innerHTML = "<b class='grande'>" + G.n + "</b><br>Ejemplos: " + G.ej + ".<br>VRAM mínima recomendada: <b>" + vramMin + " GB</b>. Precio de lista de la gama: " + G.usd[0] + "–" + G.usd[1] + " USD ≈ " + f(G.usd[0] * num(el, "as-tc"), 0) + "–" + f(G.usd[1] * num(el, "as-tc"), 0) + " " + mon.value + ".<ul>" + avisos.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>";
    }
    function lista() {
      el.querySelector("#as-lista").innerHTML = guardadas.length ? "<h3>Configuraciones guardadas</h3>" + guardadas.map(function (c, i) { return '<div class="tarjeta"><b>' + esc(c.nombre) + "</b>: " + esc(c.gama) + " · VRAM ≥ " + c.vram + " GB · presupuesto " + esc(c.presupuesto) + "<br><small>" + esc(c.ej) + '</small><br><button class="btn" type="button" data-b="' + i + '">Borrar</button></div>'; }).join("") : "";
    }
    el.querySelector("#as-g").onclick = function () { if (!ultimo) return; guardadas.push(ultimo); guardadas = guardadas.slice(-3); try { localStorage.setItem("ecosistema-asistente", JSON.stringify(guardadas)); } catch (e) {} lista(); };
    el.querySelector("#as-lista").addEventListener("click", function (ev) { var b = ev.target.closest("[data-b]"); if (b) { guardadas.splice(+b.getAttribute("data-b"), 1); try { localStorage.setItem("ecosistema-asistente", JSON.stringify(guardadas)); } catch (e) {} lista(); } });
    el.addEventListener("input", calc); el.addEventListener("change", calc); calc(); lista();
  };

  // 14 (primera parte). VRAM para modelos de IA
  H.vramCalc = function (el) {
    el.innerHTML = "<h2>VRAM para un modelo de IA</h2><p>Memoria ≈ parámetros × bytes por parámetro, más un extra para el contexto (la «caché KV») y el programa.</p><div class='campos'>" + campo("vr-p", "Parámetros (miles de millones)", "8") +
      sel("vr-f", "Formato numérico", [["FP32", "FP32 (4 bytes)"], ["FP16", "FP16 / BF16 (2 bytes)"], ["FP8", "FP8 / INT8 (1 byte)"], ["INT4", "INT4 / FP4 (0,5 bytes)"]], "FP16") + campo("vr-e", "Extra para contexto y programa (%)", "20") +
      '</div><div class="salida" id="vr-s" aria-live="polite"></div>';
    var GPUS = [["RTX 5060 (8 GB)", 8], ["RTX 3060 (12 GB)", 12], ["RTX 5070 Ti (16 GB)", 16], ["RTX 4090 (24 GB)", 24], ["RTX 5090 (32 GB)", 32], ["H100 (80 GB)", 80], ["H200 (141 GB)", 141], ["B200 (≈180–192 GB)", 180]];
    function calc() {
      var r = C.vramModelo(num(el, "vr-p"), el.querySelector("#vr-f").value, num(el, "vr-e") / 100);
      el.querySelector("#vr-s").innerHTML = "Pesos: " + f(num(el, "vr-p"), 1) + " × " + f(C.bytesPorParametro[el.querySelector("#vr-f").value], 1) + " bytes = <b>" + f(r.pesos, 1) + " GB</b>. Con el extra: <b class='grande'>" + f(r.total, 1) + " GB</b>.<ul>" +
        GPUS.map(function (x) { var n = Math.ceil(r.total / x[1]); return "<li>" + x[0] + ": " + (r.total <= x[1] ? "✓ cabe en una" : "no cabe en una; harían falta unas " + n + " (repartiendo el modelo)") + "</li>"; }).join("") + "</ul>";
    }
    el.addEventListener("input", calc); el.addEventListener("change", calc); calc();
  };
})(window);
