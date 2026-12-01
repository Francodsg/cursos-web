// Simuladores de hardware: S7 Jerarquía de memoria, S8 Carrera de almacenamiento, S9 Tarjeta madre,
// S10 El viaje de un clic y S11 Ensamblador virtual de PC.
(function () {
  "use strict";
  var U = window.SIMU, SIMS = window.SIMS, N = window.NUM, esc = U.esc;

  // ---------- S7 Jerarquía de memoria a escala humana ----------
  var MEMS = [["Registro del procesador", 0.3e-9], ["Caché L1", 1e-9], ["Caché L2", 4e-9], ["Caché L3", 15e-9], ["Memoria RAM", 80e-9], ["SSD NVMe", 20e-6], ["SSD SATA", 80e-6], ["Disco duro (HDD)", 10e-3], ["Servidor en internet", 60e-3]];
  U.MEMS = MEMS;
  function humano(seg) { if (seg < 60) return N.fmt(seg, 0) + " segundos"; if (seg < 3600) return N.fmt(seg / 60, 1) + " minutos"; if (seg < 86400) return N.fmt(seg / 3600, 1) + " horas"; if (seg < 86400 * 365) return N.fmt(seg / 86400, 1) + " días"; return N.fmt(seg / 86400 / 365, 1) + " años"; }
  U.escalaHumana = function (t) { return t / 0.3e-9; };
  SIMS.S7 = function (cont) {
    var M = U.marco(cont, "0 0 560 330", "Comparación de tiempos de acceso de cada memoria"), sel = 4;
    function pintar() {
      var s = "", max = Math.log10(MEMS[MEMS.length - 1][1] / 0.3e-9);
      MEMS.forEach(function (m, i) { var w = 20 + 300 * Math.log10(m[1] / 0.3e-9 + 1) / max, y = 12 + i * 35; s += '<text x="8" y="' + (y + 18) + '" font-size="12" fill="currentColor">' + m[0] + '</text><rect x="190" y="' + (y + 4) + '" width="' + w.toFixed(1) + '" height="20" rx="4" style="fill:' + (i === sel ? "var(--volt)" : "var(--accent)") + '"/><text x="' + (196 + w).toFixed(1) + '" y="' + (y + 19) + '" font-size="11" fill="currentColor">' + humano(U.escalaHumana(m[1])) + "</text>"; });
      M.svg.innerHTML = s;
      var m = MEMS[sel]; M.lec.textContent = "Si un ciclo del procesador (0,3 ns) durara 1 segundo:\n" + m[0] + " tardaría " + humano(U.escalaHumana(m[1])) + " (tiempo real ≈ " + (m[1] < 1e-6 ? N.fmt(m[1] * 1e9, 1) + " ns" : m[1] < 1e-3 ? N.fmt(m[1] * 1e6, 0) + " µs" : N.fmt(m[1] * 1e3, 0) + " ms") + ").\nPor eso el procesador guarda en la caché lo que usa seguido: ir a la RAM es como esperar varios minutos, y al disco duro, ¡casi un año!";
    }
    U.rango(M.ctr, { et: "Elige una memoria", min: 0, max: MEMS.length - 1, val: sel, fmt: function (x) { return MEMS[x][0]; }, cambio: function (x) { sel = x; pintar(); } });
    pintar();
  };

  // ---------- S8 Carrera HDD, SSD y NVMe ----------
  var UNIDADES = [["Disco duro (HDD)", 150, 0.010], ["SSD SATA", 530, 0.0001], ["SSD NVMe", 5000, 0.00003]];
  U.UNIDADES = UNIDADES;
  U.tiempoCopia = function (mb, archivos, u) { return mb / u[1] + archivos * u[2]; };
  SIMS.S8 = function (cont) {
    var caso = "peli", CASOS = { peli: ["Una película de 4 GB", 4000, 1], fotos: ["10 000 fotos pequeñas (2 GB)", 2000, 10000], juego: ["Un juego de 60 GB", 60000, 3000] }, prog = [0, 0, 0], corriendo = false, t0 = 0;
    var M = U.marco(cont, "0 0 560 170", "Carrera de copia entre tres tipos de almacenamiento");
    function tiempos() { var c = CASOS[caso]; return UNIDADES.map(function (u) { return U.tiempoCopia(c[1], c[2], u); }); }
    function pintar() {
      var t = tiempos(); M.svg.innerHTML = UNIDADES.map(function (u, i) { var y = 15 + i * 50; return '<text x="8" y="' + (y + 20) + '" font-size="13" fill="currentColor">' + u[0] + '</text><rect x="150" y="' + (y + 6) + '" width="380" height="22" rx="5" style="fill:var(--panel2);stroke:var(--line)"/><rect x="150" y="' + (y + 6) + '" width="' + (380 * prog[i]).toFixed(1) + '" height="22" rx="5" style="fill:' + ["var(--no)", "var(--volt)", "var(--ok)"][i] + '"/><text x="536" y="' + (y + 22) + '" font-size="11" text-anchor="end" fill="currentColor">' + (prog[i] >= 1 ? "✓ " + N.tiempo(t[i]) : "") + "</text>"; }).join("");
      M.lec.textContent = CASOS[caso][0] + ":\n" + UNIDADES.map(function (u, i) { return "• " + u[0] + ": " + N.tiempo(t[i]) + " (velocidad ≈ " + u[1] + " MB/s, espera por archivo ≈ " + N.fmt(u[2] * 1000, 2) + " ms)"; }).join("\n") + "\nCon muchos archivos pequeños el disco duro sufre: su cabezal debe moverse para cada uno.";
    }
    U.chips(M.ctr, "¿Qué copiamos?", Object.keys(CASOS).map(function (k) { return [k, CASOS[k][0]]; }), caso, function (v) { caso = v; prog = [0, 0, 0]; corriendo = false; pintar(); });
    var bb = U.el("div", "botones"); M.ctr.appendChild(bb);
    U.boton(bb, "Iniciar carrera", function () { prog = [0, 0, 0]; corriendo = true; t0 = 0; });
    U.bucle(M.svg, function (dt) {
      if (!corriendo) return; t0 += dt; var t = tiempos(), max = Math.max.apply(null, t), esc8 = 8 / max; // la más lenta tarda 8 s
      prog = t.map(function (x) { return Math.min(1, t0 / Math.max(0.15, x * esc8)); }); if (U.reducido) prog = [1, 1, 1];
      if (prog.every(function (p) { return p >= 1; })) corriendo = false; pintar();
    });
    pintar();
  };

  // ---------- S9 Tarjeta madre interactiva ----------
  var ZONAS = [
    ["cpu", 150, 40, 130, 110, "Zócalo del procesador (socket)", "Aquí se coloca el procesador. Cada familia usa un zócalo distinto (por ejemplo AM5 o LGA1700): el procesador y la placa deben coincidir. Encima va el disipador."],
    ["ram", 310, 30, 122, 160, "Ranuras de memoria RAM (DIMM)", "Reciben los módulos de RAM. Tienen una muesca que impide poner una generación equivocada (DDR4 frente a DDR5). Para usar doble canal se llenan las ranuras que indica el manual, normalmente la 2 y la 4."],
    ["atx24", 470, 40, 40, 130, "Conector de energía de 24 pines", "Recibe el cable principal de la fuente de poder, que alimenta a toda la placa."],
    ["eps", 30, 200, 90, 40, "Conector EPS de 8 pines", "Alimenta al procesador con 12 V. Si se olvida, la computadora no arranca."],
    ["trasero", 30, 30, 70, 150, "Panel trasero (I/O)", "Puertos que asoman por detrás del gabinete: USB, red, audio y salidas de video de los gráficos integrados."],
    ["pcie", 150, 225, 330, 26, "Ranura PCI Express x16", "La ranura más larga y rápida: aquí va la tarjeta gráfica. Tiene 16 carriles de datos."],
    ["m2", 150, 270, 200, 24, "Ranura M.2", "Recibe un SSD NVMe del tamaño de un chicle. Se conecta directamente a carriles PCIe: es la opción más rápida de almacenamiento."],
    ["chipset", 390, 280, 80, 70, "Chipset", "El «centro de distribución» de la placa: conecta al procesador con USB, SATA, red, audio y ranuras extra. Suele llevar un pequeño disipador."],
    ["sata", 510, 250, 60, 100, "Puertos SATA", "Para discos duros y SSD de 2,5 pulgadas. Cada disco necesita además un cable de energía SATA de la fuente."],
    ["pila", 30, 300, 90, 50, "Pila CMOS", "Una pila de botón (CR2032) que mantiene la hora y la configuración de la UEFI cuando la computadora está desenchufada."],
    ["frontal", 150, 320, 200, 30, "Conector del panel frontal", "Pequeños pines para el botón de encendido, el de reinicio y las luces del gabinete. Su orden viene impreso en la placa y en el manual."]
  ];
  window.FIG.zonasPlaca = ZONAS;
  window.FIG.placaZonas = function () { return window.FIG.placa().replace("</svg>", ZONAS.map(function (z) { return '<rect class="zona" data-z="' + z[0] + '" x="' + z[1] + '" y="' + z[2] + '" width="' + z[3] + '" height="' + z[4] + '" rx="8"/>'; }).join("") + "</svg>"); };
  SIMS.S9 = function (cont) {
    var w = U.el("div", "diag", window.FIG.placaZonas() + '<div class="sim-lectura" aria-live="polite">Toca una zona de la placa para saber qué es.</div>'); cont.appendChild(w);
    var lec = w.querySelector(".sim-lectura"), vistos = {};
    function mostrar(z) { var d = ZONAS.filter(function (x) { return x[0] === z; })[0]; if (!d) return; vistos[z] = 1; w.querySelectorAll(".zona").forEach(function (r) { r.classList.toggle("correcta", r.getAttribute("data-z") === z); }); lec.textContent = d[5] + "\n" + d[6] + "\n(Zonas exploradas: " + Object.keys(vistos).length + " de " + ZONAS.length + ")"; }
    w.querySelectorAll(".zona").forEach(function (r) { var d = ZONAS.filter(function (x) { return x[0] === r.getAttribute("data-z"); })[0]; r.setAttribute("tabindex", "0"); r.setAttribute("role", "button"); r.setAttribute("aria-label", d[5]); r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mostrar(d[0]); } }); });
    w.addEventListener("click", function (e) { var r = e.target.closest(".zona"); if (r) mostrar(r.getAttribute("data-z")); });
  };

  // ---------- S10 El viaje de un clic ----------
  var VIAJE = [
    ["Mouse", "El botón cierra un pequeño interruptor. El microcontrolador del mouse lo detecta y arma un mensaje: «botón izquierdo presionado».", "≈ 1 ms"],
    ["Cable USB o receptor", "El mensaje viaja como una serie de bits (voltajes altos y bajos) por el cable o por radio hasta el receptor.", "≈ 1 ms"],
    ["Controlador USB", "El controlador USB del chipset recibe el mensaje y avisa al procesador con una interrupción: «¡llegó algo!».", "microsegundos"],
    ["Procesador y sistema operativo", "El procesador deja un instante lo que hacía y ejecuta el controlador del mouse. El sistema operativo averigua sobre qué ventana estaba el puntero.", "microsegundos"],
    ["Programa", "El sistema operativo entrega el evento «clic» al programa (por ejemplo, el explorador de archivos), que decide qué hacer: abrir la carpeta.", "≈ 1–20 ms"],
    ["Memoria y disco", "Para mostrar la carpeta, el programa lee la lista de archivos: primero la busca en la RAM y, si no está, en el SSD.", "≈ 0,1–10 ms"],
    ["Tarjeta gráfica", "El programa pide dibujar la nueva ventana. La GPU calcula el color de cada píxel y guarda la imagen en su memoria (VRAM).", "≈ 1–5 ms"],
    ["Pantalla", "En el siguiente refresco (60 veces por segundo, o más) la imagen sale por el cable HDMI o DisplayPort y la pantalla enciende sus píxeles.", "≈ 16 ms a 60 Hz"]
  ];
  U.VIAJE = VIAJE;
  SIMS.S10 = function (cont) {
    var p = 0, M = U.marco(cont, "0 0 560 150", "Recorrido de un clic por la computadora");
    function pintar() {
      M.svg.innerHTML = VIAJE.map(function (v, i) { var x = 8 + (i % 4) * 138, y = 10 + Math.floor(i / 4) * 70; return '<rect x="' + x + '" y="' + y + '" width="128" height="58" rx="8" style="fill:' + (i === p ? "var(--volt-soft)" : i < p ? "var(--ok-bg)" : "var(--panel2)") + ";stroke:" + (i === p ? "var(--volt)" : "var(--line)") + '" stroke-width="2"/><text x="' + (x + 64) + '" y="' + (y + 25) + '" font-size="12" text-anchor="middle" fill="currentColor">' + (i + 1) + ". " + v[0].split(" ")[0] + '</text><text x="' + (x + 64) + '" y="' + (y + 43) + '" font-size="10" text-anchor="middle" fill="currentColor">' + v[2] + "</text>"; }).join("");
      M.lec.textContent = "Paso " + (p + 1) + " de " + VIAJE.length + " · " + VIAJE[p][0] + "\n" + VIAJE[p][1] + (p === VIAJE.length - 1 ? "\nTodo el viaje dura unas decenas de milisegundos: menos que un parpadeo (≈ 300 ms)." : "");
    }
    var bb = U.el("div", "botones"); M.ctr.appendChild(bb);
    U.boton(bb, "← Anterior", function () { p = Math.max(0, p - 1); pintar(); });
    U.boton(bb, "Siguiente →", function () { p = Math.min(VIAJE.length - 1, p + 1); pintar(); }, "");
    U.boton(bb, "Desde el inicio", function () { p = 0; pintar(); });
    pintar();
  };

  // ---------- S11 Ensamblador virtual de PC ----------
  var PIEZAS = {
    cpu: { et: "Procesador", ops: [["am5", "Procesador zócalo AM5 (105 W)", { zocalo: "AM5", w: 105 }], ["lga", "Procesador zócalo LGA1700 (125 W)", { zocalo: "LGA1700", w: 125 }]] },
    placa: { et: "Tarjeta madre", ops: [["p1", "Placa AM5 · DDR5 · ATX", { zocalo: "AM5", ram: "DDR5", formato: "ATX" }], ["p2", "Placa LGA1700 · DDR4 · Micro-ATX", { zocalo: "LGA1700", ram: "DDR4", formato: "Micro-ATX" }], ["p3", "Placa AM5 · DDR5 · Mini-ITX", { zocalo: "AM5", ram: "DDR5", formato: "Mini-ITX" }]] },
    ram: { et: "Memoria RAM", ops: [["d4", "2 × 8 GB DDR4", { ram: "DDR4" }], ["d5", "2 × 16 GB DDR5", { ram: "DDR5" }]] },
    gpu: { et: "Tarjeta gráfica", ops: [["no", "Sin tarjeta gráfica (usar la integrada)", { w: 0 }], ["g1", "Tarjeta gráfica media (200 W)", { w: 200 }], ["g2", "Tarjeta gráfica alta (320 W)", { w: 320 }]] },
    fuente: { et: "Fuente de poder", ops: [["f450", "Fuente 450 W", { w: 450 }], ["f650", "Fuente 650 W", { w: 650 }], ["f850", "Fuente 850 W", { w: 850 }]] },
    caja: { et: "Gabinete", ops: [["atx", "Gabinete ATX (caben ATX, Micro-ATX y Mini-ITX)", { acepta: ["ATX", "Micro-ATX", "Mini-ITX"] }], ["itx", "Gabinete Mini-ITX (solo Mini-ITX)", { acepta: ["Mini-ITX"] }]] }
  };
  U.PIEZAS = PIEZAS;
  function dato(tipo, id) { return PIEZAS[tipo].ops.filter(function (o) { return o[0] === id; })[0][2]; }
  U.compat = function (sel) {
    var cpu = dato("cpu", sel.cpu), pl = dato("placa", sel.placa), ram = dato("ram", sel.ram), gpu = dato("gpu", sel.gpu), fu = dato("fuente", sel.fuente), ca = dato("caja", sel.caja), prob = [];
    if (cpu.zocalo !== pl.zocalo) prob.push("El procesador (" + cpu.zocalo + ") no cabe en la placa (" + pl.zocalo + "): el zócalo debe coincidir.");
    if (ram.ram !== pl.ram) prob.push("La placa usa " + pl.ram + " y elegiste " + ram.ram + ": las generaciones de RAM no son intercambiables.");
    if (ca.acepta.indexOf(pl.formato) < 0) prob.push("Una placa " + pl.formato + " no cabe en ese gabinete.");
    var consumo = cpu.w + gpu.w + 100; if (fu.w < consumo * 1.3) prob.push("La fuente de " + fu.w + " W es poca: el equipo puede pedir ≈ " + consumo + " W y conviene un 30 % de margen (" + Math.ceil(consumo * 1.3) + " W o más).");
    return { ok: !prob.length, problemas: prob, consumo: consumo };
  };
  var PASOS = ["Colocar el procesador en el zócalo (fuera del gabinete)", "Poner pasta térmica y montar el disipador", "Insertar los módulos de RAM", "Instalar el SSD M.2", "Atornillar la fuente en el gabinete", "Atornillar la placa sobre los separadores", "Conectar los cables de 24 pines y EPS", "Conectar el panel frontal y los ventiladores", "Instalar la tarjeta gráfica", "Primer encendido y revisión en la UEFI"];
  U.PASOS_ARMADO = PASOS;
  SIMS.S11 = function (cont) {
    var sel = { cpu: "am5", placa: "p1", ram: "d5", gpu: "g1", fuente: "f650", caja: "atx" }, hechos = 0, orden = null;
    var w = U.el("div", "", '<div class="campos"></div><div class="sim-lectura" aria-live="polite"></div><div class="armado"></div>'); cont.appendChild(w);
    var cs = w.querySelector(".campos"), lec = w.querySelector(".sim-lectura"), ar = w.querySelector(".armado");
    Object.keys(PIEZAS).forEach(function (t) {
      var id = "s11-" + t + Math.random().toString(36).slice(2, 6), c = U.el("div", "campo", '<label for="' + id + '">' + PIEZAS[t].et + '</label><select id="' + id + '">' + PIEZAS[t].ops.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === sel[t] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>");
      c.querySelector("select").onchange = function (e) { sel[t] = e.target.value; revisar(); }; cs.appendChild(c);
    });
    function revisar() {
      var r = U.compat(sel); orden = null; hechos = 0;
      lec.textContent = r.ok ? "✓ Todas las piezas son compatibles. Consumo estimado: " + r.consumo + " W. Ahora ármala: toca los pasos en el orden correcto." : "✗ Hay problemas de compatibilidad:\n• " + r.problemas.join("\n• ");
      if (r.ok) { orden = U.el ? PASOS.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; }) : null; }
      pintarArmado();
    }
    function pintarArmado() {
      if (!orden) { ar.innerHTML = ""; return; }
      ar.innerHTML = '<h4>Pasos hechos: ' + hechos + " de " + PASOS.length + '</h4><ol class="lista-check">' + PASOS.slice(0, hechos).map(function (p) { return '<li class="hecho">✓ ' + esc(p) + "</li>"; }).join("") + '</ol><div class="chip-grupo">' + orden.filter(function (i) { return i >= hechos; }).map(function (i) { return '<button type="button" class="chip" data-i="' + i + '">' + esc(PASOS[i]) + "</button>"; }).join("") + "</div>" + (hechos === PASOS.length ? '<div class="recuadro bien"><p>¡PC armada! Si al encender no da imagen, revisa la RAM, el cable EPS y que el monitor esté conectado a la tarjeta gráfica.</p></div>' : "");
    }
    ar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]"); if (!b) return; var i = +b.getAttribute("data-i");
      if (i === hechos) { hechos++; pintarArmado(); if (hechos === PASOS.length && window.PROGRESO) window.PROGRESO.pref("armado", true); }
      else { var pista = i < 4 ? "Conviene instalar CPU, disipador, RAM y M.2 con la placa fuera del gabinete, en orden." : i === 9 ? "El encendido va al final, con todo conectado." : "Antes toca: «" + PASOS[hechos] + "»."; lec.textContent = "Todavía no. " + pista; }
    });
    revisar();
  };
})();
