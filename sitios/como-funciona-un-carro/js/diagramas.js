// Diagramas SVG reutilizables (lecciones, quizzes de «señalar» y simulaciones).
// Cada función devuelve el SVG como texto. Con {hot:true} las piezas se pueden tocar (clase .hot, atributo data-p).
(function () {
  function svg(vb, cuerpo, titulo) { return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + titulo + '" style="color:var(--ink);font-family:system-ui,sans-serif">' + cuerpo + "</svg>"; }
  function txt(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 12) + '" text-anchor="' + (o.a || "middle") + '" fill="' + (o.c || "currentColor") + '"' + (o.b ? ' font-weight="700"' : "") + ">" + t + "</text>"; }
  function pieza(hot, id, forma) { return hot ? forma.replace(/^<(\w+)/, '<$1 class="hot" data-p="' + id + '"') : forma; }
  var D = {};

  D["carro-sistemas"] = function (o) {
    var h = o && o.hot, c = "";
    c += '<path d="M40 150 L70 95 Q85 70 120 68 L330 64 Q370 64 395 90 L440 110 Q470 115 478 135 L480 150 Z" fill="var(--panel2)" stroke="currentColor" stroke-width="2"/>';
    c += '<path d="M150 72 L175 32 Q182 24 195 24 L300 24 Q315 24 325 35 L355 70" fill="none" stroke="currentColor" stroke-width="2"/>';
    c += pieza(h, "motor", '<rect x="380" y="92" width="62" height="40" rx="6" fill="var(--metal)" opacity=".85"/>') + txt(411, 116, "motor", { s: 11, c: "#fff" });
    c += pieza(h, "radiador", '<rect x="450" y="104" width="12" height="34" fill="var(--agua)"/>');
    c += pieza(h, "bateria", '<rect x="372" y="74" width="26" height="16" fill="var(--acero)"/>');
    c += pieza(h, "transmision", '<rect x="312" y="112" width="64" height="26" rx="5" fill="var(--aceite)" opacity=".85"/>') + txt(344, 129, "caja", { s: 10, c: "#fff" });
    c += pieza(h, "flecha", '<rect x="150" y="140" width="165" height="7" fill="var(--metal)"/>');
    c += pieza(h, "escape", '<path d="M380 140 L140 152 L40 152" fill="none" stroke="var(--fuego)" stroke-width="6"/>');
    c += pieza(h, "tanque", '<rect x="130" y="118" width="60" height="22" rx="4" fill="var(--aceite)" opacity=".6"/>') + txt(160, 133, "tanque", { s: 10 });
    c += pieza(h, "rueda-del", '<circle cx="400" cy="160" r="30" fill="#2b2b2b"/>') + '<circle cx="400" cy="160" r="13" fill="var(--metal)"/>';
    c += pieza(h, "rueda-tra", '<circle cx="110" cy="160" r="30" fill="#2b2b2b"/>') + '<circle cx="110" cy="160" r="13" fill="var(--metal)"/>';
    c += pieza(h, "frenos", '<rect x="392" y="146" width="16" height="10" fill="var(--rojo)"/>');
    c += pieza(h, "suspension", '<path d="M418 100 l6 6 -12 6 12 6 -12 6 12 6 -6 6" fill="none" stroke="var(--verde)" stroke-width="4"/>');
    c += pieza(h, "direccion", '<circle cx="300" cy="72" r="11" fill="none" stroke="currentColor" stroke-width="3"/>');
    c += txt(250, 198, "Vista lateral: motor delantero y tracción trasera (como una pickup)", { s: 11 });
    return svg("0 0 500 205", c, "Sistemas principales del carro");
  };

  D["bajo-cofre"] = function (o) {
    var h = o && o.hot, c = '<rect x="10" y="10" width="480" height="300" rx="18" fill="var(--panel2)" stroke="currentColor" stroke-width="2"/>';
    c += pieza(h, "radiador", '<rect x="40" y="22" width="420" height="26" rx="4" fill="var(--agua)" opacity=".7"/>') + txt(250, 40, "radiador y ventilador", { s: 12, c: "#fff" });
    c += pieza(h, "motor", '<rect x="150" y="80" width="190" height="150" rx="12" fill="var(--metal)"/>') + txt(245, 162, "motor", { s: 14, c: "#fff", b: 1 });
    c += pieza(h, "tapon-aceite", '<circle cx="245" cy="105" r="13" fill="var(--aceite)"/>') + txt(245, 109, "aceite", { s: 9, c: "#000" });
    c += pieza(h, "bayoneta", '<rect x="290" y="95" width="10" height="70" rx="5" fill="#f2c200"/>');
    c += pieza(h, "banda", '<path d="M160 230 Q140 255 175 270 L315 270 Q345 255 330 230" fill="none" stroke="#333" stroke-width="5"/>');
    c += pieza(h, "bateria", '<rect x="360" y="70" width="100" height="70" rx="6" fill="var(--acero)"/>') + txt(410, 110, "batería", { s: 12, c: "#fff" });
    c += pieza(h, "fusibles", '<rect x="370" y="160" width="80" height="45" rx="5" fill="#444"/>') + txt(410, 187, "fusibles", { s: 11, c: "#fff" });
    c += pieza(h, "refrigerante", '<rect x="40" y="70" width="80" height="55" rx="10" fill="#ffffff" stroke="var(--agua)" stroke-width="3"/>') + txt(80, 102, "refrigerante", { s: 10, c: "#123" });
    c += pieza(h, "liq-frenos", '<rect x="370" y="230" width="60" height="45" rx="8" fill="#fff8d0" stroke="var(--amarillo)" stroke-width="3"/>') + txt(400, 257, "frenos", { s: 10, c: "#432" });
    c += pieza(h, "limpiadores", '<rect x="40" y="215" width="80" height="60" rx="10" fill="#e0f0ff" stroke="var(--acero)" stroke-width="3"/>') + txt(80, 248, "limpiadores", { s: 10, c: "#123" });
    c += pieza(h, "filtro-aire", '<rect x="40" y="140" width="90" height="60" rx="8" fill="#3d3d3d"/>') + txt(85, 174, "filtro aire", { s: 10, c: "#fff" });
    return svg("0 0 500 320", c, "Compartimento del motor visto desde arriba");
  };

  D["motor-corte"] = function (o) {
    var h = o && o.hot, c = "";
    c += '<rect x="120" y="70" width="160" height="200" fill="var(--panel2)" stroke="currentColor" stroke-width="3"/>';
    c += pieza(h, "cabeza", '<path d="M100 30 L300 30 L300 70 L100 70 Z" fill="var(--metal)" opacity=".7"/>');
    c += pieza(h, "arbol-levas", '<ellipse cx="200" cy="18" rx="30" ry="12" fill="var(--aceite)"/>');
    c += pieza(h, "valvula-adm", '<path d="M150 30 L150 72 M135 72 L165 72" stroke="var(--aire)" stroke-width="6"/>');
    c += pieza(h, "valvula-esc", '<path d="M250 30 L250 72 M235 72 L265 72" stroke="var(--fuego)" stroke-width="6"/>');
    c += pieza(h, "bujia", '<rect x="194" y="22" width="12" height="52" fill="#ddd" stroke="#555"/>');
    c += pieza(h, "camara", '<rect x="124" y="74" width="152" height="40" fill="var(--warn-bg)" opacity=".7"/>');
    c += pieza(h, "piston", '<rect x="126" y="116" width="148" height="50" rx="4" fill="var(--metal)"/>');
    c += '<line x1="130" y1="126" x2="270" y2="126" stroke="#333" stroke-width="2"/><line x1="130" y1="134" x2="270" y2="134" stroke="#333" stroke-width="2"/>';
    c += pieza(h, "biela", '<path d="M200 150 L215 280" stroke="#555" stroke-width="14" stroke-linecap="round"/>');
    c += pieza(h, "ciguenal", '<circle cx="200" cy="295" r="38" fill="none" stroke="#444" stroke-width="10"/>');
    c += txt(330, 22, "árbol de levas", { a: "start" }) + txt(330, 50, "cabeza (culata)", { a: "start" }) + txt(10, 52, "admisión →", { a: "start", c: "var(--aire)" }) + txt(330, 70, "escape →", { a: "start", c: "var(--fuego)" });
    c += txt(330, 98, "cámara de combustión", { a: "start" }) + txt(330, 140, "pistón con anillos", { a: "start" }) + txt(330, 215, "biela", { a: "start" }) + txt(330, 298, "cigüeñal", { a: "start" }) + txt(10, 22, "bujía (centro)", { a: "start" });
    return svg("0 0 470 345", c, "Corte de un cilindro del motor");
  };

  D["cuatro-tiempos"] = function () {
    var nombres = ["1. Admisión", "2. Compresión", "3. Explosión", "4. Escape"], posY = [150, 90, 150, 90], c = "";
    for (var i = 0; i < 4; i++) {
      var x = 20 + i * 120, y = posY[i];
      c += '<rect x="' + x + '" y="40" width="90" height="170" fill="var(--panel2)" stroke="currentColor" stroke-width="2"/>';
      c += '<rect x="' + (x + 3) + '" y="' + y + '" width="84" height="30" fill="var(--metal)"/>';
      var adm = i === 0, esc = i === 3;
      c += '<line x1="' + (x + 22) + '" y1="20" x2="' + (x + 22) + '" y2="' + (adm ? 50 : 40) + '" stroke="var(--aire)" stroke-width="5"/>';
      c += '<line x1="' + (x + 68) + '" y1="20" x2="' + (x + 68) + '" y2="' + (esc ? 50 : 40) + '" stroke="var(--fuego)" stroke-width="5"/>';
      if (i === 2) c += '<circle cx="' + (x + 45) + '" cy="60" r="16" fill="var(--fuego)" opacity=".8"/>';
      if (i === 0) c += txt(x + 45, 75, "aire + comb.", { s: 10, c: "var(--aire)" });
      if (i === 3) c += txt(x + 45, 75, "gases", { s: 10, c: "var(--fuego)" });
      c += txt(x + 45, 232, nombres[i], { s: 12, b: 1 }) + txt(x + 45, 250, i % 2 === 0 ? "pistón baja ↓" : "pistón sube ↑", { s: 11 });
    }
    return svg("0 0 500 260", c, "Los cuatro tiempos del motor");
  };

  D["flujo-energia"] = function () {
    var cajas = [["Tanque", "energía química", "var(--aceite)"], ["Motor", "calor → giro", "var(--metal)"], ["Transmisión", "par y velocidad", "var(--acero)"], ["Ruedas", "movimiento", "#333"]], c = "";
    cajas.forEach(function (k, i) { var x = 10 + i * 125; c += '<rect x="' + x + '" y="30" width="105" height="60" rx="10" fill="' + k[2] + '"/>' + txt(x + 52, 56, k[0], { c: "#fff", b: 1 }) + txt(x + 52, 75, k[1], { s: 10, c: "#fff" }); if (i < 3) c += '<path d="M' + (x + 108) + ' 60 l14 0 m-6 -6 l6 6 -6 6" stroke="currentColor" stroke-width="2" fill="none"/>'; });
    c += txt(250, 120, "De cada 100 unidades de energía del combustible, solo unas 25–35 llegan a mover el carro; el resto se va en calor.", { s: 10 });
    return svg("0 0 510 130", c, "Del tanque a las ruedas");
  };

  D["turbo"] = function () {
    var c = '<rect x="10" y="60" width="100" height="60" rx="10" fill="var(--metal)"/>' + txt(60, 95, "motor", { c: "#fff", b: 1 });
    c += '<circle cx="210" cy="90" r="32" fill="var(--fuego)" opacity=".75"/>' + txt(210, 94, "turbina", { s: 11 });
    c += '<circle cx="300" cy="90" r="32" fill="var(--aire)" opacity=".75"/>' + txt(300, 94, "compresor", { s: 11 });
    c += '<line x1="242" y1="90" x2="268" y2="90" stroke="currentColor" stroke-width="5"/>' + txt(255, 135, "eje común", { s: 10 });
    c += '<path d="M110 110 L178 110" stroke="var(--fuego)" stroke-width="7" fill="none"/>' + txt(144, 128, "gases calientes", { s: 10, c: "var(--fuego)" });
    c += '<path d="M210 122 L210 165 L480 165" stroke="var(--fuego)" stroke-width="5" fill="none"/>' + txt(470, 158, "al escape y catalizador", { s: 10, a: "end" });
    c += '<path d="M480 25 L300 25 L300 58" stroke="var(--aire)" stroke-width="5" fill="none"/>' + txt(470, 18, "aire del filtro", { s: 10, a: "end" });
    c += '<path d="M332 90 L400 90" stroke="var(--aire)" stroke-width="6" fill="none"/><rect x="400" y="65" width="60" height="50" fill="var(--acero)" opacity=".6"/>' + txt(430, 130, "intercooler", { s: 10 });
    c += '<path d="M430 65 L430 45 L60 45 L60 60" stroke="var(--aire)" stroke-width="6" fill="none"/>' + txt(245, 40, "aire comprimido y frío al motor", { s: 10, c: "var(--aire)" });
    c += '<path d="M188 115 Q170 150 200 160" stroke="var(--amarillo)" stroke-width="3" fill="none" stroke-dasharray="4 3"/>' + txt(150, 150, "válvula de alivio", { s: 9, c: "var(--amarillo)" });
    return svg("0 0 490 175", c, "Esquema de un turbocompresor con intercooler");
  };

  D["embrague"] = function (o) {
    var h = o && o.hot, c = "";
    c += pieza(h, "volante", '<rect x="40" y="20" width="30" height="160" rx="6" fill="var(--metal)"/>') + txt(55, 198, "volante motor", { s: 10 });
    c += pieza(h, "disco", '<rect x="78" y="35" width="14" height="130" rx="4" fill="var(--aceite)"/>') + txt(85, 18, "disco", { s: 10 });
    c += pieza(h, "plato", '<path d="M98 30 L150 30 L150 170 L98 170 Z" fill="var(--acero)" opacity=".75"/>') + txt(124, 198, "plato de presión", { s: 10 });
    c += pieza(h, "collarin", '<rect x="165" y="85" width="22" height="30" rx="4" fill="var(--rojo)"/>') + txt(176, 70, "collarín", { s: 10 });
    c += '<line x1="20" y1="100" x2="40" y2="100" stroke="currentColor" stroke-width="8"/>' + txt(18, 92, "cigüeñal", { s: 9, a: "start" });
    c += pieza(h, "flecha-entrada", '<line x1="92" y1="100" x2="300" y2="100" stroke="currentColor" stroke-width="7"/>') + txt(260, 92, "a la caja →", { s: 10 });
    c += '<path d="M200 140 L240 170 L240 190" stroke="currentColor" stroke-width="4" fill="none"/>' + txt(250, 186, "horquilla (pedal)", { s: 9, a: "start" });
    return svg("0 0 320 205", c, "Partes del embrague");
  };
  D["freno-disco"] = function (o) {
    var h = o && o.hot, c = "";
    c += pieza(h, "disco", '<circle cx="130" cy="110" r="90" fill="var(--metal)" opacity=".85"/>') + '<circle cx="130" cy="110" r="30" fill="var(--panel2)"/>';
    for (var i = 0; i < 5; i++) { var a = i * 2 * Math.PI / 5; c += '<circle cx="' + (130 + 18 * Math.cos(a)) + '" cy="' + (110 + 18 * Math.sin(a)) + '" r="4" fill="currentColor"/>'; }
    c += pieza(h, "caliper", '<path d="M190 40 Q245 110 190 180 L215 185 Q275 110 215 35 Z" fill="var(--rojo)"/>');
    c += pieza(h, "pastillas", '<path d="M196 55 Q232 110 196 165" stroke="var(--aceite)" stroke-width="8" fill="none"/>');
    c += pieza(h, "linea", '<path d="M250 60 Q300 40 310 10" stroke="var(--amarillo)" stroke-width="4" fill="none"/>');
    c += txt(130, 215, "disco (rotor)", { s: 11 }) + txt(290, 120, "caliper", { s: 11, a: "start" }) + txt(150, 30, "pastillas (balatas)", { s: 10 }) + txt(318, 24, "línea de freno", { s: 10, a: "start" });
    return svg("0 0 420 225", c, "Freno de disco");
  };
  D["llanta-costado"] = function () {
    var c = '<path d="M10 120 Q210 20 410 120" fill="none" stroke="#333" stroke-width="60"/>';
    c += '<text x="210" y="78" text-anchor="middle" font-size="22" font-weight="700" fill="#eee" font-family="monospace">205/55 R16 91V</text>';
    var etq = [[110, "ancho 205 mm"], [158, "perfil 55 %"], [205, "R = radial"], [232, "rin 16 pulg."], [272, "carga 91"], [298, "velocidad V"]];
    etq.forEach(function (e, i) { c += '<line x1="' + e[0] + '" y1="88" x2="' + (40 + i * 68) + '" y2="150" stroke="currentColor"/>' + txt(40 + i * 68, 165, e[1], { s: 10 }); });
    c += '<text x="345" y="112" font-size="11" fill="#eee" font-family="monospace" transform="rotate(25 345 112)">DOT 2423</text>' + txt(360, 190, "fabricada: semana 24 de 2023", { s: 10 });
    return svg("0 0 420 200", c, "Cómo leer el costado de una llanta");
  };

  window.Diagramas = D;
  window.Diagramas._svg = svg; window.Diagramas._txt = txt; window.Diagramas._pieza = pieza;
})();
