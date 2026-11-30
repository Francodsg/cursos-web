// Diagramas SVG propios (D1–D18). Sin imágenes externas; colores por clases CSS y currentColor.
(function () {
  "use strict";
  var uid = 0;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function lineas(x, y, txt, opt) {
    opt = opt || {}; var ls = String(txt).split("|"), fs = opt.fs || 14, lh = fs * 1.25, y0 = y - (ls.length - 1) * lh / 2;
    return ls.map(function (l, i) { return '<text x="' + x + '" y="' + (y0 + i * lh) + '" font-size="' + fs + '" text-anchor="' + (opt.anchor || "middle") + '" dominant-baseline="middle"' + (opt.cls ? ' class="' + opt.cls + '"' : "") + (opt.bold ? ' font-weight="700"' : "") + ">" + esc(l) + "</text>"; }).join("");
  }
  function caja(x, y, w, h, txt, opt) {
    opt = opt || {};
    var r = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (opt.rx === undefined ? 10 : opt.rx) + '" class="' + (opt.cls || "f-panel") + ' s-borde" stroke-width="1.5"/>';
    var t = lineas(x + w / 2, y + h / 2, txt, { fs: opt.fs, cls: opt.tcls, bold: opt.bold });
    if (opt.hot) return '<g class="hot" tabindex="0" role="button" data-info="' + esc(opt.hot).replace(/"/g, "&quot;") + '" aria-label="' + esc(String(txt).replace(/\|/g, " ")) + '">' + r + t + "</g>";
    return r + t;
  }
  function flecha(x1, y1, x2, y2, id, opt) {
    opt = opt || {};
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (opt.cls || "s-txt") + '" stroke-width="' + (opt.w || 2) + '"' + (opt.dash ? ' stroke-dasharray="6 5"' : "") + ' marker-end="url(#fl' + id + ')"/>';
  }
  function defs(id) { return '<defs><marker id="fl' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>'; }
  function svg(w, h, cuerpo, titulo) { return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(titulo) + '" xmlns="http://www.w3.org/2000/svg">' + cuerpo + "</svg>"; }
  function marca(w, h) { return '<text x="' + (w / 2) + '" y="' + (h / 2) + '" font-size="34" text-anchor="middle" opacity="0.09" transform="rotate(-18 ' + (w / 2) + " " + (h / 2) + ')" font-weight="700">EJEMPLO FICTICIO – SIN VALOR OFICIAL</text>'; }
  function infoInteractiva(el) {
    var info = el.querySelector(".diag-info"); if (!info) return;
    [].forEach.call(el.querySelectorAll(".hot"), function (g) {
      function mostrar() { [].forEach.call(el.querySelectorAll(".hot"), function (o) { o.classList.remove("activo"); }); g.classList.add("activo"); info.textContent = g.getAttribute("data-info"); }
      g.addEventListener("click", mostrar);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mostrar(); } });
    });
  }

  // Proyección simple de longitud/latitud para el mapa de México.
  function px(lon) { return Math.round((lon + 118) * 20); }
  function py(lat) { return Math.round((33.5 - lat) * 22); }
  function poli(puntos) { return puntos.map(function (p) { return px(p[0]) + "," + py(p[1]); }).join(" "); }
  var CONTINENTE = [[-114.8, 32.5], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.75], [-104.4, 29.6], [-102.7, 29.8], [-101.4, 29.8], [-100.5, 28.7], [-99.5, 27.5], [-99.1, 26.4], [-98.3, 26.1], [-97.2, 25.9],
    [-97.6, 24.5], [-97.7, 23.0], [-97.8, 22.2], [-97.3, 21.0], [-96.4, 19.9], [-96.1, 19.2], [-95.2, 18.7], [-94.4, 18.1], [-92.6, 18.6], [-91.4, 18.7], [-90.5, 19.8], [-90.4, 20.9], [-89.7, 21.3], [-87.1, 21.6], [-86.8, 21.1],
    [-87.5, 20.2], [-87.8, 19.2], [-88.3, 18.5], [-89.1, 17.8], [-90.9, 17.8], [-91.4, 17.2], [-90.4, 16.1], [-91.7, 16.0], [-92.2, 15.2], [-92.3, 14.6], [-93.4, 15.6], [-94.5, 16.2], [-95.2, 16.2], [-96.5, 15.7], [-97.8, 16.1],
    [-99.9, 16.8], [-101.0, 17.3], [-102.2, 17.9], [-103.5, 18.3], [-104.3, 19.1], [-105.3, 20.4], [-105.3, 21.5], [-106.4, 23.2], [-107.9, 24.6], [-109.1, 25.6], [-109.5, 26.7], [-110.9, 27.9], [-111.9, 28.8], [-112.8, 30.2], [-113.5, 31.3], [-114.8, 31.8]];
  var PENINSULA = [[-117.1, 32.5], [-114.7, 32.7], [-114.8, 31.5], [-113.5, 28.9], [-112.3, 27.3], [-111.3, 26.0], [-110.3, 24.1], [-109.9, 22.9], [-110.2, 23.4], [-112.1, 24.8], [-112.9, 26.3], [-114.0, 27.1], [-115.1, 27.8], [-114.2, 28.3], [-115.8, 29.9], [-116.6, 31.9]];

  var D = {};

  D.D1 = { titulo: "Mapa de actores de una importación", pie: "Toca o haz clic en cada actor para ver qué hace. El importador está en el centro: es el responsable principal ante la autoridad.",
    svg: function () {
      var id = ++uid, c = defs(id), cx = 300, cy = 250;
      var A = [
        ["Proveedor|extranjero", 30, 30, "Fabrica o vende la mercancía, emite la factura comercial y la lista de empaque, y entrega según el Incoterm acordado."],
        ["Agente de carga|y naviera/aerolínea", 225, 20, "Reserva espacio, consolida carga y emite el conocimiento de embarque (BL) o la guía aérea. Mueve la mercancía hasta México."],
        ["Aseguradora", 430, 30, "Cubre la mercancía contra daños o pérdida durante el transporte (póliza de carga)."],
        ["Agente o agencia|aduanal", 440, 150, "Con patente y encargo conferido: clasifica, calcula, elabora y transmite el pedimento y representa al importador en el despacho."],
        ["Aduana (ANAM)", 440, 270, "Controla la entrada: valida, modula (semáforo), hace el reconocimiento aduanero y libera la mercancía."],
        ["SAT", 430, 390, "Padrón de importadores, RFC, e.firma, fiscalización posterior, devoluciones y la lista 69-B."],
        ["Banco", 225, 410, "Recibe el pago electrónico de las contribuciones del pedimento (IGI, DTA, IVA, IEPS, prevalidación)."],
        ["Recinto|fiscalizado", 30, 390, "Terminal o almacén donde la mercancía espera el despacho; cobra almacenaje y maniobras."],
        ["Autoridades|reguladoras", 20, 270, "SE, COFEPRIS, SENASICA, SEMARNAT, SEDENA y otras: emiten permisos, certificados y avisos (regulaciones no arancelarias)."],
        ["Unidad de verificación|y certificadora", 20, 150, "Verifican o certifican el cumplimiento de las NOM (etiquetado, seguridad, eficiencia)."]
      ];
      A.forEach(function (a) { var x = a[1] + 75, y = a[2] + 25; c += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" class="s-borde" stroke-width="2"/>'; });
      A.forEach(function (a) { c += caja(a[1], a[2], 150, 50, a[0], { hot: a[3], fs: 13 }); });
      c += caja(cx - 80, cy - 32, 160, 64, "IMPORTADOR|(RFC + padrón)", { cls: "f-acento", tcls: "t-blanco", bold: true, hot: "Compra la mercancía, contrata al agente aduanal y responde por la veracidad de los datos, el pago de contribuciones y el cumplimiento de regulaciones." });
      c += lineas(300, 486, "Transporte nacional en México: transportista con CFDI y complemento Carta Porte", { fs: 13 });
      return svg(600, 500, c, this.titulo) + '<div class="diag-info" aria-live="polite">Selecciona un actor.</div>';
    }, init: infoInteractiva };

  D.D2 = { titulo: "Flujo del despacho aduanero de importación", pie: "Secuencia típica de una importación definitiva con pedimento. Los nombres y plazos exactos dependen de la aduana y del régimen.",
    svg: function () {
      var id = ++uid, c = defs(id), w = 600;
      var P = ["1. Arribo del medio de transporte|y transmisión del manifiesto", "2. Descarga e ingreso|al recinto fiscalizado", "3. Revisión previa (opcional)|toma de muestras", "4. Elaboración del pedimento|por el agente aduanal", "5. Validación y prevalidación|electrónica", "6. Pago de contribuciones|en banco (pago electrónico)", "7. Modulación: mecanismo de|selección automatizado"];
      P.forEach(function (p, i) { var y = 10 + i * 66; c += caja(150, y, 300, 50, p, { fs: 13 }); if (i < P.length - 1) c += flecha(300, y + 50, 300, y + 64, id); });
      var y7 = 10 + 6 * 66 + 50;
      c += flecha(250, y7, 120, y7 + 40, id) + flecha(350, y7, 480, y7 + 40, id);
      c += caja(10, y7 + 42, 220, 54, "VERDE: desaduanamiento libre", { cls: "f-acento", tcls: "t-blanco", fs: 13 });
      c += caja(370, y7 + 42, 220, 54, "ROJO: reconocimiento|aduanero", { cls: "f-acento2", tcls: "t-blanco", fs: 13 });
      c += flecha(480, y7 + 96, 480, y7 + 122, id);
      c += caja(370, y7 + 124, 220, 54, "¿Incidencias? Sí: PAMA o|rectificación · No: liberación", { fs: 12 });
      c += flecha(120, y7 + 96, 250, y7 + 196, id) + flecha(480, y7 + 178, 350, y7 + 196, id);
      c += caja(150, y7 + 198, 300, 50, "8. Salida del recinto", { fs: 13 });
      c += flecha(300, y7 + 248, 300, y7 + 266, id);
      c += caja(150, y7 + 268, 300, 50, "9. Traslado en México con|Carta Porte y entrega en bodega", { fs: 13 });
      return svg(w, y7 + 330, c, this.titulo);
    } };

  D.D3 = { titulo: "El semáforo de la aduana", pie: "Simulación didáctica: el resultado real lo decide el mecanismo de selección automatizado con criterios de riesgo, no al azar puro.",
    svg: function () {
      var c = '<rect x="230" y="10" width="140" height="290" rx="30" class="f-panel s-borde" stroke-width="3"/>' +
        '<circle class="semaforo-luz luz-rojo" cx="300" cy="85" r="50" fill="#c8102e" opacity="0.25"/><circle class="semaforo-luz luz-verde" cx="300" cy="220" r="50" fill="#1d9a4c" opacity="0.25"/>' +
        '<rect x="285" y="300" width="30" height="40" class="f-panel s-borde"/>' +
        lineas(110, 85, "ROJO|Reconocimiento|aduanero", { fs: 15, bold: true }) + lineas(490, 85, "Se revisa|documentación y|mercancía", { fs: 13 }) +
        lineas(110, 220, "VERDE|Desaduanamiento|libre", { fs: 15, bold: true }) + lineas(490, 220, "Sale sin revisión|física (en ese|momento)", { fs: 13 });
      return svg(600, 350, c, this.titulo) + '<div class="btns noimprimir"><button type="button" class="btn" data-modular>Modular el pedimento</button></div><div class="diag-info" aria-live="polite">Presiona «Modular» para simular el resultado.</div>';
    },
    init: function (el) {
      var b = el.querySelector("[data-modular]"), info = el.querySelector(".diag-info"); if (!b) return;
      b.addEventListener("click", function () {
        var rojo = Math.random() < 0.15;
        el.querySelector(".luz-rojo").setAttribute("opacity", rojo ? 1 : 0.25);
        el.querySelector(".luz-verde").setAttribute("opacity", rojo ? 0.25 : 1);
        info.textContent = rojo ? "Rojo: el personal de la aduana revisa la mercancía y los documentos. Si coincide todo, se libera; si hay irregularidades, puede iniciar un procedimiento (PAMA). La probabilidad usada aquí (15 %) es solo didáctica." :
          "Verde: desaduanamiento libre. La mercancía sale, pero la autoridad conserva sus facultades de revisión posterior (por ejemplo, una visita domiciliaria o revisión de gabinete).";
      });
    } };

  D.D4 = { titulo: "Rutas marítimas hacia México", pie: "Esquema, no a escala. Tiempos de navegación orientativos; varían por naviera, escalas, temporada y congestión.",
    svg: function () {
      var id = ++uid, c = defs(id);
      c += '<rect x="0" y="0" width="640" height="380" class="f-bg"/>';
      c += caja(10, 40, 150, 120, "ASIA|Shanghái · Ningbo|Shenzhen · Qingdao|Busan · Kaohsiung", { fs: 13 });
      c += caja(470, 60, 160, 150, "MÉXICO (Pacífico)|Manzanillo|Lázaro Cárdenas|Ensenada|Mazatlán", { fs: 13 });
      c += caja(470, 250, 160, 110, "MÉXICO (Golfo)|Veracruz · Altamira|Tampico · Progreso", { fs: 13 });
      c += caja(10, 250, 150, 110, "EUROPA|Valencia · Barcelona|Hamburgo · Róterdam|Génova", { fs: 13 });
      c += '<path d="M160,100 C280,40 360,40 468,120" fill="none" class="s-acento" stroke-width="4" marker-end="url(#fl' + id + ')"/>';
      c += lineas(315, 40, "Océano Pacífico: ≈ 18–35 días de navegación", { fs: 13, bold: true });
      c += '<path d="M160,305 C280,360 360,360 468,305" fill="none" class="s-acento3" stroke-width="4" marker-end="url(#fl' + id + ')"/>';
      c += lineas(315, 365, "Océano Atlántico: ≈ 15–30 días de navegación", { fs: 13, bold: true });
      c += '<path d="M160,140 C260,200 380,240 468,290" fill="none" class="s-oro" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#fl' + id + ')"/>';
      c += lineas(320, 200, "Asia → Golfo vía Canal de Panamá|(más larga; útil para el centro y oriente)", { fs: 12 });
      return svg(640, 380, c, this.titulo);
    } };

  D.D5 = { titulo: "Corredores terrestres con Estados Unidos", pie: "Principales cruces comerciales (esquema). El cruce más usado por carga es Nuevo Laredo–Laredo.",
    svg: function () {
      var id = ++uid, c = defs(id);
      var X = [["Tijuana|Otay–San Diego", 40], ["Mexicali|Calexico", 140], ["Nogales|Arizona", 240], ["Cd. Juárez|El Paso", 340], ["Piedras Negras|Eagle Pass", 440], ["Nuevo Laredo|y Colombia–Laredo", 540], ["Reynosa|Pharr", 640]];
      c += '<line x1="10" y1="120" x2="740" y2="120" class="s-acento2" stroke-width="3" stroke-dasharray="10 6"/>' + lineas(740, 105, "Frontera", { fs: 12, anchor: "end" });
      c += lineas(370, 25, "ESTADOS UNIDOS: California · Arizona · Nuevo México · Texas", { fs: 14, bold: true });
      X.forEach(function (x) { c += flecha(x[1] + 40, 50, x[1] + 40, 92, id) + caja(x[1], 128, 82, 48, x[0], { fs: 10 }); });
      c += caja(80, 250, 150, 50, "Hermosillo · Culiacán|Guadalajara", { fs: 12 }) + caja(300, 250, 150, 50, "Chihuahua · Torreón|Bajío · CDMX", { fs: 12 }) + caja(530, 250, 160, 50, "Monterrey · Saltillo|San Luis Potosí · CDMX", { fs: 12 });
      c += flecha(181, 178, 155, 248, id) + flecha(381, 178, 375, 248, id) + flecha(581, 178, 610, 248, id) + flecha(681, 178, 640, 248, id);
      c += lineas(370, 330, "Tiempos típicos Texas → Monterrey: 1 a 3 días; incluye cruce (transfer) y despacho", { fs: 13 });
      return svg(750, 350, c, this.titulo);
    } };

  D.D6 = { titulo: "Anatomía de una fracción arancelaria y el NICO", pie: "Ejemplo con fines didácticos (licuadoras, subpartida 8509.40). Verifica siempre la fracción vigente en la TIGIE.",
    svg: function () {
      var c = "";
      var partes = [["85", "Capítulo|(2 dígitos)", "Máquinas y aparatos|eléctricos", "f-acento"], ["09", "Partida|(4 dígitos)", "Aparatos electromecánicos|de uso doméstico", "f-acento3"], ["40", "Subpartida|(6 dígitos)", "Trituradoras y mezcladoras|de alimentos", "f-oro"], ["01", "Fracción|(8 dígitos)", "Nivel nacional|mexicano", "f-acento2"], ["00", "NICO|(2 dígitos)", "Número de|identificación comercial", "f-panel"]];
      partes.forEach(function (p, i) {
        var x = 20 + i * 116;
        c += '<rect x="' + x + '" y="40" width="100" height="70" rx="10" class="' + p[3] + ' s-borde"/>' + lineas(x + 50, 75, p[0], { fs: 34, bold: true, cls: p[3] === "f-panel" ? "" : "t-blanco" });
        c += lineas(x + 50, 140, p[1], { fs: 13, bold: true }) + lineas(x + 50, 190, p[2], { fs: 11 });
      });
      c += lineas(150, 20, "Sistema Armonizado (internacional): 6 dígitos", { fs: 13 }) + '<line x1="20" y1="30" x2="356" y2="30" class="s-acento" stroke-width="3"/>';
      c += lineas(440, 20, "México: 8 + 2", { fs: 13 }) + '<line x1="368" y1="30" x2="600" y2="30" class="s-acento2" stroke-width="3"/>';
      c += lineas(310, 235, "Se escribe 8509.40.01 y, en el pedimento, NICO 00", { fs: 14, bold: true });
      return svg(620, 255, c, this.titulo);
    } };

  function documento(campos, w, h, titulo, encabezado) {
    var c = '<rect x="5" y="5" width="' + (w - 10) + '" height="' + (h - 10) + '" rx="8" class="f-bg s-borde" stroke-width="2"/>' + lineas(w / 2, 26, encabezado, { fs: 16, bold: true }) + marca(w, h);
    campos.forEach(function (f) { c += caja(f[0], f[1], f[2], f[3], f[4], { hot: f[5], fs: f[6] || 11, rx: 4 }); });
    return svg(w, h, c, titulo) + '<div class="diag-info" aria-live="polite">Toca un campo para ver qué significa y qué revisar.</div>';
  }

  D.D7 = { titulo: "Pedimento de importación anotado (ficticio y simplificado)", pie: "Formato simplificado con fines didácticos. El pedimento real sigue el Anexo 1 y las claves del Anexo 22 de las RGCE.",
    svg: function () {
      return documento([
        [15, 40, 290, 40, "NÚM. PEDIMENTO: 26 47 3999 6000123", "Número de 15 dígitos: año de validación (26), aduana de despacho (2 dígitos), patente del agente aduanal (4) y número consecutivo (7). Los números de este ejemplo son ficticios."],
        [315, 40, 140, 40, "T. OPER: IMP", "Tipo de operación: importación (IMP) o exportación (EXP)."],
        [465, 40, 120, 40, "CVE. PEDIM.: A1", "Clave de pedimento (Anexo 22). A1 es la importación o exportación definitiva más común."],
        [15, 88, 140, 40, "RÉGIMEN: IMD", "Régimen aduanero: IMD = importación definitiva."],
        [165, 88, 140, 40, "TIPO CAMBIO: 18.50000", "Tipo de cambio que se usa para convertir a pesos (aquí, ficticio)."],
        [315, 88, 130, 40, "PESO BRUTO: 2,310 kg", "Peso bruto total; debe coincidir con BL, guía y lista de empaque."],
        [455, 88, 130, 40, "ADUANA E/S: 160", "Aduana de entrada o salida y de despacho (clave de aduana y sección). Clave ficticia."],
        [15, 136, 570, 46, "IMPORTADOR: CASA MARISOL, S.A. DE C.V. · RFC: CMA000000XX0 · Domicilio fiscal", "Datos del importador: nombre, RFC y domicilio. Deben coincidir con el padrón de importadores y la factura."],
        [15, 190, 180, 50, "VALOR DÓLARES|38,615.50", "Valor en dólares de la mercancía (valor en aduana convertido a USD)."],
        [205, 190, 180, 50, "VALOR ADUANA|714,387", "Valor en aduana en pesos: base del IGI y del DTA. En el pedimento real se redondea a pesos."],
        [395, 190, 190, 50, "PRECIO PAGADO / VALOR|COMERCIAL: 666,000", "Precio pagado o por pagar de la factura en pesos, sin incrementables."],
        [15, 248, 280, 120, "CUADRO DE LIQUIDACIÓN|DTA  5,715|IGI  142,877|IVA  138,077|PRV  350|TOTAL  287,019", "Resumen de las contribuciones a pagar con su forma de pago. Se paga en banco antes de modular. Cifras ficticias del caso 26.1."],
        [305, 248, 280, 120, "PARTIDA 1|Fracción 8509.40.01 · NICO 00|Licuadora 2,000 piezas|País origen y vendedor: CHN|Tasa IGI y forma de pago", "Cada mercancía distinta va en una partida: fracción, NICO, descripción, cantidades en unidad comercial y de tarifa, país de origen y vendedor, tasas, regulaciones e identificadores."],
        [15, 376, 280, 50, "IDENTIFICADORES|(Anexo 22)", "Claves que indican situaciones especiales: certificaciones, programas, tratados, cumplimiento de NOM, etc."],
        [305, 376, 280, 50, "FIRMA ELECTRÓNICA Y ACUSE|DE VALIDACIÓN · PAGO", "El agente aduanal firma electrónicamente; el sistema valida y el banco certifica el pago. Sin esto el pedimento no surte efectos."]
      ], 600, 440, this.titulo, "PEDIMENTO (FORMATO SIMPLIFICADO)");
    }, init: infoInteractiva };

  D.D8 = { titulo: "Factura comercial anotada (ficticia)", pie: "Datos que suele revisar la aduana en la factura o documento equivalente (Ley Aduanera, art. 36-A, y RGCE). Verifica los requisitos vigentes.",
    svg: function () {
      return documento([
        [15, 40, 280, 70, "VENDEDOR|Shenzhen Ejemplo Electric Co., Ltd.|Dirección y número fiscal", "Nombre y domicilio del vendedor (proveedor). Debe coincidir con la información del pedimento."],
        [305, 40, 280, 70, "COMPRADOR|Casa Marisol, S.A. de C.V.|RFC y domicilio en México", "Nombre, domicilio y RFC del comprador o importador."],
        [15, 118, 180, 46, "FACTURA No. INV-2026-0451", "Número de factura: debe aparecer en el pedimento."],
        [205, 118, 180, 46, "FECHA: 10/09/2026", "Fecha de expedición."],
        [395, 118, 190, 46, "LUGAR: Shenzhen, China", "Lugar y fecha de expedición."],
        [15, 172, 570, 70, "DESCRIPCIÓN: Licuadora eléctrica de uso doméstico, 600 W, 127 V, vaso de vidrio 1.5 L, modelo LX-600, marca Ejemplo", "Descripción comercial detallada: lo suficiente para clasificar (material, uso, potencia, modelo, marca). «Electrodomésticos varios» no basta."],
        [15, 250, 140, 46, "CANTIDAD: 2,000 pzas", "Cantidad y unidad de medida comercial."],
        [165, 250, 140, 46, "P. UNIT: 18.00 USD", "Precio unitario."],
        [315, 250, 130, 46, "TOTAL: 36,000.00 USD", "Valor total y moneda."],
        [455, 250, 130, 46, "INCOTERM: FOB Shenzhen", "Término de venta (Incoterm 2020 y lugar): define qué incrementables hay que sumar."],
        [15, 304, 190, 46, "ORIGEN: China", "País de origen de la mercancía."],
        [215, 304, 180, 46, "PAGO: 30 % / 70 % T/T", "Condiciones de pago."],
        [405, 304, 180, 46, "BULTOS: 500 cajas", "Número de bultos y marcas; debe coincidir con la lista de empaque."],
        [15, 358, 570, 46, "FIRMA Y SELLO DEL VENDEDOR · ERRORES TÍPICOS: valores que no coinciden, descripción vaga, sin Incoterm", "Firma o datos de quien expide. Aquí se resumen los errores más comunes."]
      ], 600, 420, this.titulo, "FACTURA COMERCIAL");
    }, init: infoInteractiva };

  D.D9 = { titulo: "Conocimiento de embarque (BL) anotado (ficticio)", pie: "Campos principales de un conocimiento de embarque marítimo. Sus nombres originales suelen venir en inglés; aquí se traducen.",
    svg: function () {
      return documento([
        [15, 40, 280, 60, "EMBARCADOR|Shenzhen Ejemplo Electric Co., Ltd.", "Quien envía la mercancía (normalmente el proveedor o su agente)."],
        [305, 40, 280, 60, "No. BL: EJMP260912345|Naviera: Línea Ejemplo", "Número del conocimiento de embarque: se declara en el pedimento y sirve para rastrear."],
        [15, 108, 280, 60, "CONSIGNATARIO|Casa Marisol, S.A. de C.V.", "A quien se entrega la mercancía en destino. Un BL «a la orden» se transmite por endoso."],
        [305, 108, 280, 60, "PARTE A NOTIFICAR|Agente de carga en México", "A quién avisa la naviera de la llegada."],
        [15, 176, 190, 50, "BUQUE Y VIAJE|Ejemplo Star / 026E", "Buque y número de viaje."],
        [215, 176, 180, 50, "PUERTO DE CARGA|Yantian (Shenzhen)", "Puerto de embarque."],
        [405, 176, 180, 50, "PUERTO DE DESCARGA|Manzanillo, México", "Puerto de destino."],
        [15, 234, 280, 60, "CONTENEDOR Y SELLO|EJMU1234567 · 20′ · Sello 778899", "Número de contenedor (4 letras + 7 dígitos) y del sello; se revisan en el reconocimiento."],
        [305, 234, 280, 60, "DESCRIPCIÓN|500 cajas · licuadoras eléctricas", "Descripción general; debe ser congruente con la factura."],
        [15, 302, 190, 50, "PESO BRUTO|2,310 kg · 27.5 m³", "Peso bruto y volumen."],
        [215, 302, 180, 50, "FLETE|Pagado / Por cobrar", "Indica si el flete está pagado en origen o se cobra en destino (depende del Incoterm)."],
        [405, 302, 180, 50, "ORIGINALES: 3", "Número de originales. Con BL original, se necesita entregarlo (o liberarlo electrónicamente) para retirar la carga."],
        [15, 360, 570, 46, "LUGAR Y FECHA DE EMISIÓN · FIRMA DE LA NAVIERA O SU AGENTE", "Datos de emisión: la fecha de embarque es importante para seguros y cartas de crédito."]
      ], 600, 420, this.titulo, "CONOCIMIENTO DE EMBARQUE");
    }, init: infoInteractiva };

  D.D10 = { titulo: "Incoterms 2020: quién paga cada tramo", pie: "V = vendedor, C = comprador. La línea roja marca dónde pasa el riesgo al comprador. Esquema simplificado: consulta las reglas oficiales de la ICC.",
    svg: function () {
      var K = window.CALC, T = K.INCOTERMS, tramos = ["Embalaje|y carga", "Transporte|a salida", "Despacho|exportación", "Carga|principal", "Flete|internac.", "Seguro|internac.", "Descarga|destino", "Despacho|importación", "Transporte|final"];
      var c = "", x0 = 66, cw = 63, ch = 30, y0 = 60;
      tramos.forEach(function (t, j) { c += lineas(x0 + j * cw + cw / 2, 32, t, { fs: 10 }); });
      Object.keys(T).forEach(function (k, i) {
        var y = y0 + i * (ch + 4), it = T[k];
        c += '<g class="fila-inc" data-inc="' + k + '">' + lineas(10, y + ch / 2, k, { fs: 14, anchor: "start", bold: true });
        for (var j = 0; j < 9; j++) {
          var v = it.paga[j] === "V";
          c += '<rect x="' + (x0 + j * cw) + '" y="' + y + '" width="' + (cw - 3) + '" height="' + ch + '" rx="4" class="' + (v ? "f-acento3" : "f-panel") + ' s-borde"/>' + lineas(x0 + j * cw + cw / 2, y + ch / 2, v ? "V" : "C", { fs: 12, cls: v ? "t-blanco" : "" });
        }
        var rx = x0 + (it.riesgo + 1) * cw - 2;
        c += '<line x1="' + rx + '" y1="' + (y - 1) + '" x2="' + rx + '" y2="' + (y + ch + 1) + '" stroke="#c8102e" stroke-width="4"/></g>';
      });
      var nombres = Object.keys(T).map(function (k) { return k + " " + T[k].nombre; });
      for (var g = 0; g < 4; g++) c += lineas(10, y0 + 11 * (ch + 4) + 14 + g * 16, nombres.slice(g * 3, g * 3 + 3).join(" · "), { fs: 11, anchor: "start" });
      return svg(650, y0 + 11 * (ch + 4) + 76, c, this.titulo) + '<label class="noimprimir">Ver un Incoterm: <select data-inc-sel><option value="">Todos</option>' + Object.keys(T).map(function (k) { return '<option value="' + k + '">' + k + " – " + T[k].nombre + "</option>"; }).join("") + '</select></label><div class="diag-info" aria-live="polite">Elige un Incoterm para ver su explicación.</div>';
    },
    init: function (el) {
      var s = el.querySelector("[data-inc-sel]"), info = el.querySelector(".diag-info"); if (!s) return;
      s.addEventListener("change", function () {
        [].forEach.call(el.querySelectorAll(".fila-inc"), function (g) { g.setAttribute("opacity", !s.value || g.getAttribute("data-inc") === s.value ? 1 : 0.2); });
        var t = window.CALC.INCOTERMS[s.value];
        info.textContent = t ? s.value + " (" + t.nombre + ", " + t.modo + "): " + t.nota + " Para el valor en aduana suma: " + (window.CALC.incrementablesSegunIncoterm(s.value).join(", ") || "nada adicional hasta el lugar de entrada") + "." : "Elige un Incoterm para ver su explicación.";
      });
    } };

  D.D11 = { titulo: "Cascada de impuestos de una importación", pie: "Con las cifras estimadas del caso 26.1 (IGI ficticio de 20 %). Observa que el IVA se calcula sobre el valor en aduana más los demás impuestos.",
    svg: function () {
      var v = [["Valor en aduana", 714386.75, "f-panel"], ["+ IGI (20 %)", 142877.35, "f-acento3"], ["+ DTA (8 al millar)", 5715.09, "f-oro"], ["= Base del IVA", 862979.19, "f-panel"], ["IVA (16 % de la base)", 138076.67, "f-acento2"]];
      var c = "", max = 862979.19, x0 = 190, W = 380;
      v.forEach(function (it, i) {
        var y = 20 + i * 56, x = x0, w = it[1] / max * W;
        if (i === 1) x = x0 + 714386.75 / max * W;
        if (i === 2) x = x0 + (714386.75 + 142877.35) / max * W;
        c += lineas(10, y + 20, it[0], { fs: 13, anchor: "start", bold: i === 3 });
        c += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(3, w).toFixed(1) + '" height="40" rx="5" class="' + it[2] + ' s-borde"/>';
        var dentro = w > 150, lx = dentro ? x + 8 : Math.min(470, x + Math.max(w, 3) + 6);
        c += lineas(lx, y + 20, "$" + it[1].toLocaleString("es-MX", { minimumFractionDigits: 2 }), { fs: 12, anchor: "start", bold: true });
      });
      c += lineas(310, 300, "Total de contribuciones (con prevalidación de $350): $287,019.11", { fs: 13, bold: true });
      return svg(620, 315, c, this.titulo);
    } };

  D.D12 = { titulo: "Línea de tiempo de una importación desde China", pie: "Rangos orientativos (días) para carga marítima a Manzanillo y entrega en Guadalajara. Pueden alargarse por temporada alta, inspecciones o errores.",
    svg: function () {
      var E = [["Negociación y anticipo", 0, 7], ["Producción", 7, 37], ["Inspección y saldo", 35, 40], ["Traslado al puerto y embarque", 40, 47], ["Navegación", 47, 75], ["Descarga, despacho y liberación", 75, 82], ["Traslado a Guadalajara", 82, 85]];
      var c = "", x0 = 230, esc2 = 4.2;
      for (var d = 0; d <= 85; d += 10) c += '<line x1="' + (x0 + d * esc2) + '" y1="20" x2="' + (x0 + d * esc2) + '" y2="' + (30 + E.length * 40) + '" class="s-borde"/>' + lineas(x0 + d * esc2, 12, d + " d", { fs: 10 });
      E.forEach(function (e, i) {
        var y = 30 + i * 40;
        c += lineas(10, y + 14, e[0], { fs: 12, anchor: "start" }) + '<rect x="' + (x0 + e[1] * esc2) + '" y="' + y + '" width="' + ((e[2] - e[1]) * esc2) + '" height="28" rx="5" class="' + (i === 4 ? "f-acento3" : i === 5 ? "f-acento2" : "f-acento") + '"/>';
      });
      c += lineas(400, 30 + E.length * 40 + 20, "Total estimado: ≈ 85 días desde el pedido (≈ 40–50 desde que la mercancía está lista)", { fs: 12, bold: true });
      return svg(600, 30 + E.length * 40 + 40, c, this.titulo);
    } };

  D.D13 = { titulo: "Contenedores marítimos: 20, 40 y 40 pies alto", pie: "Medidas interiores y capacidades aproximadas; varían según el fabricante del contenedor.",
    svg: function () {
      var K = window.CALC.CONTENEDORES, c = "", L = [["20", 0, 150, 70], ["40", 0, 300, 70], ["40hc", 0, 300, 80]];
      L.forEach(function (l, i) {
        var y = 20 + i * 120, k = K[l[0]];
        c += '<rect x="20" y="' + y + '" width="' + l[2] + '" height="' + l[3] + '" class="f-panel s-acento3" stroke-width="3"/>';
        for (var x = 30; x < 20 + l[2]; x += 12) c += '<line x1="' + x + '" y1="' + (y + 4) + '" x2="' + x + '" y2="' + (y + l[3] - 4) + '" class="s-borde"/>';
        c += lineas(340, y + l[3] / 2, k.nombre + ": interior " + k.interior + "|≈ " + k.m3 + " m³ útiles · carga máx. ≈ " + k.kg.toLocaleString("es-MX") + " kg", { fs: 13, anchor: "start" });
      });
      return svg(640, 370, c, this.titulo);
    } };

  D.D14 = { titulo: "Mapa de tratados comerciales de México", pie: "Esquema por regiones. La lista oficial y vigente está en la Secretaría de Economía. Con países sin tratado se paga el arancel general (y en 2026 subió para 1,463 fracciones).",
    svg: function () {
      var c = "";
      c += caja(10, 10, 300, 90, "NORTEAMÉRICA|T-MEC: Estados Unidos y Canadá|(revisión 2026, vigente)", { cls: "f-acento", tcls: "t-blanco", fs: 13 });
      c += caja(330, 10, 300, 90, "EUROPA|TLCUEM con 27 países de la UE (en|modernización: AGM 2026) · AELC: Suiza,|Noruega, Islandia, Liechtenstein", { cls: "f-acento3", tcls: "t-blanco", fs: 12 });
      c += caja(10, 110, 300, 110, "ASIA-PACÍFICO|CPTPP: Japón, Vietnam, Malasia, Singapur,|Brunéi, Australia, Nueva Zelanda, Canadá,|Chile, Perú (y adhesiones: verifica)|Japón: Acuerdo de Asociación Económica", { cls: "f-oro", tcls: "t-blanco", fs: 11 });
      c += caja(330, 110, 300, 110, "AMÉRICA LATINA|Colombia · Chile · Perú · Uruguay · Panamá|Centroamérica (Costa Rica, El Salvador,|Guatemala, Honduras, Nicaragua)|Alianza del Pacífico · acuerdos ALADI", { cls: "f-acento", tcls: "t-blanco", fs: 11 });
      c += caja(10, 230, 300, 60, "MEDIO ORIENTE|Israel", { fs: 13 });
      c += caja(330, 230, 300, 60, "SIN TRATADO DE LIBRE COMERCIO (ejemplos)|China · Corea del Sur · India · Taiwán · Tailandia|Indonesia · Brasil (solo acuerdos ALADI parciales)", { cls: "f-acento2", tcls: "t-blanco", fs: 11 });
      c += lineas(320, 310, "Según la SE: 14 tratados de libre comercio con 52 países (verifica la lista oficial)", { fs: 13, bold: true });
      return svg(640, 325, c, this.titulo);
    } };

  D.D15 = { titulo: "Árbol de decisión: ¿mi producto debe cumplir una NOM?", pie: "Guía didáctica. Confirma siempre la fracción en SNICE y el Anexo 2.4.1 vigente, y lee la NOM aplicable.",
    svg: function () {
      var id = ++uid, c = defs(id);
      c += caja(170, 10, 280, 56, "1. Clasifica el producto|(fracción + NICO)", { fs: 13 });
      c += flecha(310, 66, 310, 84, id);
      c += caja(130, 86, 360, 60, "2. ¿La fracción tiene NOM en el|punto de entrada (Anexo 2.4.1 / SNICE)?", { fs: 13 });
      c += flecha(200, 146, 110, 176, id) + flecha(420, 146, 510, 176, id);
      c += lineas(140, 160, "NO", { fs: 12, bold: true }) + lineas(485, 160, "SÍ", { fs: 12, bold: true });
      c += caja(10, 178, 220, 90, "No se exige en la aduana,|pero sí debe cumplir las NOM|al venderse en México|(p. ej., etiquetado)", { fs: 11 });
      c += caja(400, 178, 220, 56, "3. ¿Qué tipo de NOM?", { fs: 13 });
      c += flecha(450, 234, 360, 262, id) + flecha(570, 234, 570, 262, id);
      c += caja(250, 264, 210, 100, "ETIQUETADO (050, 051,|004, 020, 024…): etiqueta|antes de cruzar o en almacén|con unidad de verificación|(si se permite)", { fs: 11 });
      c += caja(470, 264, 160, 100, "SEGURIDAD O|EFICIENCIA: certificado|NOM de organismo|acreditado ANTES|de importar", { fs: 11 });
      c += caja(130, 380, 360, 50, "4. Anota el identificador NOM en el pedimento y|guarda certificado o constancia en tu expediente", { cls: "f-acento", tcls: "t-blanco", fs: 12 });
      return svg(640, 440, c, this.titulo);
    } };

  D.D16 = { titulo: "Árbol de decisión de reglas de origen", pie: "Simplificado. Cada tratado tiene su propia regla específica por fracción: léela en el anexo correspondiente.",
    svg: function () {
      var id = ++uid, c = defs(id);
      c += caja(160, 10, 300, 56, "¿La mercancía es totalmente obtenida|o producida en la región?", { fs: 13 });
      c += flecha(460, 38, 520, 38, id) + caja(522, 14, 110, 48, "ORIGINARIA", { cls: "f-acento", tcls: "t-blanco", fs: 13 }) + lineas(490, 25, "Sí", { fs: 12 });
      c += flecha(310, 66, 310, 90, id) + lineas(325, 78, "No", { fs: 12, anchor: "start" });
      c += caja(120, 92, 380, 70, "¿Los materiales no originarios cumplen la regla|específica (cambio de clasificación, valor de|contenido regional o ambos)?", { fs: 12 });
      c += flecha(500, 127, 520, 127, id) + caja(522, 103, 110, 48, "ORIGINARIA", { cls: "f-acento", tcls: "t-blanco", fs: 13 }) + lineas(510, 115, "Sí", { fs: 12 });
      c += flecha(310, 162, 310, 186, id) + lineas(325, 174, "No", { fs: 12, anchor: "start" });
      c += caja(120, 188, 380, 56, "¿Aplica de minimis, acumulación|u otra regla de flexibilidad?", { fs: 12 });
      c += flecha(500, 216, 520, 216, id) + caja(522, 192, 110, 48, "ORIGINARIA", { cls: "f-acento", tcls: "t-blanco", fs: 13 });
      c += flecha(310, 244, 310, 268, id);
      c += caja(160, 270, 300, 56, "NO ORIGINARIA: paga el arancel general|(salvo otros programas, p. ej. PROSEC)", { cls: "f-acento2", tcls: "t-blanco", fs: 12 });
      c += caja(10, 342, 620, 56, "Para pedir la preferencia necesitas, además, la prueba de origen válida (certificación T-MEC, certificado o|declaración según el tratado) y cumplir el transporte directo o tránsito permitido.", { fs: 12 });
      return svg(640, 410, c, this.titulo);
    } };

  D.D17 = { titulo: "Protocolo antifraude de 12 pasos", pie: "Úsalo antes de cada pedido nuevo, y siempre que un proveedor cambie datos bancarios o condiciones.",
    svg: function () {
      var P = ["Verifica la empresa: registro, domicilio, años", "Videollamada en la fábrica o almacén", "Pide referencias de clientes reales", "Compara el precio: si es muy bajo, sospecha", "Pide muestras pagadas y evalúalas", "Contrato u orden de compra por escrito", "Paga solo a cuentas a nombre de la empresa", "Confirma por teléfono todo cambio bancario", "Inspección antes de pagar el saldo", "Usa un agente aduanal con patente verificada", "Nunca subvalúes ni «rentes» un padrón", "Guarda todo en tu expediente"];
      var c = "";
      P.forEach(function (p, i) {
        var col = i % 2, fila = Math.floor(i / 2), x = 10 + col * 315, y = 10 + fila * 62;
        c += '<circle cx="' + (x + 24) + '" cy="' + (y + 25) + '" r="20" class="' + (i < 6 ? "f-acento" : "f-acento3") + '"/>' + lineas(x + 24, y + 25, String(i + 1), { fs: 15, bold: true, cls: "t-blanco" });
        c += caja(x + 50, y + 4, 255, 44, p, { fs: 11.5 });
      });
      return svg(640, 384, c, this.titulo);
    } };

  D.D18 = { titulo: "Principales aduanas de México", pie: "Esquema aproximado (no a escala exacta). México tiene alrededor de 50 aduanas; la lista oficial y sus secciones está en la ANAM.",
    svg: function () {
      var c = '<polygon points="' + poli(CONTINENTE) + '" class="f-panel s-borde" stroke-width="2"/><polygon points="' + poli(PENINSULA) + '" class="f-panel s-borde" stroke-width="2"/>';
      // [nombre, lon, lat, tipo, x de la etiqueta, y de la etiqueta, anclaje]
      var A = [["Tijuana", -117.0, 32.5, "n", 6, 10, "start"], ["Mexicali", -115.5, 32.6, "n", 60, 14, "start"], ["Ensenada", -116.6, 31.85, "m", 40, 42, "start"], ["Nogales", -110.95, 31.3, "n", 131, 52, "end"], ["Cd. Juárez", -106.5, 31.7, "n", 220, 43, "end"],
        ["Piedras Negras", -100.5, 28.7, "n", 360, 109, "start"], ["Nuevo Laredo", -99.5, 27.5, "n", 380, 136, "start"], ["Reynosa", -98.3, 26.1, "n", 404, 156, "start"], ["Matamoros", -97.5, 25.9, "n", 420, 182, "start"], ["Monterrey", -100.3, 25.7, "i", 344, 178, "end"],
        ["Guaymas", -110.9, 27.9, "m", 132, 127, "end"], ["Mazatlán", -106.4, 23.2, "m", 222, 231, "end"], ["Manzanillo", -104.3, 19.1, "m", 264, 321, "end"], ["Lázaro Cárdenas", -102.2, 17.95, "m", 306, 347, "end"], ["Salina Cruz", -95.2, 16.2, "m", 466, 387, "start"],
        ["Altamira", -97.9, 22.5, "m", 412, 246, "start"], ["Veracruz", -96.1, 19.2, "m", 448, 312, "start"], ["Coatzacoalcos", -94.4, 18.1, "m", 482, 345, "start"], ["Progreso", -89.7, 21.3, "m", 556, 262, "end"], ["Cancún", -86.85, 21.1, "i", 632, 292, "end"],
        ["Cd. Hidalgo", -92.15, 14.7, "s", 407, 418, "start"], ["Guadalajara", -103.3, 20.6, "i", 284, 288, "end"], ["Querétaro", -100.4, 20.6, "i", 362, 282, "start"], ["CDMX (AICM y AIFA)", -99.1, 19.5, "i", 372, 330, "end"]];
      var col = { n: "f-acento2", m: "f-acento3", s: "f-oro", i: "f-acento" };
      A.forEach(function (a) {
        var x = px(a[1]), y = py(a[2]);
        c += '<circle cx="' + x + '" cy="' + y + '" r="6" class="' + col[a[3]] + ' s-txt" stroke-width="1"/>';
        c += '<text x="' + a[4] + '" y="' + a[5] + '" font-size="11" text-anchor="' + a[6] + '">' + esc(a[0]) + "</text>";
      });
      [["Fronteriza norte", "n"], ["Marítima", "m"], ["Fronteriza sur", "s"], ["Interior y aérea", "i"]].forEach(function (l, i) {
        c += '<circle cx="470" cy="' + (30 + i * 22) + '" r="6" class="' + col[l[1]] + '"/><text x="482" y="' + (34 + i * 22) + '" font-size="12">' + l[0] + "</text>";
      });
      return svg(640, 440, c, this.titulo);
    } };

  window.DIAGRAMAS = D;
  window.dibujarDiagrama = function (idD, cont) {
    var d = D[idD]; if (!d) return;
    cont.innerHTML = '<figure class="diagrama"><div class="lienzo">' + d.svg() + "</div><figcaption><b>" + idD + ". " + esc(d.titulo) + ".</b> " + esc(d.pie) + "</figcaption></figure>";
    if (d.init) d.init(cont);
  };
})();
