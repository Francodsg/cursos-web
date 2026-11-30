// Gráficas en SVG (velas, líneas) e indicadores técnicos como funciones puras.
(function () {
  var IND = {};
  IND.sma = function (v, p) { var r = []; for (var i = 0; i < v.length; i++) { if (i < p - 1) { r.push(null); continue; } var s = 0; for (var j = i - p + 1; j <= i; j++) s += v[j]; r.push(s / p); } return r; };
  IND.ema = function (v, p) { var k = 2 / (p + 1), r = [], prev = null; for (var i = 0; i < v.length; i++) { if (i < p - 1) { r.push(null); continue; } if (prev === null) { var s = 0; for (var j = 0; j < p; j++) s += v[j]; prev = s / p; } else prev = v[i] * k + prev * (1 - k); r.push(prev); } return r; };
  IND.rsi = function (v, p) { p = p || 14; var r = [null], g = 0, l = 0; for (var i = 1; i < v.length; i++) { var d = v[i] - v[i - 1], up = Math.max(d, 0), dn = Math.max(-d, 0);
      if (i <= p) { g += up; l += dn; if (i < p) { r.push(null); continue; } g /= p; l /= p; } else { g = (g * (p - 1) + up) / p; l = (l * (p - 1) + dn) / p; }
      r.push(l === 0 ? 100 : 100 - 100 / (1 + g / l)); } return r; };
  IND.macd = function (v, a, b, s) { a = a || 12; b = b || 26; s = s || 9; var ea = IND.ema(v, a), eb = IND.ema(v, b);
    var m = v.map(function (_, i) { return ea[i] != null && eb[i] != null ? ea[i] - eb[i] : null; });
    var ini = m.findIndex(function (x) { return x != null; }), sig = m.map(function () { return null; });
    if (ini >= 0) { var sub = IND.ema(m.slice(ini), s); sub.forEach(function (x, i) { sig[ini + i] = x; }); }
    return { macd: m, senal: sig, hist: m.map(function (x, i) { return x != null && sig[i] != null ? x - sig[i] : null; }) }; };
  IND.bollinger = function (v, p, k) { p = p || 20; k = k || 2; var m = IND.sma(v, p);
    return { media: m, sup: m.map(function (x, i) { if (x == null) return null; var s = 0; for (var j = i - p + 1; j <= i; j++) s += (v[j] - x) * (v[j] - x); var d = Math.sqrt(s / p); return x + k * d; }),
      inf: m.map(function (x, i) { if (x == null) return null; var s = 0; for (var j = i - p + 1; j <= i; j++) s += (v[j] - x) * (v[j] - x); var d = Math.sqrt(s / p); return x - k * d; }) }; };
  IND.obv = function (c, vol) { var r = [0]; for (var i = 1; i < c.length; i++) r.push(r[i - 1] + (c[i] > c[i - 1] ? vol[i] : c[i] < c[i - 1] ? -vol[i] : 0)); return r; };

  function f2(x) { return Math.round(x * 10) / 10; }
  // Dibuja velas. datos: [{a,m,b,c,v}] (apertura, máximo, mínimo, cierre, volumen). op: {ancho, alto, lineas:[{v:[...], cls}], vol:true, etiquetas}
  function velas(datos, op) {
    op = op || {}; var W = op.ancho || 640, H = op.alto || 300, pl = 44, pr = 10, pt = 10, pb = op.vol ? 70 : 24;
    var min = Infinity, max = -Infinity;
    datos.forEach(function (d) { min = Math.min(min, d.b); max = Math.max(max, d.m); });
    (op.lineas || []).forEach(function (l) { l.v.forEach(function (x) { if (x != null) { min = Math.min(min, x); max = Math.max(max, x); } }); });
    var pad = (max - min) * 0.05 || 1; min -= pad; max += pad;
    var n = datos.length, cw = (W - pl - pr) / n, y = function (p) { return pt + (max - p) / (max - min) * (H - pt - pb); };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (op.titulo || "Gráfica de velas") + '">';
    for (var g = 0; g <= 4; g++) { var pv = min + (max - min) * g / 4, yy = f2(y(pv)); s += '<line class="sv-eje" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy + '" y2="' + yy + '"/><text class="sv-txt" x="2" y="' + (yy + 4) + '">' + pv.toFixed(pv < 10 ? 2 : 1) + "</text>"; }
    datos.forEach(function (d, i) {
      var x = pl + cw * i + cw / 2, sube = d.c >= d.a, top = y(Math.max(d.a, d.c)), bot = y(Math.min(d.a, d.c)), bw = Math.max(1.5, cw * 0.62);
      s += '<g class="' + (sube ? "sv-sube" : "sv-baja") + '"><line x1="' + f2(x) + '" x2="' + f2(x) + '" y1="' + f2(y(d.m)) + '" y2="' + f2(y(d.b)) + '" stroke-width="1.2"/><rect x="' + f2(x - bw / 2) + '" y="' + f2(top) + '" width="' + f2(bw) + '" height="' + f2(Math.max(1, bot - top)) + '" stroke-width="1.4"><title>Apertura ' + d.a.toFixed(2) + ", máximo " + d.m.toFixed(2) + ", mínimo " + d.b.toFixed(2) + ", cierre " + d.c.toFixed(2) + "</title></rect></g>";
    });
    (op.lineas || []).forEach(function (l) {
      var pts = []; l.v.forEach(function (val, i) { if (val != null) pts.push(f2(pl + cw * i + cw / 2) + "," + f2(y(val))); });
      if (pts.length) s += '<polyline class="' + (l.cls || "sv-linea") + '" points="' + pts.join(" ") + '"/>';
    });
    if (op.vol) {
      var vmax = Math.max.apply(null, datos.map(function (d) { return d.v || 0; })) || 1, base = H - 6, alto = 52;
      datos.forEach(function (d, i) { var h = (d.v || 0) / vmax * alto, x = pl + cw * i + cw * 0.2; s += '<rect class="' + (d.c >= d.a ? "sv-sube" : "sv-baja") + '" x="' + f2(x) + '" y="' + f2(base - h) + '" width="' + f2(cw * 0.6) + '" height="' + f2(h) + '" opacity=".55"/>'; });
      s += '<text class="sv-txt" x="2" y="' + (H - 20) + '">Volumen</text>';
    }
    s += '<g class="capa-dibujo"></g></svg>';
    return { svg: s, y: y, x: function (i) { return pl + cw * i + cw / 2; }, inv: function (py) { return max - (py - pt) / (H - pt - pb) * (max - min); }, idx: function (px) { return Math.round((px - pl - cw / 2) / cw); }, W: W, H: H };
  }
  // Gráfica de líneas sencilla. series: [{v:[...], cls, nombre}]
  function lineas(series, op) {
    op = op || {}; var W = op.ancho || 640, H = op.alto || 260, pl = 54, pr = 10, pt = 10, pb = 24;
    var min = op.min != null ? op.min : Infinity, max = op.max != null ? op.max : -Infinity, n = 0;
    series.forEach(function (s) { n = Math.max(n, s.v.length); s.v.forEach(function (x) { if (x != null) { if (op.min == null) min = Math.min(min, x); if (op.max == null) max = Math.max(max, x); } }); });
    if (min === max) { min -= 1; max += 1; }
    var x = function (i) { return pl + (W - pl - pr) * (n <= 1 ? 0 : i / (n - 1)); }, y = function (v) { return pt + (max - v) / (max - min) * (H - pt - pb); };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (op.titulo || "Gráfica") + '">';
    for (var g = 0; g <= 4; g++) { var pv = min + (max - min) * g / 4, yy = f2(y(pv)); s += '<line class="sv-eje" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy + '" y2="' + yy + '"/><text class="sv-txt" x="2" y="' + (yy + 4) + '">' + (op.fmt ? op.fmt(pv) : pv.toFixed(1)) + "</text>"; }
    (op.refs || []).forEach(function (r) { var yy = f2(y(r)); s += '<line class="sv-l3" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy + '" y2="' + yy + '"/>'; });
    series.forEach(function (se) { var pts = []; se.v.forEach(function (v, i) { if (v != null) pts.push(f2(x(i)) + "," + f2(y(v))); }); s += '<polyline class="' + (se.cls || "sv-linea") + '" points="' + pts.join(" ") + '"><title>' + (se.nombre || "") + "</title></polyline>"; });
    if (op.etqX) s += '<text class="sv-txt" x="' + pl + '" y="' + (H - 6) + '">' + op.etqX[0] + '</text><text class="sv-txt" x="' + (W - pr - 60) + '" y="' + (H - 6) + '">' + op.etqX[1] + "</text>";
    return s + "</svg>";
  }

  // Figuras fijas para preguntas y diagramas de lecciones
  function V(a, m, b, c) { return { a: a, m: m, b: b, c: c, v: 1 }; }
  var FIG = {
    martillo: [V(20, 20.5, 18, 18.5), V(18.5, 19, 16.5, 17), V(16, 16.3, 13, 16.1), V(16.2, 18, 16, 17.8)],
    doji: [V(10, 11, 9.8, 10.8), V(10.8, 11.6, 10.6, 11.4), V(11.4, 12.2, 10.7, 11.42), V(11.4, 11.6, 10.6, 10.8)],
    "envolvente-alcista": [V(30, 30.4, 28, 28.2), V(28.2, 28.5, 26.5, 26.8), V(26.6, 27, 25.8, 26), V(25.7, 28.4, 25.5, 28.2)],
    "envolvente-bajista": [V(20, 21.5, 19.8, 21.3), V(21.3, 22.8, 21.1, 22.6), V(22.6, 23.4, 22.4, 23.2), V(23.5, 23.7, 21.6, 21.8)],
    "estrella-fugaz": [V(40, 41.5, 39.8, 41.3), V(41.3, 42.6, 41.1, 42.4), V(42.5, 45.5, 42.3, 42.7), V(42.6, 42.8, 41, 41.2)],
    "vela-alcista": [V(10, 12.6, 9.5, 12)],
    "vela-bajista": [V(12, 12.5, 9.4, 10)]
  };
  function serieForma(tipo) {
    var c = [];
    if (tipo === "tendencia-alcista") c = [10, 11, 10.5, 12, 11.4, 13, 12.3, 14, 13.4, 15, 14.6, 16];
    else if (tipo === "tendencia-bajista") c = [16, 15, 15.5, 14, 14.6, 13, 13.7, 12, 12.6, 11, 11.5, 10];
    else if (tipo === "lateral") c = [12, 13, 12.2, 12.9, 12.1, 13.1, 12.3, 12.8, 12.1, 13, 12.2, 12.7];
    else if (tipo === "hch") c = [10, 12, 11, 13.5, 11.2, 15, 11.3, 13.4, 11.1, 12.2, 10.2, 9.5];
    else if (tipo === "doble-techo") c = [10, 12, 14, 15, 13, 12, 13.5, 15, 13, 11.5, 10.5, 9.8];
    else if (tipo === "doble-suelo") c = [15, 13, 11, 10, 12, 13, 11.5, 10, 12, 13.5, 14.5, 15.2];
    else if (tipo === "soporte") c = [14, 12.5, 10.2, 12, 13.2, 11, 10.1, 11.8, 12.8, 10.3, 11.5, 12.6];
    else if (tipo === "resistencia") c = [10, 12, 13.9, 12.2, 11.5, 13.8, 12.4, 11.8, 13.95, 12.6, 12, 13.5];
    return c;
  }
  function figura(nombre) {
    if (FIG[nombre]) return velas(FIG[nombre], { ancho: 320, alto: 200, titulo: "Figura de velas" }).svg;
    var c = serieForma(nombre);
    if (c.length) {
      var refs = nombre === "soporte" ? [10.1] : nombre === "resistencia" ? [13.95] : [];
      return lineas([{ v: c }], { ancho: 320, alto: 180, refs: refs, titulo: "Figura de precios" });
    }
    return "";
  }
  window.Graficas = { IND: IND, velas: velas, lineas: lineas, figura: figura, FIG: FIG };
})();
