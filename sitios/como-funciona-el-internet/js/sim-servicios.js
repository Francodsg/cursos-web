// Simulaciones de servicios: S18 (viaje de un correo), S19 (algoritmo del feed), S20 (streaming adaptativo),
// S21 (cascada de carga de una página) y S23 (dominio, DNS y hosting).
(function () {
  "use strict";
  var S = window.SIMS, U = S._U, esc = U.esc;

  // ---------- S18. El viaje de un correo y el filtro de spam ----------
  S.S18 = function (c) {
    var SEN = [["spf", "El dominio del remitente autoriza a su servidor (SPF pasa)", -2, true], ["dkim", "Tiene firma DKIM válida", -2, true], ["urg", "Asunto con urgencia o premio («¡GANASTE!», «URGENTE»)", 2, false], ["enl", "Enlace a un dominio registrado hace pocos días", 3, false], ["zip", "Adjunto comprimido inesperado (.zip)", 2, false], ["masivo", "Enviado a miles de buzones a la vez", 3, false], ["rep", "La IP del remitente aparece en listas de spam", 4, false], ["conocido", "El destinatario ya ha escrito antes a este remitente", -3, false]];
    var PRE = { ana: ["Ana a Luis: «Notas de la reunión»", { spf: 1, dkim: 1, conocido: 1 }], banco: ["«Banco»: «URGENTE: verifique su cuenta»", { urg: 1, enl: 1, masivo: 1, rep: 1 }], promo: ["Tienda: boletín de ofertas al que te suscribiste", { spf: 1, dkim: 1, masivo: 1 }] };
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var pre = U.seleccion(ctrl, "s18-p", "Mensaje de ejemplo", Object.keys(PRE).map(function (k) { return [k, PRE[k][0]]; }), "ana", function (v) { marcar(PRE[v][1]); });
    var lista = U.el("ul", { "class": "lista-check" }); c.appendChild(lista);
    lista.innerHTML = SEN.map(function (s) { return '<li><label style="font-weight:400"><input type="checkbox" data-s="' + s[0] + '"> ' + esc(s[1]) + ' <span class="etq">' + (s[2] > 0 ? "+" : "") + s[2] + "</span></label></li>"; }).join("");
    var dib = U.el("div"); c.appendChild(dib);
    var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var reg = U.el("div", { "class": "registro", "aria-live": "polite" }); c.appendChild(reg);
    var PASOS = ["Tu app", "Servidor de envío", "DNS: registro MX", "Servidor destino + filtro", "Buzón"];
    function marcar(m) { lista.querySelectorAll("input").forEach(function (i) { i.checked = !!m[i.getAttribute("data-s")]; }); dibujar(-1); }
    function puntaje() { var p = 0; lista.querySelectorAll("input").forEach(function (i) { if (i.checked) p += SEN.filter(function (s) { return s[0] === i.getAttribute("data-s"); })[0][2]; }); return p; }
    function dibujar(k, spam) {
      var sv = U.svg("0 0 520 110", "Viaje de un correo de servidor en servidor");
      PASOS.forEach(function (p, i) { var x = 5 + i * 103, act = i <= k, fin = i === 4 && k >= 4; sv += '<rect x="' + x + '" y="25" width="95" height="50" rx="8" fill="' + (act ? (fin && spam ? "var(--warn-bg)" : "var(--accent-soft)") : "var(--panel)") + '" stroke="' + (act ? "var(--accent)" : "var(--line)") + '" stroke-width="2"/><text x="' + (x + 47) + '" y="54" text-anchor="middle" font-size="10">' + esc(fin && spam ? "Carpeta de spam" : p) + "</text>" + (i < 4 ? '<line x1="' + (x + 95) + '" y1="50" x2="' + (x + 103) + '" y2="50" stroke="var(--senal)" stroke-width="3"/>' : ""); });
      dib.innerHTML = sv + "</svg>";
    }
    U.boton(bt, "Enviar el correo", function () {
      var p = puntaje(), spam = p >= 4, k = 0, lineas = [
        "1. Tu app entrega el mensaje a tu servidor de envío (SMTP, puerto 587, cifrado).",
        "2. Tu servidor pregunta al DNS: ¿cuál es el MX del dominio destino? → mx1.destino.mx (prioridad 10).",
        "3. Tu servidor se conecta por SMTP con TLS a mx1.destino.mx y le entrega el mensaje.",
        "4. El filtro calcula el puntaje de spam: " + p + " (límite: 4) → " + (spam ? "SPAM." : "parece legítimo."),
        "5. " + (spam ? "El mensaje va a la carpeta de spam (o se rechaza si DMARC lo indica)." : "El mensaje llega a la bandeja de entrada; el destinatario lo lee con IMAP o en el correo web.")
      ];
      reg.textContent = "";
      (function sig() { if (k >= lineas.length) return; dibujar(k, spam); reg.textContent += lineas[k] + "\n"; k++; U.luego(sig, 600); })();
    });
    marcar(PRE.ana[1]); reg.textContent = "Elige un mensaje o marca las señales y pulsa «Enviar el correo».";
  };
  // ---------- S19. El algoritmo del feed ----------
  S.S19 = function (c) {
    var POSTS = [
      { t: "Foto de cumpleaños de tu prima", amigo: 1, inter: 0.7, tiempo: 0.3, nuevo: 0.9, emocion: 0.2, tipo: "amigos" },
      { t: "Video viral de un perrito que baila", amigo: 0, inter: 0.4, tiempo: 0.9, nuevo: 0.7, emocion: 0.4, tipo: "entretenimiento" },
      { t: "Noticia indignante (titular exagerado)", amigo: 0, inter: 0.5, tiempo: 0.6, nuevo: 0.8, emocion: 1, tipo: "polémica" },
      { t: "Tutorial de matemáticas de un canal que sigues", amigo: 0, inter: 0.3, tiempo: 0.5, nuevo: 0.4, emocion: 0.1, tipo: "aprendizaje" },
      { t: "Publicación de tu mejor amigo sobre su examen", amigo: 1, inter: 0.9, tiempo: 0.2, nuevo: 0.5, emocion: 0.3, tipo: "amigos" },
      { t: "Video corto de un reto peligroso", amigo: 0, inter: 0.3, tiempo: 0.8, nuevo: 0.9, emocion: 0.8, tipo: "polémica" },
      { t: "Foto de paisaje de una cuenta de viajes", amigo: 0, inter: 0.2, tiempo: 0.4, nuevo: 0.3, emocion: 0.2, tipo: "entretenimiento" },
      { t: "Anuncio de tenis que miraste ayer", amigo: 0, inter: 0.1, tiempo: 0.3, nuevo: 1, emocion: 0.1, tipo: "anuncio" }
    ];
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var W = {};
    [["amigo", "Peso: que sea de amigos", 3], ["inter", "Peso: tus interacciones pasadas", 2], ["tiempo", "Peso: tiempo que la gente lo ve", 3], ["nuevo", "Peso: novedad", 1], ["emocion", "Peso: emoción fuerte (enojo, sorpresa)", 2]].forEach(function (p) { W[p[0]] = U.rango(ctrl, "s19-" + p[0], p[1], 0, 5, 1, p[2], null, pintar); });
    var vista = U.el("div"); c.appendChild(vista); var lec = U.lectura(c);
    function pintar() {
      var lista = POSTS.map(function (p) { var s = 0; Object.keys(W).forEach(function (k) { s += W[k].valor() * p[k]; }); return { p: p, s: s }; }).sort(function (a, b) { return b.s - a.s; });
      vista.innerHTML = '<ol class="lista-check">' + lista.slice(0, 5).map(function (x, i) { return "<li><b>" + (i + 1) + ".</b> " + esc(x.p.t) + ' <span class="etq">' + x.p.tipo + '</span> <span class="estado">puntaje ' + U.fmt(x.s, 1) + "</span></li>"; }).join("") + '</ol><p class="sim-nota">No aparecen: ' + lista.slice(5).map(function (x) { return esc(x.p.t); }).join(" · ") + "</p>";
      var top = lista.slice(0, 5), pol = top.filter(function (x) { return x.p.tipo === "polémica"; }).length, am = top.filter(function (x) { return x.p.tipo === "amigos"; }).length;
      lec.textContent = "En tu feed: " + am + " de amigos, " + pol + " polémica(s). " + (pol >= 2 ? "Al premiar el tiempo visto y la emoción, sube el contenido extremo." : am === 2 ? "Al premiar a los amigos y tus interacciones, ves más a las personas cercanas." : "Prueba subir el peso de la emoción o del tiempo visto y mira qué pasa.");
    }
    pintar();
  };
  // ---------- S20. Streaming adaptativo ----------
  S.S20 = function (c) {
    var ESC = [[0.3, "240p"], [1, "480p"], [3, "720p"], [6, "1080p"], [18, "4K"]], SEG = 4;
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var bw = U.rango(ctrl, "s20-b", "Tu ancho de banda ahora", 0.5, 30, 0.5, 8, function (v) { return U.fmt(v) + " Mbps"; });
    var dib = U.el("div"); c.appendChild(dib); var bt = U.el("div", { "class": "botones" }); c.appendChild(bt); var lec = U.lectura(c);
    var st, id = null;
    function reiniciar() { st = { t: 0, buf: 0, nivel: 0, desc: 0, segBits: ESC[0][0] * SEG, visto: 0, pausas: 0, enPausa: true, hist: [], datos: 0 }; }
    function elegir() { var b = bw.valor() * 0.8, n = 0; ESC.forEach(function (e, i) { if (e[0] <= b) n = i; }); if (st.buf < 6) n = Math.min(n, st.nivel + 1); if (st.buf < 3) n = Math.min(n, 1); return n; }
    function paso() {
      var dt = 0.5; st.t += dt;
      // descarga del segmento actual
      st.desc += bw.valor() * dt; st.datos += bw.valor() * dt;
      var falta = (st.segBits - st.desc) / bw.valor();
      if (falta > st.buf * 0.6 && st.nivel > 0) { var n2 = elegir(); if (n2 < st.nivel) { st.nivel = n2; st.segBits = ESC[n2][0] * SEG; st.desc = 0; } }
      if (st.desc >= st.segBits && st.buf < 40) { st.buf += SEG; st.desc = 0; st.nivel = elegir(); st.segBits = ESC[st.nivel][0] * SEG; }
      // reproducción
      if (st.enPausa) { if (st.buf >= 4) st.enPausa = false; }
      else if (st.buf >= dt) { st.buf -= dt; st.visto += dt; }
      else { st.enPausa = true; st.pausas++; }
      st.hist.push([st.enPausa ? -1 : st.nivel, st.buf]); if (st.hist.length > 120) st.hist.shift();
      pintar();
    }
    function pintar() {
      var sv = U.svg("0 0 520 190", "Gráfica de la calidad del video y el búfer en el tiempo"), h = st.hist, w = 500 / 120;
      sv += '<text x="10" y="14" font-size="11">Calidad (barras) y búfer (línea) en los últimos 60 s</text>';
      ESC.forEach(function (e, i) { sv += '<text x="0" y="' + (150 - i * 26) + '" font-size="9" fill="var(--muted)">' + e[1] + "</text>"; });
      h.forEach(function (p, i) { var x = 32 + i * w * 0.94; if (p[0] < 0) sv += '<rect x="' + x.toFixed(1) + '" y="40" width="' + (w * 0.9).toFixed(1) + '" height="120" fill="var(--no)" fill-opacity=".25"/>'; else sv += '<rect x="' + x.toFixed(1) + '" y="' + (160 - (p[0] + 1) * 26) + '" width="' + (w * 0.9).toFixed(1) + '" height="' + ((p[0] + 1) * 26) + '" fill="var(--accent)" fill-opacity=".55"/>'; });
      sv += '<polyline fill="none" stroke="var(--paq)" stroke-width="2" points="' + h.map(function (p, i) { return (32 + i * w * 0.94).toFixed(1) + "," + (160 - Math.min(40, p[1]) * 3).toFixed(1); }).join(" ") + '"/><text x="32" y="182" font-size="10" fill="var(--no)">■ pausa para cargar</text><text x="170" y="182" font-size="10" fill="var(--paq)">— búfer (segundos)</text></svg>';
      dib.innerHTML = sv;
      lec.textContent = (st.enPausa ? "⏸ Cargando… (búfer vacío)" : "▶ Reproduciendo en " + ESC[st.nivel][1]) + " · búfer: " + U.fmt(st.buf, 1) + " s · pausas: " + st.pausas + " · datos usados: " + U.fmt(st.datos / 8, 1) + " MB\nBaja el ancho de banda a 2 Mbps: el reproductor baja la calidad para no detenerse. Bájalo a 0,5: el búfer se vacía.";
    }
    U.boton(bt, "▶ Reproducir / ⏸ Pausar simulación", function () { if (id) { U.parar(id); id = null; } else id = U.cada(paso, 250); });
    U.boton(bt, "Reiniciar", function () { reiniciar(); pintar(); }, true);
    reiniciar(); pintar(); id = U.cada(paso, 250);
  };
  // ---------- S21. Cascada de carga de una página ----------
  S.S21 = function (c) {
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var ping = U.rango(ctrl, "s21-p", "Latencia (ida y vuelta)", 5, 300, 5, 50, function (v) { return v + " ms"; }, pintar);
    var bw = U.rango(ctrl, "s21-b", "Ancho de banda", 1, 500, 1, 50, function (v) { return v + " Mbps"; }, pintar);
    var vis = U.seleccion(ctrl, "s21-v", "Visita", [["1", "Primera visita (sin caché)"], ["2", "Segunda visita (con caché)"]], "1", pintar);
    var pro = U.seleccion(ctrl, "s21-q", "Protocolo", [["h2", "HTTP/2 sobre TCP + TLS 1.3"], ["h3", "HTTP/3 sobre QUIC"]], "h2", pintar);
    var dib = U.el("div"); c.appendChild(dib); var lec = U.lectura(c);
    function pintar() {
      var r = ping.valor(), mbps = bw.valor(), cache = vis.value === "2", q = pro.value === "h3", t = 0, filas = [];
      function tx(kb) { return kb * 8 / 1000 / mbps * 1000; }
      function fila(n, ini, dur, col) { filas.push([n, ini, dur, col]); return ini + dur; }
      t = fila("DNS", 0, cache ? 0 : r * 0.6, "var(--paq)");
      if (q) t = fila("Conexión + cifrado (QUIC)", t, cache ? 0 : r, "var(--senal)");
      else { t = fila("Conexión TCP", t, cache ? 0 : r, "var(--senal)"); t = fila("Cifrado TLS", t, cache ? 0 : r, "var(--accent)"); }
      t = fila("HTML (petición + servidor + descarga)", t, r + 40 + tx(60), "var(--ok)");
      var css = fila("CSS y JavaScript (en paralelo)", t, r + (cache ? 0 : tx(400)), "var(--warn-line)");
      var img = fila("Imágenes y fuentes (en paralelo)", t + 10, r + (cache ? tx(20) : tx(1800)), "var(--muted)");
      var fin = fila("Dibujar la página", Math.max(css, t + 10), 60, "var(--nodo)");
      var tot = Math.max(fin, img), esc2 = 440 / Math.max(tot, 1);
      var sv = U.svg("0 0 520 " + (filas.length * 26 + 30), "Cascada de carga de una página");
      filas.forEach(function (f, i) { var y = 8 + i * 26; sv += '<text x="0" y="' + (y + 14) + '" font-size="10">' + esc(f[0]) + '</text><rect x="' + (75 + f[1] * esc2).toFixed(1) + '" y="' + (y + 16) + '" width="' + Math.max(1.5, f[2] * esc2).toFixed(1) + '" height="7" rx="2" fill="' + f[3] + '"/>'; });
      dib.innerHTML = sv + '<text x="75" y="' + (filas.length * 26 + 24) + '" font-size="11">0 ms</text><text x="515" y="' + (filas.length * 26 + 24) + '" font-size="11" text-anchor="end">' + U.fmt(tot, 0) + " ms</text></svg>";
      var viajes = (cache ? 0 : (q ? 1.6 : 2.6)) + 3;
      lec.textContent = "Tiempo total ≈ " + U.fmt(tot, 0) + " ms (" + U.fmt(tot / 1000, 2) + " s). Viajes de ida y vuelta antes y durante la carga: ≈ " + U.fmt(viajes, 1) + ".\nPágina: 60 KB de HTML, 400 KB de CSS/JS y 1,8 MB de imágenes." + (cache ? " Con caché casi todo viene de tu navegador (respuestas 304)." : "") + "\nPrueba: sube la latencia a 250 ms y compara con subir el ancho de banda a 500 Mbps. ¿Qué importa más?";
    }
    pintar();
  };
  // ---------- S23. Dominio + DNS + hosting ----------
  S.S23 = function (c) {
    var IP = "203.0.113.25";
    var MIS = [
      ["libre", "Configuración libre", null],
      ["m1", "Misión 1: «No se encontró el servidor»", { dom: "ok", ns: "reg", a: "no", www: "cname", tls: "ok", host: "ok" }],
      ["m2", "Misión 2: www no funciona", { dom: "ok", ns: "reg", a: "ok", www: "no", tls: "ok", host: "ok" }],
      ["m3", "Misión 3: aparece la página de otra persona", { dom: "ok", ns: "reg", a: "viejo", www: "cname", tls: "ok", host: "ok" }],
      ["m4", "Misión 4: cambié los NS y nada funciona", { dom: "ok", ns: "host", a: "ok", www: "cname", tls: "ok", host: "ok" }],
      ["m5", "Misión 5: «Tu conexión no es privada»", { dom: "ok", ns: "reg", a: "ok", www: "cname", tls: "venc", host: "ok" }],
      ["m6", "Misión 6: error 404 y dominio por vencer", { dom: "venc", ns: "reg", a: "ok", www: "cname", tls: "ok", host: "sinindex" }]
    ];
    var ctrl = U.el("div", { "class": "sim-controles" }); c.appendChild(ctrl);
    var mis = U.seleccion(ctrl, "s23-m", "Escenario", MIS.map(function (m) { return [m[0], m[1]]; }), "m1", function (v) { cargar(v); });
    var C = {};
    C.dom = U.seleccion(ctrl, "s23-d", "Dominio mipanaderia.ejemplo", [["ok", "Registrado y vigente"], ["venc", "Vencido (no se renovó)"]], "ok", pintar);
    C.ns = U.seleccion(ctrl, "s23-n", "Servidores de nombres (NS)", [["reg", "Los del registrador (ahí editas los registros)"], ["host", "Los del hosting (pero los registros siguen en el registrador)"], ["mal", "Mal escritos"]], "reg", pintar);
    C.a = U.seleccion(ctrl, "s23-a", "Registro A de @", [["no", "Sin registro"], ["ok", "A → " + IP + " (tu hosting)"], ["viejo", "A → 198.51.100.7 (servidor anterior)"]], "ok", pintar);
    C.www = U.seleccion(ctrl, "s23-w", "Registro de www", [["no", "Sin registro"], ["cname", "CNAME → mipanaderia.ejemplo"]], "cname", pintar);
    C.tls = U.seleccion(ctrl, "s23-t", "Certificado TLS", [["ok", "Vigente para el dominio y www"], ["solo", "Solo para el dominio (sin www)"], ["venc", "Vencido"], ["no", "Sin certificado"]], "ok", pintar);
    C.host = U.seleccion(ctrl, "s23-h", "Hosting", [["ok", "Activo, con index.html"], ["sinindex", "Activo, pero sin index.html"], ["susp", "Suspendido por falta de pago"]], "ok", pintar);
    var url = U.seleccion(ctrl, "s23-u", "Dirección que escribes", [["raiz", "https://mipanaderia.ejemplo"], ["www", "https://www.mipanaderia.ejemplo"]], "raiz", pintar);
    var dib = U.el("div"); c.appendChild(dib); var lec = U.lectura(c);
    function v(k) { return C[k].value; }
    function cargar(id) { var m = MIS.filter(function (x) { return x[0] === id; })[0]; if (m && m[2]) Object.keys(m[2]).forEach(function (k) { C[k].value = m[2][k]; }); pintar(); }
    function probar(nombre) {
      // devuelve [pasos, mensaje final, ok]
      var p = [];
      if (v("dom") === "venc") return [[["DNS", false]], "No se encontró el servidor: el dominio venció. Renuévalo en tu registrador (y activa la renovación automática).", false];
      if (v("ns") === "mal") return [[["DNS", false]], "No se encontró el servidor: los NS no existen, nadie responde por el dominio. Corrige los servidores de nombres.", false];
      if (v("ns") === "host") return [[["DNS", false]], "No se encontró el servidor: los NS apuntan al hosting, pero tus registros están en el registrador. Vuelve a poner los NS del registrador o copia los registros al hosting.", false];
      var reg = nombre === "www" ? (v("www") === "cname" ? v("a") : "no") : v("a");
      if (reg === "no") return [[["DNS", false]], nombre === "www" ? "No se encontró el servidor para www: falta el CNAME de www." : "No se encontró el servidor: falta el registro A del dominio.", false];
      p.push(["DNS", true]);
      if (reg === "viejo") return [p.concat([["Servidor", false]]), "Carga la página del servidor anterior (198.51.100.7): el registro A apunta a otra IP. Cámbialo a " + IP + " y espera el TTL.", false];
      if (v("host") === "susp") return [p.concat([["Servidor", false]]), "El servidor responde «cuenta suspendida»: paga o renueva el hosting.", false];
      p.push(["Servidor", true]);
      var t = v("tls");
      if (t === "no" || t === "venc" || (t === "solo" && nombre === "www")) return [p.concat([["TLS", false]]), "«Tu conexión no es privada»: " + (t === "no" ? "no hay certificado; actívalo (Let's Encrypt es gratis)." : t === "venc" ? "el certificado venció; activa la renovación automática." : "el certificado no cubre www; inclúyelo."), false];
      p.push(["TLS", true]);
      if (v("host") === "sinindex") return [p.concat([["Página", false]]), "Error 404: el hosting no tiene index.html en la carpeta principal. Sube tu página con ese nombre.", false];
      p.push(["Página", true]);
      return [p, "✓ ¡Tu sitio carga con el candado!", true];
    }
    function pintar() {
      var nombre = url.value, r = probar(nombre), pasos = ["DNS", "Servidor", "TLS", "Página"];
      var est = {}; r[0].forEach(function (x) { est[x[0]] = x[1]; });
      var etq = { DNS: "DNS (nombre → IP)", Servidor: "Hosting", TLS: "Candado TLS", Página: "index.html" };
      var sv = U.svg("0 0 560 120", "Camino del navegador al sitio") + '<rect x="4" y="38" width="80" height="44" rx="8" fill="none" stroke="currentColor"/><text x="44" y="64" font-size="11" text-anchor="middle">Navegador</text>';
      pasos.forEach(function (p, i) { var x = 112 + i * 112, s = est[p], col = s === true ? "var(--ok)" : s === false ? "var(--no)" : "var(--muted)";
        sv += '<line x1="' + (x - 26) + '" y1="60" x2="' + x + '" y2="60" stroke="' + col + '" stroke-width="2"/><rect x="' + x + '" y="34" width="92" height="52" rx="8" fill="' + col + '" fill-opacity=".15" stroke="' + col + '"/><text x="' + (x + 46) + '" y="57" font-size="9.5" text-anchor="middle">' + esc(etq[p]) + '</text><text x="' + (x + 46) + '" y="75" font-size="13" text-anchor="middle" fill="' + col + '">' + (s === true ? "✓" : s === false ? "✗" : "—") + "</text>"; });
      dib.innerHTML = sv + "</svg>";
      var otro = probar(nombre === "www" ? "raiz" : "www");
      lec.textContent = (nombre === "www" ? "https://www.mipanaderia.ejemplo" : "https://mipanaderia.ejemplo") + "\n" + r[1] + "\n\nLa otra dirección (" + (nombre === "www" ? "sin www" : "con www") + "): " + (otro[2] ? "también carga ✓" : "falla ✗") + "." + (r[2] && otro[2] && mis.value !== "libre" ? "\n🎉 Misión resuelta: el sitio carga con y sin www." : "");
    }
    cargar("m1");
  };
})();
