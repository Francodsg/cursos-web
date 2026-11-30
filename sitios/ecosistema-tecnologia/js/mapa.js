// Mapas: cadena de suministro (herramienta 10) y mapa del ecosistema (segunda parte de la herramienta 14).
(function (g) {
  "use strict";
  var H = g.HERR = g.HERR || {}, U = g.HTOOL;
  var EST = "<style>.r{fill:var(--sup2);stroke:var(--borde)}.n{fill:var(--acento)}.n2{fill:var(--sup);stroke:currentColor}.l{stroke:currentColor;fill:none}text{fill:currentColor;font-family:system-ui}.ap{opacity:.18}</style>";

  // 10. Cadena de suministro
  var ETAPAS = [
    { n: "Diseño del chip", lugar: "Santa Clara, EE. UU. (y equipos en Israel, India, Taiwán y otros)", x: 120, y: 120, emp: "NVIDIA diseña; usa herramientas EDA de Synopsys y Cadence (EE. UU.) y bloques con licencia (por ejemplo, de Arm).", t: "2 a 4 años antes del lanzamiento", sem: 0 },
    { n: "Cuarzo y polisilicio", lugar: "EE. UU., China, Alemania, Noruega", x: 165, y: 150, emp: "Cuarzo de altísima pureza (una de las fuentes clave es Spruce Pine, Carolina del Norte) y polisilicio de grado electrónico (por ejemplo, Wacker en Alemania o Hemlock en EE. UU.).", t: "semanas", sem: 4 },
    { n: "Obleas de silicio", lugar: "Japón y Taiwán", x: 545, y: 120, emp: "Shin-Etsu y SUMCO (Japón) y GlobalWafers (Taiwán) producen la mayoría de las obleas de 300 mm del mundo.", t: "semanas", sem: 4 },
    { n: "Máquinas y químicos", lugar: "Países Bajos, EE. UU. y Japón", x: 330, y: 95, emp: "ASML (Países Bajos) fabrica las máquinas EUV; Applied Materials, Lam Research y KLA (EE. UU.) y Tokyo Electron (Japón), las de depósito, grabado e inspección. Japón domina fotorresinas y químicos.", t: "las máquinas se compran años antes", sem: 0 },
    { n: "Fabricación del chip", lugar: "Taiwán (Hsinchu, Taichung, Tainan)", x: 520, y: 160, emp: "TSMC procesa la oblea: cientos de pasos y más de 80 capas en nodos de 4–5 nm.", t: "unos 3 meses (12–16 semanas)", sem: 14 },
    { n: "Memoria GDDR o HBM", lugar: "Corea del Sur, EE. UU., Taiwán, Japón", x: 500, y: 125, emp: "SK hynix y Samsung (Corea del Sur) y Micron (EE. UU., con fábricas en Taiwán y Japón). Se fabrica en paralelo.", t: "en paralelo", sem: 0 },
    { n: "Empaque y prueba", lugar: "Taiwán (y Malasia, China)", x: 530, y: 175, emp: "Para centros de datos, TSMC une GPU y HBM con CoWoS. Para GeForce, empresas OSAT como ASE/SPIL encapsulan y prueban.", t: "4 a 6 semanas", sem: 5 },
    { n: "Ensamblaje de la tarjeta", lugar: "China, Taiwán, Vietnam", x: 485, y: 185, emp: "Las marcas socias (ASUS, MSI, Gigabyte, Zotac, PNY…) o fabricantes por contrato montan el chip en la placa, ponen el disipador y prueban cada tarjeta. Los servidores se integran con empresas como Foxconn, Quanta o Wistron.", t: "2 a 4 semanas", sem: 3 },
    { n: "Transporte y aduanas", lugar: "Rutas por el Pacífico y el Índico", x: 300, y: 205, emp: "En barco tarda de 4 a 6 semanas; en avión, días (más caro). Se pagan aranceles e impuestos según el país.", t: "días a 6 semanas", sem: 4 },
    { n: "Tienda y usuario", lugar: "México, España, todo el mundo", x: 150, y: 175, emp: "Distribuidores mayoristas, tiendas y comercios en línea. En tu PC, la «RTX Ejemplo» por fin muestra su primera imagen.", t: "días a semanas", sem: 2 }
  ];
  H.cadena = function (el) {
    var i = 0;
    el.innerHTML = '<div class="diagrama" id="ca-m"></div><div class="botones"><button class="btn" id="ca-a" type="button">← Etapa anterior</button><button class="btn primario" id="ca-s" type="button">Etapa siguiente →</button></div><div class="salida" id="ca-t" aria-live="polite"></div><details><summary>Ver todas las etapas</summary><ol>' + ETAPAS.map(function (e) { return "<li><b>" + e.n + "</b> (" + e.lugar + "): " + U.esc(e.emp) + "</li>"; }).join("") + "</ol></details><p><small class='fuente'>Mapa esquemático (no está a escala). Tiempos aproximados con base en reportes públicos de la industria (SIA y BCG, 2021–2024).</small></p>";
    function pintar() {
      var s = '<svg viewBox="0 0 640 260" role="img" aria-label="Mapa esquemático de la cadena de suministro">' + EST +
        '<rect class="r" x="40" y="70" width="190" height="130" rx="30"/><text x="135" y="62" text-anchor="middle" font-size="12">América</text>' +
        '<rect class="r" x="270" y="60" width="120" height="70" rx="25"/><text x="330" y="52" text-anchor="middle" font-size="12">Europa</text>' +
        '<rect class="r" x="440" y="70" width="170" height="140" rx="30"/><text x="525" y="62" text-anchor="middle" font-size="12">Asia oriental</text>';
      for (var k = 1; k <= i; k++) s += '<line class="l" x1="' + ETAPAS[k - 1].x + '" y1="' + ETAPAS[k - 1].y + '" x2="' + ETAPAS[k].x + '" y2="' + ETAPAS[k].y + '" stroke-dasharray="4 3"/>';
      ETAPAS.forEach(function (e, k) { s += '<g data-e="' + k + '" tabindex="0" role="button" aria-label="' + e.n + '" style="cursor:pointer"><circle cx="' + e.x + '" cy="' + e.y + '" r="' + (k === i ? 13 : 9) + '" class="' + (k <= i ? "n" : "n2") + '"/><text x="' + e.x + '" y="' + (e.y + 4) + '" text-anchor="middle" font-size="10">' + (k + 1) + "</text></g>"; });
      el.querySelector("#ca-m").innerHTML = s + "</svg>";
      var sem = ETAPAS.slice(0, i + 1).reduce(function (a, e) { return a + e.sem; }, 0), e = ETAPAS[i];
      el.querySelector("#ca-t").innerHTML = "<b>Etapa " + (i + 1) + " de " + ETAPAS.length + ": " + e.n + "</b><br>Dónde: " + U.esc(e.lugar) + "<br>Quién: " + U.esc(e.emp) + "<br>Tiempo: " + U.esc(e.t) + ". Acumulado desde que se empieza a fabricar: unas <b>" + sem + " semanas</b> (≈ " + U.f(sem / 4.3, 1) + " meses).";
    }
    el.querySelector("#ca-a").onclick = function () { i = Math.max(0, i - 1); pintar(); };
    el.querySelector("#ca-s").onclick = function () { i = Math.min(ETAPAS.length - 1, i + 1); pintar(); };
    el.querySelector("#ca-m").addEventListener("click", function (ev) { var n = ev.target.closest("[data-e]"); if (n) { i = +n.getAttribute("data-e"); pintar(); } });
    el.querySelector("#ca-m").addEventListener("keydown", function (ev) { var n = ev.target.closest("[data-e]"); if (n && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); i = +n.getAttribute("data-e"); pintar(); } });
    pintar();
  };

  // 14 (segunda parte). Mapa del ecosistema
  var EMP = [["nvidia", "NVIDIA"], ["tsmc", "TSMC"], ["samsung", "Samsung"], ["intel", "Intel"], ["amd", "AMD"], ["apple", "Apple"], ["microsoft", "Microsoft"], ["google", "Google"], ["amazon", "Amazon"], ["meta", "Meta"], ["tesla", "Tesla"]];
  var REL = [
    ["tsmc", "nvidia", "vende", "TSMC fabrica las GPU de NVIDIA y las empaqueta con CoWoS."], ["tsmc", "amd", "vende", "TSMC fabrica los chips Ryzen, Radeon e Instinct."], ["tsmc", "apple", "vende", "TSMC fabrica los chips A y M de Apple; Apple es su mayor cliente."],
    ["tsmc", "intel", "vende", "Intel encarga a TSMC algunas piezas (tiles) de sus procesadores recientes."], ["tsmc", "google", "vende", "TSMC fabrica chips diseñados por Google (TPU y Tensor de los Pixel recientes)."], ["tsmc", "amazon", "vende", "TSMC fabrica los chips Graviton y Trainium que diseña Amazon (vía Annapurna Labs)."],
    ["samsung", "nvidia", "vende", "Samsung vende memoria GDDR y HBM a NVIDIA; fabricó las GPU RTX 30 (8 nm)."], ["samsung", "apple", "vende", "Samsung vende pantallas OLED y memoria a Apple."], ["samsung", "tesla", "vende", "Samsung fabrica chips de conducción autónoma para Tesla (contrato anunciado en 2025)."],
    ["nvidia", "microsoft", "vende", "Microsoft compra GPU y sistemas de NVIDIA para Azure."], ["nvidia", "amazon", "vende", "AWS compra GPU de NVIDIA y las renta en su nube."], ["nvidia", "google", "vende", "Google Cloud ofrece GPU de NVIDIA además de sus TPU."], ["nvidia", "meta", "vende", "Meta compró cientos de miles de GPU H100 para entrenar Llama."], ["nvidia", "tesla", "vende", "Tesla y xAI compran GPU de NVIDIA para sus clústeres de entrenamiento."],
    ["amd", "microsoft", "vende", "AMD diseña los chips de las consolas Xbox y vende GPU Instinct para Azure."], ["amd", "meta", "vende", "Meta usa GPU AMD Instinct MI300X para inferencia."],
    ["nvidia", "amd", "compite", "Compiten en GPU para juegos (GeForce contra Radeon) y para IA (contra Instinct)."], ["nvidia", "intel", "compite", "Compiten en GPU (Arc) y aceleradores de IA (Gaudi)."], ["amd", "intel", "compite", "Compiten en procesadores x86 para PC y servidores."],
    ["google", "nvidia", "compite", "Las TPU de Google son una alternativa a las GPU para IA."], ["amazon", "nvidia", "compite", "Trainium e Inferentia de AWS compiten con las GPU en su nube."], ["microsoft", "nvidia", "compite", "Microsoft diseña sus propios aceleradores Maia."], ["meta", "nvidia", "compite", "Meta diseña sus chips MTIA para recomendaciones e IA."],
    ["samsung", "tsmc", "compite", "Samsung Foundry compite con TSMC por fabricar chips de otros."], ["intel", "tsmc", "compite", "Intel Foundry quiere fabricar chips para otras empresas, como TSMC."], ["samsung", "apple", "compite", "Compiten en celulares: Galaxy contra iPhone."],
    ["microsoft", "amazon", "compite", "Azure contra AWS en la nube."], ["google", "amazon", "compite", "Google Cloud contra AWS; también compiten en publicidad."], ["google", "meta", "compite", "Compiten por los presupuestos de publicidad digital."], ["google", "microsoft", "compite", "Nube, IA (Gemini contra Copilot), buscadores y oficina."],
    ["nvidia", "intel", "socio", "En 2025 NVIDIA anunció una inversión de 5.000 millones de USD en Intel y chips conjuntos."], ["apple", "google", "socio", "Google paga a Apple por ser el buscador predeterminado en Safari."], ["nvidia", "microsoft", "socio", "Colaboran en software de IA y en DirectX (trazado de rayos, DirectML)."]
  ];
  H.ecosistema = function (el) {
    var filtro = "", foco = null;
    el.innerHTML = "<h2>Mapa del ecosistema</h2><p>Toca una empresa para ver sus relaciones. Filtra por tipo: <b>vende a</b> (flecha), <b>compite con</b> (línea roja punteada) o <b>socios</b> (línea azul).</p><div class='filtros' role='group' aria-label='Tipo de relación'>" +
      [["", "Todas"], ["vende", "Vende a"], ["compite", "Compite con"], ["socio", "Socios"]].map(function (x) { return '<button class="btn" type="button" data-f="' + x[0] + '" aria-pressed="' + (x[0] === "") + '">' + x[1] + "</button>"; }).join("") +
      '</div><div class="diagrama" id="ec-m"></div><div class="salida" id="ec-s" aria-live="polite">Toca una empresa.</div>';
    var pos = {};
    EMP.forEach(function (e, i) { var a = i / EMP.length * Math.PI * 2 - Math.PI / 2; pos[e[0]] = [320 + Math.cos(a) * 230, 210 + Math.sin(a) * 175]; });
    pos.nvidia = [320, 210];
    EMP.slice(1).forEach(function (e, i) { var a = i / (EMP.length - 1) * Math.PI * 2 - Math.PI / 2; pos[e[0]] = [320 + Math.cos(a) * 250, 210 + Math.sin(a) * 175]; });
    function nombre(id) { return EMP.filter(function (e) { return e[0] === id; })[0][1]; }
    function pintar() {
      var s = '<svg viewBox="0 0 640 420" role="img" aria-label="Mapa de relaciones entre empresas">' + EST.replace("</style>", ".vende{stroke:var(--acento)}.compite{stroke:var(--mal)}.socio{stroke:var(--info)}</style>") + '<defs><marker id="ec-f" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acento)"/></marker></defs>';
      REL.forEach(function (r) {
        if (filtro && r[2] !== filtro) return;
        var a = pos[r[0]], b = pos[r[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), k = 34 / L;
        var activo = !foco || r[0] === foco || r[1] === foco;
        s += '<line class="l ' + r[2] + (activo ? "" : " ap") + '" stroke-width="' + (activo && foco ? 2.5 : 1.5) + '" x1="' + (a[0] + dx * k) + '" y1="' + (a[1] + dy * k) + '" x2="' + (b[0] - dx * k) + '" y2="' + (b[1] - dy * k) + '"' + (r[2] === "vende" ? ' marker-end="url(#ec-f)"' : "") + (r[2] === "compite" ? ' stroke-dasharray="5 4"' : "") + "/>";
      });
      EMP.forEach(function (e) { var p = pos[e[0]]; s += '<g data-e="' + e[0] + '" tabindex="0" role="button" aria-label="' + e[1] + '" style="cursor:pointer"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="32" class="' + (e[0] === foco || e[0] === "nvidia" ? "n" : "n2") + '"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" font-size="11">' + e[1] + "</text></g>"; });
      el.querySelector("#ec-m").innerHTML = s + "</svg>";
      if (foco) {
        var rs = REL.filter(function (r) { return (r[0] === foco || r[1] === foco) && (!filtro || r[2] === filtro); });
        var tipo = { vende: "vende a", compite: "compite con", socio: "es socio de" };
        el.querySelector("#ec-s").innerHTML = "<b>" + nombre(foco) + "</b>: " + rs.length + " relaciones.<ul>" + rs.map(function (r) { return "<li><b>" + nombre(r[0]) + " " + tipo[r[2]] + " " + nombre(r[1]) + ".</b> " + U.esc(r[3]) + "</li>"; }).join("") + '</ul><a href="#/empresa/' + foco + '">Ver la ficha de ' + nombre(foco) + "</a>";
      }
    }
    el.querySelector(".filtros").addEventListener("click", function (ev) { var b = ev.target.closest("[data-f]"); if (!b) return; filtro = b.getAttribute("data-f"); [].forEach.call(el.querySelectorAll("[data-f]"), function (x) { x.setAttribute("aria-pressed", x === b); }); pintar(); });
    el.querySelector("#ec-m").addEventListener("click", function (ev) { var n = ev.target.closest("[data-e]"); if (n) { foco = n.getAttribute("data-e"); pintar(); } });
    el.querySelector("#ec-m").addEventListener("keydown", function (ev) { var n = ev.target.closest("[data-e]"); if (n && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); foco = n.getAttribute("data-e"); pintar(); } });
    pintar();
  };
  g.RELACIONES = REL;

  H["vram-ia"] = function (el) {
    el.innerHTML = '<div id="vi-1"></div><hr><div id="vi-2"></div>';
    H.vramCalc(el.querySelector("#vi-1")); H.ecosistema(el.querySelector("#vi-2"));
  };
})(window);
