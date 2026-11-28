// Simuladores animados: CPU contra GPU (2), Rayos 2D (5), Litografía (8), Dirige una fab (9), Shaders y hilos CUDA (13).
(function (g) {
  "use strict";
  var H = g.HERR = g.HERR || {}, U = g.HTOOL, C = g.CALC;
  function color(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  function reducido() { return g.matchMedia && g.matchMedia("(prefers-reduced-motion: reduce)").matches; }

  // 2. CPU contra GPU
  H["cpu-gpu"] = function (el) {
    el.innerHTML = "<p>Hay que pintar una imagen de 64 × 36 = 2.304 píxeles. La <b>CPU</b> tiene 8 núcleos rápidos (cada uno pinta 4 píxeles por paso). La <b>GPU</b> tiene 512 núcleos sencillos (cada uno pinta 1 píxel por paso, pero todos a la vez).</p>" +
      U.sel("cg-t", "Tipo de tarea", [["par", "Píxeles independientes (como un videojuego o una red neuronal)"], ["sec", "Cada píxel depende del anterior (tarea secuencial)"]], "par") +
      '<div class="botones"><button class="btn primario" id="cg-go" type="button">Empezar</button></div><div class="rejilla dos"><div><h3>CPU · <span id="cg-c">0</span> pasos</h3><canvas class="lienzo" id="cg-cv1" width="320" height="180"></canvas></div><div><h3>GPU · <span id="cg-g">0</span> pasos</h3><canvas class="lienzo" id="cg-cv2" width="320" height="180"></canvas></div></div><div class="salida" id="cg-s" aria-live="polite">Pulsa «Empezar».</div>';
    var anim = null;
    function correr() {
      if (anim) cancelAnimationFrame(anim);
      var sec = el.querySelector("#cg-t").value === "sec", N = 2304;
      var vel = { cpu: sec ? 4 : 32, gpu: sec ? 0.25 : 512 }; // en secuencial solo trabaja un núcleo; el de GPU es más lento
      var hecho = { cpu: 0, gpu: 0 }, pasos = { cpu: 0, gpu: 0 };
      var cv = { cpu: el.querySelector("#cg-cv1").getContext("2d"), gpu: el.querySelector("#cg-cv2").getContext("2d") };
      ["cpu", "gpu"].forEach(function (k) { cv[k].fillStyle = color("--sup2"); cv[k].fillRect(0, 0, 320, 180); });
      function pintar(k, desde, hasta) {
        for (var i = Math.floor(desde); i < Math.min(N, Math.floor(hasta)); i++) {
          var x = i % 64, y = Math.floor(i / 64);
          cv[k].fillStyle = "hsl(" + (100 + x * 2) + ",55%," + (35 + y) + "%)"; cv[k].fillRect(x * 5, y * 5, 5, 5);
        }
      }
      function paso() {
        ["cpu", "gpu"].forEach(function (k) { if (hecho[k] < N) { pintar(k, hecho[k], hecho[k] + vel[k]); hecho[k] += vel[k]; pasos[k]++; } });
        el.querySelector("#cg-c").textContent = pasos.cpu; el.querySelector("#cg-g").textContent = pasos.gpu;
        if (hecho.cpu < N || hecho.gpu < N) anim = requestAnimationFrame(paso);
        else el.querySelector("#cg-s").innerHTML = sec ? "En la tarea secuencial la GPU no puede repartir el trabajo: solo un núcleo, y más lento. <b>Gana la CPU</b> (" + pasos.cpu + " contra " + pasos.gpu + " pasos). Por eso las computadoras necesitan las dos." : "Con píxeles independientes, <b>gana la GPU</b>: " + pasos.gpu + " pasos contra " + pasos.cpu + " de la CPU. Así trabajan los videojuegos y la IA: millones de cálculos iguales e independientes.";
      }
      if (reducido()) { while (hecho.cpu < N || hecho.gpu < N) { ["cpu", "gpu"].forEach(function (k) { if (hecho[k] < N) { pintar(k, hecho[k], hecho[k] + vel[k]); hecho[k] += vel[k]; pasos[k]++; } }); } paso(); }
      else paso();
    }
    el.querySelector("#cg-go").onclick = correr;
  };

  // 5. Rayos 2D
  H.rayos = function (el) {
    el.innerHTML = "<p>Toca el lienzo para mover la luz. Los segmentos gruesos son <b>espejos</b> (reflejan); los delgados, <b>paredes</b> (absorben). Sube los rebotes y verás cómo crece el trabajo: así de caro es el trazado de rayos.</p><div class='campos'>" +
      '<div class="campo"><label for="ra-n">Rayos: <b id="ra-nv">90</b></label><input type="range" id="ra-n" min="8" max="720" value="90"></div><div class="campo"><label for="ra-r">Rebotes: <b id="ra-rv">1</b></label><input type="range" id="ra-r" min="0" max="4" value="1"></div></div>' +
      '<canvas class="lienzo" id="ra-cv" width="600" height="360" aria-label="Lienzo de rayos de luz"></canvas><div class="salida" id="ra-s" aria-live="polite"></div>';
    var cv = el.querySelector("#ra-cv"), x = cv.getContext("2d"), luz = { x: 120, y: 180 };
    var segs = [[0, 0, 600, 0, 0], [600, 0, 600, 360, 0], [600, 360, 0, 360, 0], [0, 360, 0, 0, 0], [300, 60, 380, 140, 1], [420, 250, 540, 220, 1], [250, 220, 300, 320, 0], [470, 40, 560, 110, 0], [180, 40, 240, 90, 1]];
    function choque(ox, oy, dx, dy, ign) {
      var mejor = null;
      segs.forEach(function (s, i) {
        if (i === ign) return;
        var sx = s[2] - s[0], sy = s[3] - s[1], den = dx * sy - dy * sx; if (Math.abs(den) < 1e-9) return;
        var t = ((s[0] - ox) * sy - (s[1] - oy) * sx) / den, u = ((s[0] - ox) * dy - (s[1] - oy) * dx) / den;
        if (t > 1e-6 && u >= 0 && u <= 1 && (!mejor || t < mejor.t)) mejor = { t: t, i: i, s: s };
      });
      return mejor;
    }
    function dibujar() {
      var n = +el.querySelector("#ra-n").value, reb = +el.querySelector("#ra-r").value, calc = 0;
      el.querySelector("#ra-nv").textContent = n; el.querySelector("#ra-rv").textContent = reb;
      x.fillStyle = color("--fondo"); x.fillRect(0, 0, 600, 360);
      x.strokeStyle = color("--aviso"); x.globalAlpha = Math.max(0.12, Math.min(0.7, 40 / n)); x.lineWidth = 1;
      for (var k = 0; k < n; k++) {
        var a = k / n * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a), ox = luz.x, oy = luz.y, ign = -1;
        for (var b = 0; b <= reb; b++) {
          var h = choque(ox, oy, dx, dy, ign); calc++;
          if (!h) break;
          var px = ox + dx * h.t, py = oy + dy * h.t;
          x.beginPath(); x.moveTo(ox, oy); x.lineTo(px, py); x.stroke();
          if (!h.s[4]) break;
          var sx = h.s[2] - h.s[0], sy = h.s[3] - h.s[1], L = Math.hypot(sx, sy), nx = -sy / L, ny = sx / L, dp = dx * nx + dy * ny;
          dx = dx - 2 * dp * nx; dy = dy - 2 * dp * ny; ox = px; oy = py; ign = h.i;
        }
      }
      x.globalAlpha = 1;
      segs.forEach(function (s) { x.strokeStyle = s[4] ? color("--info") : color("--suave"); x.lineWidth = s[4] ? 5 : 2; x.beginPath(); x.moveTo(s[0], s[1]); x.lineTo(s[2], s[3]); x.stroke(); });
      x.fillStyle = color("--aviso"); x.beginPath(); x.arc(luz.x, luz.y, 9, 0, 7); x.fill();
      el.querySelector("#ra-s").innerHTML = "Cálculos de intersección: <b>" + calc + "</b> (rayos × tramos). Una imagen 4K tiene 8,3 millones de píxeles; con 2 rayos por píxel y 2 rebotes, son decenas de millones de pruebas por fotograma, 60 veces por segundo. Por eso existen los <b>RT Cores</b>.";
    }
    function mover(ev) { var r = cv.getBoundingClientRect(); luz.x = (ev.clientX - r.left) / r.width * 600; luz.y = (ev.clientY - r.top) / r.height * 360; dibujar(); }
    cv.addEventListener("pointerdown", function (ev) { mover(ev); cv.setPointerCapture(ev.pointerId); });
    cv.addEventListener("pointermove", function (ev) { if (ev.buttons) mover(ev); });
    el.addEventListener("input", dibujar); document.addEventListener("tema", dibujar); dibujar();
  };

  // 8. Litografía animada
  var PASOS_L = [
    ["Oblea limpia", "Partimos de una oblea de silicio pulida a espejo."],
    ["Depositar capa", "Se cubre con una capa delgada (por ejemplo, óxido o metal) que luego tendrá forma de circuito."],
    ["Fotorresina", "Se reparte una resina sensible a la luz girando la oblea a gran velocidad (recubrimiento por giro)."],
    ["Exponer", "La luz (DUV de 193 nm o EUV de 13,5 nm) pasa por la máscara y la óptica la reduce 4 veces. Donde llega la luz, la resina cambia químicamente."],
    ["Revelar", "Un líquido revelador disuelve la resina expuesta (resina positiva). Queda el dibujo de la máscara."],
    ["Grabar", "Un plasma de gases (grabado seco) quita la capa donde no hay resina que la proteja."],
    ["Retirar resina", "Se elimina el resto de resina: la capa ya tiene la forma del circuito. Un chip moderno repite este ciclo para más de 80 capas y cientos de pasos."]
  ];
  H.litografia = function (el) {
    el.innerHTML = '<div class="pasos-anim" role="group" aria-label="Pasos">' + PASOS_L.map(function (p, i) { return '<button class="btn" type="button" data-p="' + i + '">' + (i + 1) + ". " + p[0] + "</button>"; }).join("") + '</div><div class="botones"><button class="btn primario" id="li-auto" type="button">Reproducir todo</button></div><div class="diagrama" id="li-d"></div><div class="salida" id="li-s" aria-live="polite"></div>';
    var est = "<style>.c1{fill:var(--claveBg);stroke:currentColor}.c3{fill:var(--casoBg);stroke:currentColor}.c4{fill:var(--acento)}.c5{fill:var(--sup2);stroke:currentColor}.c6{fill:var(--debateBg);stroke:currentColor}text{fill:currentColor;font-size:13px;font-family:system-ui}</style>";
    var hueco = [[120, 60], [260, 60], [420, 60]];
    function svg(p) {
      var s = '<svg viewBox="0 0 600 300" role="img" aria-label="' + PASOS_L[p][0] + '">' + est + '<rect x="40" y="220" width="520" height="50" class="c5"/><text x="300" y="250" text-anchor="middle">Silicio</text>';
      var capa = p >= 1, resina = p >= 2 && p < 6;
      if (capa) {
        if (p >= 5) { var x0 = 40; hueco.concat([[560, 0]]).forEach(function (h) { if (h[0] > x0) s += '<rect x="' + x0 + '" y="190" width="' + (h[0] - x0) + '" height="30" class="c3"/>'; x0 = h[0] + h[1]; }); }
        else s += '<rect x="40" y="190" width="520" height="30" class="c3"/>';
        s += '<text x="575" y="210" text-anchor="end" font-size="11">capa</text>';
      }
      if (resina) {
        if (p >= 4) { var x1 = 40; hueco.concat([[560, 0]]).forEach(function (h) { if (h[0] > x1) s += '<rect x="' + x1 + '" y="165" width="' + (h[0] - x1) + '" height="25" class="c6"/>'; x1 = h[0] + h[1]; }); }
        else { s += '<rect x="40" y="165" width="520" height="25" class="c6"/>'; if (p === 3) hueco.forEach(function (h) { s += '<rect x="' + h[0] + '" y="165" width="' + h[1] + '" height="25" class="c4" opacity=".55"/>'; }); }
        s += '<text x="50" y="160" font-size="11">fotorresina</text>';
      }
      if (p === 3) {
        s += '<rect x="40" y="40" width="520" height="16" class="c5"/>' + hueco.map(function (h) { return '<rect x="' + h[0] + '" y="40" width="' + h[1] + '" height="16" fill="var(--fondo)"/>'; }).join("") + '<text x="300" y="32" text-anchor="middle">Máscara</text>';
        hueco.forEach(function (h) { s += '<path d="M' + h[0] + ' 56 L' + (h[0] + h[1]) + ' 56 L' + (h[0] + h[1]) + ' 165 L' + h[0] + ' 165z" fill="var(--aviso)" opacity=".35"/>'; });
      }
      if (p === 5) s += '<text x="300" y="120" text-anchor="middle">Plasma ↓ ↓ ↓</text>';
      return s + "</svg>";
    }
    function ir(p) { el.querySelector("#li-d").innerHTML = svg(p); el.querySelector("#li-s").innerHTML = "<b>Paso " + (p + 1) + ". " + PASOS_L[p][0] + ".</b> " + PASOS_L[p][1]; [].forEach.call(el.querySelectorAll("[data-p]"), function (b) { b.classList.toggle("activo", +b.getAttribute("data-p") === p); }); }
    el.querySelector(".pasos-anim").addEventListener("click", function (ev) { var b = ev.target.closest("[data-p]"); if (b) ir(+b.getAttribute("data-p")); });
    el.querySelector("#li-auto").onclick = function () { var p = 0; ir(0); var t = setInterval(function () { p++; if (p >= PASOS_L.length || !document.body.contains(el)) { clearInterval(t); return; } ir(p); }, reducido() ? 10 : 1800); };
    ir(0);
  };

  // 9. Dirige una fab (juego de 8 trimestres)
  H.fab = function (el) {
    var EVENTOS = [
      ["Trimestre normal.", 1, 0], ["Auge de la IA: los clientes piden más chips avanzados.", 1.35, 0], ["Recesión en celulares: baja la demanda.", 0.8, 0], ["Un sismo detiene la fab unos días.", 1, -0.15],
      ["Escasez de chips en autos: todos quieren obleas.", 1.25, 0], ["Un cliente se lleva pedidos a otra fundición.", 0.85, 0], ["Falla eléctrica en la región.", 1, -0.08], ["Fin de año: compras fuertes.", 1.15, 0]
    ];
    var s;
    function nuevo() { s = { t: 1, caja: 10, cap: 100, capFutura: [], nodo: 0, inv: 0, util: 0, log: [], semilla: Math.floor(Math.random() * 1000) }; pintar(); }
    function azar() { s.semilla = (s.semilla * 16807 + 11) % 2147483647; return s.semilla / 2147483647; }
    function jugar() {
      var amp = el.querySelector("#fb-amp").checked, inv = el.querySelector("#fb-inv").checked, cli = el.querySelector("#fb-cli").value;
      var gasto = (amp ? 3 : 0) + (inv ? 1.5 : 0);
      if (gasto > s.caja + 2) { el.querySelector("#fb-msg").textContent = "No te alcanza el dinero para esas inversiones."; return; }
      if (amp) s.capFutura.push({ t: s.t + 2, n: 40 });
      if (inv) { s.inv++; if (s.inv === 3) { s.nodo = 1; s.log.push("¡Nodo avanzado listo! Ahora cobras más por oblea."); } }
      s.capFutura = s.capFutura.filter(function (c) { if (c.t <= s.t) { s.cap += c.n; s.log.push("Entran en operación " + c.n + " mil obleas/trimestre de capacidad nueva."); return false; } return true; });
      var ev = EVENTOS[Math.floor(azar() * EVENTOS.length)];
      var demanda = (cli === "uno" ? 140 : 105) * ev[1] * (s.nodo ? 1.1 : 1);
      var capEf = s.cap * (1 + ev[2]);
      var vendidas = Math.min(demanda, capEf), precio = (s.nodo ? 0.075 : 0.05) * (cli === "uno" ? 0.9 : 1); // miles de millones por mil obleas
      var ingresos = vendidas * precio, costos = s.cap * 0.022 + 0.6 + gasto;
      if (cli === "uno" && ev[1] < 0.9) { ingresos *= 0.85; s.log.push("Depender de un solo cliente te pegó más fuerte en la mala racha."); }
      var u = ingresos - costos; s.caja += u; s.util += u;
      s.log.push("T" + s.t + ": " + ev[0] + " Demanda " + U.f(demanda, 0) + ", capacidad " + U.f(capEf, 0) + ", vendiste " + U.f(vendidas, 0) + " mil obleas. Utilidad: " + U.f(u, 2) + " mil millones USD.");
      if (vendidas < demanda - 1) s.log.push("Te faltó capacidad: dejaste " + U.f(demanda - vendidas, 0) + " mil obleas sin vender.");
      s.t++; pintar();
    }
    function pintar() {
      var fin = s.t > 8;
      el.innerHTML = "<p>Diriges una fundición ficticia. Cada trimestre decides si ampliar la fábrica (tarda 2 trimestres en estar lista), si investigar un nodo nuevo (3 trimestres de inversión) y qué tipo de clientes buscar. Cifras en miles de millones de USD; todo es simplificado.</p>" +
        '<div class="cifras"><div class="cifra"><b>' + Math.min(s.t, 8) + '/8</b>trimestre</div><div class="cifra"><b>' + U.f(s.caja, 1) + '</b>caja</div><div class="cifra"><b>' + s.cap + '</b>capacidad</div><div class="cifra"><b>' + (s.nodo ? "avanzado" : "maduro (" + s.inv + "/3)") + "</b>nodo</div></div>" +
        (fin ? '<div class="salida"><b class="grande">Fin del juego.</b> Utilidad acumulada: <b>' + U.f(s.util, 2) + " mil millones USD</b>. " + (s.util > 4 ? "¡Excelente! Invertiste a tiempo, como hacen las grandes fundiciones." : s.util > 1 ? "Buen resultado. ¿Podrías haber invertido antes en capacidad o nodo?" : "Resultado flojo: las fabs exigen invertir antes de que llegue la demanda.") + '</div><div class="botones"><button class="btn primario" id="fb-n" type="button">Jugar otra vez</button></div>' :
          '<div class="campos"><label class="opcion"><input type="checkbox" id="fb-amp"> <span>Ampliar la fábrica (cuesta 3; +40 de capacidad en 2 trimestres)</span></label><label class="opcion"><input type="checkbox" id="fb-inv"' + (s.nodo ? " disabled" : "") + "> <span>Investigar nodo avanzado (cuesta 1,5 por trimestre)</span></label>" +
          U.sel("fb-cli", "Clientes", [["varios", "Muchos clientes medianos (demanda estable)"], ["uno", "Un cliente gigante (más demanda, menos precio, más riesgo)"]], "varios") + '</div><div class="botones"><button class="btn primario" id="fb-j" type="button">Jugar el trimestre</button></div><p id="fb-msg" aria-live="polite"></p>') +
        '<h3>Bitácora</h3><div class="tarjeta" aria-live="polite">' + (s.log.length ? s.log.slice().reverse().map(function (l) { return "<p>" + U.esc(l) + "</p>"; }).join("") : "<p>Aún no juegas ningún trimestre.</p>") + "</div>";
      var b = el.querySelector("#fb-j"); if (b) b.onclick = jugar;
      var n = el.querySelector("#fb-n"); if (n) n.onclick = nuevo;
    }
    nuevo();
  };

  // 13. Editor de shaders y simulador de hilos CUDA
  var PRESETS = {
    degradado: "// Cada píxel calcula su propio color, ¡todos a la vez!\nprecision mediump float;\nuniform vec2 res;\nuniform float t;\nvoid main() {\n  vec2 p = gl_FragCoord.xy / res;   // posición de 0 a 1\n  gl_FragColor = vec4(p.x, p.y, 0.5 + 0.5 * sin(t), 1.0);\n}",
    circulo: "precision mediump float;\nuniform vec2 res;\nuniform float t;\nvoid main() {\n  vec2 p = (gl_FragCoord.xy - res * 0.5) / res.y;\n  float d = length(p);              // distancia al centro\n  float anillo = step(abs(d - 0.3 - 0.05 * sin(t * 2.0)), 0.02);\n  gl_FragColor = vec4(vec3(0.2, 0.7, 0.3) * anillo + vec3(0.05), 1.0);\n}",
    ondas: "precision mediump float;\nuniform vec2 res;\nuniform float t;\nvoid main() {\n  vec2 p = gl_FragCoord.xy / res;\n  float v = sin(p.x * 20.0 + t) + sin(p.y * 15.0 - t * 1.3) + sin((p.x + p.y) * 10.0 + t * 0.7);\n  gl_FragColor = vec4(0.5 + 0.5 * cos(v + vec3(0.0, 2.0, 4.0)), 1.0);\n}",
    tablero: "precision mediump float;\nuniform vec2 res;\nuniform float t;\nvoid main() {\n  vec2 c = floor(gl_FragCoord.xy / 24.0 + vec2(t, 0.0));\n  float v = mod(c.x + c.y, 2.0);   // 0 o 1, como un tablero de ajedrez\n  gl_FragColor = vec4(vec3(v * 0.8 + 0.1), 1.0);\n}"
  };
  H.shaders = function (el) {
    el.innerHTML = "<h2>Editor de shaders (WebGL)</h2><p>Un <b>shader de píxeles</b> es un programa pequeño que la GPU ejecuta una vez por cada píxel, en paralelo. Cambia números del código y pulsa «Ejecutar».</p>" +
      U.sel("sh-p", "Ejemplo", [["degradado", "Degradado animado"], ["circulo", "Anillo que late"], ["ondas", "Ondas de colores"], ["tablero", "Tablero que se mueve"]], "degradado") +
      '<label class="sr" for="sh-c">Código del shader</label><textarea id="sh-c" class="codigo" spellcheck="false"></textarea><div class="botones"><button class="btn primario" id="sh-r" type="button">Ejecutar</button></div><canvas class="lienzo" id="sh-cv" width="480" height="270" aria-label="Resultado del shader"></canvas><p id="sh-m" aria-live="polite"></p>' +
      '<h2>Simulador de hilos y bloques CUDA</h2><p>Queremos sumar dos listas: <code>c[i] = a[i] + b[i]</code>. Cada <b>hilo</b> calcula un elemento. Los hilos se agrupan en <b>bloques</b>; el índice global es <b>bloque × tamaño del bloque + hilo</b>.</p><div class="campos">' +
      U.campo("hi-n", "Elementos de la lista (N)", "50") + U.sel("hi-b", "Hilos por bloque", [[8, "8"], [16, "16"], [32, "32"]], 16) + '</div><div class="botones"><button class="btn" id="hi-p" type="button">Ejecutar un paso (un bloque)</button><button class="btn" id="hi-r" type="button">Reiniciar</button></div><div class="salida" id="hi-s" aria-live="polite"></div><div class="hilos" id="hi-v"></div>';
    var ta = el.querySelector("#sh-c"), cv = el.querySelector("#sh-cv"), gl = null, prog = null, raf = null, t0 = performance.now();
    try { gl = cv.getContext("webgl") || cv.getContext("experimental-webgl"); } catch (e) { gl = null; }
    function compilar() {
      if (!gl) { el.querySelector("#sh-m").textContent = "Tu navegador no tiene WebGL disponible: no se puede ejecutar el shader aquí, pero puedes leer el código."; return; }
      function sh(tipo, src) { var s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
      try {
        var p = gl.createProgram();
        gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 v;void main(){gl_Position=vec4(v,0.0,1.0);}"));
        gl.attachShader(p, sh(gl.FRAGMENT_SHADER, ta.value)); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        prog = p; gl.useProgram(p);
        var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        var loc = gl.getAttribLocation(p, "v"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        el.querySelector("#sh-m").textContent = "Compilado: la GPU ejecuta tu programa " + (480 * 270).toLocaleString("es-MX") + " veces por fotograma (una por píxel).";
        if (raf) cancelAnimationFrame(raf); cuadro();
      } catch (e) { prog = null; el.querySelector("#sh-m").textContent = "El código tiene un error. Revisa puntos y comas, paréntesis y que los números decimales lleven punto (1.0). Detalle del compilador: " + String(e.message).slice(0, 160); }
    }
    function cuadro() {
      if (!prog || !document.body.contains(cv)) return;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(gl.getUniformLocation(prog, "res"), cv.width, cv.height); gl.uniform1f(gl.getUniformLocation(prog, "t"), (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reducido()) raf = requestAnimationFrame(cuadro);
    }
    el.querySelector("#sh-p").onchange = function () { ta.value = PRESETS[this.value]; compilar(); };
    el.querySelector("#sh-r").onclick = compilar;
    ta.value = PRESETS.degradado; compilar();

    var paso = 0;
    function hilos() {
      var n = Math.max(1, Math.min(256, Math.round(U.num(el, "hi-n")))), b = +el.querySelector("#hi-b").value, nb = C.bloquesNecesarios(n, b), h = "";
      for (var k = 0; k < nb; k++) {
        h += '<div class="bloque" aria-label="Bloque ' + k + '">';
        for (var t = 0; t < b; t++) { var i = C.indiceHilo(k, b, t); h += '<span class="hilo' + (i >= n ? " fuera" : k < paso ? " activo" : "") + '" title="bloque ' + k + ", hilo " + t + '">' + i + "</span>"; }
        h += "</div>";
      }
      el.querySelector("#hi-v").innerHTML = h;
      el.querySelector("#hi-s").innerHTML = "N = " + n + ", " + b + " hilos por bloque → se lanzan <b>" + nb + " bloques</b> (" + n + " ÷ " + b + " redondeado hacia arriba) = " + nb * b + " hilos. Los " + (nb * b - n) + " hilos sobrantes (tachados) revisan <code>if (i &lt; N)</code> y no hacen nada. Bloques ejecutados: " + Math.min(paso, nb) + " de " + nb + "." + (paso >= nb ? " <b>¡Suma terminada!</b> En una GPU real, muchos bloques corren a la vez en distintos SM." : "");
    }
    el.querySelector("#hi-p").onclick = function () { paso++; hilos(); };
    el.querySelector("#hi-r").onclick = function () { paso = 0; hilos(); };
    el.querySelector("#hi-n").addEventListener("input", function () { paso = 0; hilos(); });
    el.querySelector("#hi-b").addEventListener("change", function () { paso = 0; hilos(); });
    hilos();
  };
})(window);
