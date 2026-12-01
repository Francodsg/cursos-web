// Diagramas SVG de las lecciones. Se insertan con la línea «!!dia nombre» dentro del texto.
// Usan currentColor y variables CSS para verse bien en modo claro y oscuro.
(function () {
  "use strict";
  function svg(vb, etq, cuerpo) { return '<svg viewBox="' + vb + '" role="img" aria-label="' + etq + '" font-family="system-ui, sans-serif" font-size="13">' + cuerpo + "</svg>"; }
  function caja(x, y, w, h, txt, sub, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="var(--panel)" stroke="' + (color || "var(--accent)") + '" stroke-width="2"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + (sub ? -3 : 5)) + '" text-anchor="middle" fill="currentColor" font-weight="600">' + txt + "</text>" + (sub ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 14) + '" text-anchor="middle" fill="var(--muted)" font-size="11">' + sub + "</text>" : ""); }
  function flecha(x1, y1, x2, y2, color) { var c = color || "var(--senal)"; var a = Math.atan2(y2 - y1, x2 - x1), s = 8; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="2.5"/><path d="M' + x2 + " " + y2 + " L" + (x2 - s * Math.cos(a - 0.45)) + " " + (y2 - s * Math.sin(a - 0.45)) + " L" + (x2 - s * Math.cos(a + 0.45)) + " " + (y2 - s * Math.sin(a + 0.45)) + ' Z" fill="' + c + '"/>'; }
  function nodo(x, y, r, txt) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="var(--panel)" stroke="var(--nodo)" stroke-width="2"/>' + (txt ? '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" fill="currentColor" font-size="11">' + txt + "</text>" : ""); }
  function linea(x1, y1, x2, y2, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="var(--enlace)" stroke-width="2.5" ' + (extra || "") + "/>"; }
  function texto(x, y, t, extra) { return '<text x="' + x + '" y="' + y + '" fill="currentColor" ' + (extra || "") + ">" + t + "</text>"; }
  var D = { _: { svg: svg, caja: caja, flecha: flecha, nodo: nodo, linea: linea, texto: texto } };

  D.portada = function () {
    var p = [[60, 60], [170, 40], [270, 80], [90, 160], [200, 140], [300, 180], [140, 240], [250, 250], [40, 230]], e = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 7], [6, 7], [3, 8], [8, 6], [0, 4]];
    return svg("0 0 340 290", "Red de nodos conectados", e.map(function (x) { return linea(p[x[0]][0], p[x[0]][1], p[x[1]][0], p[x[1]][1]); }).join("") + p.map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (i === 4 ? 16 : 11) + '" fill="' + (i === 4 ? "var(--senal)" : "var(--panel)") + '" stroke="var(--nodo)" stroke-width="2.5"/>'; }).join("") + '<circle r="6" fill="var(--paq)"><animateMotion dur="5s" repeatCount="indefinite" path="M60 60 L170 40 L200 140 L250 250 L140 240 L90 160 L60 60"/></circle>');
  };
  D.viaje = function () {
    var et = [["Tu celular", "señal wifi"], ["Router", "tu casa"], ["Proveedor", "ISP"], ["Fibra", "y cables"], ["Cable", "submarino"], ["Centro", "de datos"]];
    var c = et.map(function (x, i) { var X = 8 + i * 112; return caja(X, 30, 96, 56, x[0], x[1], i === 5 ? "var(--senal)" : null) + (i < 5 ? flecha(X + 98, 58, X + 110, 58) : ""); }).join("");
    return svg("0 0 680 130", "El viaje de una petición desde el celular hasta un centro de datos y de regreso", c + flecha(626, 100, 50, 100, "var(--paq)") + texto(338, 120, "la respuesta regresa por el mismo tipo de camino (en milisegundos)", 'text-anchor="middle" font-size="12" fill="var(--muted)"'));
  };
  // Cliente y servidor
  D.clienteServidor = function () {
    return svg("0 0 520 150", "Un cliente pide y un servidor responde", caja(20, 45, 130, 60, "Cliente", "tu navegador o app") + caja(370, 45, 130, 60, "Servidor", "computadora que responde", "var(--senal)") + flecha(155, 62, 365, 62) + texto(260, 52, "petición: «dame la página»", 'text-anchor="middle" font-size="12"') + flecha(365, 92, 155, 92, "var(--paq)") + texto(260, 118, "respuesta: la página", 'text-anchor="middle" font-size="12"'));
  };
  // Tipos de red por tamaño
  D.tiposRed = function () {
    return svg("0 0 520 220", "Redes de distinto tamaño: PAN, LAN, MAN y WAN", '<circle cx="260" cy="120" r="100" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="260" cy="130" r="68" fill="none" stroke="var(--senal)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="260" cy="140" r="38" fill="none" stroke="var(--paq)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="260" cy="148" r="14" fill="var(--panel2)" stroke="currentColor"/>' +
      texto(260, 152, "PAN", 'text-anchor="middle" font-size="10"') + texto(260, 112, "LAN: casa, escuela", 'text-anchor="middle" font-size="11"') + texto(260, 76, "MAN: ciudad", 'text-anchor="middle" font-size="11"') + texto(260, 34, "WAN: país, mundo", 'text-anchor="middle" font-size="11"') + texto(395, 200, "internet = muchas redes unidas", 'font-size="11" fill="var(--muted)"'));
  };
  // Red de redes
  D.redDeRedes = function () {
    function nube(x, y, t) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="62" ry="34" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' + texto(x, y + 4, t, 'text-anchor="middle" font-size="12" font-weight="600"'); }
    return svg("0 0 520 230", "Internet como red de redes", linea(110, 60, 260, 115) + linea(410, 60, 260, 115) + linea(110, 175, 260, 115) + linea(410, 175, 260, 115) + linea(110, 60, 110, 175) + linea(410, 60, 410, 175) + nube(110, 55, "Red de tu casa") + nube(410, 55, "Red de una universidad") + nube(110, 180, "Red de una empresa") + nube(410, 180, "Red de un proveedor") + '<circle cx="260" cy="115" r="22" fill="var(--senal)"/>' + texto(260, 119, "IXP", 'text-anchor="middle" font-size="11" fill="var(--bg)" font-weight="700"'));
  };
  // Pila de capas
  D.capas = function () {
    var c = [["Aplicación", "HTTP, DNS, correo", "var(--accent)"], ["Transporte", "TCP, UDP (puertos)", "var(--senal)"], ["Internet (red)", "IP (direcciones)", "var(--paq)"], ["Acceso a la red", "wifi, Ethernet, fibra", "var(--muted)"]];
    return svg("0 0 520 230", "Las cuatro capas del modelo TCP/IP", c.map(function (x, i) { return '<rect x="60" y="' + (12 + i * 52) + '" width="400" height="44" rx="8" fill="var(--panel)" stroke="' + x[2] + '" stroke-width="2.5"/>' + texto(80, 39 + i * 52, (4 - i) + ". " + x[0], 'font-weight="700"') + texto(440, 39 + i * 52, x[1], 'text-anchor="end" fill="var(--muted)" font-size="12"'); }).join(""));
  };
  // Encapsulado
  D.encapsulado = function () {
    return svg("0 0 520 170", "Cada capa envuelve los datos con su propio encabezado", '<rect x="20" y="20" width="480" height="130" rx="10" fill="none" stroke="var(--muted)" stroke-width="2"/>' + texto(30, 40, "Trama wifi / Ethernet", 'font-size="11" fill="var(--muted)"') + '<rect x="50" y="48" width="420" height="92" rx="9" fill="none" stroke="var(--paq)" stroke-width="2"/>' + texto(60, 66, "Paquete IP (origen y destino)", 'font-size="11" fill="var(--paq)"') + '<rect x="80" y="74" width="360" height="58" rx="8" fill="none" stroke="var(--senal)" stroke-width="2"/>' + texto(90, 91, "Segmento TCP (puertos, número de orden)", 'font-size="11" fill="var(--senal)"') + '<rect x="110" y="98" width="300" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' + texto(260, 116, "Datos: «GET /index.html»", 'text-anchor="middle" font-size="12" font-weight="600"'));
  };
  // Saludo TCP
  D.saludoTCP = function () {
    return svg("0 0 460 230", "Saludo de tres vías de TCP", linea(90, 30, 90, 210) + linea(370, 30, 370, 210) + texto(90, 22, "Tu equipo", 'text-anchor="middle" font-weight="600"') + texto(370, 22, "Servidor", 'text-anchor="middle" font-weight="600"') + flecha(92, 55, 366, 85) + texto(230, 60, "1. SYN: ¿hablamos?", 'text-anchor="middle" font-size="12"') + flecha(366, 110, 94, 140, "var(--paq)") + texto(230, 116, "2. SYN-ACK: sí, ¿me oyes?", 'text-anchor="middle" font-size="12"') + flecha(92, 165, 366, 195) + texto(230, 172, "3. ACK: te oigo; empiezo a enviar", 'text-anchor="middle" font-size="12"'));
  };
  // Jerarquía DNS
  D.dns = function () {
    return svg("0 0 520 250", "Jerarquía del DNS: raíz, dominios de primer nivel y autoritativos", caja(205, 12, 110, 40, "Raíz «.»") + linea(260, 52, 100, 95) + linea(260, 52, 260, 95) + linea(260, 52, 420, 95) + caja(50, 95, 100, 40, ".com") + caja(210, 95, 100, 40, ".mx") + caja(370, 95, 100, 40, ".org") + linea(100, 135, 100, 180) + linea(260, 135, 210, 180) + linea(260, 135, 320, 180) + linea(420, 135, 420, 180) + caja(40, 180, 120, 40, "ejemplo.com", "", "var(--senal)") + caja(160, 180, 100, 40, "unam.mx", "", "var(--senal)") + caja(270, 180, 100, 40, "gob.mx", "", "var(--senal)") + caja(380, 180, 120, 40, "wikipedia.org", "", "var(--senal)"));
  };
  // Fibra óptica
  D.fibra = function () {
    return svg("0 0 520 150", "Luz rebotando dentro de una fibra óptica", '<rect x="20" y="40" width="480" height="70" rx="35" fill="var(--panel2)" stroke="var(--muted)" stroke-width="2"/><rect x="20" y="58" width="480" height="34" rx="17" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><polyline points="20,75 75,60 145,90 215,60 285,90 355,60 425,90 495,70" fill="none" stroke="var(--paq)" stroke-width="3"/>' + texto(260, 30, "revestimiento (vidrio con otro índice de refracción)", 'text-anchor="middle" font-size="11" fill="var(--muted)"') + texto(260, 132, "núcleo: unas 9 micras en fibra monomodo, más delgado que un cabello", 'text-anchor="middle" font-size="11" fill="var(--muted)"'));
  };
  // Cable submarino por dentro
  D.cableSubmarino = function () {
    var anillos = [[90, "var(--muted)", "cubierta de polietileno"], [74, "var(--paq)", "alambres de acero (blindaje)"], [56, "var(--warn)", "cobre: lleva energía a los repetidores"], [38, "var(--senal)", "tubo de protección y gel"], [18, "var(--accent)", "pares de fibras ópticas"]];
    return svg("0 0 520 210", "Corte transversal de un cable submarino", anillos.map(function (a) { return '<circle cx="110" cy="105" r="' + a[0] + '" fill="var(--panel)" stroke="' + a[1] + '" stroke-width="3"/>'; }).join("") + anillos.map(function (a, i) { return linea(110 + a[0] - 4, 105 - (i - 2) * 6, 240, 30 + i * 38, 'stroke-width="1"') + texto(248, 34 + i * 38, a[2], 'font-size="12"'); }).join("") + texto(110, 200, "≈ 2–5 cm de diámetro en aguas profundas", 'text-anchor="middle" font-size="11" fill="var(--muted)"'));
  };
  // Router de casa
  D.casa = function () {
    return svg("0 0 520 200", "Red de una casa: módem, router y aparatos", caja(10, 75, 100, 50, "Proveedor", "fibra o cable") + flecha(112, 100, 148, 100) + caja(150, 75, 90, 50, "Módem", "u ONT") + flecha(242, 100, 278, 100) + caja(280, 75, 90, 50, "Router", "wifi + NAT", "var(--senal)") + linea(370, 100, 440, 30) + linea(370, 100, 440, 100) + linea(370, 100, 440, 170) + caja(440, 10, 75, 38, "Celular") + caja(440, 81, 75, 38, "Laptop") + caja(440, 152, 75, 38, "Tele") + texto(405, 196, "IP privadas 192.168.x.x", 'font-size="10" fill="var(--muted)" text-anchor="middle"'));
  };
  // Modelos de servicio de nube
  D.nube = function () {
    var capas = ["Aplicación", "Datos", "Programas de ejecución", "Sistema operativo", "Virtualización", "Servidores", "Almacenamiento", "Red"];
    var mod = [["Propio", 8], ["IaaS", 4], ["PaaS", 2], ["SaaS", 0]];
    var c = mod.map(function (m, j) { var X = 20 + j * 125; return texto(X + 55, 18, m[0], 'text-anchor="middle" font-weight="700"') + capas.map(function (k, i) { var tuyo = i < m[1]; return '<rect x="' + X + '" y="' + (26 + i * 26) + '" width="110" height="22" rx="4" fill="' + (tuyo ? "var(--accent-soft)" : "var(--senal-soft)") + '" stroke="' + (tuyo ? "var(--accent)" : "var(--senal)") + '"/>' + texto(X + 55, 41 + i * 26, k, 'text-anchor="middle" font-size="10"'); }).join(""); }).join("");
    return svg("0 0 520 260", "Qué administra el cliente y qué el proveedor en cada modelo de nube", c + '<rect x="20" y="242" width="14" height="12" fill="var(--accent-soft)" stroke="var(--accent)"/>' + texto(40, 252, "lo administras tú", 'font-size="11"') + '<rect x="200" y="242" width="14" height="12" fill="var(--senal-soft)" stroke="var(--senal)"/>' + texto(220, 252, "lo administra el proveedor", 'font-size="11"'));
  };
  // Correo
  D.correo = function () {
    return svg("0 0 540 150", "El viaje de un correo electrónico", caja(5, 50, 90, 50, "Tu app", "de correo") + flecha(97, 75, 128, 75) + caja(130, 50, 110, 50, "Tu servidor", "SMTP") + flecha(242, 75, 288, 75) + texto(265, 66, "MX", 'text-anchor="middle" font-size="10" fill="var(--muted)"') + caja(290, 50, 120, 50, "Servidor destino", "filtro de spam", "var(--senal)") + flecha(412, 75, 443, 75) + caja(445, 50, 90, 50, "Buzón", "IMAP / POP3") + texto(270, 135, "los correos viajan entre servidores con SMTP y se leen con IMAP o POP3", 'text-anchor="middle" font-size="11" fill="var(--muted)"'));
  };
  // Página web: tres capas
  D.tresCapas = function () {
    return svg("0 0 520 150", "HTML, CSS y JavaScript", caja(15, 40, 150, 70, "HTML", "estructura: el esqueleto") + caja(185, 40, 150, 70, "CSS", "presentación: la ropa", "var(--senal)") + caja(355, 40, 150, 70, "JavaScript", "comportamiento: los músculos", "var(--paq)"));
  };
  // Phishing: partes de un mensaje
  D.phishing = function () {
    return svg("0 0 520 230", "Señales de alerta en un correo de phishing", '<rect x="20" y="15" width="330" height="200" rx="10" fill="var(--panel)" stroke="var(--muted)" stroke-width="2"/>' + texto(35, 40, "De: Soporte Banco <alertas@banc0-seguro.xyz>", 'font-size="11"') + texto(35, 62, "Asunto: ¡URGENTE! Su cuenta será bloqueada", 'font-size="11" font-weight="700"') + texto(35, 95, "Estimado cliente:", 'font-size="11"') + texto(35, 115, "Detectamos actividad sospechosa. Verifique", 'font-size="11"') + texto(35, 132, "sus datos en las próximas 24 horas:", 'font-size="11"') + '<rect x="35" y="145" width="170" height="26" rx="5" fill="var(--accent)"/>' + texto(120, 162, "VERIFICAR AHORA", 'text-anchor="middle" font-size="11" fill="var(--accent-ink)" font-weight="700"') + texto(35, 196, "📎 estado_de_cuenta.zip", 'font-size="11"') +
      [[36, "remitente que imita al banco"], [58, "urgencia y amenaza"], [100, "saludo genérico"], [158, "botón a un sitio falso"], [192, "adjunto comprimido"]].map(function (s) { return flecha(352, s[0], 365, s[0], "var(--no)") + texto(370, s[0] + 4, s[1], 'font-size="11" fill="var(--no)"'); }).join(""));
  };
  // Clave pública
  D.clavePublica = function () {
    return svg("0 0 520 170", "Cifrado con clave pública y privada", caja(10, 55, 110, 56, "Ana", "usa el candado de Luis") + flecha(122, 83, 190, 83) + '<rect x="195" y="58" width="130" height="50" rx="8" fill="var(--panel2)" stroke="var(--paq)" stroke-width="2"/>' + texto(260, 80, "🔒 mensaje cifrado", 'text-anchor="middle" font-size="12"') + texto(260, 98, "nadie más lo lee", 'text-anchor="middle" font-size="10" fill="var(--muted)"') + flecha(327, 83, 395, 83) + caja(400, 55, 110, 56, "Luis", "abre con su llave privada", "var(--senal)") + texto(260, 150, "candado (clave pública): se reparte · llave (clave privada): nunca se comparte", 'text-anchor="middle" font-size="11" fill="var(--muted)"'));
  };
  // Órbitas
  D.orbitas = function () {
    return svg("0 0 520 220", "Órbita baja y órbita geoestacionaria", '<circle cx="130" cy="110" r="45" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' + texto(130, 114, "Tierra", 'text-anchor="middle" font-size="12"') + '<circle cx="130" cy="110" r="58" fill="none" stroke="var(--senal)" stroke-dasharray="4 3"/><circle cx="130" cy="110" r="100" fill="none" stroke="var(--paq)" stroke-dasharray="4 3"/><circle cx="188" cy="110" r="5" fill="var(--senal)"/><circle cx="230" cy="110" r="6" fill="var(--paq)"/>' + texto(270, 70, "LEO (órbita baja): ≈ 550 km", 'font-size="12" fill="var(--senal)"') + texto(270, 90, "miles de satélites, ping ≈ 25–50 ms", 'font-size="11" fill="var(--muted)"') + texto(270, 135, "GEO (geoestacionaria): ≈ 35 786 km", 'font-size="12" fill="var(--paq)"') + texto(270, 155, "3 cubren casi toda la Tierra, ping ≈ 600 ms", 'font-size="11" fill="var(--muted)"') + texto(130, 205, "(distancias no a escala)", 'text-anchor="middle" font-size="10" fill="var(--muted)"'));
  };
  window.DIAG = D;
})();
