// Utilidades numéricas (formato con coma decimal) y las 7 calculadoras.
// Las funciones de cálculo (F) son puras: se prueban con node en pruebas/pruebas-calculos.js.
(function (raiz) {
  "use strict";

  // ---------- Formato y lectura de números ----------
  function fmt(n, dec) {
    if (n === null || n === undefined || isNaN(n)) return "—";
    if (!isFinite(n)) return n > 0 ? "∞" : "−∞";
    var a = Math.abs(n);
    if (dec === undefined) dec = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 1 ? 2 : a >= 0.01 ? 3 : 6;
    var s = (Math.round(n * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    var partes = s.split("."), ent = partes[0], neg = ent[0] === "-"; if (neg) ent = ent.slice(1);
    if (ent.length > 4) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "−" : "") + ent + (partes[1] ? "," + partes[1] : "");
  }
  function fmtU(n, u, dec) { return fmt(n, dec) + (u ? " " + u : ""); }
  // Lee «12,5», «12.5», «1 000», «20 GB» (si la unidad coincide) → número.
  function parse(txt, unidad) {
    if (typeof txt === "number") return txt;
    var s = String(txt || "").trim().replace(/−/g, "-");
    if (!s) return NaN;
    if (unidad) { var re = new RegExp("\\s*" + unidad.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i"); s = s.replace(re, ""); }
    s = s.replace(/\s+/g, "").replace(/%$/, "");
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(",", ".");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  function cerca(a, b, tol) { tol = tol === undefined ? 0.02 : tol; if (b === 0) return Math.abs(a) < 1e-9; return Math.abs(a - b) <= Math.abs(b) * tol + 1e-9; }
  // Bytes con la unidad decimal más adecuada: 1 500 000 → «1,5 MB»
  function bytes(n, binario) {
    if (!isFinite(n)) return "—";
    var base = binario ? 1024 : 1000, u = binario ? ["B", "KiB", "MiB", "GiB", "TiB", "PiB"] : ["B", "KB", "MB", "GB", "TB", "PB"], i = 0;
    while (Math.abs(n) >= base && i < u.length - 1) { n /= base; i++; }
    return fmt(n, n >= 100 ? 0 : n >= 10 ? 1 : 2) + " " + u[i];
  }
  function tiempo(seg) {
    if (!isFinite(seg)) return "—";
    if (seg < 1) return fmt(seg * 1000, 0) + " ms";
    if (seg < 60) return fmt(seg, 1) + " s";
    var h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60), s = Math.round(seg % 60);
    if (s === 60) { m++; s = 0; } if (m === 60) { h++; m = 0; }
    return (h ? h + " h " : "") + (m || h ? m + " min " : "") + (h ? "" : s + " s");
  }
  var NUM = { fmt: fmt, fmtU: fmtU, parse: parse, cerca: cerca, bytes: bytes, tiempo: tiempo };

  function req(cond, msg) { if (!cond) throw new Error(msg); }
  function pos(x, nombre) { req(isFinite(x) && x > 0, "«" + nombre + "» debe ser un número mayor que cero."); }
  function noNeg(x, nombre) { req(isFinite(x) && x >= 0, "«" + nombre + "» debe ser un número igual o mayor que cero."); }

  // ---------- Funciones de cálculo ----------
  var F = {};
  var EXP = { B: 0, KB: 1, MB: 2, GB: 3, TB: 4, PB: 5 };
  // C1: cantidad en unidades decimales (como las anuncia el fabricante) → bytes y unidades binarias (como las muestra el sistema)
  F.gib = function (cant, unidad) {
    pos(cant, "Cantidad"); req(EXP[unidad] !== undefined, "Unidad no válida.");
    var k = EXP[unidad], b = cant * Math.pow(1000, k), bin = b / Math.pow(1024, k);
    return { bytes: b, bits: b * 8, binario: bin, gib: b / Math.pow(1024, 3), perdida: (1 - bin / cant) * 100, k: k };
  };
  // C2: tamaño en GB (decimales) y velocidad en Mbps → tiempo en segundos
  F.descarga = function (gb, mbps, eficiencia) {
    pos(gb, "Tamaño del archivo"); pos(mbps, "Velocidad"); var ef = eficiencia === undefined ? 1 : eficiencia; req(ef > 0 && ef <= 1, "La eficiencia debe estar entre 1 y 100 %.");
    var MBs = mbps / 8 * ef, seg = gb * 1000 / MBs;
    return { MBs: MBs, seg: seg };
  };
  // C3: potencia de la fuente
  var FUENTES = [300, 400, 450, 500, 550, 650, 750, 850, 1000, 1200, 1600];
  F.FUENTES = FUENTES;
  F.fuente = function (d) {
    noNeg(d.cpu, "Procesador"); noNeg(d.gpu, "Tarjeta gráfica"); noNeg(d.ssd, "SSD"); noNeg(d.hdd, "Discos duros"); noNeg(d.ram, "Módulos de RAM"); noNeg(d.vent, "Ventiladores");
    var partes = [["Procesador", d.cpu], ["Tarjeta gráfica", d.gpu], ["Tarjeta madre", 50], ["SSD (" + d.ssd + " × 6 W)", d.ssd * 6], ["Discos duros (" + d.hdd + " × 9 W)", d.hdd * 9], ["RAM (" + d.ram + " × 4 W)", d.ram * 4], ["Ventiladores (" + d.vent + " × 3 W)", d.vent * 3], ["USB y periféricos", 15]];
    var total = partes.reduce(function (s, p) { return s + p[1]; }, 0), conMargen = total * 1.4;
    var rec = FUENTES.filter(function (w) { return w >= conMargen; })[0] || Math.ceil(conMargen / 100) * 100;
    return { partes: partes, total: total, conMargen: conMargen, recomendada: rec, carga: total / rec * 100 };
  };
  // C4: consumo y costo
  F.consumo = function (w, horas, dias, tarifa) {
    pos(w, "Potencia"); req(isFinite(horas) && horas >= 0 && horas <= 24, "Las horas al día deben estar entre 0 y 24."); req(isFinite(dias) && dias >= 0 && dias <= 31, "Los días deben estar entre 0 y 31."); noNeg(tarifa, "Tarifa");
    var kwh = w * horas * dias / 1000; return { kwh: kwh, costo: kwh * tarifa, anual: kwh * 12, costoAnual: kwh * tarifa * 12 };
  };
  // C5: tamaño de imagen, audio y video
  F.tamImagen = function (ancho, alto, bitsColor) { pos(ancho, "Ancho"); pos(alto, "Alto"); pos(bitsColor, "Bits por píxel"); var b = ancho * alto * bitsColor / 8; return { pixeles: ancho * alto, bytes: b, jpg: b / 10 }; };
  F.tamAudio = function (seg, hz, bits, canales) { pos(seg, "Duración"); pos(hz, "Frecuencia de muestreo"); pos(bits, "Bits por muestra"); pos(canales, "Canales"); var b = seg * hz * bits * canales / 8; return { bytes: b, mp3: seg * 128000 / 8, kbps: hz * bits * canales / 1000 }; };
  F.tamVideo = function (ancho, alto, fps, seg) { pos(ancho, "Ancho"); pos(alto, "Alto"); pos(fps, "Cuadros por segundo"); pos(seg, "Duración"); var cuadro = ancho * alto * 3, b = cuadro * fps * seg, mbps = ancho * alto >= 3840 * 2160 ? 35 : ancho * alto >= 1920 * 1080 ? 8 : 4; return { cuadro: cuadro, bytes: b, comprimido: seg * mbps * 1e6 / 8, mbps: mbps }; };
  // C6: plan 3-2-1
  var DISCOS = [64, 128, 256, 500, 1000, 2000, 4000, 8000, 12000, 16000];
  F.respaldo = function (gb, crecimiento, anios) {
    pos(gb, "Datos actuales"); noNeg(crecimiento, "Crecimiento anual"); req(isFinite(anios) && anios >= 1 && anios <= 10, "Los años deben estar entre 1 y 10.");
    var futuro = gb * Math.pow(1 + crecimiento / 100, anios), porCopia = futuro * 1.2;
    var disco = DISCOS.filter(function (d) { return d >= porCopia; })[0] || Math.ceil(porCopia / 1000) * 1000;
    return { futuro: futuro, porCopia: porCopia, totalCopias: porCopia * 2, disco: disco };
  };
  // C7: reparto de presupuesto (porcentajes orientativos por uso)
  var REPARTO = {
    oficina: [["Procesador (con gráficos integrados)", 25], ["Tarjeta madre", 15], ["Memoria RAM", 12], ["SSD", 15], ["Fuente de poder", 10], ["Gabinete", 8], ["Tarjeta gráfica", 0], ["Sistema operativo y extras", 15]],
    estudio: [["Procesador (con gráficos integrados)", 25], ["Tarjeta madre", 14], ["Memoria RAM", 13], ["SSD", 15], ["Fuente de poder", 10], ["Gabinete", 8], ["Tarjeta gráfica", 0], ["Sistema operativo y extras", 15]],
    juegos: [["Procesador", 20], ["Tarjeta madre", 11], ["Memoria RAM", 9], ["SSD", 9], ["Fuente de poder", 8], ["Gabinete y ventiladores", 6], ["Tarjeta gráfica", 37], ["Sistema operativo y extras", 0]],
    diseno: [["Procesador", 25], ["Tarjeta madre", 11], ["Memoria RAM", 13], ["SSD", 10], ["Fuente de poder", 8], ["Gabinete y ventiladores", 6], ["Tarjeta gráfica", 27], ["Sistema operativo y extras", 0]]
  };
  F.REPARTO = REPARTO;
  F.presupuesto = function (total, uso) {
    pos(total, "Presupuesto"); req(!!REPARTO[uso], "Uso no válido.");
    return REPARTO[uso].filter(function (p) { return p[1] > 0; }).map(function (p) { return { pieza: p[0], pct: p[1], monto: total * p[1] / 100 }; });
  };

  // ---------- Definiciones de la interfaz ----------
  // campos: [nombre, etiqueta, tipo ("" número, "sel"), valor inicial, opciones]
  function moneda() { try { return (raiz.PROGRESO && raiz.PROGRESO.pref("moneda")) || "$"; } catch (e) { return "$"; } }
  function $m(n) { return moneda() + " " + fmt(n, 2); }
  var DEF = {};
  DEF.C1 = { campos: [["c", "Capacidad anunciada", "", "1"], ["u", "Unidad", "sel", "TB", [["KB", "KB"], ["MB", "MB"], ["GB", "GB"], ["TB", "TB"]]]],
    nota: "Los fabricantes usan unidades decimales (1 GB = 1 000 000 000 bytes); muchos sistemas operativos cuentan en unidades binarias (1 GiB = 1 073 741 824 bytes) aunque escriban «GB».",
    fn: function (v) { var r = F.gib(v.c, v.u), ub = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"][r.k];
      return { salida: fmt(v.c) + " " + v.u + " = " + fmt(r.bytes) + " bytes ≈ " + fmt(r.binario, 2) + " " + ub + (r.k > 3 ? " (≈ " + fmt(r.gib, 1) + " GiB)" : ""), pasos: ["Bytes = " + fmt(v.c) + " × 1000^" + r.k + " = " + fmt(r.bytes), "En unidades binarias = bytes ÷ 1024^" + r.k + " = " + fmt(r.binario, 3) + " " + ub, "Bits = bytes × 8 = " + fmt(r.bits)],
        interp: "Tu sistema mostrará unos " + (r.k > 3 ? fmt(r.gib, 0) + " «GB»" : fmt(r.binario, 1) + " «" + v.u + "»") + ": no falta espacio, es otra forma de contar (diferencia del " + fmt(r.perdida, 1) + " %). Además, el formato y los archivos del sistema ocupan un poco." }; } };
  DEF.C2 = { campos: [["g", "Tamaño del archivo (GB)", "", "50"], ["m", "Velocidad contratada (Mbps)", "", "100"], ["e", "Eficiencia real de la conexión (%)", "", "90"]],
    nota: "Los proveedores anuncian megabits por segundo (Mbps); los programas de descarga muestran megabytes por segundo (MB/s). 1 byte = 8 bits.",
    fn: function (v) { var r = F.descarga(v.g, v.m, (isNaN(v.e) ? 100 : v.e) / 100);
      return { salida: "Velocidad real ≈ " + fmt(r.MBs) + " MB/s · Tiempo ≈ " + tiempo(r.seg), pasos: ["MB/s = Mbps ÷ 8 × eficiencia = " + fmt(v.m) + " ÷ 8 × " + fmt(isNaN(v.e) ? 100 : v.e) + " % = " + fmt(r.MBs) + " MB/s", "Tamaño en MB = " + fmt(v.g) + " × 1000 = " + fmt(v.g * 1000) + " MB", "Tiempo = " + fmt(v.g * 1000) + " ÷ " + fmt(r.MBs) + " = " + fmt(r.seg, 0) + " s"],
        interp: r.seg > 3600 ? "Más de una hora: conviene descargar de noche o por cable de red en lugar de wifi." : "Una descarga razonable. Si tarda mucho más, revisa la señal wifi o prueba con cable." }; } };
  DEF.C3 = { campos: [["cpu", "Procesador: consumo máximo (W)", "", "105"], ["gpu", "Tarjeta gráfica: consumo (W, 0 si no tiene)", "", "200"], ["ssd", "Número de SSD", "", "1"], ["hdd", "Número de discos duros", "", "1"], ["ram", "Módulos de RAM", "", "2"], ["vent", "Ventiladores", "", "3"]],
    nota: "Los consumos son orientativos. Busca el consumo del procesador (TDP o potencia máxima) y de la tarjeta gráfica en la página del fabricante.",
    fn: function (v) { var r = F.fuente(v);
      return { salida: "Consumo estimado: " + fmt(r.total, 0) + " W · Fuente recomendada: " + r.recomendada + " W", pasos: r.partes.map(function (p) { return p[0] + ": " + fmt(p[1], 0) + " W"; }).concat(["Total = " + fmt(r.total, 0) + " W", "Con margen del 40 % = " + fmt(r.conMargen, 0) + " W → siguiente tamaño comercial: " + r.recomendada + " W"]),
        interp: "A plena carga la fuente trabajaría al " + fmt(r.carga, 0) + " % de su capacidad: el punto más eficiente y silencioso suele estar entre el 50 y el 80 %. Elige una fuente de marca reconocida con certificación 80 PLUS." }; } };
  DEF.C4 = { campos: [["w", "Potencia promedio de la computadora (W)", "", "150"], ["h", "Horas encendida al día", "", "6"], ["d", "Días al mes", "", "30"], ["t", "Tarifa por kWh", "", "1,5"]],
    nota: "Una laptop usa 15–60 W, una PC de oficina 60–150 W y una de juegos 300–600 W mientras juegas. Incluye el monitor (20–40 W).",
    fn: function (v) { var r = F.consumo(v.w, v.h, v.d, v.t);
      return { salida: fmt(r.kwh) + " kWh al mes ≈ " + $m(r.costo) + " · al año " + fmt(r.anual, 0) + " kWh ≈ " + $m(r.costoAnual), pasos: ["kWh = W × horas × días ÷ 1000 = " + fmt(v.w) + " × " + fmt(v.h) + " × " + fmt(v.d) + " ÷ 1000 = " + fmt(r.kwh), "Costo = " + fmt(r.kwh) + " × " + fmt(v.t) + " = " + $m(r.costo)],
        interp: "Activar la suspensión cuando no la usas y apagar el monitor reduce el consumo. Una computadora en suspensión gasta solo 1–5 W." }; } };
  DEF.C5 = { campos: [["tipo", "¿Qué quieres calcular?", "sel", "imagen", [["imagen", "Imagen"], ["audio", "Audio"], ["video", "Video"]]], ["a", "Ancho en píxeles (imagen y video)", "", "4000"], ["b", "Alto en píxeles (imagen y video)", "", "3000"], ["s", "Duración en segundos (audio y video)", "", "60"], ["fps", "Cuadros por segundo (video)", "", "30"]],
    nota: "Imagen: 24 bits por píxel (color verdadero). Audio: calidad de CD (44 100 muestras por segundo, 16 bits, 2 canales). Video: 24 bits por píxel.",
    fn: function (v) {
      if (v.tipo === "audio") { var a = F.tamAudio(v.s, 44100, 16, 2); return { salida: "Audio sin comprimir: " + bytes(a.bytes) + " · en MP3 a 128 kbps: " + bytes(a.mp3), pasos: ["Bytes = segundos × 44 100 × 16 bits × 2 canales ÷ 8", "= " + fmt(v.s) + " × 44 100 × 16 × 2 ÷ 8 = " + fmt(a.bytes) + " bytes (" + fmt(a.kbps) + " kbps)", "MP3 = " + fmt(v.s) + " × 128 000 ÷ 8 = " + fmt(a.mp3) + " bytes"], interp: "El MP3 ocupa alrededor de 11 veces menos porque elimina sonidos que el oído casi no percibe." }; }
      if (v.tipo === "video") { var r = F.tamVideo(v.a, v.b, v.fps, v.s); return { salida: "Video sin comprimir: " + bytes(r.bytes) + " · comprimido (≈ " + r.mbps + " Mbps): " + bytes(r.comprimido), pasos: ["Un cuadro = " + fmt(v.a) + " × " + fmt(v.b) + " × 3 bytes = " + bytes(r.cuadro), "Sin comprimir = cuadro × " + fmt(v.fps) + " fps × " + fmt(v.s) + " s = " + bytes(r.bytes), "Comprimido = " + r.mbps + " Mbps × " + fmt(v.s) + " s ÷ 8 = " + bytes(r.comprimido)], interp: "La compresión de video reduce el tamaño cientos de veces aprovechando que los cuadros seguidos se parecen mucho." }; }
      var i = F.tamImagen(v.a, v.b, 24); return { salida: fmt(i.pixeles / 1e6, 1) + " megapíxeles · sin comprimir: " + bytes(i.bytes) + " · en JPG ≈ " + bytes(i.jpg), pasos: ["Píxeles = " + fmt(v.a) + " × " + fmt(v.b) + " = " + fmt(i.pixeles), "Bytes = píxeles × 24 bits ÷ 8 = " + fmt(i.bytes), "JPG (≈ 10 veces menos) = " + fmt(i.jpg) + " bytes"], interp: "Cada píxel guarda 3 bytes: uno para el rojo, uno para el verde y uno para el azul." };
    } };
  DEF.C6 = { campos: [["g", "Datos que quieres respaldar hoy (GB)", "", "300"], ["c", "Crecimiento anual estimado (%)", "", "20"], ["a", "Años que quieres cubrir", "", "3"]],
    nota: "Regla 3-2-1: 3 copias de tus datos (el original y 2 respaldos), en 2 medios distintos y 1 copia fuera de casa (por ejemplo, en la nube).",
    fn: function (v) { var r = F.respaldo(v.g, v.c, v.a); try { if (raiz.PROGRESO && raiz.document) raiz.PROGRESO.pref("respaldo", true); } catch (e) { }
      return { salida: "En " + fmt(v.a, 0) + " años tendrás ≈ " + fmt(r.futuro, 0) + " GB · cada respaldo necesita ≈ " + fmt(r.porCopia, 0) + " GB · disco sugerido: " + (r.disco >= 1000 ? fmt(r.disco / 1000) + " TB" : r.disco + " GB"), pasos: ["Datos futuros = " + fmt(v.g) + " × (1 + " + fmt(v.c) + " %)^" + fmt(v.a, 0) + " = " + fmt(r.futuro, 0) + " GB", "Con 20 % de holgura = " + fmt(r.porCopia, 0) + " GB por copia", "Dos respaldos (disco externo + nube) = " + fmt(r.totalCopias, 0) + " GB en total"],
        interp: "Copia 1: tu computadora. Copia 2: un disco externo de " + (r.disco >= 1000 ? fmt(r.disco / 1000) + " TB" : r.disco + " GB") + " que solo conectas al respaldar. Copia 3: un servicio en la nube con al menos " + fmt(r.porCopia, 0) + " GB. Prueba una restauración cada pocos meses." }; } };
  DEF.C7 = { campos: [["p", "Presupuesto total", "", "15000"], ["u", "Uso principal", "sel", "estudio", [["oficina", "Oficina e internet"], ["estudio", "Estudio y multimedia"], ["juegos", "Videojuegos"], ["diseno", "Diseño, video y 3D"]]]],
    nota: "Porcentajes orientativos. Sin incluir monitor, teclado y mouse. Los precios cambian: compara siempre en tiendas de tu país.",
    fn: function (v) { var r = F.presupuesto(v.p, v.u);
      return { salida: r.map(function (x) { return x.pieza + ": " + $m(x.monto); }).join(" · "), pasos: r.map(function (x) { return x.pieza + " = " + x.pct + " % × " + fmt(v.p) + " = " + fmt(x.monto, 2); }),
        interp: v.u === "juegos" ? "En una PC para juegos la tarjeta gráfica es la pieza más importante: no ahorres en ella para comprar un procesador más caro." : v.u === "diseno" ? "Para diseño y video, el procesador, la RAM y la tarjeta gráfica pesan casi lo mismo." : "Para oficina y estudio, un procesador con gráficos integrados y un SSD hacen la mayor diferencia; no necesitas tarjeta gráfica." }; } };

  // ---------- Interfaz genérica ----------
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (html !== undefined) e.innerHTML = html; return e; }
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function render(cont, id) {
    var d = DEF[id]; if (!d) { cont.innerHTML = "<p>Calculadora no encontrada.</p>"; return; }
    var f = el("form", { "class": "panel calc", novalidate: "" });
    f.innerHTML = (d.nota ? '<p class="sim-nota">' + escH(d.nota) + "</p>" : "") + '<div class="campos"></div><div class="botones"><button class="btn" type="submit">Calcular</button><button class="btn sec" type="reset">Limpiar</button></div><div class="salida" aria-live="polite"></div><div class="salida-pasos" hidden></div><p class="interp sim-nota"></p>';
    var cs = f.querySelector(".campos");
    d.campos.forEach(function (c) {
      var idc = "c-" + id + "-" + c[0], w = el("div", { "class": "campo" }), ctrl;
      if (c[2] === "sel") ctrl = '<select id="' + idc + '" name="' + c[0] + '">' + c[4].map(function (o) { return '<option value="' + escH(o[0]) + '"' + (o[0] === c[3] ? " selected" : "") + ">" + escH(o[1]) + "</option>"; }).join("") + "</select>";
      else ctrl = '<input id="' + idc + '" name="' + c[0] + '" type="text" inputmode="decimal" value="' + escH(c[3]) + '">';
      w.innerHTML = '<label for="' + idc + '">' + escH(c[1]) + "</label>" + ctrl; cs.appendChild(w);
    });
    function calcular(ev) {
      if (ev) ev.preventDefault();
      var v = {}, sal = f.querySelector(".salida"), pas = f.querySelector(".salida-pasos"), it = f.querySelector(".interp");
      try {
        d.campos.forEach(function (c) { var x = f.elements[c[0]].value; if (c[2] === "sel") v[c[0]] = x; else { v[c[0]] = x.trim() === "" ? NaN : parse(x); if (x.trim() !== "" && isNaN(v[c[0]])) throw new Error("No entiendo el valor «" + x + "» en «" + c[1] + "»."); } });
        var r = d.fn(v);
        sal.className = "salida"; sal.textContent = r.salida; pas.hidden = false; pas.textContent = "Pasos:\n" + r.pasos.join("\n"); it.textContent = r.interp || "";
      } catch (e) { sal.className = "salida error-campo"; sal.textContent = e.message; pas.hidden = true; it.textContent = ""; }
    }
    f.addEventListener("submit", calcular);
    f.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") calcular(); });
    f.addEventListener("reset", function () { setTimeout(function () { f.querySelector(".salida").textContent = ""; f.querySelector(".salida-pasos").hidden = true; f.querySelector(".interp").textContent = ""; }, 0); });
    cont.appendChild(f); calcular();
  }

  var API = { F: F, NUM: NUM, DEF: DEF, render: render };
  raiz.NUM = NUM; raiz.CALC = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : this);
