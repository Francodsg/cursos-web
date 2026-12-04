// Diagramas SVG originales del curso (se insertan con «!!dia nombre» en el texto de las lecciones).
// Usan las variables de color del tema para verse bien en modo claro y oscuro.
(function () {
  "use strict";
  var A = "fill:var(--accent)", S = "fill:var(--senal)", P = "fill:var(--panel2)", L = "stroke:var(--line);stroke-width:2;fill:none", I = "fill:var(--ink)", M = "fill:var(--muted)";
  function svg(vb, etq, cuerpo) { return '<svg viewBox="' + vb + '" role="img" aria-label="' + etq + '" style="width:100%;height:auto;max-width:640px">' + cuerpo + "</svg>"; }
  function t(x, y, s, extra) { return '<text x="' + x + '" y="' + y + '" style="' + I + ';font:600 13px system-ui,sans-serif" ' + (extra || "") + ">" + s + "</text>"; }
  function tm(x, y, s, extra) { return '<text x="' + x + '" y="' + y + '" style="' + M + ';font:12px system-ui,sans-serif" ' + (extra || "") + ">" + s + "</text>"; }
  function caja(x, y, w, h, est) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" style="' + (est || P) + ';stroke:var(--line)"/>'; }
  function flecha(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--muted);stroke-width:2" marker-end="url(#pf)"/>'; }
  var DEFS = '<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs>';

  var DIAG = {};
  DIAG.portada = function () {
    return svg("0 0 320 220", "Ilustración de una tienda de abarrotes con su toldo, anaqueles, caja y un ticket",
      '<rect x="20" y="70" width="280" height="140" rx="8" style="' + P + ';stroke:var(--line)"/>' +
      '<path d="M10 70 h300 l-18 -40 h-264 z" style="' + A + '"/>' +
      [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + (10 + i * 50) + ' 70 q25 22 50 0" style="fill:var(--panel)"/>'; }).join("") +
      '<rect x="40" y="95" width="90" height="10" style="' + M + '"/><rect x="40" y="125" width="90" height="10" style="' + M + '"/><rect x="40" y="155" width="90" height="10" style="' + M + '"/>' +
      [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (44 + i * 17) + '" y="80" width="12" height="15" rx="2" style="' + (i % 2 ? S : A) + '"/><rect x="' + (44 + i * 17) + '" y="140" width="12" height="15" rx="2" style="' + (i % 2 ? A : S) + '"/>'; }).join("") +
      '<rect x="180" y="140" width="100" height="50" rx="6" style="fill:var(--panel);stroke:var(--line)"/><rect x="200" y="120" width="40" height="22" rx="3" style="' + I + '"/>' +
      '<rect x="250" y="88" width="34" height="46" rx="3" style="fill:var(--panel);stroke:var(--line)"/><line x1="256" y1="98" x2="278" y2="98" style="stroke:var(--muted)"/><line x1="256" y1="106" x2="278" y2="106" style="stroke:var(--muted)"/><line x1="256" y1="114" x2="272" y2="114" style="stroke:var(--muted)"/>' +
      '<text x="160" y="56" text-anchor="middle" style="fill:#fff;font:700 15px system-ui,sans-serif">ABARROTES</text>');
  };
  DIAG.lupe = function () {
    return svg("0 0 640 200", "Las cuatro áreas que administra Abarrotes Doña Lupe: dinero, mercancía, clientes y personas", DEFS +
      caja(250, 70, 140, 60, A) + '<text x="320" y="105" text-anchor="middle" style="fill:#fff;font:700 14px system-ui,sans-serif">Doña Lupe</text>' +
      [["Dinero", 40, 20, "caja, cuentas, SAT"], ["Mercancía", 470, 20, "compras, inventario, merma"], ["Clientes", 40, 140, "precios, acomodo, servicio"], ["Personas", 470, 140, "equipo, seguridad, higiene"]].map(function (a) {
        return caja(a[1], a[2], 130, 44) + t(a[1] + 65, a[2] + 20, a[0], 'text-anchor="middle"') + tm(a[1] + 65, a[2] + 36, a[3], 'text-anchor="middle"');
      }).join("") + flecha(250, 90, 172, 50) + flecha(390, 90, 468, 50) + flecha(250, 115, 172, 155) + flecha(390, 115, 468, 155));
  };
  DIAG.ciclo = function () {
    return svg("0 0 640 230", "Ciclo de efectivo: pagas al proveedor, la mercancía está en el anaquel, vendes, cobras y vuelve el efectivo", DEFS +
      caja(250, 10, 140, 44, S) + t(320, 37, "Efectivo", 'text-anchor="middle"') +
      caja(470, 90, 150, 44) + t(545, 117, "Compra al proveedor", 'text-anchor="middle"') +
      caja(250, 176, 140, 44) + t(320, 203, "Inventario", 'text-anchor="middle"') +
      caja(20, 90, 150, 44) + t(95, 117, "Venta y cobro", 'text-anchor="middle"') +
      flecha(390, 32, 520, 88) + flecha(520, 136, 390, 196) + flecha(250, 196, 120, 136) + flecha(120, 88, 250, 32) +
      tm(470, 60, "días de pago (a favor)") + tm(440, 178, "días de inventario") + tm(110, 178, "días de cobro (fiado)") + tm(130, 60, "vuelve a la caja"));
  };
  DIAG.peps = function () {
    var h = "";
    [["15 may", A], ["18 may", A], ["22 may", S], ["22 may", S], ["27 may", M]].forEach(function (x, i) { h += caja(40 + i * 110, 60, 96, 70, "fill:var(--panel)") + '<rect x="' + (62 + i * 110) + '" y="72" width="52" height="34" rx="4" style="' + x[1] + '"/>' + tm(88 + i * 110, 122, "caduca " + x[0], 'text-anchor="middle"'); });
    return svg("0 0 640 170", "PEPS: lo que caduca primero se coloca al frente del anaquel y lo nuevo atrás", DEFS + t(40, 40, "FRENTE (se vende primero)") + t(600, 40, "ATRÁS (lo nuevo)", 'text-anchor="end"') + h + flecha(600, 150, 60, 150) + tm(320, 166, "el cliente toma del frente", 'text-anchor="middle"'));
  };
  DIAG.abc = function () {
    var pts = [[0, 0], [10, 55], [15, 70], [20, 80], [35, 90], [50, 95], [70, 98], [100, 100]], d = "";
    pts.forEach(function (p, i) { d += (i ? " L" : "M") + (60 + p[0] * 5.2) + " " + (190 - p[1] * 1.6); });
    return svg("0 0 640 230", "Curva ABC: alrededor del 20 % de los productos hace el 80 % de la venta",
      '<line x1="60" y1="190" x2="580" y2="190" style="stroke:var(--line);stroke-width:2"/><line x1="60" y1="30" x2="60" y2="190" style="stroke:var(--line);stroke-width:2"/>' +
      '<rect x="60" y="30" width="104" height="160" style="' + A + ';opacity:.18"/><rect x="164" y="30" width="156" height="160" style="' + S + ';opacity:.15"/>' +
      '<path d="' + d + '" style="stroke:var(--accent);stroke-width:3;fill:none"/>' +
      t(112, 50, "A", 'text-anchor="middle"') + t(242, 50, "B", 'text-anchor="middle"') + t(450, 50, "C", 'text-anchor="middle"') +
      tm(320, 214, "% de productos (de más a menos venta) →", 'text-anchor="middle"') + tm(70, 24, "% acumulado de la venta") + tm(170, 70, "≈ 80 %") + tm(330, 50, "≈ 95 %"));
  };
  DIAG.reorden = function () {
    var d = "M60 50", x = 60, y = 50;
    for (var k = 0; k < 3; k++) { d += " L" + (x + 140) + " " + (y + 110); d += " L" + (x + 140) + " " + y; x += 140; }
    return svg("0 0 640 220", "Gráfica de diente de sierra: el inventario baja con las ventas; al llegar al punto de reorden se pide y llega el pedido antes de agotarse",
      '<line x1="60" y1="190" x2="600" y2="190" style="stroke:var(--line);stroke-width:2"/><line x1="60" y1="30" x2="60" y2="190" style="stroke:var(--line);stroke-width:2"/>' +
      '<path d="' + d + '" style="stroke:var(--accent);stroke-width:3;fill:none"/>' +
      '<line x1="60" y1="120" x2="600" y2="120" style="stroke:var(--senal);stroke-width:2;stroke-dasharray:6 5"/>' +
      '<line x1="60" y1="160" x2="600" y2="160" style="stroke:var(--no);stroke-width:2;stroke-dasharray:3 4"/>' +
      tm(470, 114, "punto de reorden: pide aquí") + tm(450, 154, "existencia de seguridad") + tm(130, 28, "llega el pedido ↑") + tm(320, 212, "días →", 'text-anchor="middle"'));
  };
  DIAG.recorrido = function () {
    return svg("0 0 640 260", "Plano de una tienda: entrada y caja al frente, impulso en la caja, productos de margen en el camino y básicos al fondo para que el cliente recorra la tienda", DEFS +
      '<rect x="20" y="20" width="600" height="220" rx="8" style="fill:var(--panel);stroke:var(--line);stroke-width:2"/>' +
      caja(40, 30, 560, 40, S) + t(320, 55, "FONDO: refrigeradores de lácteos y bebidas (básicos de destino)", 'text-anchor="middle"') +
      caja(60, 95, 150, 30) + t(135, 115, "Botanas", 'text-anchor="middle"') + caja(245, 95, 150, 30) + t(320, 115, "Limpieza", 'text-anchor="middle"') + caja(430, 95, 150, 30) + t(505, 115, "Despensa", 'text-anchor="middle"') +
      caja(60, 145, 150, 30) + t(135, 165, "Galletas y pan", 'text-anchor="middle"') + caja(430, 145, 150, 30) + t(505, 165, "Higiene", 'text-anchor="middle"') +
      caja(250, 190, 140, 40, A) + '<text x="320" y="215" text-anchor="middle" style="fill:#fff;font:700 13px system-ui,sans-serif">CAJA + impulso</text>' +
      '<rect x="560" y="236" width="50" height="8" style="' + A + '"/>' + tm(585, 256, "entrada", 'text-anchor="middle"') +
      '<path d="M585 232 C 600 180, 600 90, 520 78 S 120 80, 90 90 S 60 180, 240 205" style="stroke:var(--accent);stroke-width:2.5;fill:none;stroke-dasharray:7 5" marker-end="url(#pf)"/>');
  };
  window.DIAG = DIAG;
})();
