// Simuladores de sistema, redes y seguridad: S12 Viaje de un paquete, S13 Planificador de procesos,
// S14 Medidor de contraseñas, S15 Detector de phishing, S16 Asistente de diagnóstico y S17 Terminal Linux.
(function () {
  "use strict";
  var U = window.SIMU, SIMS = window.SIMS, N = window.NUM, esc = U.esc;

  // ---------- S12 Viaje de un paquete ----------
  var NODOS = [["Tu equipo", 40, 110], ["Router de casa", 140, 110], ["Proveedor", 240, 110], ["Router A", 340, 50], ["Router B", 340, 170], ["Router C", 440, 110], ["Servidor", 530, 110]];
  var RUTAS = [[0, 1, 2, 3, 5, 6], [0, 1, 2, 4, 5, 6]];
  SIMS.S12 = function (cont) {
    var txt = "HOLA MUNDO", paq = [], t = 0, perdida = false, M = U.marco(cont, "0 0 580 230", "Paquetes viajando por varios routers");
    function crear() { var trozos = txt.match(/.{1,3}/g) || [""]; paq = trozos.map(function (d, i) { return { n: i + 1, d: d, ruta: RUTAS[i % 2], p: -i * 0.6 - Math.random() * 0.4, perdido: perdida && i === 1, reenviado: false }; }); t = 0; }
    function pos(q) { var r = q.ruta, x = Math.max(0, Math.min(r.length - 1, q.p)), i = Math.floor(x), f = x - i, a = NODOS[r[i]], b = NODOS[r[Math.min(i + 1, r.length - 1)]]; return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
    function pintar() {
      var s = ""; [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5], [5, 6]].forEach(function (e) { s += '<line x1="' + NODOS[e[0]][1] + '" y1="' + NODOS[e[0]][2] + '" x2="' + NODOS[e[1]][1] + '" y2="' + NODOS[e[1]][2] + '" style="stroke:var(--line)" stroke-width="3"/>'; });
      NODOS.forEach(function (n) { s += '<circle cx="' + n[1] + '" cy="' + n[2] + '" r="16" style="fill:var(--panel2);stroke:currentColor" stroke-width="2"/><text x="' + n[1] + '" y="' + (n[2] + 34) + '" font-size="11" text-anchor="middle" fill="currentColor">' + n[0] + "</text>"; });
      paq.forEach(function (q) { if (q.p < 0 || (q.perdido && q.p > 2.5 && !q.reenviado)) return; var p = pos(q); s += '<rect x="' + (p[0] - 16) + '" y="' + (p[1] - 26) + '" width="32" height="18" rx="4" style="fill:' + (q.reenviado ? "var(--volt)" : "var(--accent)") + '"/><text x="' + p[0] + '" y="' + (p[1] - 13) + '" font-size="11" text-anchor="middle" fill="#fff">' + q.n + "</text>"; });
      M.svg.innerHTML = s;
      var llegados = paq.filter(function (q) { return q.p >= q.ruta.length - 1; }).sort(function (a, b) { return a.n - b.n; });
      M.lec.textContent = "Mensaje: «" + txt + "» → " + paq.length + " paquetes: " + paq.map(function (q) { return "[" + q.n + ":" + q.d + "]"; }).join(" ") + "\nOrden de llegada: " + paq.filter(function (q) { return q.p >= q.ruta.length - 1; }).map(function (q) { return q.n; }).join(", ") + "\nRearmado en el servidor: «" + llegados.map(function (q) { return q.d; }).join("") + "»" + (llegados.length === paq.length ? " ✓ completo" : "") + (perdida ? "\nEl paquete 2 se perdió en el camino: el servidor nota que falta y pide que se reenvíe (lo hace el protocolo TCP)." : "");
    }
    var id = "s12" + Math.random().toString(36).slice(2, 6), f = U.el("div", "ctrl", '<label for="' + id + '">Mensaje (hasta 24 letras)</label><input id="' + id + '" type="text" maxlength="24" value="' + txt + '" style="width:100%">');
    M.ctr.appendChild(f); f.querySelector("input").oninput = function (e) { txt = e.target.value.toUpperCase() || "HOLA"; crear(); pintar(); };
    var bb = U.el("div", "botones"); M.ctr.appendChild(bb);
    U.boton(bb, "Enviar", function () { perdida = false; crear(); }, "");
    U.boton(bb, "Enviar perdiendo un paquete", function () { perdida = true; crear(); });
    U.bucle(M.svg, function (dt) { var mov = false; paq.forEach(function (q) { var fin = q.ruta.length - 1; if (q.p < fin) { q.p = Math.min(fin, q.p + dt * (U.reducido ? 20 : 1.4) * (0.8 + (q.n % 3) * 0.2)); mov = true; } if (q.perdido && !q.reenviado && q.p >= fin) { q.reenviado = true; q.p = -0.5; q.ruta = RUTAS[0]; } }); if (mov) pintar(); });
    crear(); pintar();
  };

  // ---------- S13 Planificador de procesos ----------
  U.planificar = function (procs, quantum) { // turno rotativo: devuelve la secuencia de turnos
    var cola = procs.map(function (p) { return { n: p[0], r: p[1] }; }), sec = [], t = 0, fin = {};
    while (cola.length && sec.length < 500) { var p = cola.shift(), u = Math.min(quantum, p.r); sec.push([p.n, u]); t += u; p.r -= u; if (p.r > 0) cola.push(p); else fin[p.n] = t; }
    return { sec: sec, fin: fin, total: t };
  };
  SIMS.S13 = function (cont) {
    var procs = [["Música", 4], ["Navegador", 9], ["Juego", 12], ["Antivirus", 5]], q = 2, M = U.marco(cont, "0 0 560 170", "Turnos del procesador entre programas");
    var COL = { "Música": "var(--accent)", "Navegador": "var(--ok)", "Juego": "var(--volt)", "Antivirus": "var(--no)" };
    function pintar() {
      var r = U.planificar(procs, q), x = 10, esc5 = 540 / r.total, s = "";
      r.sec.forEach(function (t) { s += '<rect x="' + x.toFixed(1) + '" y="70" width="' + (t[1] * esc5 - 1).toFixed(1) + '" height="40" style="fill:' + COL[t[0]] + '"/>'; x += t[1] * esc5; });
      procs.forEach(function (p, i) { s += '<rect x="' + (10 + i * 135) + '" y="15" width="14" height="14" style="fill:' + COL[p[0]] + '"/><text x="' + (30 + i * 135) + '" y="27" font-size="12" fill="currentColor">' + p[0] + " (" + p[1] + " ms)</text>"; });
      s += '<text x="10" y="135" font-size="12" fill="currentColor">0 ms</text><text x="550" y="135" font-size="12" text-anchor="end" fill="currentColor">' + r.total + " ms</text>";
      M.svg.innerHTML = s;
      M.lec.textContent = "Turno (quantum) de " + q + " ms · " + r.sec.length + " cambios de turno.\nTerminan en: " + procs.map(function (p) { return p[0] + " " + r.fin[p[0]] + " ms"; }).join(" · ") + "\nCon turnos cortos todos avanzan «a la vez» y la música no se corta; con turnos largos un programa puede hacer esperar a los demás.";
    }
    U.rango(M.ctr, { et: "Duración de cada turno", min: 1, max: 12, val: q, fmt: function (x) { return x + " ms"; }, cambio: function (x) { q = x; pintar(); } });
    pintar();
  };

  // ---------- S14 Medidor de contraseñas ----------
  var COMUNES = ["123456", "password", "contraseña", "qwerty", "12345678", "111111", "abc123", "123456789", "iloveyou", "admin", "000000", "1234", "12345", "hola123", "perro123", "futbol", "amor", "teamo", "dragon", "monkey", "letmein", "superman", "batman", "mexico", "españa", "argentina", "colombia"];
  U.fuerza = function (pw) {
    var tam = 0; if (/[a-zñ]/.test(pw)) tam += 27; if (/[A-ZÑ]/.test(pw)) tam += 27; if (/[0-9]/.test(pw)) tam += 10; if (/[^a-zA-Z0-9ñÑ]/.test(pw)) tam += 33;
    var bits = pw.length * Math.log2(Math.max(tam, 1)), avisos = [];
    var baja = pw.toLowerCase();
    if (COMUNES.some(function (c) { return baja.indexOf(c) >= 0; })) { bits = Math.min(bits, 10); avisos.push("Contiene una contraseña de las más usadas: se adivina en segundos."); }
    if (/(.)\1\1/.test(pw)) { bits -= 8; avisos.push("Tiene un carácter repetido tres veces o más."); }
    if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/i.test(pw)) { bits -= 10; avisos.push("Tiene una secuencia fácil (1234, abcd, qwer…)."); }
    if (/(19|20)\d\d/.test(pw)) { bits -= 6; avisos.push("Parece incluir un año: los atacantes prueban fechas."); }
    if (pw.length < 12) avisos.push("Es corta: usa al menos 12 caracteres; mejor, una frase de 4 palabras o más.");
    bits = Math.max(0, bits);
    var intentos = Math.pow(2, bits) / 2, seg = intentos / 1e10; // 10 000 millones de intentos por segundo
    var nivel = bits < 28 ? 0 : bits < 45 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
    return { bits: bits, seg: seg, nivel: nivel, avisos: avisos };
  };
  function duracion(s) { if (s < 1) return "menos de un segundo"; if (s < 3600) return N.fmt(s / 60, 1) + " minutos"; if (s < 86400 * 365) return N.fmt(s / 86400, 1) + " días"; var a = s / 86400 / 365; return a > 1e9 ? "más de mil millones de años" : N.fmt(a, 0) + " años"; }
  SIMS.S14 = function (cont) {
    var id = "s14" + Math.random().toString(36).slice(2, 6);
    var w = U.el("div", "", '<div class="recuadro aviso"><p>Este medidor funciona solo dentro de tu navegador: no envía ni guarda lo que escribes. Aun así, <b>no escribas tus contraseñas reales</b>; prueba con ejemplos parecidos.</p></div><label for="' + id + '">Contraseña de prueba</label><input id="' + id + '" type="text" autocomplete="off" spellcheck="false" value="perro123" style="width:100%;max-width:28rem"><div class="barra fuerza"><i></i></div><div class="sim-lectura" aria-live="polite"></div><div class="botones"></div>');
    cont.appendChild(w);
    var inp = w.querySelector("input"), bar = w.querySelector(".fuerza i"), lec = w.querySelector(".sim-lectura"), bb = w.querySelector(".botones");
    var NIV = [["Muy débil", "var(--no)"], ["Débil", "var(--no)"], ["Regular", "var(--volt)"], ["Fuerte", "var(--ok)"], ["Muy fuerte", "var(--ok)"]];
    function pintar() { var r = U.fuerza(inp.value); bar.style.width = (10 + r.nivel * 22.5) + "%"; bar.style.background = NIV[r.nivel][1]; lec.textContent = NIV[r.nivel][0] + " · ≈ " + N.fmt(r.bits, 0) + " bits de entropía\nTiempo estimado para adivinarla con una computadora potente: " + duracion(r.seg) + (r.avisos.length ? "\n• " + r.avisos.join("\n• ") : "\n✓ Sin problemas evidentes. Recuerda: una contraseña distinta para cada sitio y activa la verificación en dos pasos."); }
    inp.addEventListener("input", pintar);
    [["perro123", "perro123"], ["P3rr0!", "P3rr0!"], ["frase", "cafe-tortuga-lluvia-violin"], ["mezcla", "Mi-gato-Come-7-Tacos!"]].forEach(function (e) { U.boton(bb, "Probar «" + e[1] + "»", function () { inp.value = e[1]; pintar(); }); });
    pintar();
  };

  // ---------- S15 Detector de phishing ----------
  var MENSAJES = [
    { de: "Banco Nacional <alertas@banco-nacional-seguridad.info>", asunto: "Su cuenta será bloqueada en 24 horas", txt: "Detectamos actividad inusual. Ingrese de inmediato aquí para verificar su identidad: http://banco-nacional.verifica-ya.info", fraude: true, por: "Urgencia, amenaza de bloqueo y un enlace a un dominio que no es el del banco (verifica-ya.info)." },
    { de: "Paquetería Rápida <envios@paqueteria-rapida.com>", asunto: "Tu pedido 48213 va en camino", txt: "Tu paquete llegará el jueves. Puedes seguirlo desde la app oficial o en paqueteria-rapida.com con tu número de guía.", fraude: false, por: "No pide datos ni pagos, no presiona y te manda a la app o al sitio oficial que tú mismo escribes." },
    { de: "SMS: +52 55 0000 1234", asunto: "", txt: "CORREOS: su paquete está retenido. Pague 25 pesos de aduana en bit.ly/pago-aduana o será devuelto.", fraude: true, por: "Cobro pequeño inesperado, enlace acortado y presión para pagar: es una estafa muy común." },
    { de: "Soporte técnico (llamada)", asunto: "", txt: "«Hola, le llamamos de soporte de Windows. Su computadora tiene virus; instale este programa para que la reparemos a distancia.»", fraude: true, por: "Las empresas de software no llaman para avisar de virus. Nunca instales programas de acceso remoto a pedido de desconocidos." },
    { de: "Tu escuela <avisos@tu-escuela.edu.mx>", asunto: "Calendario de exámenes", txt: "Adjuntamos el calendario en PDF. También está publicado en la plataforma de la escuela.", fraude: false, por: "Remitente esperado, no pide contraseñas y la información se puede confirmar en la plataforma oficial." },
    { de: "Premios Online <ganador@premios-mundiales.biz>", asunto: "¡FELICIDADES! Ganaste un celular", txt: "Fuiste elegido entre 1 000 000 de personas. Solo paga el envío con tu tarjeta para recibir tu premio.", fraude: true, por: "No participaste en ningún concurso y te piden datos de tarjeta: oferta demasiado buena para ser verdad." },
    { de: "Red social <seguridad@redsocial.com>", asunto: "Nuevo inicio de sesión", txt: "Alguien entró a tu cuenta desde un equipo nuevo. Si fuiste tú, ignora este mensaje. Si no, cambia tu contraseña desde la app.", fraude: false, por: "No trae enlace para «iniciar sesión aquí»: te pide usar la app oficial. Aun así, verifica desde la app y no desde el correo." },
    { de: "Recursos Humanos <rh@empresa-pagos.co>", asunto: "Actualiza tu nómina", txt: "Para recibir tu pago abre el archivo adjunto «nomina.pdf.exe» y habilita el contenido.", fraude: true, por: "Un archivo .exe disfrazado de PDF es un programa malicioso. Nadie necesita que «habilites contenido» para darte tu pago." },
    { de: "Amigo (mensajería)", asunto: "", txt: "«¡Hola! Cambié de número. ¿Me prestas 500 para una emergencia? Te lo devuelvo mañana, transfiere a esta cuenta.»", fraude: true, por: "Suplantación: llama al número que ya conocías de tu amigo antes de mandar dinero." },
    { de: "Tienda <pedidos@tienda.com>", asunto: "Confirmación de tu compra", txt: "Gracias por comprar audífonos. Si no reconoces esta compra, entra a tu cuenta escribiendo tienda.com en el navegador.", fraude: false, por: "Te sugiere escribir tú mismo la dirección oficial en lugar de dar clic en un enlace." },
    { de: "Servicio de correo <admin@correo-actualizacion.net>", asunto: "Tu buzón está lleno", txt: "Tu buzón alcanzó el 99 %. Ingresa tu usuario y contraseña en este formulario para ampliarlo gratis.", fraude: true, por: "Ningún servicio legítimo pide tu contraseña por correo o en un formulario externo." },
    { de: "Banco Nacional (app oficial)", asunto: "Notificación en la app", txt: "Hiciste un pago de 230 con tu tarjeta terminación 4421 en el supermercado.", fraude: false, por: "Llega dentro de la app oficial, no pide nada y describe una compra que puedes reconocer." }
  ];
  U.MENSAJES = MENSAJES;
  SIMS.S15 = function (cont) {
    var i = 0, aciertos = 0, resp = 0;
    var w = U.el("div", "", '<div class="panel correo"></div><div class="botones"></div><div class="sim-lectura" aria-live="polite"></div>'); cont.appendChild(w);
    var c = w.querySelector(".correo"), bb = w.querySelector(".botones"), lec = w.querySelector(".sim-lectura"), espera = false;
    function pintar() { var m = MENSAJES[i]; c.innerHTML = '<p class="estado">Mensaje ' + (i + 1) + " de " + MENSAJES.length + "</p><p><b>De:</b> " + esc(m.de) + "</p>" + (m.asunto ? "<p><b>Asunto:</b> " + esc(m.asunto) + "</p>" : "") + "<p>" + esc(m.txt) + "</p>"; }
    function decidir(f) { if (espera) return; var m = MENSAJES[i]; resp++; espera = true; if (f === m.fraude) aciertos++; lec.textContent = (f === m.fraude ? "✓ ¡Bien! " : "✗ No. ") + (m.fraude ? "Es un ENGAÑO. " : "Parece LEGÍTIMO. ") + m.por + "\nAciertos: " + aciertos + " de " + resp; }
    U.boton(bb, "Es un engaño", function () { decidir(true); });
    U.boton(bb, "Parece legítimo", function () { decidir(false); });
    U.boton(bb, "Siguiente mensaje →", function () { if (!espera) { lec.textContent = "Primero decide si es un engaño o legítimo."; return; } espera = false; i++; if (i >= MENSAJES.length) { c.innerHTML = "<p><b>Terminaste.</b> Acertaste " + aciertos + " de " + MENSAJES.length + ".</p><p>Señales de alarma: urgencia, premios, cobros inesperados, enlaces raros, adjuntos ejecutables y peticiones de contraseñas o códigos.</p>"; lec.textContent = ""; i = 0; aciertos = 0; resp = 0; espera = true; return; } pintar(); lec.textContent = ""; }, "");
    pintar();
  };

  // ---------- S16 Asistente de diagnóstico ----------
  var ARBOL = {
    ini: ["¿Qué problema tiene la computadora?", [["No enciende nada (sin luces ni ventiladores)", "e1"], ["Enciende pero no da imagen", "i1"], ["Está muy lenta", "l1"], ["Se apaga o reinicia sola", "a1"], ["No hay internet", "r1"]]],
    e1: ["¿El cable está bien conectado y el contacto funciona (pruébalo con una lámpara)?", [["Sí, el contacto funciona", "e2"], ["No lo había revisado", "S:Conecta bien el cable en la pared y en la computadora, y prueba otro contacto. Revisa también el interruptor trasero de la fuente (I = encendido)."]]],
    e2: ["¿Es una laptop o una computadora de escritorio?", [["Laptop", "S:Conecta el cargador original 30 minutos y vuelve a intentar. Si tiene botón de reinicio o batería removible, quítala, mantén presionado el botón de encendido 30 s y vuelve a intentar. Si sigue igual, puede fallar el cargador o la placa: llévala a servicio."], ["Escritorio", "S:Revisa que el cable del panel frontal (botón de encendido) esté en los pines correctos de la placa. Si todo está bien, lo más probable es la fuente de poder: pruébala con otra fuente. Nunca abras la fuente."]]],
    i1: ["¿El monitor está encendido y muestra «sin señal»?", [["Sí, dice «sin señal»", "i2"], ["El monitor no prende", "S:Revisa el cable de energía del monitor y su botón. Prueba el monitor con otra computadora."]]],
    i2: ["¿El cable de video está conectado a la tarjeta gráfica (si tienes una) y no a la placa?", [["Sí, está bien conectado", "i3"], ["Estaba en la placa", "S:Conecta el cable a los puertos de la tarjeta gráfica (los de abajo, horizontales). Los de la placa solo funcionan con gráficos integrados."]]],
    i3: ["¿Escuchas pitidos o ves una luz de error en la placa (CPU, DRAM, VGA, BOOT)?", [["Pitidos o luz DRAM", "S:Problema de memoria RAM: apaga, desenchufa, quita los módulos y vuelve a insertarlos hasta oír el clic. Prueba con un solo módulo en la ranura indicada por el manual."], ["Luz VGA", "S:Problema de tarjeta gráfica: revisa que esté bien insertada y que tenga conectados sus cables de energía PCIe."], ["Luz CPU", "S:Revisa el cable EPS de 8 pines del procesador. Si armaste la PC, comprueba que la placa sea compatible con el procesador (puede necesitar actualizar la UEFI)."], ["Nada de eso", "S:Prueba otro cable de video y otro monitor. Si sigue igual, borra la configuración de la UEFI (CMOS) quitando la pila 1 minuto con la computadora desenchufada."]]],
    l1: ["Abre el Administrador de tareas. ¿Qué está al 100 %?", [["El disco", "l2"], ["La memoria", "S:Te falta RAM o hay demasiados programas abiertos. Cierra pestañas y programas, quita programas del inicio y considera agregar RAM."], ["El procesador (CPU)", "l3"], ["Nada en especial", "S:Revisa actualizaciones pendientes, reinicia, y libera espacio (deja al menos 15 % libre). Si es muy antigua, un SSD y más RAM ayudan mucho."]]],
    l2: ["¿Tu computadora tiene disco duro (HDD) o SSD?", [["Disco duro (HDD)", "S:El disco duro es el cuello de botella más común. Cambiarlo por un SSD es la mejora que más se nota. Mientras, revisa su salud (SMART) y haz un respaldo."], ["SSD", "S:Revisa qué programa usa el disco (puede ser una actualización o el antivirus). Comprueba que el SSD tenga al menos 15 % libre y revisa su salud."]]],
    l3: ["¿La computadora está caliente o el ventilador suena muy fuerte?", [["Sí, está caliente", "S:Probablemente hay polvo o la pasta térmica está seca: el procesador baja su velocidad para no quemarse. Limpia los ventiladores con aire comprimido y, si tiene varios años, cambia la pasta térmica."], ["No", "S:Algún programa está usando el procesador: búscalo en el Administrador de tareas. Si no lo reconoces, analiza con el antivirus: podría ser malware."]]],
    a1: ["¿Pasa sobre todo cuando juegas o haces tareas pesadas?", [["Sí", "S:Probablemente sobrecalentamiento o una fuente insuficiente. Revisa temperaturas (más de 95 °C en la CPU es un problema), limpia el polvo y comprueba los watts de la fuente con la calculadora C3."], ["No, en cualquier momento", "S:Revisa si aparece una pantalla azul con un código, actualiza los controladores y prueba la RAM con la herramienta de diagnóstico de memoria del sistema."]]],
    r1: ["¿Otros aparatos de tu casa sí tienen internet?", [["No, ninguno", "S:El problema está en el módem o el router, o en tu proveedor. Apágalos, espera 30 segundos, enciéndelos y espera 2 minutos. Si sigue igual, llama a tu proveedor."], ["Sí, solo falla esta computadora", "S:Desactiva y activa el wifi, olvida la red y vuelve a conectarte. Si usas cable, prueba otro. Ejecuta el solucionador de problemas de red y reinicia la computadora."]]]
  };
  U.ARBOL = ARBOL;
  SIMS.S16 = function (cont) {
    var w = U.el("div", "", '<div class="panel diagnostico"></div>'); cont.appendChild(w);
    var p = w.querySelector(".diagnostico"), camino = [];
    function ir(k) {
      if (k.indexOf("S:") === 0) { if (window.PROGRESO) window.PROGRESO.pref("diagnostico", true); p.innerHTML = '<div class="recuadro bien" aria-live="polite"><p><b>Causa probable y solución:</b> ' + esc(k.slice(2)) + '</p></div><p class="sim-nota">Recuerda: apaga y desenchufa antes de abrir el equipo. Si no te sientes seguro, acude a un técnico.</p><div class="botones"><button type="button" class="btn sec" data-k="ini">Empezar de nuevo</button></div>'; return; }
      var n = ARBOL[k]; camino.push(k);
      p.innerHTML = '<p aria-live="polite"><b>' + esc(n[0]) + '</b></p><div class="opciones">' + n[1].map(function (o) { return '<button type="button" class="opcion" data-k="' + esc(o[1]) + '">' + esc(o[0]) + "</button>"; }).join("") + "</div>";
    }
    p.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) ir(b.getAttribute("data-k")); });
    ir("ini");
  };

  // ---------- S17 Terminal Linux simulada ----------
  function fsNuevo() { return { "/": ["home"], "/home": ["ana"], "/home/ana": ["Documentos", "Fotos", "notas.txt"], "/home/ana/Documentos": ["tarea.txt"], "/home/ana/Fotos": [], "f:/home/ana/notas.txt": "Comprar pasta térmica.\nRespaldar fotos el domingo.", "f:/home/ana/Documentos/tarea.txt": "Explicar qué hace la memoria RAM." }; }
  U.terminal = function (estado, linea) {
    var fs = estado.fs, p = linea.trim().split(/\s+/), c = p[0], a = p[1];
    function ruta(x) { if (!x) return estado.cwd; var r = x[0] === "/" ? x : (estado.cwd === "/" ? "" : estado.cwd) + "/" + x; var partes = []; r.split("/").forEach(function (s) { if (!s || s === ".") return; if (s === "..") partes.pop(); else partes.push(s); }); return "/" + partes.join("/"); }
    if (!c) return "";
    if (c === "pwd") return estado.cwd;
    if (c === "ls") { var d = ruta(a); return fs[d] ? fs[d].map(function (n) { return fs[(d === "/" ? "" : d) + "/" + n] ? n + "/" : n; }).join("  ") || "(carpeta vacía)" : "ls: no existe «" + a + "»"; }
    if (c === "cd") { var d2 = ruta(a || "/home/ana"); if (fs[d2]) { estado.cwd = d2; return ""; } return "cd: no existe la carpeta «" + a + "»"; }
    if (c === "mkdir") { if (!a) return "mkdir: falta el nombre de la carpeta"; var n = ruta(a); if (fs[n]) return "mkdir: ya existe"; fs[n] = []; fs[estado.cwd].push(a); return ""; }
    if (c === "touch") { if (!a) return "touch: falta el nombre del archivo"; var fa = ruta(a); if (!fs["f:" + fa]) { fs["f:" + fa] = ""; fs[estado.cwd].push(a); } return ""; }
    if (c === "cat") { var t = fs["f:" + ruta(a)]; return t !== undefined ? (t || "(archivo vacío)") : "cat: no existe el archivo «" + a + "»"; }
    if (c === "echo") return p.slice(1).join(" ");
    if (c === "whoami") return "ana";
    if (c === "date") return new Date().toLocaleString("es");
    if (c === "clear") return "\f";
    if (c === "help" || c === "ayuda") return "Comandos: pwd (dónde estoy), ls (listar), cd carpeta (entrar), cd .. (subir), mkdir nombre (crear carpeta), touch nombre (crear archivo), cat archivo (ver contenido), echo texto, whoami, date, clear.";
    if (c === "rm" || c === "sudo") return c + ": en esta terminal de práctica no está permitido. En una real, ten mucho cuidado: «rm» borra sin pasar por la papelera.";
    return c + ": orden no encontrada. Escribe «ayuda» para ver los comandos.";
  };
  SIMS.S17 = function (cont) {
    var est = { fs: fsNuevo(), cwd: "/home/ana" }, id = "s17" + Math.random().toString(36).slice(2, 6);
    var w = U.el("div", "", '<pre class="terminal" aria-live="polite"></pre><form class="entrada-num"><label class="sr" for="' + id + '">Comando</label><span class="mono prompt"></span><input id="' + id + '" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:8rem"><button class="btn sec" type="submit">Enviar</button></form><p class="sim-nota">Prueba: ls · cd Documentos · cat tarea.txt · cd .. · mkdir Musica · pwd · ayuda</p>');
    cont.appendChild(w);
    var pre = w.querySelector(".terminal"), inp = w.querySelector("input"), pr = w.querySelector(".prompt"), lineas = ["Terminal de práctica. Escribe «ayuda» para ver los comandos."];
    function prompt() { return "ana@pc:" + est.cwd.replace("/home/ana", "~") + "$ "; }
    function pintar() { pre.textContent = lineas.slice(-14).join("\n"); pr.textContent = prompt(); pre.scrollTop = pre.scrollHeight; }
    w.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); var l = inp.value, p0 = prompt(), r = U.terminal(est, l); if (r === "\f") lineas = []; else { lineas.push(p0 + l); if (r) lineas.push(r); } inp.value = ""; pintar(); });
    pintar();
  };
})();
