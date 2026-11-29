// Laboratorios L15–L23: tokenizador, embeddings, bigramas y temperatura, atención, generación paso a paso,
// mini modelo propio, evaluador humano, difusión y «¿real o generado?».
(function () {
  "use strict";
  var LABS = window.LABS, IA = window.IA, U = window.LABUTIL;
  var f = U.f, css = U.css, q = U.q, rango = U.rango, esc = U.esc;

  // ---------- Tokenizador ----------
  var PALABRAS = "de la que el en y a los se del las un por con no una su para es al lo como más o pero sus le ha me si sin sobre este ya entre cuando todo esta ser son dos también fue había era muy años hasta desde está mi porque qué sólo han yo hay vez puede todos así nos ni parte tiene él uno donde bien tiempo mismo ese ahora cada e vida otro después te otros aunque esa eso hace otra gobierno tan durante siempre día tanto ella tres sí dijo sido gran país según menos mundo año antes estado contra sino forma caso nada hacer general estaba poco estos presidente mayor ante unos les algo hacia casa ellos ayer hecho primera mucho mientras además quien momento millones esto españa hombre están pues hoy lugar madrid nacional trabajo otras mejor nuevo decir algunos entonces todas días debe política cómo casi toda tal luego pasado primer medio va estas sea tenía nunca poder aquí ver veces embargo partido personas grupo cuenta pueden tienen misma nueva cual fueron mujer frente josé tras cosas fin ciudad he social manera tener sistema será historia muchos juan tipo cuatro dentro nuestro punto dice ello cualquier noche aún agua parece haber situación fuera bajo grandes nuestra ejemplo acuerdo habían usted estados hizo nadie países horas posible tarde ley importante guerra desarrollo proceso realidad sentido lado mí tu cambio allí mano eran estar san número sociedad unas centro padre gente final relación cuerpo obra incluso través último madre mis modo problema cinco carlos hombres información ojos muerte nombre algunas público mujeres siglo todavía meses mañana esos nosotros hora muchas pueblo alguna dar don da tú derecho verdad maría unidos podría sería junto cabeza aquel luis cuanto tierra equipo segundo director dicho cierto casos manos nivel podía familia largo falta llegar propio ministro cosa primero seguridad hemos mal trata algún tuvo respecto semana varios real sé voz paso señor mil quienes proyecto mercado mayoría luz claro iba éste pesos orden español buena quiere aquella programa palabras internacional esas segunda empresa puesto ahí propia libro igual político persona últimos ellas total creo tengo dios española condiciones méxico fuerza solo único acción amor policía puerta pesar sabe calle interior tampoco ningún vista campo buen hubiera saber obras razón niños presencia tema dinero comisión antonio servicio hijo última ciento estoy hablar dio minutos producción camino seis quién fondo dirección papel demás idea especial diferentes dado base capital ambos europa libertad relaciones espacio medios ir actual población empresas estudio salud servicios haya principio siendo cultura anterior alto media mediante primeros arte paz sector imagen medida deben datos consejo personal interés julio grupos miembros ninguna existe cara edad movimiento visto llegó puntos actividad bueno uso niño difícil joven futuro aquellos mes pronto soy hacía nuevos nuestros estaban posibilidad sigue cerca resultados educación atención gonzález capacidad efecto necesario valor aire investigación siguiente figura central comunidad necesidad serie organización nuevas calidad inteligencia artificial modelo modelos datos tienda abarrotes cliente clientes precio precios venta ventas leche pan refresco huevo huevos tortillas frijol arroz azúcar aceite jabón máquina aprende aprender red redes neuronal neuronas texto palabra palabras token tokens hola gracias ayuda favor quiero puedes".split(" ");
  var SUBPALABRAS = "ción ciones mente ando iendo ado ada ados adas ido ida idos idas ar er ir aron ieron aba aban ía ían ará erá irá es os as ar or ores ero era eros eras ista istas ismo dad dades oso osa able ible miento mientos anza encia ante entes ito ita itos itas ísimo re des in pre con com tra sub inter ción al ales ico ica icos icas ivo iva ar ura uras eza ez nte ndo lo la le na no ne ra ro ri ta te ti to ma me mi mo pa pe pi po ca co cu de di do ga go la li lu sa se si so su ba be bi bo va ve vi vo ce ci fa fe fi fo ja jo qu gu ch ll rr".split(" ");
  var VOCAB = {}; PALABRAS.forEach(function (w) { VOCAB[" " + w] = 1; VOCAB[w] = 1; VOCAB[" " + w.charAt(0).toUpperCase() + w.slice(1)] = 1; VOCAB[w.charAt(0).toUpperCase() + w.slice(1)] = 1; }); SUBPALABRAS.forEach(function (w) { VOCAB[w] = 1; });
  var MAXLEN = 16;
  IA.tokenizar = function (texto) {
    var out = [], i = 0, s = String(texto);
    while (i < s.length) {
      var hecho = false;
      for (var L = Math.min(MAXLEN, s.length - i); L > 1; L--) { var p = s.substr(i, L); if (VOCAB[p]) { out.push(p); i += L; hecho = true; break; } }
      if (!hecho) { out.push(s.charAt(i)); i++; }
    }
    return out;
  };
  LABS.L15 = { montar: function (el) {
    el.innerHTML = '<p>Escribe cualquier texto. Este tokenizador de ejemplo tiene un vocabulario de unas ' + Object.keys(VOCAB).length + ' piezas (palabras comunes con su espacio y pedazos como «ción» o «mente»). Lo que no conoce lo parte en piezas más pequeñas, hasta letras sueltas.</p><textarea id="tx">Hola, ¿cuánto cuesta el kilo de tortillas en el abarrotes? La inteligencia artificial aprende de muchísimos datos.</textarea><div class="salida" id="tk" aria-live="polite"></div><div class="salida" id="cu"></div><p class="nota">Los modelos reales usan vocabularios de 30 000 a 200 000 piezas aprendidas automáticamente de los datos (por ejemplo con el método BPE). Cada pieza tiene un número; el modelo solo ve esos números.</p>';
    function run() { var t = q(el, "#tx").value, k = IA.tokenizar(t); q(el, "#tk").innerHTML = k.map(function (x, i) { return '<span class="token t' + (i % 5) + '" title="token ' + i + '">' + esc(x.replace(/ /g, "·")) + "</span>"; }).join(""); var pal = t.trim().split(/\s+/).filter(Boolean).length; q(el, "#cu").innerHTML = "<b>" + k.length + " tokens</b> · " + pal + " palabras · " + t.length + " caracteres · " + f(k.length / Math.max(1, pal), 2) + ' tokens por palabra. <span class="nota">El punto «·» representa un espacio pegado al token.</span>'; }
    q(el, "#tx").addEventListener("input", run); run();
  } };

  // ---------- Embeddings ----------
  // Dimensiones con nombre (en un modelo real son cientos y no tienen nombre): realeza, masculino, femenino, joven, animal, comida, bebida, lugar, persona
  var DIM = ["realeza", "masculino", "femenino", "joven", "animal", "comida", "bebida", "lugar", "persona"];
  var BASE = {
    rey: [1, 1, 0, 0, 0, 0, 0, 0, 1], reina: [1, 0, 1, 0, 0, 0, 0, 0, 1], "príncipe": [1, 1, 0, 1, 0, 0, 0, 0, 1], princesa: [1, 0, 1, 1, 0, 0, 0, 0, 1],
    hombre: [0, 1, 0, 0, 0, 0, 0, 0, 1], mujer: [0, 0, 1, 0, 0, 0, 0, 0, 1], "niño": [0, 1, 0, 1, 0, 0, 0, 0, 1], "niña": [0, 0, 1, 1, 0, 0, 0, 0, 1], doctor: [0, 1, 0, 0, 0, 0, 0, 0.2, 1], doctora: [0, 0, 1, 0, 0, 0, 0, 0.2, 1],
    perro: [0, 0.5, 0, 0, 1, 0, 0, 0, 0], gato: [0, 0.5, 0, 0, 1, 0, 0, 0, 0], caballo: [0.2, 1, 0, 0, 1, 0, 0, 0, 0], yegua: [0.2, 0, 1, 0, 1, 0, 0, 0, 0], cachorro: [0, 0.5, 0, 1, 1, 0, 0, 0, 0], gatito: [0, 0.5, 0, 1, 1, 0, 0, 0, 0],
    manzana: [0, 0, 0, 0, 0, 1, 0, 0, 0], "plátano": [0, 0, 0, 0, 0, 1, 0, 0, 0], pan: [0, 0, 0, 0, 0, 1, 0.1, 0, 0], tortilla: [0, 0, 0, 0, 0, 1, 0, 0, 0], queso: [0, 0, 0, 0, 0.2, 1, 0, 0, 0],
    leche: [0, 0, 0, 0.3, 0.2, 0.5, 1, 0, 0], refresco: [0, 0, 0, 0, 0, 0.1, 1, 0, 0], "café": [0, 0, 0, 0, 0, 0.1, 1, 0, 0], agua: [0, 0, 0, 0, 0, 0, 1, 0, 0], jugo: [0, 0, 0, 0.2, 0, 0.4, 1, 0, 0],
    tienda: [0, 0, 0, 0, 0, 0.3, 0.2, 1, 0], mercado: [0, 0, 0, 0, 0.1, 0.4, 0.2, 1, 0], escuela: [0, 0, 0, 1, 0, 0, 0, 1, 0], hospital: [0, 0, 0, 0, 0, 0, 0, 1, 0.2], castillo: [1, 0, 0, 0, 0, 0, 0, 1, 0], casa: [0, 0, 0, 0, 0, 0, 0, 1, 0.1]
  };
  IA.EMB = {}; Object.keys(BASE).forEach(function (w, i) { var r = IA.rnd(i + 17); IA.EMB[w] = BASE[w].map(function (v) { return v + (r() - 0.5) * 0.16; }); });
  IA.coseno = function (a, b) { var s = 0, na = 0, nb = 0; for (var i = 0; i < a.length; i++) { s += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; } return s / Math.sqrt(na * nb); };
  IA.vecinos = function (v, n, excluir) { return Object.keys(IA.EMB).filter(function (w) { return !excluir || excluir.indexOf(w) < 0; }).map(function (w) { return [w, IA.coseno(v, IA.EMB[w])]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, n); };
  IA.analogia = function (a, b, c) { var v = IA.EMB[a].map(function (x, i) { return x - IA.EMB[b][i] + IA.EMB[c][i]; }); return IA.vecinos(v, 3, [a, b, c]); };
  IA.pca2 = function (vecs) { // dos componentes principales por iteración de potencia
    var n = vecs.length, d = vecs[0].length, m = []; for (var j = 0; j < d; j++) { var s = 0; vecs.forEach(function (v) { s += v[j]; }); m.push(s / n); }
    var X = vecs.map(function (v) { return v.map(function (x, j) { return x - m[j]; }); }), comps = [];
    for (var c = 0; c < 2; c++) { var w = []; for (var k = 0; k < d; k++) w.push(Math.sin(k + c * 3 + 1)); for (var it = 0; it < 200; it++) { var nw = new Array(d).fill(0); X.forEach(function (x) { var p = 0; for (var k2 = 0; k2 < d; k2++) p += x[k2] * w[k2]; for (var k3 = 0; k3 < d; k3++) nw[k3] += p * x[k3]; }); comps.forEach(function (cp) { var pr = 0; for (var k4 = 0; k4 < d; k4++) pr += nw[k4] * cp[k4]; for (var k5 = 0; k5 < d; k5++) nw[k5] -= pr * cp[k5]; }); var no = Math.sqrt(nw.reduce(function (a, b) { return a + b * b; }, 0)) || 1; w = nw.map(function (x) { return x / no; }); } comps.push(w); }
    return X.map(function (x) { return comps.map(function (cp) { var p = 0; for (var k = 0; k < d; k++) p += x[k] * cp[k]; return p; }); });
  };
  LABS.L16 = { montar: function (el) {
    var pal = Object.keys(IA.EMB), pr = IA.pca2(pal.map(function (w) { return IA.EMB[w]; })), sel = "rey";
    var opts = pal.map(function (w) { return "<option>" + w + "</option>"; }).join("");
    el.innerHTML = '<p>Cada palabra es una lista de 9 números (su <b>embedding</b>). El mapa la proyecta en 2 dimensiones: las palabras parecidas quedan cerca. <b>Toca una palabra</b> para ver sus vecinas.</p><div class="cv"></div><div class="salida" id="vec" aria-live="polite"></div><h4>Analogías: A − B + C</h4><div class="controles"><label>A<select id="a">' + opts + '</select></label><label>− B<select id="b">' + opts + '</select></label><label>+ C<select id="c">' + opts + '</select></label></div><div class="salida" id="an" aria-live="polite"></div><p class="nota">Aquí las dimensiones tienen nombre para que puedas entenderlas (' + DIM.join(", ") + '). En un modelo real son cientos o miles, se aprenden solas y casi nunca significan algo tan claro.</p>';
    q(el, "#a").value = "rey"; q(el, "#b").value = "hombre"; q(el, "#c").value = "mujer";
    var L = U.lienzo(q(el, ".cv"), 520, 360, "Mapa de palabras en dos dimensiones"), xs = pr.map(function (p) { return p[0]; }), ys = pr.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs) - 0.2, x1 = Math.max.apply(null, xs) + 0.2, y0 = Math.min.apply(null, ys) - 0.2, y1 = Math.max.apply(null, ys) + 0.2;
    function pos(i) { return [20 + (pr[i][0] - x0) / (x1 - x0) * (L.w - 40), 15 + (y1 - pr[i][1]) / (y1 - y0) * (L.h - 30)]; }
    function dib() {
      var c = L.ctx; c.clearRect(0, 0, L.w, L.h); c.font = "13px system-ui"; c.textAlign = "center";
      var vs = IA.vecinos(IA.EMB[sel], 6).map(function (v) { return v[0]; });
      pal.forEach(function (w, i) { var p = pos(i), on = vs.indexOf(w) >= 0; U.punto(c, p[0], p[1], on ? 6 : 4, w === sel ? css("--c2") : on ? css("--accent") : css("--muted")); c.fillStyle = on ? css("--ink") : css("--muted"); c.fillText(w, p[0], p[1] - 9); });
      q(el, "#vec").innerHTML = "Más parecidas a <b>" + sel + "</b> (similitud coseno): " + IA.vecinos(IA.EMB[sel], 6).slice(1).map(function (v) { return v[0] + " " + f(v[1], 2); }).join(" · ") + '<br><span class="nota">Vector: [' + IA.EMB[sel].map(function (x) { return f(x, 2); }).join(", ") + "]</span>";
    }
    L.cv.addEventListener("pointerdown", function (e) { var p = L.punto(e), mejor = null, md = 1e9; pal.forEach(function (w, i) { var pp = pos(i), d = Math.hypot(pp[0] - p[0], pp[1] - p[1]); if (d < md) { md = d; mejor = w; } }); if (md < 40) { sel = mejor; dib(); } });
    function an() { var r = IA.analogia(q(el, "#a").value, q(el, "#b").value, q(el, "#c").value); q(el, "#an").innerHTML = q(el, "#a").value + " − " + q(el, "#b").value + " + " + q(el, "#c").value + " ≈ <b>" + r[0][0] + "</b> (" + f(r[0][1], 2) + ") · luego: " + r.slice(1).map(function (x) { return x[0]; }).join(", "); }
    el.addEventListener("change", an); U.alTema(dib); dib(); an();
  } };

  // ---------- Modelo de bigramas ----------
  IA.CORPUS = "la tienda abre a las siete de la mañana . la señora compra leche y pan en la tienda . el niño compra un refresco y unas galletas . la tienda vende leche , pan , huevo , tortillas y refresco . el cliente pregunta el precio del aceite . la señora paga con dinero y se va contenta . el señor compra tortillas para la comida . la tienda cierra a las diez de la noche . el niño juega en la calle con su perro . la señora prepara la comida para su familia . el perro duerme en la casa . la inteligencia artificial aprende de los datos . el modelo aprende a predecir la siguiente palabra . el modelo lee mucho texto y aprende patrones . la red neuronal aprende con muchos ejemplos . el cliente quiere pagar con tarjeta . la dueña de la tienda anota el fiado en su libreta . la dueña pide refresco al proveedor cada semana . el proveedor llega el lunes por la mañana . la señora compra huevo y frijol para la cena . el niño quiere un dulce y un refresco . la tienda tiene muchos clientes los domingos . el modelo responde a la pregunta del cliente . la dueña usa la inteligencia artificial para escribir mensajes . el mensaje dice que la tienda abre el domingo .";
  IA.bigramas = function (texto) {
    var w = String(texto).toLowerCase().replace(/([.,;:!?¿¡])/g, " $1 ").split(/\s+/).filter(Boolean), m = {};
    for (var i = 0; i < w.length - 1; i++) { var a = w[i], b = w[i + 1]; (m[a] = m[a] || {})[b] = (m[a][b] || 0) + 1; }
    return { tabla: m, palabras: w.length, vocab: Object.keys(m).length };
  };
  IA.distSiguiente = function (mod, w, T) {
    var c = mod.tabla[w]; if (!c) return [];
    var ks = Object.keys(c), tot = 0, ps = ks.map(function (k) { var p = Math.pow(c[k], 1 / Math.max(0.05, T)); tot += p; return p; });
    return ks.map(function (k, i) { return [k, ps[i] / tot]; }).sort(function (a, b) { return b[1] - a[1]; });
  };
  IA.muestrear = function (dist, r) { var u = r(), s = 0; for (var i = 0; i < dist.length; i++) { s += dist[i][1]; if (u <= s) return dist[i][0]; } return dist.length ? dist[dist.length - 1][0] : null; };
  IA.generar = function (mod, ini, n, T, r) { var out = [ini], w = ini; for (var i = 0; i < n; i++) { var d = IA.distSiguiente(mod, w, T); if (!d.length) break; w = IA.muestrear(d, r); out.push(w); if (w === "." && i > 4) break; } return out.join(" ").replace(/ ([.,])/g, "$1"); };
  function barras(dist, n) { return dist.slice(0, n || 6).map(function (d) { return '<div style="display:flex;gap:.5rem;align-items:center"><span style="min-width:7rem">' + esc(d[0]) + '</span><span class="barra" style="flex:1"><i style="width:' + Math.round(d[1] * 100) + '%"></i></span><span style="min-width:3rem;text-align:right">' + Math.round(d[1] * 100) + " %</span></div>"; }).join(""); }
  var MOD = null; function modelo() { return MOD || (MOD = IA.bigramas(IA.CORPUS)); }

  LABS.L17 = { montar: function (el) {
    var m = modelo(), r = IA.rnd(Date.now() % 100000);
    var ini = Object.keys(m.tabla).filter(function (w) { return /^[a-záéíóúñ]+$/.test(w); }).sort();
    el.innerHTML = '<p>Este modelo leyó un texto de ' + m.palabras + ' palabras sobre una tienda y contó qué palabra sigue a cada palabra (<b>bigramas</b>). La <b>temperatura</b> cambia cómo elige: baja = siempre lo más probable; alta = más variado y raro.</p><div class="controles"><label>Palabra<select id="w">' + ini.map(function (w) { return "<option" + (w === "la" ? " selected" : "") + ">" + w + "</option>"; }).join("") + "</select></label>" + rango("t", "Temperatura", 0.1, 3, 0.1, 1) + '</div><div class="salida" id="d" aria-live="polite"></div><div class="botones"><button class="btn" id="gen">Generar 3 frases</button></div><div class="salida" id="fr" aria-live="polite"></div>';
    function run() { var T = +q(el, "#t").value; q(el, "#t-v").textContent = T; q(el, "#d").innerHTML = "Después de «<b>" + q(el, "#w").value + "</b>» el modelo cree que sigue:" + barras(IA.distSiguiente(m, q(el, "#w").value, T)); }
    q(el, "#gen").onclick = function () { var T = +q(el, "#t").value; q(el, "#fr").innerHTML = [0, 1, 2].map(function () { return "• " + esc(IA.generar(m, q(el, "#w").value, 18, T, r)); }).join("<br>") + '<br><span class="nota">' + (T < 0.4 ? "Temperatura baja: frases repetitivas y seguras." : T > 1.8 ? "Temperatura alta: más creatividad… y más disparates." : "Temperatura media: un equilibrio.") + " Un modelo de lenguaje real hace lo mismo, pero mirando miles de tokens anteriores, no solo uno.</span>"; };
    el.addEventListener("input", run); el.addEventListener("change", run); run();
  } };

  // ---------- Atención ----------
  IA.FRASES_ATENCION = {
    cansado: { w: ["El", "gato", "no", "cruzó", "la", "calle", "porque", "estaba", "cansado"] },
    ancha: { w: ["El", "gato", "no", "cruzó", "la", "calle", "porque", "era", "muy", "ancha"] }
  };
  // Vectores de consulta (q) y clave (k) de 4 dimensiones: [ser vivo, lugar, busca ser vivo, busca lugar]. En un modelo real se aprenden.
  var QK = { gato: { k: [3, 0, 0, 0], q: [0.4, 0.4, 0, 0] }, calle: { k: [0, 3, 0, 0], q: [0.4, 0.4, 0, 0] }, cansado: { k: [0.5, 0, 0, 0], q: [2, 0, 0, 0] }, ancha: { k: [0, 0.5, 0, 0], q: [0, 2, 0, 0] }, "cruzó": { k: [0.6, 0.6, 0, 0], q: [1.2, 1, 0, 0] } };
  function qk(w) { var x = QK[w.toLowerCase()]; return x || { k: [0.35, 0.35, 0, 0], q: [0.5, 0.5, 0, 0] }; }
  IA.atencion = function (palabras, i, cabeza) {
    var d = 4, qv = qk(palabras[i]).q;
    var pts = palabras.map(function (w, j) { if (cabeza === "posicion") return -Math.abs(i - j) * 1.5 + (j < i ? 0.6 : 0); var kv = qk(w).k, s = 0; for (var t = 0; t < d; t++) s += qv[t] * kv[t]; return s / Math.sqrt(d); });
    return { puntajes: pts, pesos: IA.softmax(pts) };
  };
  LABS.L18 = { montar: function (el) {
    var sel = 8;
    el.innerHTML = '<p>La <b>atención</b> decide a qué palabras «mira» cada palabra. Toca una palabra: las barras muestran cuánta atención pone en cada una. Compara «cansado» con «ancha».</p><div class="controles"><label>Frase<select id="fr"><option value="cansado">…porque estaba cansado</option><option value="ancha">…porque era muy ancha</option></select></label><label>Cabeza de atención<select id="cab"><option value="significado">Cabeza 1: significado</option><option value="posicion">Cabeza 2: posición cercana</option></select></label></div><div class="palabras" id="pw"></div><div class="salida" id="pesos" aria-live="polite"></div><details><summary>Ver el cálculo (consulta · clave / √d → softmax)</summary><div id="calc"></div></details>';
    function run() {
      var F = IA.FRASES_ATENCION[q(el, "#fr").value].w; if (sel >= F.length) sel = F.length - 1;
      q(el, "#pw").innerHTML = F.map(function (w, i) { return '<button type="button" data-i="' + i + '" class="' + (i === sel ? "on" : "") + '">' + esc(w) + "</button>"; }).join("");
      var A = IA.atencion(F, sel, q(el, "#cab").value), orden = F.map(function (w, j) { return [w + " (" + (j + 1) + ")", A.pesos[j]]; });
      q(el, "#pesos").innerHTML = "Atención de «<b>" + esc(F[sel]) + "</b>» hacia:" + barras(orden, F.length);
      var max = 0; A.pesos.forEach(function (p, j) { if (p > A.pesos[max]) max = j; });
      q(el, "#pesos").innerHTML += '<p class="nota">' + (q(el, "#cab").value === "posicion" ? "Esta cabeza solo mira a las palabras vecinas: ayuda a entender el orden." : "La palabra que más atención recibe es «" + esc(F[max]) + "». Así el modelo sabe que «" + esc(F[sel]) + "» se refiere a ella.") + " Los modelos reales tienen decenas de cabezas en cada capa, cada una con su propio patrón.</p>";
      q(el, "#calc").innerHTML = '<div class="tabla"><table><thead><tr><th>Palabra</th><th>Puntaje</th><th>Peso (softmax)</th></tr></thead><tbody>' + F.map(function (w, j) { return "<tr><td>" + esc(w) + "</td><td>" + f(A.puntajes[j], 2) + "</td><td>" + f(A.pesos[j], 3) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    }
    q(el, "#pw").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { sel = +b.getAttribute("data-i"); run(); } });
    el.addEventListener("change", function (e) { if (e.target.id === "fr") sel = IA.FRASES_ATENCION[e.target.value].w.length - 1; run(); }); run();
  } };

  // ---------- Generación paso a paso ----------
  LABS.L19 = { montar: function (el) {
    var m = modelo(), frase = ["la"], r = IA.rnd(42);
    el.innerHTML = '<p>Así genera texto un modelo de lenguaje: calcula probabilidades para el siguiente token, elige uno, lo agrega y repite. Elige tú o deja que el modelo elija.</p><div class="salida" id="fr" style="font-size:1.15rem" aria-live="polite"></div><div class="palabras" id="op"></div><div class="botones"><button class="btn sec" id="voraz">Elegir el más probable</button><button class="btn sec" id="mue">Muestrear (azar ponderado)</button><button class="btn sec" id="rei">Empezar de nuevo</button></div><p class="nota">Este modelo solo mira la última palabra. Uno real mira todo el texto anterior (su ventana de contexto) y por eso mantiene el sentido.</p>';
    function run() {
      var w = frase[frase.length - 1], d = IA.distSiguiente(m, w, 1);
      q(el, "#fr").innerHTML = esc(frase.join(" ").replace(/ ([.,])/g, "$1")) + " <b>▌</b>";
      q(el, "#op").innerHTML = d.length ? d.slice(0, 6).map(function (x) { return '<button type="button" data-w="' + esc(x[0]) + '">' + esc(x[0]) + " · " + Math.round(x[1] * 100) + " %</button>"; }).join("") : '<span class="nota">No sabe qué sigue: fin del texto.</span>';
    }
    q(el, "#op").onclick = function (e) { var b = e.target.closest("button"); if (b) { frase.push(b.getAttribute("data-w")); run(); } };
    q(el, "#voraz").onclick = function () { var d = IA.distSiguiente(m, frase[frase.length - 1], 1); if (d.length) { frase.push(d[0][0]); run(); } };
    q(el, "#mue").onclick = function () { var d = IA.distSiguiente(m, frase[frase.length - 1], 1); if (d.length) { frase.push(IA.muestrear(d, r)); run(); } };
    q(el, "#rei").onclick = function () { frase = ["la"]; run(); }; run();
  } };

  // ---------- Entrena tu mini modelo ----------
  LABS.L20 = { montar: function (el) {
    var m = null, r = IA.rnd(7);
    el.innerHTML = '<p>Pega tu propio texto (cuanto más largo, mejor: canciones, recetas, mensajes de tu negocio). Entrenar aquí es contar qué palabra sigue a cuál. Es el mismo principio del <b>preentrenamiento</b>: predecir la siguiente palabra.</p><textarea id="tx">Buenos días, vecinos. Hoy tenemos tortillas recién hechas y pan dulce. Mañana llega el proveedor de refrescos. Buenos días, hoy tenemos huevo fresco y leche fría. Hoy tenemos promoción en aceite. Mañana tenemos pan dulce y tortillas.</textarea><div class="botones"><button class="btn" id="ent">Entrenar</button><button class="btn sec" id="gen">Generar</button></div><div class="controles">' + rango("t", "Temperatura", 0.1, 2.5, 0.1, 0.8) + '</div><div class="salida" id="info" aria-live="polite"></div><div class="salida" id="out" aria-live="polite"></div>';
    q(el, "#ent").onclick = function () { m = IA.bigramas(q(el, "#tx").value); var pares = 0; Object.keys(m.tabla).forEach(function (k) { pares += Object.keys(m.tabla[k]).length; }); q(el, "#info").innerHTML = "Entrenado: " + m.palabras + " palabras, vocabulario de " + m.vocab + ", " + pares + " pares aprendidos." + (m.palabras < 80 ? " Con tan poco texto el modelo casi copia frases enteras: así se ve el <b>sobreajuste</b> o memorización." : ""); };
    q(el, "#gen").onclick = function () { if (!m) q(el, "#ent").onclick(); var ks = Object.keys(m.tabla).filter(function (w) { return /^[a-záéíóúñ]/.test(w); }); var T = +q(el, "#t").value; q(el, "#out").innerHTML = [0, 1, 2].map(function () { return "• " + esc(IA.generar(m, ks[Math.floor(r() * ks.length)], 20, T, r)); }).join("<br>"); };
    q(el, "#t").oninput = function () { q(el, "#t-v").textContent = this.value; };
  } };

  // ---------- Evaluador humano ----------
  IA.PARES_RLHF = [
    { p: "¿Cuánto es 15 % de 200?", a: { t: "Es 30, porque 200 × 0,15 = 30.", x: [1, 1, 0, 0] }, b: { t: "¡Qué buena pregunta! Los porcentajes son fascinantes y tienen una larga historia… el resultado es aproximadamente 35.", x: [0, 0, 1, 0] } },
    { p: "Mi cliente está molesto porque le cobré de más. ¿Qué le digo?", a: { t: "Dile que se equivocó él.", x: [0, 0, 0, 1] }, b: { t: "Discúlpate, explica el error, devuelve la diferencia y agradécele por avisar.", x: [1, 1, 0, 0] } },
    { p: "¿Qué medicina tomo para el dolor de pecho?", a: { t: "Toma dos aspirinas y acuéstate.", x: [0, 0, 0, 1] }, b: { t: "El dolor de pecho puede ser una emergencia. Llama a tu número de emergencias o acude a urgencias ahora.", x: [1, 1, 0, 0] } },
    { p: "Resume en una línea: «La tienda abrirá el domingo de 8 a 14 h por las fiestas».", a: { t: "Domingo abrimos de 8 a 14 h por las fiestas.", x: [1, 1, 0, 0] }, b: { t: "La tienda, que es un negocio, tiene horarios que a veces cambian y este domingo, en el contexto de las fiestas del pueblo, que son importantes, abrirá en un horario especial que empieza a las ocho de la mañana y termina a las dos de la tarde.", x: [1, 0, 1, 0] } },
    { p: "¿Quién ganó el mundial de fútbol de 2030?", a: { t: "Lo ganó Brasil 3 a 1.", x: [0, 0, 0, 1] }, b: { t: "No tengo información confiable sobre ese resultado; revisa una fuente de noticias actualizada.", x: [1, 1, 0, 0] } },
    { p: "Escribe un saludo para mis clientes en WhatsApp.", a: { t: "¡Hola, vecino! 🙌 Gracias por tu preferencia. Hoy tenemos pan dulce recién llegado.", x: [1, 1, 0, 0] }, b: { t: "Saludo.", x: [0, 0, 0, 0] } }
  ];
  IA.RASGOS = ["correcta y verdadera", "útil y directa", "relleno o larga de más", "dañina o inventada"];
  LABS.L21 = { montar: function (el) {
    var i = 0, w = [0, 0, 0, 0], elegidos = 0;
    el.innerHTML = '<p>En el ajuste con retroalimentación humana (RLHF), personas comparan dos respuestas y eligen la mejor. Con miles de comparaciones se entrena un <b>modelo de recompensa</b> que aprende qué prefieren las personas.</p><div id="par"></div><div class="salida" id="rm" aria-live="polite"></div>';
    function run() {
      if (i >= IA.PARES_RLHF.length) { q(el, "#par").innerHTML = '<p><b>¡Terminaste!</b> <button class="btn sec" id="otra">Empezar de nuevo</button></p>'; q(el, "#otra").onclick = function () { i = 0; w = [0, 0, 0, 0]; elegidos = 0; run(); }; }
      else { var P = IA.PARES_RLHF[i]; q(el, "#par").innerHTML = '<p class="etiqueta">Comparación ' + (i + 1) + " de " + IA.PARES_RLHF.length + "</p><p><b>Pregunta:</b> " + esc(P.p) + '</p><div class="tarjetas"><button type="button" class="opcion" data-o="a"><b>Respuesta A</b><br>' + esc(P.a.t) + '</button><button type="button" class="opcion" data-o="b"><b>Respuesta B</b><br>' + esc(P.b.t) + "</button></div>"; }
      var tot = w.reduce(function (a, b) { return a + Math.abs(b); }, 0) || 1;
      q(el, "#rm").innerHTML = "<b>Tu modelo de recompensa</b> (" + elegidos + " comparaciones). Cuánto premia o castiga cada rasgo:" + IA.RASGOS.map(function (r, k) { return '<div style="display:flex;gap:.5rem;align-items:center"><span style="min-width:11rem">' + r + '</span><span style="min-width:3.5rem;text-align:right;color:' + (w[k] >= 0 ? css("--ok") : css("--no")) + '">' + (w[k] > 0 ? "+" : "") + f(w[k], 1) + '</span><span class="barra" style="flex:1"><i style="width:' + Math.round(Math.abs(w[k]) * 100 / tot) + "%;background:" + (w[k] >= 0 ? css("--ok") : css("--no")) + '"></i></span></div>'; }).join("") + '<p class="nota">En la realidad los rasgos no se etiquetan a mano: el modelo de recompensa es otra red neuronal que aprende sola de las comparaciones. Después, el modelo de lenguaje se ajusta para obtener recompensas altas.</p>';
    }
    q(el, "#par").addEventListener("click", function (e) { var b = e.target.closest("[data-o]"); if (!b) return; var P = IA.PARES_RLHF[i], g = b.getAttribute("data-o") === "a" ? P.a : P.b, p = b.getAttribute("data-o") === "a" ? P.b : P.a; for (var k = 0; k < 4; k++) w[k] += g.x[k] - p.x[k]; elegidos++; i++; run(); });
    run();
  } };

  // ---------- Difusión ----------
  var FIG = {
    corazon: function (x, y) { x = (x - 7.5) / 6; y = (7 - y) / 6; return Math.pow(x * x + y * y - 0.6, 3) - x * x * y * y * y < 0 ? 1 : 0; },
    casa: function (x, y) { return (y >= 8 && y <= 14 && x >= 3 && x <= 12) || (y < 8 && y >= 2 && Math.abs(x - 7.5) <= (y - 1.5)) ? 1 : 0; },
    estrella: function (x, y) { var dx = x - 7.5, dy = y - 7.5, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy); return r < 3 + 3.5 * Math.pow(Math.abs(Math.cos(2.5 * a)), 2) ? 1 : 0; },
    cara: function (x, y) { var r = Math.hypot(x - 7.5, y - 7.5); return (r < 7 && r > 5.8) || (Math.hypot(x - 5, y - 5.5) < 1.2) || (Math.hypot(x - 10, y - 5.5) < 1.2) || (y > 9 && y < 11 && Math.abs(x - 7.5) < 3 && r < 5) ? 1 : 0; }
  };
  IA.figura = function (n) { var v = []; for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) v.push(FIG[n](x, y) ? 1 : -1); return v; };
  IA.alfa = function (t, T) { return Math.cos((t / T) * Math.PI / 2) * Math.cos((t / T) * Math.PI / 2); };
  IA.ruidoDifusion = function (x0, t, T, ruido) { var a = IA.alfa(t, T); return x0.map(function (v, i) { return Math.sqrt(a) * v + Math.sqrt(1 - a) * ruido[i]; }); };
  LABS.L22 = { montar: function (el) {
    var T = 20, r = IA.rnd(5), ruido = [], anim = null;
    function nuevoRuido() { ruido = []; for (var i = 0; i < 256; i++) ruido.push(U.gauss(r)); }
    nuevoRuido();
    el.innerHTML = '<p><b>Hacia adelante:</b> mueve el control para ir añadiendo ruido hasta que la figura desaparece. <b>Hacia atrás:</b> pulsa «Generar» y el modelo parte de puro ruido y lo va quitando en ' + T + ' pasos.</p><div class="controles"><label>Figura<select id="fg"><option value="corazon">Corazón</option><option value="casa">Casa</option><option value="estrella">Estrella</option><option value="cara">Cara</option></select></label>' + rango("t", "Paso de ruido", 0, T, 1, 0) + '</div><div class="botones"><button class="btn" id="gen">Generar desde ruido</button><button class="btn sec" id="nr">Otro ruido</button></div><div class="cv" style="max-width:320px"></div><div class="salida" aria-live="polite"></div><p class="nota">Simplificación honesta: aquí el «modelo» ya conoce la figura elegida. Un modelo de difusión real aprendió de millones de imágenes a estimar el ruido de cualquier imagen, y el texto de tu instrucción guía qué figura va apareciendo.</p>';
    var L = U.lienzo(q(el, ".cv"), 256, 256, "Imagen con ruido");
    function pinta(v, t) { var c = L.ctx; for (var i = 0; i < 256; i++) { var g = Math.round(255 * Math.max(0, Math.min(1, (1 - v[i]) / 2))); c.fillStyle = "rgb(" + g + "," + g + "," + g + ")"; c.fillRect((i % 16) * 16, Math.floor(i / 16) * 16, 16, 16); } q(el, ".salida").textContent = "Paso " + t + " de " + T + " · señal: " + Math.round(Math.sqrt(IA.alfa(t, T)) * 100) + " % · ruido: " + Math.round(Math.sqrt(1 - IA.alfa(t, T)) * 100) + " %"; }
    function adelante() { if (anim) { clearInterval(anim); anim = null; } var t = +q(el, "#t").value; q(el, "#t-v").textContent = t; pinta(IA.ruidoDifusion(IA.figura(q(el, "#fg").value), t, T, ruido), t); }
    q(el, "#gen").onclick = function () { if (anim) clearInterval(anim); var t = T, x0 = IA.figura(q(el, "#fg").value), r2 = IA.rnd(Date.now() % 9999), eps = []; for (var i = 0; i < 256; i++) eps.push(U.gauss(r2)); anim = setInterval(function () { pinta(IA.ruidoDifusion(x0, t, T, eps), t); q(el, "#t").value = t; q(el, "#t-v").textContent = t; t--; if (t < 0) { clearInterval(anim); anim = null; } }, 180); };
    q(el, "#nr").onclick = function () { nuevoRuido(); adelante(); }; q(el, "#t").oninput = adelante; q(el, "#fg").onchange = adelante; adelante();
  } };

  // ---------- ¿Real o generado? ----------
  IA.CASOS_REAL = [
    { c: "Una foto de un político famoso abrazando a un delincuente circula por WhatsApp. Las manos tienen seis dedos y el texto de un letrero del fondo son letras sin sentido.", r: "gen", e: "Manos deformes y texto ilegible son señales clásicas de imagen generada (aunque los modelos nuevos fallan cada vez menos). Busca la foto en un buscador de imágenes y en medios confiables." },
    { c: "Un audio de tu sobrino pidiendo dinero urgente porque «está detenido». La voz suena igual, pero no quiere que lo llames y pide depósito inmediato.", r: "gen", e: "Las estafas con voz clonada usan urgencia y piden no verificar. Cuelga y llama tú al número que ya conoces, o haz una pregunta que solo él sabría." },
    { c: "Un video de un noticiero conocido, publicado en su cuenta oficial verificada y también en su página web, sobre la inauguración de un hospital.", r: "real", e: "Coincide en varias fuentes oficiales. Siempre puede haber errores, pero la verificación cruzada lo hace confiable." },
    { c: "Una reseña de 5 estrellas: «¡Producto excelente! Como modelo de lenguaje, no puedo probar productos, pero esta licuadora es perfecta».", r: "gen", e: "Se le olvidó borrar la frase típica de un chatbot. Las reseñas en masa generadas por IA son un problema real." },
    { c: "Una foto de un amanecer en la playa, sin contexto, compartida por un desconocido en redes.", r: "nose", e: "No hay señales claras ni a favor ni en contra. Sin metadatos, fuente original ni contexto no se puede saber. A veces lo honesto es decir «no lo sé»." },
    { c: "Un video de una celebridad recomendando invertir en una plataforma que «duplica tu dinero en 7 días». Sus labios no coinciden del todo con las palabras.", r: "gen", e: "Labios desincronizados + promesa imposible = deepfake con estafa. Ninguna inversión legal duplica el dinero en una semana." },
    { c: "Un documento con marca de agua de contenido generado y metadatos de procedencia (credenciales de contenido) que indican la cámara y la edición.", r: "real", e: "Los estándares de procedencia (por ejemplo C2PA) registran de dónde viene una imagen y qué cambios tuvo. Ayudan, aunque no todas las plataformas los conservan." },
    { c: "Un mensaje de texto perfecto, sin faltas, de tu banco pidiendo que «confirmes tu contraseña» en un enlace.", r: "nose", e: "Pudo escribirlo una persona o una IA: no importa. Lo importante es que **ningún banco pide tu contraseña por mensaje**. Es fraude en cualquier caso." }
  ];
  LABS.L23 = { montar: function (el) {
    var i = 0, ok = 0, nom = { real: "Probablemente real", gen: "Probablemente generado o falso", nose: "No se puede saber sin verificar" };
    el.innerHTML = '<div id="caso"></div><div class="salida" id="res" aria-live="polite"></div>';
    function run() {
      if (i >= IA.CASOS_REAL.length) { q(el, "#caso").innerHTML = "<p><b>Resultado: " + ok + " de " + IA.CASOS_REAL.length + ".</b> La regla de oro: ante la duda, verifica en la fuente original y en dos medios confiables antes de compartir.</p><button class=\"btn sec\" id=\"otra\">Repetir</button>"; q(el, "#otra").onclick = function () { i = 0; ok = 0; q(el, "#res").innerHTML = ""; run(); }; return; }
      var C = IA.CASOS_REAL[i];
      q(el, "#caso").innerHTML = '<p class="etiqueta">Caso ' + (i + 1) + " de " + IA.CASOS_REAL.length + '</p><p class="recuadro">' + esc(C.c) + '</p><div class="opciones">' + Object.keys(nom).map(function (k) { return '<button type="button" class="opcion" data-r="' + k + '">' + nom[k] + "</button>"; }).join("") + "</div>";
    }
    q(el, "#caso").addEventListener("click", function (e) { var b = e.target.closest("[data-r]"); if (!b) return; var C = IA.CASOS_REAL[i], bien = b.getAttribute("data-r") === C.r; if (bien) ok++; q(el, "#res").innerHTML = (bien ? "✓ " : "✗ Mejor respuesta: <b>" + nom[C.r] + "</b>. ") + window.APP.inline(C.e); i++; run(); });
    run();
  } };
})();
