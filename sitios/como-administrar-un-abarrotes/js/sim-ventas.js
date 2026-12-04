// Simuladores de ventas: S7 (acomoda tu tienda), S9 (precio y competencia), S10 (promociones), S13 (factura global).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, $ = function (n) { return window.NUM.pesos(n); }, f = function (n, d) { return window.NUM.fmt(n, d); };
  function de(l) { return l[Math.floor(Math.random() * l.length)]; }
  function kpis(items) { return '<div class="kpis">' + items.map(function (k) { return '<div class="kpi"><small>' + U.esc(k[0]) + "</small><b>" + U.esc(k[1]) + "</b></div>"; }).join("") + "</div>"; }

  // ---------- S7. Acomoda tu tienda ----------
  // Plano de 6 × 4. Fila 0 = fondo; fila 3 = frente (entrada a la derecha, caja al centro).
  var CATS = [["refri", "Refrigerador lácteos y bebidas", "básico"], ["tortilla", "Tortilla y pan", "básico"], ["botanas", "Botanas", "margen"], ["dulces", "Dulces e impulso", "impulso"], ["limpieza", "Limpieza", "químico"], ["despensa", "Despensa", "básico"], ["higiene", "Higiene personal", "margen"], ["frutas", "Frutas y verduras", "fresco"], ["cigarros", "Cigarros y pilas", "riesgo"]];
  S.S7 = function (c) {
    var plano = {}, sel = "refri";
    plano["3-2"] = "caja"; plano["3-3"] = "caja"; plano["3-5"] = "entrada";
    function pintar(msg) {
      c.innerHTML = '<p class="sim-nota">Elige una categoría y toca un espacio del plano para colocarla. La fila de arriba es el fondo; la entrada está abajo a la derecha y la caja al centro del frente.</p>' +
        '<div class="campo"><label for="s7-cat">Categoría a colocar</label><select id="s7-cat">' + CATS.map(function (k) { return '<option value="' + k[0] + '"' + (k[0] === sel ? " selected" : "") + ">" + k[1] + "</option>"; }).join("") + '<option value="">(borrar espacio)</option></select></div>' +
        '<div class="tienda-plano" role="grid" aria-label="Plano de la tienda">' + [0, 1, 2, 3].map(function (r) { return [0, 1, 2, 3, 4, 5].map(function (col) { var k = r + "-" + col, v = plano[k], fijo = v === "caja" || v === "entrada", cat = CATS.filter(function (x) { return x[0] === v; })[0]; return '<button type="button" role="gridcell" data-k="' + k + '" class="' + (fijo ? "fijo" : v ? "lleno" : "") + '"' + (fijo ? " disabled" : "") + ">" + (v === "caja" ? "CAJA" : v === "entrada" ? "ENTRADA" : cat ? cat[1] : "·") + "</button>"; }).join(""); }).join("") + "</div>" +
        '<div class="botones s7-b"></div><div class="sim-lectura" aria-live="polite">' + (msg || "") + "</div>";
      c.querySelector("#s7-cat").addEventListener("change", function (e) { sel = e.target.value; });
      c.querySelector(".tienda-plano").addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (!b || b.disabled) return; var k = b.getAttribute("data-k"); Object.keys(plano).forEach(function (x) { if (plano[x] === sel && sel) delete plano[x]; }); if (sel) plano[k] = sel; else delete plano[k]; pintar(); });
      U.boton(c.querySelector(".s7-b"), "Evaluar acomodo", evaluar);
      U.boton(c.querySelector(".s7-b"), "Ejemplo recomendado", function () { plano = { "3-2": "caja", "3-3": "caja", "3-5": "entrada", "0-1": "refri", "0-4": "tortilla", "1-0": "despensa", "1-2": "botanas", "1-4": "higiene", "2-0": "limpieza", "3-1": "dulces", "2-5": "frutas", "2-3": "cigarros" }; pintar("Ejemplo cargado: evalúalo."); }, true);
    }
    function pos(cat) { var k = Object.keys(plano).filter(function (x) { return plano[x] === cat; })[0]; return k ? k.split("-").map(Number) : null; }
    function dist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
    function evaluar() {
      var puntos = 0, fb = [], caja = [3, 2], ent = [3, 5];
      var faltan = CATS.filter(function (k) { return !pos(k[0]); });
      if (faltan.length) return pintar("Coloca todas las categorías. Faltan: " + faltan.map(function (k) { return k[1]; }).join(", ") + ".");
      var r = pos("refri"); if (r[0] === 0) { puntos += 2; fb.push("✓ Refrigeradores al fondo: el cliente recorre la tienda."); } else fb.push("✗ Pon los refrigeradores de básicos al fondo.");
      var t = pos("tortilla"); if (t[0] <= 1) { puntos += 1; fb.push("✓ Tortilla y pan lejos de la entrada."); } else fb.push("✗ Tortilla y pan son de destino: mándalos más al fondo.");
      var d = pos("dulces"); if (dist(d, caja) <= 1 || dist(d, [3, 3]) <= 1) { puntos += 2; fb.push("✓ Impulso junto a la caja."); } else fb.push("✗ Dulces e impulso deben estar junto a la caja.");
      var cg = pos("cigarros"); if (dist(cg, caja) <= 1 || dist(cg, [3, 3]) <= 1) { puntos += 2; fb.push("✓ Cigarros y pilas a la vista de la caja (menos robo)."); } else fb.push("✗ Cigarros y pilas lejos de la caja: alto riesgo de robo.");
      var l = pos("limpieza"), fr = pos("frutas"), de_ = pos("despensa");
      if (dist(l, fr) > 1 && dist(l, r) > 1) { puntos += 2; fb.push("✓ Limpieza separada de frescos y refrigerados."); } else fb.push("✗ Separa limpieza (químicos) de frescos y refrigerados.");
      if (dist(fr, ent) <= 2) { puntos += 1; fb.push("✓ Frutas cerca de la entrada: transmiten frescura."); } else fb.push("· Las frutas cerca de la entrada transmiten frescura.");
      var b = pos("botanas"), h = pos("higiene");
      if (b[0] >= 1 && b[0] <= 2) { puntos += 1; fb.push("✓ Botanas en el camino al fondo."); } else fb.push("· Las botanas rinden más en el camino hacia el fondo.");
      if (h[0] >= 1 && h[0] <= 2) { puntos += 1; }
      if (de_) puntos += 0;
      var ticket = 70 * (1 + puntos * 0.012);
      pintar("<b>Puntaje: " + puntos + " de 12.</b> Ticket promedio estimado: " + $(ticket) + " (base $70).<br>" + fb.join("<br>"));
    }
    pintar();
  };

  // ---------- S9. Precio y competencia ----------
  var P9 = [{ n: "Leche 1 L (tráfico)", costo: 22.5, comp: 28.5, base: 800, e: 3.0 }, { n: "Refresco 600 ml (tráfico)", costo: 16.4, comp: 20, base: 600, e: 2.2 }, { n: "Limpiador multiusos (margen)", costo: 24, comp: 38, base: 90, e: 0.9 }];
  S.S9 = function (c) {
    var f1 = U.el("div", { "class": "campos" }); c.appendChild(f1);
    var out = U.lectura(c);
    var rs = P9.map(function (p, i) { return U.rango(f1, "s9-" + i, p.n + " (tienda de enfrente: " + $(p.comp) + ")", Math.ceil(p.costo), Math.round(p.comp * 1.4), 0.5, p.comp, function (v) { return $(v); }, calc); });
    function calc() {
      var filas = "", ut = 0, utBase = 0;
      P9.forEach(function (p, i) {
        var pr = rs[i] ? rs[i].valor() : p.comp, u = p.base * Math.pow(pr / p.comp, -p.e), util = (pr - p.costo) * u, ub = (p.comp - p.costo) * p.base;
        ut += util; utBase += ub;
        filas += "<tr><td>" + p.n + "</td><td>" + $(pr) + "</td><td>" + f(u, 0) + "</td><td>" + f((pr - p.costo) / pr * 100, 1) + " %</td><td>" + $(util) + "</td></tr>";
      });
      out.innerHTML = '<div class="tabla"><table class="mini-tabla"><thead><tr><th>Producto</th><th>Tu precio</th><th>Piezas al mes</th><th>Margen</th><th>Utilidad</th></tr></thead><tbody>' + filas + "</tbody></table></div><p><b>Utilidad total: " + $(ut) + "</b> (igualando a la competencia: " + $(utBase) + ").</p><p class=\"sim-nota\">Modelo ficticio: los productos de tráfico pierden muchas ventas si los subes; el de margen es menos sensible al precio. Por eso conviene competir en tráfico y ganar margen en lo demás.</p>";
    }
    calc();
  };

  // ---------- S10. ¿La promoción gana o pierde? ----------
  S.S10 = function (c) {
    var campos = U.el("div", { "class": "campos" }); c.appendChild(campos);
    var prod = U.seleccion(campos, "s10-p", "Producto", [["jugo", "Jugo 1 L: precio $18, costo $13, 60 piezas al mes"], ["detergente", "Detergente: precio $58, costo $40, 40 piezas al mes"], ["botana", "Botana: precio $15, costo $11, 120 piezas al mes"]], "jugo", calc);
    var tipo = U.seleccion(campos, "s10-t", "Promoción", [["ninguna", "Sin promoción"], ["desc10", "10 % de descuento"], ["2x1", "2×1"], ["mitad", "Segunda a mitad de precio"], ["combo", "Combo con un producto de tráfico (5 % sobre el total)"]], "2x1", calc);
    var apoyo = U.rango(campos, "s10-a", "Parte del descuento que paga el proveedor", 0, 100, 10, 0, function (v) { return v + " %"; }, calc);
    var out = U.lectura(c);
    var D = { jugo: [18, 13, 60], detergente: [58, 40, 40], botana: [15, 11, 120] };
    var T = { ninguna: [0, 1, 0], desc10: [0.10, 1.35, 0.15], "2x1": [0.50, 2.6, 0.35], mitad: [0.25, 1.8, 0.25], combo: [0.05, 1.5, 0.30] }; // [descuento por pieza, multiplicador de piezas, clientes nuevos por cada 10 piezas extra]
    function calc() {
      var d = D[prod.value], t = T[tipo.value], ap = apoyo.valor() / 100;
      var precio = d[0] * (1 - t[0]), costo = d[1] - d[0] * t[0] * ap, piezas = Math.round(d[2] * t[1]);
      var util = (precio - costo) * piezas, utilNormal = (d[0] - d[1]) * d[2];
      var extras = Math.round((piezas - d[2]) / 10 * t[2] * 10) , arrastre = extras * 45 * 0.22;
      var total = util + arrastre;
      out.innerHTML = kpis([["Precio efectivo por pieza", $(precio)], ["Tu costo por pieza", $(costo)], ["Piezas vendidas", f(piezas, 0)], ["Utilidad del producto", $(util)], ["Compras extra de clientes nuevos", $(arrastre)], ["Resultado total", $(total)]]) +
        "<p>Sin promoción: " + $(utilNormal) + ". " + (total >= utilNormal ? "<b>La promoción gana</b> " + $(total - utilNormal) + "." : "<b>La promoción pierde</b> " + $(utilNormal - total) + ".") + (precio <= costo ? " ¡Vendes por debajo de tu costo en cada pieza!" : "") + "</p><p class=\"sim-nota\">Aumentos de venta ficticios para practicar. Prueba con apoyo del proveedor: cambia mucho el resultado.</p>";
    }
    calc();
  };

  // ---------- S13. Arma la factura global ----------
  S.S13 = function (c) {
    var datos;
    function nuevo() {
      var v0 = de([98000, 142300, 120500]), b16 = de([42000, 56034, 48250]), fact = de([2400, 3301, 5100]);
      datos = { v0: v0, b16: b16, iva: Math.round(b16 * 0.16 * 100) / 100, fact: fact, mes: de(["03", "07", "10"]), anio: "2026" };
      // Valores precargados con errores al azar
      var err = { rfc: de(["XEXX010101000", "XAXX010101000"]), nom: de(["PUBLICO EN GENERAL", "CLIENTES VARIOS"]), uso: de(["G03", "S01"]), reg: de(["616", "626"]), anio: de(["2025", "2026"]), incl: de(["si", "no"]) };
      pintar(err);
    }
    function sel(id, lab, ops, val) { return '<div class="campo"><label for="' + id + '">' + lab + '</label><select id="' + id + '">' + ops.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === val ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></div>"; }
    function pintar(e) {
      var d = datos;
      c.innerHTML = '<p class="sim-nota">Datos ficticios del mes ' + d.mes + "/" + d.anio + " de una tienda en RESICO: ventas a tasa 0 % " + $(d.v0) + "; ventas a 16 %: base " + $(d.b16) + " e IVA " + $(d.iva) + "; de esas ventas, " + $(d.fact) + " ya se facturaron a clientes con RFC (con base de 16 % incluida en proporción). Nada se timbra: es práctica.</p>" +
        '<div class="campos">' +
        sel("s13-rfc", "RFC del receptor", [["XAXX010101000", "XAXX010101000"], ["XEXX010101000", "XEXX010101000"], ["TIENDA", "El RFC de la tienda"]], e.rfc) +
        sel("s13-nom", "Nombre del receptor", [["PUBLICO EN GENERAL", "PÚBLICO EN GENERAL"], ["CLIENTES VARIOS", "CLIENTES VARIOS"]], e.nom) +
        sel("s13-cp", "Código postal del receptor", [["exp", "El del lugar de expedición (tu tienda)"], ["00000", "00000"]], "exp") +
        sel("s13-reg", "Régimen fiscal del receptor", [["616", "616 Sin obligaciones fiscales"], ["626", "626 RESICO"]], e.reg) +
        sel("s13-uso", "Uso del CFDI", [["S01", "S01 Sin efectos fiscales"], ["G03", "G03 Gastos en general"]], e.uso) +
        sel("s13-per", "Periodicidad", [["mensual", "Mensual"], ["diaria", "Diaria"], ["semanal", "Semanal"]], "mensual") +
        '<div class="campo"><label for="s13-mes">Mes</label><input id="s13-mes" value="' + d.mes + '"></div><div class="campo"><label for="s13-anio">Año</label><input id="s13-anio" value="' + e.anio + '"></div>' +
        sel("s13-incl", "¿Incluir las ventas ya facturadas a clientes con RFC?", [["no", "No, se excluyen"], ["si", "Sí, se incluyen"]], e.incl) +
        sel("s13-iva", "IVA de las ventas a 16 %", [["desglosado", "Desglosado por separado"], ["cero", "Todo a tasa 0 %"]], "desglosado") +
        '</div><div class="botones s13-b"></div><div class="sim-lectura" aria-live="polite"></div>';
      var b = c.querySelector(".s13-b");
      U.boton(b, "Validar antes de timbrar", validar); U.boton(b, "Nuevo ejercicio", nuevo, true);
    }
    function validar() {
      var q = function (id) { return c.querySelector(id).value.trim(); }, err = [];
      if (q("#s13-rfc") !== "XAXX010101000") err.push("El RFC debe ser XAXX010101000 (XEXX010101000 es para extranjeros).");
      if (q("#s13-nom") !== "PUBLICO EN GENERAL") err.push("El nombre debe ser «PÚBLICO EN GENERAL».");
      if (q("#s13-cp") !== "exp") err.push("El código postal es el del lugar de expedición.");
      if (q("#s13-reg") !== "616") err.push("El régimen del receptor es 616 Sin obligaciones fiscales.");
      if (q("#s13-uso") !== "S01") err.push("El uso del CFDI es S01 Sin efectos fiscales.");
      if (q("#s13-mes") !== datos.mes) err.push("El mes debe ser " + datos.mes + ".");
      if (q("#s13-anio") !== datos.anio) err.push("El año de las ventas es " + datos.anio + ".");
      if (q("#s13-incl") !== "no") err.push("Excluye las ventas ya facturadas a clientes con RFC.");
      if (q("#s13-iva") !== "desglosado") err.push("El IVA de las ventas a 16 % debe ir desglosado.");
      var nota = q("#s13-per") !== "mensual" ? "<p class=\"sim-nota\">Elegiste periodicidad " + q("#s13-per") + ". Las fuentes no coinciden sobre la periodicidad permitida en RESICO: confírmalo con tu contador (dato no verificado).</p>" : "";
      var amparado = datos.v0 + datos.b16 + datos.iva - datos.fact;
      c.querySelector(".sim-lectura").innerHTML = (err.length ? "<b>Corrige antes de timbrar:</b><ul>" + err.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "<b>✓ La factura global está lista.</b>") + "<p>Total que ampara (sin lo ya facturado): " + $(amparado) + ".</p>" + nota;
    }
    nuevo();
  };
})();
