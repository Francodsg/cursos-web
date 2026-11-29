// Diagramas SVG del curso. Usan currentColor y variables CSS para verse bien en modo claro y oscuro.
(function (g) {
  "use strict";
  function caja(x, y, w, h, c, txt, zona, fs) {
    var t = String(txt || "").split("\n"), lh = (fs || 13) + 3, y0 = y + h / 2 - (t.length - 1) * lh / 2 + 4;
    return (zona ? '<g data-zona="' + zona + '" tabindex="0" role="button" aria-label="' + t.join(" ") + '">' : "<g>") +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" class="' + (c || "c1") + '"/>' +
      t.map(function (s, i) { return '<text x="' + (x + w / 2) + '" y="' + (y0 + i * lh) + '" text-anchor="middle" font-size="' + (fs || 13) + '">' + s + "</text>"; }).join("") + "</g>";
  }
  function flecha(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="ln" marker-end="url(#pf)"/>'; }
  function txt(x, y, s, fs, anc) { return '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 12) + '" text-anchor="' + (anc || "middle") + '">' + s + "</text>"; }
  var DEF = '<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
  var EST = "<style>.c0{fill:none;stroke:currentColor}.c1{fill:var(--claveBg);stroke:currentColor}.c2{fill:var(--viajeBg);stroke:currentColor}.c3{fill:var(--casoBg);stroke:currentColor}.c4{fill:var(--acento);stroke:currentColor}.c5{fill:var(--sup2);stroke:currentColor}.c6{fill:var(--debateBg);stroke:currentColor}.c7{fill:var(--mitoBg);stroke:currentColor}.ln{stroke:currentColor;fill:none;stroke-width:1.5}text{fill:currentColor;font-family:system-ui,sans-serif}</style>";
  function svg(w, h, cuerpo, etiqueta) { return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + etiqueta + '" xmlns="http://www.w3.org/2000/svg">' + EST + DEF + cuerpo + "</svg>"; }

  var D = {};
  D.tarjeta = { t: "Partes de una tarjeta gráfica vistas de frente sin el disipador (esquema simplificado).",
    zonas: { chip: "Chip GPU", vram: "Memoria VRAM", vrm: "Etapas de energía (VRM)", pcie: "Conector PCIe", salidas: "Salidas de video", conector: "Conector de energía", pcb: "Placa de circuito (PCB)", ventilador: "Ventilador del disipador" },
    svg: svg(640, 330,
      '<g data-zona="pcb" tabindex="0" role="button" aria-label="Placa de circuito"><rect x="40" y="30" width="540" height="230" rx="10" class="c5"/>' + txt(80, 52, "PCB", 13) + "</g>" +
      caja(250, 95, 120, 110, "c4", "Chip\nGPU", "chip", 15) +
      caja(180, 70, 50, 34, "c2", "VRAM", "vram", 11) + caja(180, 125, 50, 34, "c2", "VRAM", "vram", 11) + caja(180, 180, 50, 34, "c2", "VRAM", "vram", 11) +
      caja(390, 70, 50, 34, "c2", "VRAM", "vram", 11) + caja(390, 125, 50, 34, "c2", "VRAM", "vram", 11) + caja(390, 180, 50, 34, "c2", "VRAM", "vram", 11) +
      caja(465, 60, 90, 160, "c3", "Etapas de\nenergía\n(VRM)", "vrm", 12) +
      caja(470, 230, 80, 22, "c7", "Energía 12V-2x6", "conector", 10) +
      caja(110, 262, 320, 24, "c3", "Conector PCIe x16 (a la placa base)", "pcie", 12) +
      caja(0, 70, 38, 160, "c6", "Video", "salidas", 11) +
      '<g data-zona="ventilador" tabindex="0" role="button" aria-label="Ventilador del disipador"><circle cx="110" cy="150" r="48" class="c0" stroke-dasharray="5 4"/>' + txt(110, 146, "Ventilador", 11) + txt(110, 161, "(va encima)", 10) + "</g>" +
      txt(320, 315, "La VRAM rodea al chip para que los datos recorran la menor distancia posible.", 12), "Esquema de una tarjeta gráfica") };
  D.pc = { t: "Las piezas principales de una computadora y por dónde viajan los datos.",
    zonas: { cpu: "CPU", ram: "RAM", gpu: "Tarjeta gráfica", ssd: "Almacenamiento", fuente: "Fuente de poder", placa: "Placa base" },
    svg: svg(620, 300, '<g data-zona="placa" tabindex="0" role="button" aria-label="Placa base"><rect x="20" y="20" width="440" height="260" rx="10" class="c5"/>' + txt(70, 42, "Placa base", 12) + "</g>" +
      caja(60, 70, 110, 80, "c4", "CPU\n(procesador)", "cpu") + caja(200, 70, 100, 80, "c2", "RAM", "ram") + caja(60, 185, 240, 60, "c1", "Tarjeta gráfica (GPU + VRAM)", "gpu") +
      caja(330, 70, 110, 80, "c3", "SSD\n(almacenamiento)", "ssd") + caja(490, 70, 110, 175, "c7", "Fuente\nde poder", "fuente") +
      flecha(170, 110, 198, 110) + flecha(115, 150, 115, 183) + flecha(330, 110, 302, 110) + flecha(488, 160, 462, 160) + txt(330, 265, "Monitor ← salida de video de la tarjeta", 12), "Piezas de una computadora") };
  D["cpu-gpu"] = { t: "Una CPU tiene pocos núcleos grandes y muy listos; una GPU, miles de núcleos pequeños que hacen lo mismo a la vez.",
    svg: svg(640, 260, (function () {
      var s = '<rect x="20" y="30" width="270" height="200" rx="10" class="c5"/>' + txt(155, 22, "CPU: 8–24 núcleos grandes", 13);
      for (var i = 0; i < 8; i++) s += caja(35 + (i % 4) * 63, 45 + Math.floor(i / 4) * 70, 55, 60, "c4", "Núcleo", null, 11);
      s += caja(35, 190, 244, 30, "c2", "Caché grande", null, 12);
      s += '<rect x="340" y="30" width="280" height="200" rx="10" class="c5"/>' + txt(480, 22, "GPU: miles de núcleos sencillos", 13);
      for (var r = 0; r < 12; r++) for (var c = 0; c < 26; c++) s += '<rect x="' + (350 + c * 10) + '" y="' + (42 + r * 12) + '" width="8" height="9" class="c4" stroke-width="0"/>';
      s += caja(350, 192, 260, 28, "c2", "Caché más pequeña por núcleo", null, 12);
      return s; })(), "CPU contra GPU") };
  D.pipeline = { t: "El pipeline gráfico: de una lista de triángulos a los píxeles de la pantalla.",
    zonas: { vertices: "Procesar vértices", raster: "Rasterización", pixeles: "Sombreado de píxeles", salida: "Mezcla y salida (ROP)" },
    svg: svg(680, 170, caja(10, 50, 110, 70, "c5", "Datos 3D\n(triángulos)") + flecha(120, 85, 140, 85) + caja(142, 50, 115, 70, "c1", "1. Procesar\nvértices", "vertices") + flecha(257, 85, 277, 85) +
      caja(279, 50, 115, 70, "c2", "2. Rasterizar\n(triángulo →\nfragmentos)", "raster", 12) + flecha(394, 85, 414, 85) + caja(416, 50, 115, 70, "c3", "3. Sombrear\npíxeles", "pixeles") + flecha(531, 85, 551, 85) +
      caja(553, 50, 115, 70, "c6", "4. Mezclar y\nescribir (ROP)", "salida") + txt(340, 150, "Esto se repite para cada fotograma: 60, 120 o más veces por segundo.", 12), "Pipeline gráfico") };
  D.sm = { t: "Un Streaming Multiprocessor (SM) simplificado. Una GPU grande tiene más de cien de estos bloques.",
    zonas: { cuda: "Núcleos CUDA", tensor: "Tensor Cores", rt: "RT Core", registros: "Archivo de registros", l1: "Caché L1 / memoria compartida", tex: "Unidades de textura", planif: "Planificador de warps" },
    svg: svg(620, 320, '<rect x="10" y="10" width="600" height="300" rx="12" class="c5"/>' + txt(310, 32, "Streaming Multiprocessor (SM)", 14) +
      [0, 1, 2, 3].map(function (k) { var x = 25 + k * 147; return caja(x, 45, 135, 26, "c6", "Planificador", "planif", 11) + caja(x, 76, 135, 26, "c2", "Registros", "registros", 11) + caja(x, 107, 135, 60, "c4", "32 núcleos\nCUDA", "cuda", 12) + caja(x, 172, 135, 34, "c1", "Tensor Core", "tensor", 12); }).join("") +
      caja(25, 214, 380, 40, "c3", "Caché L1 / memoria compartida", "l1") + caja(415, 214, 180, 40, "c7", "RT Core", "rt") + caja(25, 262, 570, 36, "c2", "Unidades de textura (TMU) y de carga/almacenamiento", "tex", 12), "Streaming Multiprocessor") };
  D.memoria = { t: "La jerarquía de memoria: cuanto más cerca del núcleo, más rápida y más pequeña.",
    svg: svg(640, 250, [["Registros", "≈ 1 ciclo · KB por núcleo", "c4"], ["Caché L1 / compartida", "≈ decenas de ciclos · 128–256 KB por SM", "c1"], ["Caché L2", "≈ cientos de ciclos · decenas de MB", "c2"], ["VRAM (GDDR o HBM)", "cientos de ciclos · 8–288 GB", "c3"], ["RAM del sistema (por PCIe)", "mucho más lenta para la GPU", "c5"]].map(function (r, i) {
      var w = 220 + i * 90; return caja(320 - w / 2, 15 + i * 46, w, 38, r[2], r[0] + " — " + r[1], null, 12); }).join(""), "Jerarquía de memoria") };
  D.hbm = { t: "HBM: pilas de memoria colocadas junto al chip sobre un interposer de silicio (empaquetado tipo CoWoS).",
    zonas: { gpu: "Chip GPU", hbm: "Pila HBM", interposer: "Interposer", sustrato: "Sustrato" },
    svg: svg(640, 240, caja(30, 190, 580, 30, "c5", "Sustrato del encapsulado", "sustrato") + caja(60, 160, 520, 28, "c3", "Interposer de silicio (miles de conexiones)", "interposer", 12) +
      caja(230, 70, 180, 88, "c4", "Chip GPU", "gpu", 15) + [70, 145, 425, 500].map(function (x) { var s = ""; for (var k = 0; k < 6; k++) s += '<rect x="' + x + '" y="' + (138 - k * 14) + '" width="66" height="12" rx="2" class="c2"/>'; return '<g data-zona="hbm" tabindex="0" role="button" aria-label="Pila HBM">' + s + txt(x + 33, 50, "HBM", 12) + "</g>"; }).join(""), "Memoria HBM junto a la GPU") };
  D.transistor = { t: "Un transistor MOSFET: el voltaje en la compuerta abre o cierra el paso de corriente entre fuente y drenador.",
    zonas: { compuerta: "Compuerta", fuente: "Fuente", drenador: "Drenador", canal: "Canal" },
    svg: svg(600, 230, caja(40, 130, 520, 70, "c5", "Silicio (sustrato)") + caja(70, 100, 130, 40, "c2", "Fuente", "fuente") + caja(400, 100, 130, 40, "c2", "Drenador", "drenador") +
      caja(230, 70, 140, 30, "c4", "Compuerta", "compuerta") + '<rect x="230" y="100" width="140" height="6" class="c3"/>' + caja(200, 112, 200, 24, "c1", "Canal (se forma con voltaje)", "canal", 11) +
      flecha(300, 30, 300, 68) + txt(300, 22, "Voltaje: 1 = encendido, 0 = apagado", 12), "Transistor") };
  D.oblea = { t: "Una oblea de 300 mm con chips grandes. Los cortados en el borde se pierden; los que tienen un defecto (×) fallan o se venden recortados.",
    zonas: { bueno: "Chip completo y sin defectos", borde: "Chip incompleto en el borde", defecto: "Chip con defecto" },
    svg: svg(420, 420, (function () {
      var s = '<circle cx="210" cy="210" r="190" class="c5"/>', r = 190, w = 52, h = 46, def = [[2, 3], [5, 1], [4, 5], [1, 6]];
      for (var i = 0; i < 8; i++) for (var j = 0; j < 9; j++) {
        var x = 20 + i * w, y = 3 + j * h, dentro = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].every(function (p) { return Math.pow(p[0] - 210, 2) + Math.pow(p[1] - 210, 2) <= r * r; });
        var toca = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].some(function (p) { return Math.pow(p[0] - 210, 2) + Math.pow(p[1] - 210, 2) <= r * r; });
        if (!toca) continue;
        var malo = def.some(function (d) { return d[0] === i && d[1] === j; });
        var z = !dentro ? "borde" : malo ? "defecto" : "bueno";
        s += '<g data-zona="' + z + '" tabindex="0" role="button" aria-label="' + z + '"><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (w - 4) + '" height="' + (h - 4) + '" class="' + (z === "bueno" ? "c1" : z === "borde" ? "c0" : "c7") + '" stroke-dasharray="' + (z === "borde" ? "4 3" : "0") + '"/>' + (malo && dentro ? txt(x + w / 2, y + h / 2 + 6, "×", 20) : "") + "</g>";
      }
      return s; })(), "Oblea con chips") };
  D.litografia = { t: "Fotolitografía: la luz pasa por una máscara con el dibujo del circuito, un sistema de lentes o espejos la reduce y la proyecta sobre la oblea cubierta de fotorresina.",
    zonas: { fuente: "Fuente de luz", mascara: "Máscara (retícula)", optica: "Óptica de reducción", oblea: "Oblea con fotorresina" },
    svg: svg(600, 360, caja(220, 10, 160, 40, "c3", "Fuente de luz (DUV o EUV)", "fuente", 12) + flecha(300, 50, 300, 78) + caja(180, 80, 240, 34, "c6", "Máscara con el dibujo", "mascara", 12) + flecha(300, 114, 300, 140) +
      '<g data-zona="optica" tabindex="0" role="button" aria-label="Óptica"><path d="M190 150 Q300 190 410 150 Q300 230 190 150z" class="c2"/>' + txt(300, 182, "Óptica (reduce 4 veces)", 12) + "</g>" + flecha(300, 220, 300, 262) +
      caja(130, 265, 340, 26, "c1", "Fotorresina", "oblea", 12) + caja(130, 291, 340, 30, "c5", "Oblea de silicio", "oblea", 12) + txt(300, 345, "La oblea se mueve y la exposición se repite decenas de veces por capa.", 12), "Fotolitografía") };
  D["modelos-fab"] = { t: "Tres maneras de hacer chips: diseñar sin fábrica (fabless), fabricar para otros (foundry) o hacer ambas cosas (IDM).",
    svg: svg(640, 230, caja(20, 20, 180, 60, "c1", "Fabless\n(NVIDIA, AMD, Apple)") + caja(230, 20, 180, 60, "c2", "Foundry\n(TSMC, Samsung Foundry)") + caja(440, 20, 180, 60, "c3", "IDM\n(Intel, Samsung, Micron)") +
      flecha(200, 50, 228, 50) + txt(215, 42, "diseño", 10) + caja(20, 110, 180, 50, "c5", "Diseña, vende y da\nsoporte") + caja(230, 110, 180, 50, "c5", "Fabrica obleas para\nmuchos clientes") + caja(440, 110, 180, 50, "c5", "Diseña y fabrica\nen sus propias fábricas") +
      txt(320, 200, "Las empresas OSAT (ASE, Amkor) prueban y encapsulan los chips después de la fab.", 12), "Modelos de fabricación") };
  D.cadena = { t: "El viaje simplificado de una GPU: muchas empresas y países participan antes de que llegue a tu PC.",
    svg: svg(680, 300, [["Diseño\nEE. UU.", "c1"], ["Herramientas EDA\nEE. UU.", "c1"], ["Máquinas EUV\nPaíses Bajos", "c6"], ["Obleas y químicos\nJapón", "c3"], ["Fabricación\nTaiwán", "c4"], ["HBM / GDDR\nCorea y EE. UU.", "c2"], ["Empaque y prueba\nTaiwán", "c2"], ["Ensamblaje de tarjeta\nChina, Taiwán, Vietnam", "c5"], ["Tienda y usuario\nTodo el mundo", "c7"]].map(function (s, i) {
      var col = i % 3, fila = Math.floor(i / 3), x = 15 + col * 225, y = 15 + fila * 95;
      return caja(x, y, 195, 62, s[1], (i + 1) + ". " + s[0], null, 12) + (col < 2 ? flecha(x + 195, y + 31, x + 223, y + 31) : (fila < 2 ? flecha(x + 97, y + 62, 112, y + 93) : ""));
    }).join(""), "Cadena de suministro") };
  D.capas = { t: "Capas del software gráfico: cada una habla solo con la de abajo.",
    zonas: { app: "Juego o aplicación", motor: "Motor", api: "API gráfica", driver: "Controlador (driver)", gpu: "GPU" },
    svg: svg(520, 330, caja(110, 10, 300, 46, "c1", "Juego o aplicación", "app") + flecha(260, 56, 260, 72) + caja(110, 74, 300, 46, "c2", "Motor (Unreal, Unity…)", "motor") + flecha(260, 120, 260, 136) +
      caja(110, 138, 300, 46, "c3", "API (DirectX, Vulkan, OpenGL, Metal)", "api") + flecha(260, 184, 260, 200) + caja(110, 202, 300, 46, "c6", "Controlador (driver) y sistema operativo", "driver") + flecha(260, 248, 260, 264) +
      caja(110, 266, 300, 50, "c4", "GPU (hardware)", "gpu"), "Capas del software") };
  D.cowos = D.hbm;
  D.rayos = { t: "Trazado de rayos: desde la cámara se lanza un rayo por cada píxel; al chocar con un objeto se revisa si la luz llega a ese punto o si está en sombra.",
    svg: svg(620, 260, caja(20, 110, 70, 40, "c2", "Cámara") + '<rect x="130" y="60" width="10" height="140" class="c5"/>' + txt(135, 50, "Pantalla", 11) +
      '<circle cx="420" cy="150" r="55" class="c1"/>' + txt(420, 155, "Objeto", 12) + '<circle cx="560" cy="40" r="22" class="c3"/>' + txt(560, 45, "Luz", 11) +
      flecha(90, 130, 368, 140) + txt(230, 122, "rayo primario", 11) + '<line x1="380" y1="110" x2="545" y2="52" class="ln" stroke-dasharray="6 4"/>' + txt(470, 70, "rayo de sombra", 11) +
      '<rect x="230" y="215" width="260" height="14" class="c5"/>' + txt(360, 248, "Suelo: el rebote también se calcula (reflejos)", 11), "Trazado de rayos") };
  D.segmentos = { t: "Ingresos de NVIDIA por segmento, año fiscal 2025 (terminó en enero de 2025), en miles de millones de USD. Fuente: informe 10-K de NVIDIA.",
    svg: svg(620, 230, [["Data Center", 115.2], ["Gaming", 11.4], ["Prof. Visualization", 1.9], ["Automotive", 1.7], ["OEM y otros", 0.4]].map(function (r, i) {
      var w = r[1] / 115.2 * 380; return txt(150, 38 + i * 40, r[0], 12, "end") + '<rect x="160" y="' + (22 + i * 40) + '" width="' + Math.max(3, w) + '" height="24" class="c4"/>' + txt(170 + Math.max(3, w), 39 + i * 40, String(r[1]).replace(".", ","), 12, "start"); }).join(""), "Ingresos por segmento") };
  D.ecosistema = { zonas: { nvidia: "NVIDIA", asml: "ASML", tsmc: "TSMC", memoria: "Fabricantes de memoria", rivales: "AMD e Intel", marcas: "Marcas de tarjetas" }, t: "Relaciones simplificadas: las flechas indican quién vende a quién; las líneas punteadas, competencia.",
    svg: svg(640, 330, caja(250, 130, 140, 50, "c4", "NVIDIA", "nvidia", 15) + caja(20, 20, 120, 40, "c6", "ASML", "asml") + caja(20, 130, 120, 40, "c3", "TSMC", "tsmc") + caja(20, 240, 120, 40, "c2", "SK hynix,\nSamsung, Micron", "memoria", 11) +
      caja(500, 20, 120, 40, "c1", "Microsoft") + caja(500, 80, 120, 40, "c1", "Amazon") + caja(500, 140, 120, 40, "c1", "Google") + caja(500, 200, 120, 40, "c1", "Meta") + caja(500, 260, 120, 40, "c1", "Tesla, OpenAI…", null, 12) +
      caja(250, 20, 140, 40, "c5", "AMD, Intel", "rivales") + caja(250, 260, 140, 40, "c5", "ASUS, MSI, Gigabyte…", "marcas", 11) +
      flecha(80, 60, 80, 128) + flecha(140, 150, 248, 150) + flecha(140, 255, 248, 170) + [40, 100, 160, 220, 280].map(function (y) { return flecha(390, 155, 498, y); }).join("") +
      '<line x1="320" y1="60" x2="320" y2="128" class="ln" stroke-dasharray="5 4"/>' + flecha(320, 180, 320, 258) + txt(320, 322, "Muchos clientes de NVIDIA también diseñan sus propios chips: son clientes y competidores a la vez.", 11), "Mapa del ecosistema") };
  D.flujo = { t: "Flujo de dinero simplificado: cada eslabón cobra un margen al siguiente.",
    svg: svg(680, 140, [["ASML y\nproveedores", "c6"], ["TSMC", "c3"], ["NVIDIA", "c4"], ["Marca socia\n(ASUS, MSI…)", "c5"], ["Tienda", "c2"], ["Tú", "c1"]].map(function (s, i) { return caja(10 + i * 112, 40, 96, 56, s[1], s[0], null, 12) + (i < 5 ? flecha(106 + i * 112, 68, 120 + i * 112, 68) : ""); }).join("") + txt(340, 125, "El dinero va de derecha a izquierda; el producto, de izquierda a derecha.", 12), "Flujo de dinero") };
  D.estructura = { t: "Tres formas de organizar una empresa: funcional (por especialidad), divisional (por producto o región) y holding (empresas dentro de una empresa).",
    svg: svg(660, 220, caja(20, 10, 190, 36, "c4", "Funcional (Apple)") + caja(20, 60, 55, 50, "c1", "Diseño", null, 11) + caja(83, 60, 55, 50, "c1", "Ingeniería", null, 10) + caja(146, 60, 64, 50, "c1", "Ventas", null, 11) +
      caja(235, 10, 190, 36, "c4", "Divisional (Microsoft)") + caja(235, 60, 90, 50, "c2", "Nube", null, 11) + caja(335, 60, 90, 50, "c2", "Productividad", null, 10) +
      caja(450, 10, 190, 36, "c4", "Holding (Alphabet)") + caja(450, 60, 90, 50, "c3", "Google", null, 11) + caja(550, 60, 90, 50, "c3", "Waymo…", null, 11) +
      txt(330, 160, "Ninguna es mejor siempre: cada una favorece algo distinto", 12) + txt(330, 180, "(coordinación, rapidez de cada negocio o independencia).", 12), "Estructuras de empresa") };

  g.DIAGRAMAS = D;
})(window);
