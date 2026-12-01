// Utilidades numéricas (coma decimal) y las 13 herramientas del curso (H1–H13).
// Las funciones de cálculo (F) son puras y se prueban con node en pruebas/pruebas-herramientas.js.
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
    var p = s.split("."), ent = p[0], neg = ent[0] === "-"; if (neg) ent = ent.slice(1);
    if (ent.length > 4) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "−" : "") + ent + (p[1] ? "," + p[1] : "");
  }
  // Lee el primer número de un texto: «12,5 MB/s», «0.5», «1 500», «3e3».
  function parse(txt) {
    if (typeof txt === "number") return txt;
    var s = String(txt === undefined || txt === null ? "" : txt).trim().replace(/−/g, "-");
    var m = s.match(/^[-+]?(?:\d{1,3}(?: \d{3})+|\d+)(?:[.,]\d+)*(?:e[-+]?\d+)?/i);
    if (!m) { m = s.match(/^[-+]?[.,]\d+/); if (!m) return NaN; }
    var num = m[0].replace(/ /g, ""), c = (num.match(/,/g) || []).length, p = (num.match(/\./g) || []).length;
    if (c && p) num = num.lastIndexOf(",") > num.lastIndexOf(".") ? num.replace(/\./g, "").replace(",", ".") : num.replace(/,/g, "");
    else if (c > 1) num = num.replace(/,/g, "");
    else if (p > 1) num = num.replace(/\./g, "");
    else num = num.replace(",", ".");
    var v = parseFloat(num);
    return isNaN(v) ? NaN : v;
  }
  function cerca(a, b, tol) { tol = tol === undefined ? 0.02 : tol; if (b === 0) return Math.abs(a) < 1e-9; return Math.abs(a - b) <= Math.abs(b) * tol; }
  // Duración legible: 320 → «5 min 20 s»
  function duracion(seg) {
    if (!isFinite(seg)) return "—";
    if (seg < 1) return fmt(seg * 1000, seg * 1000 < 10 ? 2 : 0) + " ms";
    var s = Math.round(seg), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), mi = Math.floor(s % 3600 / 60), se = s % 60, out = [];
    if (d) out.push(d + (d === 1 ? " día" : " días")); if (h) out.push(h + " h"); if (mi) out.push(mi + " min"); if (se && !d) out.push(se + " s");
    return out.join(" ") || "0 s";
  }
  var NUM = { fmt: fmt, parse: parse, cerca: cerca, duracion: duracion };

  function req(c, msg) { if (!c) throw new Error(msg); }
  function pos(x, n) { req(isFinite(x) && x > 0, "«" + n + "» debe ser un número mayor que cero."); }
  function noNeg(x, n) { req(isFinite(x) && x >= 0, "«" + n + "» debe ser un número igual o mayor que cero."); }

  // ---------- Unidades ----------
  // Valor de cada unidad en bits.
  var U = { "b": 1, "kb": 1e3, "Mb": 1e6, "Gb": 1e9, "Tb": 1e12, "B": 8, "kB": 8e3, "MB": 8e6, "GB": 8e9, "TB": 8e12, "KiB": 8 * 1024, "MiB": 8 * 1048576, "GiB": 8 * 1073741824, "TiB": 8 * 1099511627776 };
  var NOMBRE_U = { "b": "bits", "kb": "kilobits", "Mb": "megabits", "Gb": "gigabits", "Tb": "terabits", "B": "bytes", "kB": "kilobytes", "MB": "megabytes", "GB": "gigabytes", "TB": "terabytes", "KiB": "kibibytes", "MiB": "mebibytes", "GiB": "gibibytes", "TiB": "tebibytes" };

  var F = {};
  // H1. Conversor de unidades
  F.convertir = function (valor, de) {
    noNeg(valor, "Cantidad"); req(U[de], "Unidad desconocida.");
    var bits = valor * U[de], r = {};
    Object.keys(U).forEach(function (k) { r[k] = bits / U[k]; });
    return { bits: bits, tabla: r };
  };
  F.velocidad = function (valor, de) { // de: "Mbps" o "MB/s"
    noNeg(valor, "Velocidad");
    var mbps = de === "MB/s" ? valor * 8 : valor;
    return { mbps: mbps, mbs: mbps / 8, kbps: mbps * 1000, gbps: mbps / 1000 };
  };
  // H2. Tiempo de descarga o subida
  F.descarga = function (tam, unidad, mbps, eficiencia) {
    pos(tam, "Tamaño"); pos(mbps, "Velocidad"); req(U[unidad], "Unidad desconocida.");
    eficiencia = eficiencia === undefined ? 100 : eficiencia; req(eficiencia > 0 && eficiencia <= 100, "La eficiencia debe estar entre 1 y 100 %.");
    var bits = tam * U[unidad], seg = bits / (mbps * 1e6 * eficiencia / 100);
    return { bits: bits, segundos: seg, texto: duracion(seg), mbs: mbps / 8 * eficiencia / 100 };
  };
  // H3. Consumo del plan de datos (GB por hora, valores aproximados)
  F.TASAS = [
    ["video", "Video en calidad estándar (SD)", 0.7], ["videoHD", "Video en alta definición (HD 1080p)", 3], ["video4K", "Video en 4K", 7],
    ["musica", "Música en streaming (calidad normal)", 0.07], ["redes", "Redes sociales con videos cortos", 0.8], ["videollamada", "Videollamada", 1],
    ["navegar", "Navegar y leer páginas", 0.06], ["mapas", "Mapas con navegación", 0.01], ["mensajes", "Mensajería (texto y fotos)", 0.02], ["juegos", "Juegos en línea (sin descargas)", 0.05]
  ];
  F.planDatos = function (horasDia, gbPlan, dias) {
    dias = dias || 30; var det = [], tot = 0;
    F.TASAS.forEach(function (t) { var h = +(horasDia[t[0]] || 0); noNeg(h, t[1]); var gb = h * t[2] * dias; tot += gb; if (h) det.push({ id: t[0], n: t[1], gb: gb }); });
    var r = { gbMes: tot, detalle: det.sort(function (a, b) { return b.gb - a.gb; }) };
    if (gbPlan) { r.pct = tot / gbPlan * 100; r.alcanza = tot <= gbPlan; r.diaAgotado = tot > gbPlan ? Math.floor(gbPlan / (tot / dias)) : null; }
    return r;
  };
  // H4. Analizador de direcciones IP
  F.ipv4 = function (txt) {
    var s = String(txt).trim(), p = s.split(".");
    req(p.length === 4 && p.every(function (x) { return /^\d{1,3}$/.test(x) && +x <= 255 && !(x.length > 1 && x[0] === "0"); }), "No es una dirección IPv4 válida: deben ser 4 números del 0 al 255 separados por puntos.");
    var o = p.map(Number), bin = o.map(function (x) { return ("00000000" + x.toString(2)).slice(-8); });
    var tipo, desc;
    if (o[0] === 10 || (o[0] === 172 && o[1] >= 16 && o[1] <= 31) || (o[0] === 192 && o[1] === 168)) { tipo = "privada"; desc = "Privada: solo funciona dentro de una red local (casa, escuela, oficina). Internet no la ve; el router la traduce con NAT."; }
    else if (o[0] === 127) { tipo = "bucle"; desc = "Dirección de bucle local (loopback): el propio aparato se habla a sí mismo. 127.0.0.1 significa «yo mismo»."; }
    else if (o[0] === 169 && o[1] === 254) { tipo = "enlace"; desc = "Dirección de enlace local: el aparato se la puso solo porque no encontró un servidor DHCP. Suele indicar un problema de conexión."; }
    else if (o[0] === 100 && o[1] >= 64 && o[1] <= 127) { tipo = "cgnat"; desc = "Espacio compartido (CGNAT): tu proveedor usa NAT a gran escala y comparte una IP pública entre muchos clientes."; }
    else if (o[0] === 0) { tipo = "especial"; desc = "Dirección especial «esta red»; no se usa como destino."; }
    else if (o[0] >= 224 && o[0] <= 239) { tipo = "multidifusion"; desc = "Multidifusión (multicast): un mismo paquete llega a un grupo de aparatos."; }
    else if (s === "255.255.255.255") { tipo = "difusion"; desc = "Difusión (broadcast): un mensaje para todos los aparatos de la red local."; }
    else if (o[0] >= 240) { tipo = "reservada"; desc = "Reservada para usos futuros o experimentales."; }
    else if ((o[0] === 192 && o[1] === 0 && o[2] === 2) || (o[0] === 198 && o[1] === 51 && o[2] === 100) || (o[0] === 203 && o[1] === 0 && o[2] === 113)) { tipo = "documentacion"; desc = "Reservada para documentación y ejemplos (como los de este curso): no existe en internet."; }
    else { tipo = "publica"; desc = "Pública: es única en todo internet y la asigna un proveedor a partir de los bloques que reparten los registros regionales (como LACNIC o RIPE NCC)."; }
    return { version: 4, octetos: o, binario: bin.join("."), tipo: tipo, desc: desc, bits: 32 };
  };
  F.ipv6 = function (txt) {
    var s = String(txt).trim().toLowerCase();
    req(/^[0-9a-f:]+$/.test(s) && s.indexOf(":::") < 0 && (s.match(/::/g) || []).length <= 1, "No es una dirección IPv6 válida: usa grupos hexadecimales (0–9, a–f) separados por «:» y como máximo un «::».");
    var partes, grupos;
    if (s.indexOf("::") >= 0) { var a = s.split("::"), izq = a[0] ? a[0].split(":") : [], der = a[1] ? a[1].split(":") : []; var faltan = 8 - izq.length - der.length; req(faltan >= 1, "Demasiados grupos para usar «::»."); partes = izq.concat(new Array(faltan).fill("0"), der); }
    else partes = s.split(":");
    req(partes.length === 8 && partes.every(function (g) { return /^[0-9a-f]{1,4}$/.test(g); }), "Una dirección IPv6 tiene 8 grupos de hasta 4 cifras hexadecimales.");
    grupos = partes.map(function (g) { return ("0000" + g).slice(-4); });
    var primero = parseInt(grupos[0], 16), tipo, desc;
    if (grupos.join("") === "00000000000000000000000000000001") { tipo = "bucle"; desc = "Bucle local (::1): el propio aparato."; }
    else if (grupos.every(function (g) { return g === "0000"; })) { tipo = "especial"; desc = "Dirección sin especificar (::)."; }
    else if ((primero & 0xffc0) === 0xfe80) { tipo = "enlace"; desc = "Enlace local (fe80::/10): solo vale dentro del mismo segmento de red; todo aparato con IPv6 tiene una."; }
    else if ((primero & 0xfe00) === 0xfc00) { tipo = "privada"; desc = "Local única (fc00::/7): el equivalente IPv6 de una dirección privada."; }
    else if ((primero & 0xff00) === 0xff00) { tipo = "multidifusion"; desc = "Multidifusión (ff00::/8)."; }
    else if (grupos[0] === "2001" && grupos[1] === "0db8") { tipo = "documentacion"; desc = "Reservada para documentación (2001:db8::/32): no existe en internet."; }
    else if ((primero & 0xe000) === 0x2000) { tipo = "publica"; desc = "Global (2000::/3): pública y única en internet."; }
    else { tipo = "reservada"; desc = "Bloque reservado o no asignado."; }
    return { version: 6, completa: grupos.join(":"), tipo: tipo, desc: desc, bits: 128 };
  };
  F.ip = function (txt) { return String(txt).indexOf(":") >= 0 ? F.ipv6(txt) : F.ipv4(txt); };
  // H5. Latencia por distancia
  F.MEDIOS = { fibra: ["Fibra óptica", 200000], cobre: ["Cable de cobre", 200000], aire: ["Ondas de radio por el aire", 299792] };
  F.latencia = function (km, medio, saltos) {
    pos(km, "Distancia"); var m = F.MEDIOS[medio] || F.MEDIOS.fibra; saltos = saltos || 0; noNeg(saltos, "Routers en el camino");
    var ida = km / m[1] * 1000, extra = saltos * 0.5; // ~0,5 ms por router (orientativo)
    return { idaMs: ida, rttMs: 2 * ida, rttRealMs: 2 * (ida + extra), medio: m[0] };
  };
  F.satelite = function (alturaKm) { pos(alturaKm, "Altura"); var ida = 2 * alturaKm / 299792 * 1000; return { idaMs: ida, rttMs: 2 * ida }; };
  // H6. Ancho de banda que necesita tu casa (Mbps de bajada por actividad simultánea)
  F.USOS = [["video4K", "Video en 4K", 25], ["videoHD", "Video en HD", 5], ["videollamada", "Videollamada en HD", 4], ["juego", "Juego en línea", 3], ["musica", "Música", 0.5], ["navegar", "Navegar, correo y redes", 2], ["camara", "Cámara de seguridad (subida)", 2], ["nube", "Copia de seguridad en la nube", 10]];
  F.anchoCasa = function (cant) {
    var tot = 0, det = [];
    F.USOS.forEach(function (u) { var n = +(cant[u[0]] || 0); noNeg(n, u[1]); if (n) { det.push({ n: u[1], mbps: n * u[2] }); tot += n * u[2]; } });
    var rec = tot * 1.25, planes = [10, 20, 30, 50, 100, 200, 300, 500, 1000], plan = planes.filter(function (p) { return p >= rec; })[0] || 1000;
    return { mbps: tot, recomendado: rec, plan: plan, detalle: det };
  };
  // H7. Disponibilidad y tiempo de caída
  F.disponibilidad = function (pct) {
    req(isFinite(pct) && pct > 0 && pct <= 100, "La disponibilidad debe estar entre 0 y 100 %.");
    var f = 1 - pct / 100;
    return { anioS: f * 365 * 86400, mesS: f * 30 * 86400, semanaS: f * 7 * 86400, diaS: f * 86400 };
  };
  // H8. Espacio y costo de respaldos (regla 3-2-1)
  F.respaldo = function (gb, crecimiento, anios, precioTB, copiasNube) {
    pos(gb, "Datos"); noNeg(crecimiento, "Crecimiento anual"); pos(anios, "Años"); noNeg(precioTB, "Precio por TB al mes");
    copiasNube = copiasNube === undefined ? 1 : copiasNube;
    var final = gb * Math.pow(1 + crecimiento / 100, anios), costo = 0, filas = [];
    for (var a = 1; a <= Math.round(anios); a++) { var g = gb * Math.pow(1 + crecimiento / 100, a); var c = g / 1000 * precioTB * 12 * copiasNube; costo += c; filas.push({ anio: a, gb: g, costo: c }); }
    return { gbFinal: final, discoGB: final * 2, costoTotal: costo, filas: filas };
  };
  F.regla321 = function (copias, medios, fuera) {
    var falta = [];
    if (copias < 3) falta.push("ten al menos 3 copias (el original y 2 respaldos)");
    if (medios < 2) falta.push("usa al menos 2 tipos de soporte distintos (por ejemplo, disco externo y nube)");
    if (fuera < 1) falta.push("guarda al menos 1 copia fuera de casa (en la nube o en otro lugar)");
    return { cumple: !falta.length, falta: falta };
  };
  // H9. Servidor propio vs nube (costo mensual)
  F.propioVsNube = function (d) {
    ["compra", "vida", "luz", "mant", "precioHora", "horas"].forEach(function (k) { noNeg(+d[k], k); });
    pos(d.vida, "Vida útil");
    var propio = d.compra / (d.vida * 12) + d.luz + d.mant, nube = d.precioHora * d.horas + (d.extraNube || 0);
    return { propio: propio, nube: nube, conviene: propio < nube ? "propio" : nube < propio ? "nube" : "igual", mesesEquilibrio: nube > d.luz + d.mant ? d.compra / (nube - d.luz - d.mant) : Infinity };
  };
  // H10. Analizador de URL
  var DOS_NIVELES = ["com.mx", "org.mx", "gob.mx", "edu.mx", "net.mx", "com.ar", "gob.ar", "org.ar", "com.co", "gov.co", "edu.co", "com.pe", "gob.pe", "com.es", "org.es", "gob.es", "co.uk", "org.uk", "com.br", "gov.br", "com.ve", "gob.ve", "com.ec", "gob.ec", "com.uy", "com.py", "com.bo", "gob.bo", "com.gt", "gob.gt", "com.sv", "com.hn", "com.ni", "com.pa", "com.do", "gob.do", "cl", "com.cu"];
  var ACORTADORES = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly", "rebrand.ly", "shorturl.at", "rb.gy"];
  var GANCHO = ["login", "verificar", "verifica", "verificacion", "cuenta", "seguridad", "actualizar", "actualiza", "confirmar", "banco", "soporte", "premio", "gratis", "desbloquear", "suspendida", "pago", "factura", "paquete", "entrega"];
  F.url = function (txt) {
    var s = String(txt).trim(); req(s, "Escribe una dirección.");
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = "https://" + s;
    var u; try { u = new URL(s); } catch (e) { throw new Error("No parece una dirección web válida."); }
    var host = u.hostname, etiquetas = host.split("."), esIP = /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.indexOf(":") >= 0;
    var ult2 = etiquetas.slice(-2).join("."), n = DOS_NIVELES.indexOf(ult2) >= 0 ? 3 : 2;
    var registrable = esIP ? host : etiquetas.slice(-n).join("."), sub = esIP ? "" : etiquetas.slice(0, -n).join("."), tld = esIP ? "" : etiquetas.slice(-(n - 1)).join(".");
    var alertas = [];
    if (u.protocol === "http:") alertas.push("Usa «http» sin cifrar: lo que escribas viaja sin protección.");
    if (esIP) alertas.push("Usa una dirección IP en lugar de un nombre de dominio: las empresas serias no hacen eso.");
    if (u.username || /@/.test(String(txt).split("?")[0].replace(/^[a-z]+:\/\//i, ""))) alertas.push("Contiene «@»: todo lo que va antes de la arroba se ignora y el destino real es lo que va después.");
    if (/xn--/.test(host)) alertas.push("Contiene «xn--» (punycode): puede usar letras de otros alfabetos que imitan a las latinas.");
    if (etiquetas.length - n >= 3) alertas.push("Tiene muchos subdominios: el dominio real es solo «" + registrable + "».");
    if ((host.match(/-/g) || []).length >= 3) alertas.push("Tiene muchos guiones en el nombre, algo típico de dominios falsos.");
    if (ACORTADORES.indexOf(host.replace(/^www\./, "")) >= 0) alertas.push("Es un acortador de enlaces: no sabes a dónde lleva hasta abrirlo.");
    var gan = GANCHO.filter(function (g) { return host.indexOf(g) >= 0; }); if (gan.length) alertas.push("El nombre del servidor incluye palabras de gancho («" + gan.join("», «") + "»).");
    if (/[0-9]/.test(registrable.split(".")[0]) && /[a-z]/.test(registrable.split(".")[0]) && /[01345]/.test(registrable.split(".")[0])) alertas.push("El dominio mezcla números y letras (¿un «0» en lugar de una «o», un «1» en lugar de una «l»?).");
    if (s.length > 120) alertas.push("Es muy larga: las direcciones largas ocultan el destino real.");
    var params = []; u.searchParams.forEach(function (v, k) { params.push([k, v]); });
    return { protocolo: u.protocol.replace(":", ""), host: host, subdominio: sub, dominio: registrable, tld: tld, puerto: u.port || (u.protocol === "https:" ? "443 (implícito)" : u.protocol === "http:" ? "80 (implícito)" : ""), ruta: u.pathname, parametros: params, ancla: u.hash.replace("#", ""), alertas: alertas };
  };
  // H11. Generador local de frases de contraseña
  F.PALABRAS = ("abeja abrazo aceite acero agua aguila ajedrez alas alba alce aldea alegre almendra alpaca altura amigo ancla anillo antena arbol arcilla arena armario aroma arroz astro atlas avena avion azul bahia balcon ballena bambu banco bandera barco barro baston bello bigote bisonte bola bolsa bosque bota brisa bruma buho burbuja caballo cabra cacao cactus cafe caja calma camino campana campo canela cangrejo canoa cantar caracol carbon carta casco castor cebra cedro cereza cesta chispa cielo cine circo ciruela clavel cobre cohete colina cometa concha conejo copa coral cordero corona cosecha cuaderno cubo cuerda cueva cumbre delfin desierto diamante dibujo duna eco eclipse elefante enigma escala escudo espiga estrella faro feria fiesta flauta flecha flor foca fogata fresa fruta fuego fuente galaxia gallo garza gato gaviota girasol globo gota grano grillo guitarra hada hamaca helado hielo hierba hoja hormiga huerto huella humo iglu iman isla jaguar jardin jirafa joya juego koala lago lampara lana lapiz laurel leon libro lienzo lima limon lince lirio llama llave lluvia lobo loro luna madera maiz mango manzana mapa mar marea mariposa medusa melodia menta mesa miel mirlo molino mono montana mora muralla musgo nariz nave nido niebla nieve noria nube nuez oasis ola olivo onda orca oro oruga oso otono oveja palma paloma pan panda papel parque pasto patio pato pavo peca perla pez piano pino pirata planeta pluma polen poncho puente puerta pulpo queso radio raiz rana rayo red reloj rio roble roca rosa rubi sal salmon selva semilla sendero sierra silla sol sombra sopa tambor tapiz taza tejado telar tigre tierra tinta tortuga trebol trigo trompo trueno tucan tulipan uva vaca valle vela velero ventana verano viento violin volcan yate yegua yogur zafiro zanahoria zorro").split(" ");
  F.frase = function (n, sep, rnd) {
    n = Math.round(n); req(n >= 3 && n <= 10, "Usa entre 3 y 10 palabras.");
    rnd = rnd || aleatorioSeguro; var w = [];
    for (var i = 0; i < n; i++) w.push(F.PALABRAS[Math.floor(rnd() * F.PALABRAS.length)]);
    var bits = n * Math.log2(F.PALABRAS.length);
    return { frase: w.join(sep === undefined ? "-" : sep), bits: bits, intentos: Math.pow(2, bits) };
  };
  function aleatorioSeguro() {
    var c = (typeof crypto !== "undefined" && crypto.getRandomValues) ? crypto : null;
    if (c) { var a = new Uint32Array(1); c.getRandomValues(a); return a[0] / 4294967296; }
    return Math.random();
  }
  // Fuerza de una contraseña (estimación educativa; nada se guarda ni se envía).
  var COMUNES = ["123456", "password", "contraseña", "contrasena", "qwerty", "123456789", "12345678", "111111", "abc123", "123123", "admin", "iloveyou", "teamo", "hola", "hola123", "futbol", "dragon", "monkey", "letmein", "000000", "654321", "superman", "mexico", "america", "barcelona", "realmadrid", "princesa", "corazon", "amor", "familia", "dios", "jesus", "pokemon", "minecraft", "fortnite"];
  F.fuerza = function (pw, porSegundo) {
    pw = String(pw || ""); porSegundo = porSegundo || 1e10;
    var pool = 0; if (/[a-zñ]/.test(pw)) pool += 27; if (/[A-ZÑ]/.test(pw)) pool += 27; if (/\d/.test(pw)) pool += 10; if (/[^A-Za-zÑñ0-9]/.test(pw)) pool += 33;
    var bits = pw.length ? pw.length * Math.log2(Math.max(pool, 1)) : 0, avisos = [];
    var baja = pw.toLowerCase().replace(/[@4]/g, "a").replace(/3/g, "e").replace(/[1!]/g, "i").replace(/0/g, "o").replace(/\$/g, "s");
    if (COMUNES.some(function (c) { return baja.indexOf(c) >= 0 || pw.toLowerCase().indexOf(c) >= 0; })) { bits = Math.min(bits, 16); avisos.push("Contiene una contraseña o palabra muy común: los atacantes la prueban primero (aunque cambies letras por números)."); }
    if (/(.)\1\1/.test(pw)) { bits *= 0.8; avisos.push("Repite el mismo carácter varias veces."); }
    if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/i.test(pw)) { bits *= 0.7; avisos.push("Tiene una secuencia de teclado o de números."); }
    if (/(19|20)\d\d/.test(pw)) { bits *= 0.85; avisos.push("Parece incluir un año: los años y las fechas son fáciles de adivinar."); }
    if (pw.length && pw.length < 12) avisos.push("Es corta: usa al menos 12 caracteres, o mejor una frase de 4 o más palabras.");
    var seg = Math.pow(2, bits) / 2 / porSegundo;
    var nivel = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
    return { bits: bits, segundos: seg, nivel: nivel, etiqueta: ["Muy débil", "Débil", "Regular", "Fuerte", "Muy fuerte"][nivel], avisos: avisos, largo: pw.length };
  };
  // H12. Lista de revisión de seguridad (prioridad: 3 alta, 2 media, 1 baja)
  F.REVISION = [
    ["act", 3, "Mi celular y mi computadora se actualizan solos (sistema y apps)."],
    ["2fa", 3, "Tengo la verificación en dos pasos en mi correo principal."],
    ["2fa2", 2, "Tengo la verificación en dos pasos en redes sociales, banco y tiendas."],
    ["unica", 3, "No repito contraseñas: cada cuenta importante tiene la suya."],
    ["gestor", 2, "Uso un gestor de contraseñas (o una libreta guardada en un lugar seguro)."],
    ["correoSeguro", 3, "La contraseña de mi correo es larga (frase de 4+ palabras) y no la uso en otro lado."],
    ["respaldo", 3, "Tengo un respaldo de mis fotos y documentos (regla 3-2-1)."],
    ["probado", 1, "Alguna vez probé recuperar un archivo de mi respaldo."],
    ["bloqueo", 3, "Mi celular tiene bloqueo con PIN, patrón largo o huella."],
    ["localizar", 2, "Activé «encontrar mi dispositivo» para localizarlo o borrarlo a distancia."],
    ["router", 2, "Cambié la contraseña de administración del router y uso WPA2 o WPA3."],
    ["permisos", 2, "Revisé los permisos de las apps (ubicación, micrófono, cámara, contactos)."],
    ["tiendas", 2, "Solo instalo apps de las tiendas oficiales."],
    ["phishing", 3, "No abro enlaces de mensajes inesperados: entro escribiendo yo la dirección."],
    ["palabraClave", 1, "Mi familia tiene una palabra clave para confirmar emergencias por teléfono."],
    ["privacidad", 2, "Revisé la privacidad de mis redes sociales (quién ve mis publicaciones)."],
    ["recuperacion", 2, "Mis datos de recuperación (otro correo, teléfono, códigos de respaldo) están al día."],
    ["fugas", 1, "Revisé si mi correo apareció en alguna fuga de datos y cambié esas contraseñas."],
    ["wifiPublico", 1, "En wifi público no hago operaciones bancarias o uso los datos móviles."],
    ["iot", 1, "Mis aparatos conectados (cámaras, focos, TV) no tienen la contraseña de fábrica."]
  ];
  F.revision = function (marcados) {
    var tot = 0, hecho = 0, pendientes = [];
    F.REVISION.forEach(function (r) { tot += r[1]; if (marcados[r[0]]) hecho += r[1]; else pendientes.push(r); });
    pendientes.sort(function (a, b) { return b[1] - a[1]; });
    var pct = Math.round(hecho / tot * 100);
    return { pct: pct, nivel: pct >= 85 ? "Excelente" : pct >= 65 ? "Bien" : pct >= 40 ? "Mejorable" : "En riesgo", pendientes: pendientes };
  };
  // H13. Huella de carbono digital aproximada (g de CO₂ equivalente; estimaciones muy variables)
  F.FACTORES = { videoHora: 36, videollamadaHora: 20, correo: 4, correoAdjunto: 35, gbMovil: 50, gbNubeAnio: 10, horasPantalla: 15 };
  F.huella = function (d) {
    var f = F.FACTORES, r = {};
    ["video", "videollamada", "correos", "adjuntos", "gbMovil", "gbNube", "pantalla"].forEach(function (k) { noNeg(+(d[k] || 0), k); });
    r.video = (d.video || 0) * 365 * f.videoHora; r.videollamada = (d.videollamada || 0) * 365 * f.videollamadaHora;
    r.correos = ((d.correos || 0) * f.correo + (d.adjuntos || 0) * f.correoAdjunto) * 365; r.movil = (d.gbMovil || 0) * 12 * f.gbMovil;
    r.nube = (d.gbNube || 0) * f.gbNubeAnio; r.pantalla = (d.pantalla || 0) * 365 * f.horasPantalla;
    var tot = 0; Object.keys(r).forEach(function (k) { tot += r[k]; });
    return { kgAnio: tot / 1000, partes: r, kmAuto: tot / 1000 / 0.17 };
  };

  // ---------- Definición de las interfaces ----------
  var DEF = {};
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(tag, at, html) { var e = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); if (html) e.innerHTML = html; return e; }
  function selU(id, lista, def) { return '<select id="' + id + '">' + lista.map(function (u) { return '<option value="' + u + '"' + (u === def ? " selected" : "") + ">" + u + " (" + NOMBRE_U[u] + ")</option>"; }).join("") + "</select>"; }
  function campo(id, etq, val, extra) { return '<div class="campo"><label for="' + id + '">' + etq + '</label><input id="' + id + '" type="text" inputmode="decimal" value="' + escH(val) + '"' + (extra || "") + "></div>"; }
  var BYTES = ["B", "kB", "MB", "GB", "TB", "KiB", "MiB", "GiB", "TiB", "b", "kb", "Mb", "Gb"];

  DEF.H1 = { html: '<div class="campos">' + campo("h1-v", "Cantidad", "1") + '<div class="campo"><label for="h1-u">Unidad</label>' + selU("h1-u", BYTES, "GB") + "</div>" + campo("h1-s", "Velocidad (para convertir Mbps ↔ MB/s)", "100") + '<div class="campo"><label for="h1-su">Unidad de velocidad</label><select id="h1-su"><option value="Mbps">Mbps (megabits por segundo)</option><option value="MB/s">MB/s (megabytes por segundo)</option></select></div></div>',
    calc: function (q) {
      var r = F.convertir(parse(q("h1-v")), q("h1-u")), v = F.velocidad(parse(q("h1-s")), q("h1-su"));
      var orden = ["b", "kb", "Mb", "Gb", "B", "kB", "MB", "GB", "TB", "KiB", "MiB", "GiB"];
      return { sal: fmt(parse(q("h1-v"))) + " " + q("h1-u") + " = " + fmt(r.tabla.MB) + " MB = " + fmt(r.tabla.Mb) + " Mb (megabits)", pasos: "1 byte = 8 bits · 1 kB = 1 000 bytes · 1 KiB = 1 024 bytes\n" + orden.map(function (k) { return "• " + fmt(r.tabla[k], r.tabla[k] < 0.001 ? 9 : undefined) + " " + k + " (" + NOMBRE_U[k] + ")"; }).join("\n") + "\n\nVelocidad: " + fmt(v.mbps) + " Mbps = " + fmt(v.mbs) + " MB/s (se divide entre 8).", interp: "Los proveedores anuncian la velocidad en megabits por segundo (Mbps), pero los archivos se miden en megabytes (MB). Por eso un plan de 100 Mbps baja como máximo unos 12,5 MB cada segundo." };
    } };
  DEF.H2 = { html: '<div class="campos">' + campo("h2-t", "Tamaño del archivo", "4") + '<div class="campo"><label for="h2-u">Unidad</label>' + selU("h2-u", BYTES.slice(0, 9), "GB") + "</div>" + campo("h2-v", "Velocidad de tu conexión (Mbps)", "100") + campo("h2-e", "Eficiencia real (%)", "90") + "</div>",
    calc: function (q) {
      var r = F.descarga(parse(q("h2-t")), q("h2-u"), parse(q("h2-v")), parse(q("h2-e"))), ideal = F.descarga(parse(q("h2-t")), q("h2-u"), parse(q("h2-v")), 100);
      return { sal: "Tiempo estimado: " + r.texto + " (ideal al 100 %: " + ideal.texto + ")", pasos: "1. Pasar el tamaño a bits: " + fmt(parse(q("h2-t"))) + " " + q("h2-u") + " = " + fmt(r.bits) + " bits\n2. Velocidad útil: " + fmt(parse(q("h2-v"))) + " Mbps × " + fmt(parse(q("h2-e"))) + " % = " + fmt(parse(q("h2-v")) * parse(q("h2-e")) / 100) + " millones de bits por segundo\n3. Tiempo = bits ÷ bits por segundo = " + fmt(r.segundos) + " s", interp: "La eficiencia real suele ser de 80–95 %: parte de la conexión se gasta en encabezados de los paquetes, en reenvíos y en otras personas usando la misma red. La subida suele ser mucho más lenta que la bajada: revisa ambas en tu plan." };
    } };
  DEF.H3 = { html: '<p class="sim-nota">Escribe cuántas horas al día haces cada actividad <b>con datos móviles</b> (no con wifi). Los consumos por hora son aproximados.</p><div class="campos">' + F.TASAS.map(function (t) { return campo("h3-" + t[0], t[1] + ' <span class="unidad">(≈ ' + fmt(t[2]) + " GB/h)</span>", t[0] === "redes" ? "1" : t[0] === "musica" ? "1" : t[0] === "mensajes" ? "2" : "0"); }).join("") + campo("h3-plan", "GB de tu plan al mes", "15") + "</div>",
    calc: function (q) {
      var h = {}; F.TASAS.forEach(function (t) { h[t[0]] = parse(q("h3-" + t[0]) || "0"); });
      var r = F.planDatos(h, parse(q("h3-plan")));
      return { sal: "Consumo estimado: " + fmt(r.gbMes) + " GB al mes" + (r.pct !== undefined ? " (" + fmt(r.pct, 0) + " % de tu plan)" : ""), pasos: "GB al mes = horas al día × GB por hora × 30 días\n" + r.detalle.map(function (x) { return "• " + x.n + ": " + fmt(x.gb) + " GB"; }).join("\n"), interp: r.alcanza ? "Tu plan alcanza con este uso." : "Con este uso el plan se acabaría cerca del día " + r.diaAgotado + ". Lo que más consume es «" + (r.detalle[0] ? r.detalle[0].n : "") + "»: usa wifi para eso o baja la calidad del video." };
    } };
  DEF.H4 = { html: '<div class="campos">' + '<div class="campo"><label for="h4-ip">Dirección IP (v4 o v6)</label><input id="h4-ip" type="text" value="192.168.1.10" autocomplete="off" spellcheck="false"></div></div><p class="sim-nota">Prueba: 8.8.8.8 · 10.0.0.5 · 127.0.0.1 · 169.254.3.7 · 2001:db8::1 · fe80::1</p>',
    calc: function (q) {
      var r = F.ip(q("h4-ip"));
      return { sal: "IPv" + r.version + " · " + { publica: "pública", privada: "privada", bucle: "bucle local", enlace: "enlace local", cgnat: "compartida (CGNAT)", especial: "especial", multidifusion: "multidifusión", difusion: "difusión", reservada: "reservada", documentacion: "de documentación" }[r.tipo], pasos: r.version === 4 ? "Octetos: " + r.octetos.join(" · ") + "\nEn binario (32 bits): " + r.binario : "Forma completa (128 bits): " + r.completa, interp: r.desc };
    } };
  DEF.H5 = { html: '<div class="campos">' + campo("h5-d", "Distancia en línea recta (km)", "10000") + '<div class="campo"><label for="h5-m">Medio</label><select id="h5-m"><option value="fibra">Fibra óptica (≈ 200 000 km/s)</option><option value="aire">Radio por el aire (≈ 300 000 km/s)</option></select></div>' + campo("h5-s", "Routers en el camino", "12") + campo("h5-a", "Altura de un satélite para comparar (km)", "35786") + '</div><p class="sim-nota">Distancias de referencia: Ciudad de México–Madrid ≈ 9 000 km · Buenos Aires–Miami ≈ 7 100 km · Bogotá–Santiago ≈ 4 200 km.</p>',
    calc: function (q) {
      var r = F.latencia(parse(q("h5-d")), q("h5-m"), parse(q("h5-s"))), s = F.satelite(parse(q("h5-a")));
      return { sal: "Mínimo físico: " + fmt(r.idaMs) + " ms de ida · " + fmt(r.rttMs) + " ms de ida y vuelta (ping)", pasos: "Tiempo = distancia ÷ velocidad = " + fmt(parse(q("h5-d"))) + " km ÷ " + fmt(F.MEDIOS[q("h5-m")][1]) + " km/s\nCon " + fmt(parse(q("h5-s"))) + " routers (≈ 0,5 ms cada uno): ping ≈ " + fmt(r.rttRealMs) + " ms\nSatélite a " + fmt(parse(q("h5-a"))) + " km: subir y bajar = " + fmt(s.idaMs) + " ms; ping mínimo ≈ " + fmt(s.rttMs) + " ms", interp: "Ninguna tecnología puede bajar del mínimo físico: la luz tarda. Los cables no van en línea recta, así que el ping real siempre es mayor. Por eso las empresas ponen servidores cerca de sus usuarios (CDN) y por eso los satélites geoestacionarios tienen tanto retraso." };
    } };
  DEF.H6 = { html: '<p class="sim-nota">¿Cuántas de estas actividades pueden ocurrir <b>al mismo tiempo</b> en tu casa en el peor momento del día?</p><div class="campos">' + F.USOS.map(function (u) { return campo("h6-" + u[0], u[1] + ' <span class="unidad">(≈ ' + fmt(u[2]) + " Mbps c/u)</span>", u[0] === "videoHD" ? "2" : u[0] === "navegar" ? "3" : u[0] === "videollamada" ? "1" : "0"); }).join("") + "</div>",
    calc: function (q) {
      var c = {}; F.USOS.forEach(function (u) { c[u[0]] = parse(q("h6-" + u[0]) || "0"); }); var r = F.anchoCasa(c);
      return { sal: "Necesitas unos " + fmt(r.mbps) + " Mbps; con margen, " + fmt(r.recomendado) + " Mbps → plan sugerido: " + r.plan + " Mbps", pasos: r.detalle.map(function (x) { return "• " + x.n + ": " + fmt(x.mbps) + " Mbps"; }).join("\n") + "\nSuma × 1,25 de margen = " + fmt(r.recomendado) + " Mbps", interp: "La velocidad contratada se reparte entre todos los aparatos. Si el wifi llega débil a un cuarto, contratar más megas no lo arregla: hay que mejorar la cobertura (lección 8.5). Para videollamadas y cámaras revisa también la velocidad de subida." };
    } };
  DEF.H7 = { html: '<div class="campos">' + campo("h7-p", "Disponibilidad prometida (%)", "99,9") + '</div><div class="chip-grupo">' + ["99", "99,5", "99,9", "99,95", "99,99", "99,999"].map(function (p) { return '<button type="button" class="chip" data-pon="h7-p" data-v="' + p + '">' + p + " %</button>"; }).join("") + "</div>",
    calc: function (q) {
      var r = F.disponibilidad(parse(q("h7-p")));
      return { sal: "Puede estar caído hasta " + duracion(r.anioS) + " al año", pasos: "Fracción de caída = 1 − " + q("h7-p") + " % = " + fmt(1 - parse(q("h7-p")) / 100, 6) + "\n• Al año (365 días): " + duracion(r.anioS) + "\n• Al mes (30 días): " + duracion(r.mesS) + "\n• A la semana: " + duracion(r.semanaS) + "\n• Al día: " + duracion(r.diaS), interp: "Cada «9» extra reduce la caída permitida a la décima parte, pero cuesta mucho más: exige servidores duplicados, energía de respaldo y personal. Los contratos de servicio (SLA) de la nube suelen prometer 99,9 % o 99,99 %." };
    } };
  DEF.H8 = { html: '<div class="campos">' + campo("h8-g", "Datos que quieres respaldar (GB)", "200") + campo("h8-c", "Crecimiento al año (%)", "20") + campo("h8-a", "Años", "3") + campo("h8-p", "Precio de la nube por TB al mes ($)", "100") + campo("h8-n", "Copias en la nube", "1") + "</div><h4>¿Cumples la regla 3-2-1?</h4><div class=\"campos\">" + campo("h8-k", "Copias en total (incluido el original)", "2") + campo("h8-m", "Tipos de soporte distintos", "1") + campo("h8-f", "Copias fuera de casa", "0") + "</div>",
    calc: function (q) {
      var r = F.respaldo(parse(q("h8-g")), parse(q("h8-c")), parse(q("h8-a")), parse(q("h8-p")), parse(q("h8-n"))), k = F.regla321(parse(q("h8-k")), parse(q("h8-m")), parse(q("h8-f")));
      return { sal: "En " + q("h8-a") + " años tendrás ≈ " + fmt(r.gbFinal) + " GB · costo en la nube ≈ $" + fmt(r.costoTotal, 2), pasos: r.filas.map(function (f) { return "Año " + f.anio + ": " + fmt(f.gb) + " GB → $" + fmt(f.costo, 2); }).join("\n") + "\nDisco externo sugerido: al menos " + fmt(r.discoGB) + " GB (el doble, para tener espacio libre)", interp: k.cumple ? "✓ Cumples la regla 3-2-1: aunque falle un disco o te roben el equipo, tus archivos sobreviven." : "Todavía no cumples la regla 3-2-1: " + k.falta.join("; ") + ". Los precios son de ejemplo: compara los de tu país." };
    } };
  DEF.H9 = { html: '<p class="sim-nota">Valores de ejemplo con moneda genérica. Cámbialos por los de tu caso.</p><h4>Servidor propio</h4><div class="campos">' + campo("h9-c", "Costo de compra ($)", "24000") + campo("h9-v", "Vida útil (años)", "4") + campo("h9-l", "Electricidad y enfriamiento al mes ($)", "350") + campo("h9-m", "Mantenimiento y soporte al mes ($)", "600") + '</div><h4>Máquina virtual en la nube</h4><div class="campos">' + campo("h9-h", "Precio por hora ($)", "1,6") + campo("h9-n", "Horas encendida al mes", "730") + campo("h9-x", "Otros costos en la nube al mes (discos, tráfico) ($)", "150") + "</div>",
    calc: function (q) {
      var r = F.propioVsNube({ compra: parse(q("h9-c")), vida: parse(q("h9-v")), luz: parse(q("h9-l")), mant: parse(q("h9-m")), precioHora: parse(q("h9-h")), horas: parse(q("h9-n")), extraNube: parse(q("h9-x")) });
      return { sal: "Propio: $" + fmt(r.propio, 2) + " al mes · Nube: $" + fmt(r.nube, 2) + " al mes", pasos: "Propio = compra ÷ (vida × 12) + electricidad + mantenimiento\n= " + q("h9-c") + " ÷ " + fmt(parse(q("h9-v")) * 12) + " + " + q("h9-l") + " + " + q("h9-m") + "\nNube = precio por hora × horas + otros = " + q("h9-h") + " × " + q("h9-n") + " + " + q("h9-x"), interp: (r.conviene === "propio" ? "Con estos números conviene el servidor propio, si lo usas todo el mes y tienes quién lo mantenga." : r.conviene === "nube" ? "Con estos números conviene la nube." : "Cuestan lo mismo.") + " Recuerda lo que no sale en la cuenta: la nube se puede apagar cuando no se usa (prueba con menos horas) y crece en minutos; el servidor propio requiere comprar con anticipación y reponerlo si falla." };
    } };
  DEF.H10 = { html: '<div class="campos"><div class="campo" style="grid-column:1/-1"><label for="h10-u">Dirección web (URL)</label><input id="h10-u" type="text" value="https://www.ejemplo.com.mx/tienda/zapatos?color=rojo&talla=26#opiniones" autocomplete="off" spellcheck="false" style="width:100%"></div></div><p class="sim-nota">Prueba con direcciones sospechosas inventadas: <code>http://banco-seguro-verificar.com.login-cuenta.xyz/acceso</code> · <code>https://www.paypa1.com</code> · <code>http://192.0.2.15/premio</code></p>',
    calc: function (q) {
      var r = F.url(q("h10-u"));
      return { sal: "Dominio real: " + r.dominio + (r.alertas.length ? " · ⚠ " + r.alertas.length + " señal(es) de alerta" : " · sin señales de alerta evidentes"), pasos: "Protocolo: " + r.protocolo + "\nServidor completo: " + r.host + "\nSubdominio: " + (r.subdominio || "(ninguno)") + "\nDominio registrado: " + r.dominio + "\nExtensión (TLD): " + (r.tld || "—") + "\nPuerto: " + r.puerto + "\nRuta: " + r.ruta + "\nParámetros: " + (r.parametros.length ? r.parametros.map(function (p) { return p[0] + " = " + p[1]; }).join(" · ") : "(ninguno)") + "\nAncla: " + (r.ancla || "(ninguna)") + (r.alertas.length ? "\n\nSeñales de alerta:\n" + r.alertas.map(function (a) { return "⚠ " + a; }).join("\n") : ""), interp: "Lo que manda es el dominio registrado: lo que está justo antes de la extensión. «banco.com.ejemplo.xyz» pertenece a «ejemplo.xyz», no al banco. Que no haya alertas no garantiza que un sitio sea legítimo: ante la duda, escribe tú la dirección oficial." };
    } };
  DEF.H11 = { html: '<div class="campos">' + campo("h11-n", "Número de palabras", "6") + '<div class="campo"><label for="h11-s">Separador</label><select id="h11-s"><option value="-">guion (-)</option><option value=".">punto (.)</option><option value=" ">espacio</option><option value="_">guion bajo (_)</option></select></div><div class="campo"><label for="h11-d">Agregar un número al final</label><select id="h11-d"><option value="no">No</option><option value="si">Sí (2 cifras al azar)</option></select></div></div><p class="sim-nota">La frase se genera en tu navegador con un generador aleatorio seguro. No se guarda ni se envía a ningún lado.</p>',
    calc: function (q) {
      var r = F.frase(parse(q("h11-n")), q("h11-s")), bits = r.bits, fr = r.frase;
      if (q("h11-d") === "si") { var dd = Math.floor(aleatorioSeguro() * 100); fr += (q("h11-s") === " " ? " " : q("h11-s")) + (dd < 10 ? "0" : "") + dd; bits += Math.log2(100); }
      var comb = Math.pow(2, bits), t = function (v) { return duracion(comb / 2 / v); };
      return { sal: fr, pasos: "Lista de " + F.PALABRAS.length + " palabras · " + q("h11-n") + " palabras elegidas al azar" + (q("h11-d") === "si" ? " + un número de 2 cifras" : "") + "\nEntropía ≈ " + fmt(bits, 1) + " bits (" + q("h11-n") + " × log₂ " + F.PALABRAS.length + (q("h11-d") === "si" ? " + log₂ 100" : "") + ")\nCombinaciones ≈ " + comb.toExponential(2).replace(".", ",") + "\nTiempo promedio para adivinarla:\n• Ataque en línea a un sitio (≈ 100 intentos/s): " + t(100) + "\n• Base de datos robada con hash lento (≈ 10 000/s): " + t(1e4) + "\n• Base robada con hash rápido y muchas tarjetas gráficas (≈ 10 000 millones/s): " + t(1e10), interp: "Esta lista es pequeña (" + F.PALABRAS.length + " palabras) para que sea fácil de leer; las listas profesionales tienen 7 776 palabras. Por eso aquí conviene usar 6 o más palabras y agregar el número. Lo importante es que las elija el azar, no tú: «mi perro se llama fido» es mucho más débil. Para cuentas que no necesitas memorizar, deja que un gestor de contraseñas genere una contraseña larga al azar." };
    } };
  DEF.H13 = { html: '<p class="sim-nota">Estimación educativa con factores promedio (IEA 2020; M. Berners-Lee, 2020). Los valores reales varían mucho según el país, la red y el aparato.</p><div class="campos">' + campo("h13-v", "Horas de video al día", "2") + campo("h13-l", "Horas de videollamada al día", "0,5") + campo("h13-c", "Correos enviados al día", "10") + campo("h13-a", "Correos con adjunto al día", "2") + campo("h13-g", "GB de datos móviles al mes", "10") + campo("h13-n", "GB guardados en la nube", "100") + campo("h13-p", "Horas de pantalla (celular y PC) al día", "6") + "</div>",
    calc: function (q) {
      var r = F.huella({ video: parse(q("h13-v")), videollamada: parse(q("h13-l")), correos: parse(q("h13-c")), adjuntos: parse(q("h13-a")), gbMovil: parse(q("h13-g")), gbNube: parse(q("h13-n")), pantalla: parse(q("h13-p")) });
      var p = r.partes;
      return { sal: "≈ " + fmt(r.kgAnio) + " kg de CO₂ equivalente al año", pasos: "• Video: " + fmt(p.video / 1000) + " kg\n• Videollamadas: " + fmt(p.videollamada / 1000) + " kg\n• Correos: " + fmt(p.correos / 1000) + " kg\n• Datos móviles: " + fmt(p.movil / 1000) + " kg\n• Nube: " + fmt(p.nube / 1000) + " kg\n• Energía de tus pantallas: " + fmt(p.pantalla / 1000) + " kg", interp: "Equivale a recorrer unos " + fmt(r.kmAuto, 0) + " km en un auto de gasolina. La mayor parte de la huella digital está en fabricar los aparatos: usar el mismo celular más años es lo que más ayuda. Ver video en menor resolución en pantallas pequeñas y borrar archivos inútiles de la nube también suma." };
    } };

  function render(cont, id) {
    if (id === "H12") return renderH12(cont);
    var d = DEF[id]; if (!d) { cont.innerHTML = "<p>Herramienta no encontrada.</p>"; return; }
    var f = el("form", { "class": "panel calc", novalidate: "" });
    f.innerHTML = d.html + '<div class="botones"><button class="btn" type="submit">' + (id === "H11" ? "Generar otra" : "Calcular") + '</button></div><div class="salida" aria-live="polite"></div><div class="salida-pasos" hidden></div><p class="interp sim-nota"></p>';
    function q(k) { var e = f.querySelector("#" + k); return e ? e.value : ""; }
    function calcular(ev) {
      if (ev) ev.preventDefault();
      var sal = f.querySelector(".salida"), pas = f.querySelector(".salida-pasos"), it = f.querySelector(".interp");
      try { var r = d.calc(q); sal.className = "salida"; sal.textContent = r.sal; pas.hidden = false; pas.textContent = r.pasos; it.textContent = r.interp; }
      catch (e) { sal.className = "salida error-campo"; sal.textContent = e.message; pas.hidden = true; it.textContent = ""; }
    }
    f.addEventListener("submit", calcular);
    f.addEventListener("click", function (e) { var b = e.target.closest("[data-pon]"); if (b) { f.querySelector("#" + b.getAttribute("data-pon")).value = b.getAttribute("data-v"); calcular(); } });
    f.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") calcular(); });
    cont.appendChild(f); calcular();
  }
  function renderH12(cont) {
    var P = raiz.PROGRESO, marc = P ? P.revision() : {};
    var f = el("div", { "class": "panel calc" });
    f.innerHTML = '<p class="sim-nota">Marca lo que ya haces. Se guarda en tu progreso (solo en este navegador) y forma parte de tu plan de seguridad.</p><ul class="lista-check">' + F.REVISION.map(function (r) { return '<li><label style="font-weight:400"><input type="checkbox" data-r="' + r[0] + '"' + (marc[r[0]] ? " checked" : "") + "> " + escH(r[2]) + ' <span class="etq">' + ["", "prioridad baja", "prioridad media", "prioridad alta"][r[1]] + "</span></label></li>"; }).join("") + '</ul><div class="salida" aria-live="polite"></div><div class="barra"><i></i></div><div class="salida-pasos"></div><div class="botones"><button type="button" class="btn sec" onclick="window.print()">Imprimir mi plan</button></div>';
    function act() {
      var m = {}; f.querySelectorAll("input[data-r]").forEach(function (i) { m[i.getAttribute("data-r")] = i.checked; }); if (P) P.revision(m);
      var r = F.revision(m); f.querySelector(".salida").textContent = "Puntaje: " + r.pct + " % · " + r.nivel; f.querySelector(".barra i").style.width = r.pct + "%";
      f.querySelector(".salida-pasos").textContent = r.pendientes.length ? "Siguientes pasos (de mayor a menor prioridad):\n" + r.pendientes.slice(0, 6).map(function (p, k) { return (k + 1) + ". " + p[2]; }).join("\n") : "¡Completaste toda la lista! Revísala de nuevo cada 6 meses.";
    }
    f.addEventListener("change", act); cont.appendChild(f); act();
  }

  var API = { F: F, NUM: NUM, DEF: DEF, U: U, render: render };
  raiz.NUM = NUM; raiz.HERR = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
