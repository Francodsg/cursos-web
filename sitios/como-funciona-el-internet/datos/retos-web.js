// Retos del editor en vivo (S22), módulo 18.
// Cada reto: id, lec (lección), t (título), txt (instrucciones), pista, ini {html, css, js} y prueba(H).
// La prueba se ejecuta DENTRO de la vista previa aislada; recibe utilidades en H y devuelve true si se cumple
// o un texto que explica qué falta.
window.RETOS_WEB = [
  // 18.1
  { id: "r1a", lec: "18-1", t: "Cambia el título", txt: "Cambia el texto del `h1` por tu nombre o apodo (cualquier texto distinto de «Mi primera página»).",
    pista: "Solo cambia lo que está entre `<h1>` y `</h1>`.",
    ini: { html: "<h1>Mi primera página</h1>\n<p>Escribe aquí lo que quieras.</p>", css: "", js: "" },
    prueba: function (H) { var h = H.q("h1"); if (!h) return "No encuentro ningún h1."; var t = h.textContent.trim(); if (!t) return "El h1 está vacío."; if (t === "Mi primera página") return "El h1 todavía dice «Mi primera página»."; return true; } },
  { id: "r1b", lec: "18-1", t: "Las tres capas juntas", txt: "Con **CSS**, pon el `h1` de color `teal`. Con **JavaScript**, haz que al pulsar el botón `#saludo` el texto del `h1` cambie a «¡Hola!».",
    pista: "CSS: `h1 { color: teal; }`. JS: `document.querySelector(\"#saludo\").addEventListener(\"click\", function () { document.querySelector(\"h1\").textContent = \"¡Hola!\"; });`",
    ini: { html: "<h1>Mi primera página</h1>\n<button id=\"saludo\">Saludar</button>", css: "/* Escribe aquí tu regla para h1 */\n", js: "// Escribe aquí el código del botón\n" },
    prueba: function (H) { if (!H.q("h1") || !H.q("#saludo")) return "No borres el h1 ni el botón #saludo."; if (!H.mismoColor(H.css("h1", "color"), "teal")) return "El h1 todavía no es de color teal."; H.clic("#saludo"); if (H.texto("h1") !== "¡Hola!") return "Al pulsar el botón, el h1 no dice «¡Hola!»."; return true; } },

  // 18.2
  { id: "r2a", lec: "18-2", t: "Encabezados y párrafos", txt: "Escribe una página con un `h1`, al menos un `h2` y al menos dos párrafos `p`.",
    pista: "`<h1>Título</h1> <h2>Subtítulo</h2> <p>Uno</p> <p>Dos</p>`",
    ini: { html: "<!-- Escribe aquí tu título, un subtítulo y dos párrafos -->\n", css: "", js: "" },
    prueba: function (H) { if (H.qa("h1").length !== 1) return "Debe haber exactamente un h1 (hay " + H.qa("h1").length + ")."; if (H.qa("h2").length < 1) return "Falta al menos un h2."; if (H.qa("p").length < 2) return "Faltan párrafos: hay " + H.qa("p").length + " y se piden 2."; return true; } },
  { id: "r2b", lec: "18-2", t: "Corrige el anidado", txt: "Esta línea tiene las etiquetas mal anidadas. Corrígela para que `strong` se cierre antes que `p`.",
    pista: "Lo último que se abre es lo primero que se cierra: `…</strong></p>`.",
    ini: { html: "<p>Esto es <strong>muy importante</p></strong>", css: "", js: "" },
    prueba: function (H) { var f = H.fuente.html.replace(/\s+/g, ""); if (/<\/p><\/strong>/i.test(f)) return "Todavía cierras p antes que strong."; if (!/<\/strong>[^<]*<\/p>/i.test(f)) return "Cierra strong y después p."; if (!H.q("p strong")) return "El strong debe quedar dentro del párrafo."; return true; } },
  { id: "r2c", lec: "18-2", t: "Estructura semántica", txt: "Arma el esqueleto de una página con `header` (que contenga el `h1`), `main` y `footer`.",
    pista: "`<header><h1>…</h1></header> <main>…</main> <footer>…</footer>`",
    ini: { html: "<!-- header con h1, main y footer -->\n", css: "", js: "" },
    prueba: function (H) { if (!H.q("header")) return "Falta header."; if (!H.q("header h1")) return "El h1 debe ir dentro del header."; if (!H.q("main")) return "Falta main."; if (!H.q("footer")) return "Falta footer."; return true; } },

  // 18.3
  { id: "r3a", lec: "18-3", t: "Un enlace descriptivo", txt: "Crea un enlace a una dirección que empiece con `https://` y con un texto que describa el destino (no «clic aquí»).",
    pista: "`<a href=\"https://es.wikipedia.org\">Wikipedia en español</a>`",
    ini: { html: "<p>Mi sitio favorito:</p>\n", css: "", js: "" },
    prueba: function (H) { var a = H.q("a[href]"); if (!a) return "No hay ningún enlace con href."; if (!/^https:\/\//i.test(a.getAttribute("href"))) return "El href debe empezar con https://"; var t = a.textContent.trim().toLowerCase(); if (t.length < 4) return "El texto del enlace es muy corto."; if (/^(clic|click|aqu[ií]|enlace|liga)/.test(t)) return "Usa un texto que describa el destino, no «clic aquí»."; return true; } },
  { id: "r3b", lec: "18-3", t: "Imagen con texto alternativo", txt: "La imagen no tiene `alt`. Agrégale un texto alternativo que la describa (al menos 5 letras).",
    pista: "`<img src=\"…\" alt=\"Dibujo de un sol amarillo\">`",
    ini: { html: "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Ccircle cx='60' cy='60' r='40' fill='gold'/%3E%3C/svg%3E\" width=\"120\">", css: "", js: "" },
    prueba: function (H) { var i = H.qa("img"); if (!i.length) return "No borres la imagen."; for (var k = 0; k < i.length; k++) { var a = (i[k].getAttribute("alt") || "").trim(); if (a.length < 5) return "Falta un alt descriptivo (al menos 5 letras)."; if (/^(imagen|foto|img)$/i.test(a)) return "«" + a + "» no describe la imagen."; } return true; } },
  { id: "r3c", lec: "18-3", t: "Lista ordenada", txt: "Escribe los pasos para preparar algo que te guste como una lista **numerada** de al menos 3 pasos.",
    pista: "`<ol><li>Paso 1</li><li>Paso 2</li><li>Paso 3</li></ol>`",
    ini: { html: "<h2>Cómo preparar…</h2>\n", css: "", js: "" },
    prueba: function (H) { var o = H.q("ol"); if (!o) return "Falta la lista ordenada (ol)."; if (o.querySelectorAll("li").length < 3) return "La lista necesita al menos 3 elementos li."; return true; } },
  { id: "r3d", lec: "18-3", t: "Una tabla de horario", txt: "Crea una tabla con una fila de encabezados (`th`) y al menos dos filas de datos (`td`).",
    pista: "`<table><tr><th>Día</th><th>Clase</th></tr><tr><td>Lunes</td><td>Arte</td></tr>…</table>`",
    ini: { html: "<table>\n  <!-- filas aquí -->\n</table>", css: "td, th { border: 1px solid gray; padding: 4px 8px; }", js: "" },
    prueba: function (H) { var t = H.q("table"); if (!t) return "Falta la tabla."; if (!t.querySelector("th")) return "Falta una fila con encabezados th."; var filas = [].filter.call(t.querySelectorAll("tr"), function (r) { return r.querySelector("td"); }); if (filas.length < 2) return "Faltan filas de datos: hay " + filas.length + "."; return true; } },

  // 18.4
  { id: "r4a", lec: "18-4", t: "Campo de correo con etiqueta", txt: "Dentro del formulario, agrega un campo de tipo `email` con un `id` y un `label` cuyo `for` apunte a ese id.",
    pista: "`<label for=\"correo\">Correo</label> <input id=\"correo\" type=\"email\">`",
    ini: { html: "<form>\n  \n  <button>Enviar</button>\n</form>", css: "", js: "" },
    prueba: function (H) { var i = H.q("form input[type=email]"); if (!i) return "Falta un input type=\"email\" dentro del form."; if (!i.id) return "El campo necesita un id."; if (!H.q('label[for="' + i.id + '"]')) return "Falta un label con for=\"" + i.id + "\"."; return true; } },
  { id: "r4b", lec: "18-4", t: "Contraseña obligatoria", txt: "Agrega un campo de contraseña (`password`) que sea **obligatorio**, con su `label`.",
    pista: "`<label for=\"clave\">Contraseña</label> <input id=\"clave\" type=\"password\" required>`",
    ini: { html: "<form>\n  <label for=\"usuario\">Usuario</label>\n  <input id=\"usuario\">\n  \n  <button>Entrar</button>\n</form>", css: "", js: "" },
    prueba: function (H) { var i = H.q("input[type=password]"); if (!i) return "Falta un input type=\"password\"."; if (!i.required) return "Falta el atributo required."; if (!i.id || !H.q('label[for="' + i.id + '"]')) return "El campo necesita un id y un label asociado."; return true; } },

  // 18.5
  { id: "r5a", lec: "18-5", t: "Colores", txt: "Haz que **todos los párrafos** sean de color `blue` y que el fondo del `body` sea `#fffbe6`.",
    pista: "`p { color: blue; }` y `body { background: #fffbe6; }`",
    ini: { html: "<h1>Colores</h1>\n<p>Primer párrafo.</p>\n<p>Segundo párrafo.</p>", css: "/* tus reglas */\n", js: "" },
    prueba: function (H) { var ps = H.qa("p"); if (ps.length < 2) return "No borres los párrafos."; for (var k = 0; k < ps.length; k++) if (!H.mismoColor(H.css(ps[k], "color"), "blue")) return "Hay un párrafo que no es azul."; if (!H.mismoColor(H.css("body", "background-color"), "#fffbe6")) return "El fondo del body no es #fffbe6."; return true; } },
  { id: "r5b", lec: "18-5", t: "Estilo por clase", txt: "Da al elemento con `class=\"aviso\"` un fondo `yellow` y un relleno (`padding`) de `12px`. El otro párrafo no debe cambiar de fondo.",
    pista: "El selector de clase lleva punto: `.aviso { background: yellow; padding: 12px; }`",
    ini: { html: "<p>Párrafo normal.</p>\n<p class=\"aviso\">¡Mañana no hay clases!</p>", css: "", js: "" },
    prueba: function (H) { var a = H.q(".aviso"); if (!a) return "No borres el párrafo .aviso."; if (!H.mismoColor(H.css(a, "background-color"), "yellow")) return "El .aviso no tiene fondo amarillo."; if (H.css(a, "padding-top") !== "12px" || H.css(a, "padding-left") !== "12px") return "El padding del .aviso no es 12px."; var n = H.q("p:not(.aviso)"); if (n && H.mismoColor(H.css(n, "background-color"), "yellow")) return "El párrafo normal también se puso amarillo: usa el selector de clase."; return true; } },
  { id: "r5c", lec: "18-5", t: "Modelo de caja", txt: "Dale a `.tarjeta` un borde de `2px solid`, esquinas redondeadas (`border-radius` mayor que 0), `padding: 16px` y `margin: 20px`.",
    pista: "`.tarjeta { border: 2px solid gray; border-radius: 12px; padding: 16px; margin: 20px; }`",
    ini: { html: "<div class=\"tarjeta\">\n  <h2>Ana</h2>\n  <p>Me gusta la astronomía.</p>\n</div>", css: "", js: "" },
    prueba: function (H) { var t = H.q(".tarjeta"); if (!t) return "No borres la .tarjeta."; if (H.css(t, "border-top-width") !== "2px" || H.css(t, "border-top-style") !== "solid") return "El borde debe ser de 2px solid."; if (parseFloat(H.css(t, "border-top-left-radius")) <= 0) return "Faltan las esquinas redondeadas."; if (H.css(t, "padding-top") !== "16px") return "El padding debe ser 16px."; if (H.css(t, "margin-top") !== "20px") return "El margin debe ser 20px."; return true; } },

  // 18.6
  { id: "r6a", lec: "18-6", t: "Menú con Flexbox", txt: "Pon los enlaces del `nav` en fila con `display: flex` y separa con `gap: 12px`.",
    pista: "`nav { display: flex; gap: 12px; }`",
    ini: { html: "<nav>\n  <a href=\"#inicio\">Inicio</a>\n  <a href=\"#fotos\">Fotos</a>\n  <a href=\"#contacto\">Contacto</a>\n</nav>", css: "nav a { background: #0b5cad; color: white; padding: 6px 10px; border-radius: 6px; text-decoration: none; }\n", js: "" },
    prueba: function (H) { var n = H.q("nav"); if (!n) return "No borres el nav."; if (H.css(n, "display") !== "flex") return "El nav no tiene display: flex."; if (H.css(n, "column-gap") !== "12px") return "El gap no es de 12px."; return true; } },
  { id: "r6b", lec: "18-6", t: "Una media query", txt: "Escribe una media query `@media (min-width: …px)` que cambie algo en pantallas anchas (por ejemplo, el tamaño del h1). Achica y agranda la ventana para verla trabajar.",
    pista: "`@media (min-width: 600px) { h1 { font-size: 3rem; } }`",
    ini: { html: "<h1>Hola</h1>\n<p>Este texto cambia en pantallas anchas.</p>", css: "h1 { font-size: 1.5rem; }\n", js: "" },
    prueba: function (H) { var c = H.fuente.css; if (!/@media[^{]*\(\s*min-width\s*:\s*\d+(\.\d+)?(px|em|rem)\s*\)\s*\{[^{}]*\{[^}]*\}/i.test(c)) return "No encuentro una media query con min-width y al menos una regla dentro."; return true; } },
  { id: "r6c", lec: "18-6", t: "Variables y modo oscuro", txt: "Define en `:root` las variables `--fondo` y `--texto`, úsalas en el `body` con `var()` y redefínelas dentro de `@media (prefers-color-scheme: dark)`.",
    pista: "`:root { --fondo: white; --texto: #222; } @media (prefers-color-scheme: dark) { :root { --fondo: #111; --texto: #eee; } } body { background: var(--fondo); color: var(--texto); }`",
    ini: { html: "<h1>Claro u oscuro</h1>\n<p>Cambia tu sistema a modo oscuro para probar.</p>", css: "", js: "" },
    prueba: function (H) { var c = H.fuente.css; if (!/:root\s*\{[^}]*--fondo\s*:/i.test(c) || !/:root\s*\{[^}]*--texto\s*:/i.test(c)) return "Define --fondo y --texto dentro de :root."; if (!/var\(\s*--fondo\s*\)/.test(c) || !/var\(\s*--texto\s*\)/.test(c)) return "Usa var(--fondo) y var(--texto)."; if (!/prefers-color-scheme\s*:\s*dark/i.test(c)) return "Falta la media query prefers-color-scheme: dark."; var b = getComputedStyle(document.body).getPropertyValue("--fondo").trim(); if (!b) return "La variable --fondo no llega al body."; return true; } },

  // 18.7
  { id: "r7a", lec: "18-7", t: "Tu primera función", txt: "Escribe una función `doble(n)` que **devuelva** el doble del número que recibe.",
    pista: "`function doble(n) { return n * 2; }`",
    ini: { html: "<p>Abre la consola de abajo para ver tus console.log.</p>", css: "", js: "// Escribe aquí la función doble\n\nconsole.log(\"Prueba:\", typeof doble === \"function\" ? doble(7) : \"aún no existe\");\n" },
    prueba: function (H) { if (typeof doble !== "function") return "No existe una función llamada doble."; if (doble(7) !== 14 || doble(0) !== 0 || doble(-3) !== -6) return "doble(7) debería devolver 14 (devolvió " + doble(7) + ")."; return true; } },
  { id: "r7b", lec: "18-7", t: "Variables y operaciones", txt: "Calcula `total` como `precio * cantidad` y muestra el resultado dentro del párrafo `#resultado`.",
    pista: "`let total = precio * cantidad; document.querySelector(\"#resultado\").textContent = \"Total: \" + total;`",
    ini: { html: "<p id=\"resultado\">Aquí va el total</p>", css: "", js: "let precio = 25;\nlet cantidad = 3;\n// Calcula total y muéstralo en #resultado\n" },
    prueba: function (H) { var r = H.q("#resultado"); if (!r) return "No borres el párrafo #resultado."; if (!/75/.test(r.textContent)) return "El párrafo #resultado no muestra 75."; return true; } },
  { id: "r7c", lec: "18-7", t: "Decidir con if", txt: "Escribe una función `calificar(n)` que devuelva `\"Aprobado\"` si n es 6 o más y `\"Reprobado\"` si es menor.",
    pista: "`function calificar(n) { if (n >= 6) { return \"Aprobado\"; } else { return \"Reprobado\"; } }`",
    ini: { html: "", css: "", js: "// Escribe aquí la función calificar\n" },
    prueba: function (H) { if (typeof calificar !== "function") return "No existe una función llamada calificar."; var casos = [[6, "Aprobado"], [10, "Aprobado"], [5.9, "Reprobado"], [0, "Reprobado"]]; for (var k = 0; k < casos.length; k++) { var r = calificar(casos[k][0]); if (r !== casos[k][1]) return "calificar(" + casos[k][0] + ") devolvió «" + r + "» y debía ser «" + casos[k][1] + "»."; } return true; } },

  // 18.8
  { id: "r8a", lec: "18-8", t: "Contador de «me gusta»", txt: "Haz que cada clic en el botón `#mas` sume 1 al número que se muestra en `#cuenta`.",
    pista: "Guarda el número en una variable, súmale 1 en el evento click y escribe `cuenta.textContent = n;`",
    ini: { html: "<button id=\"mas\">❤ Me gusta</button>\n<span id=\"cuenta\">0</span>", css: "", js: "let n = 0;\n// Escucha el clic de #mas\n" },
    prueba: function (H) { if (!H.q("#mas") || !H.q("#cuenta")) return "No borres #mas ni #cuenta."; var ini = parseInt(H.texto("#cuenta"), 10) || 0; H.clic("#mas"); H.clic("#mas"); H.clic("#mas"); var fin = parseInt(H.texto("#cuenta"), 10); if (fin !== ini + 3) return "Después de 3 clics, #cuenta debería mostrar " + (ini + 3) + " y muestra «" + H.texto("#cuenta") + "»."; return true; } },
  { id: "r8b", lec: "18-8", t: "Saludo mientras escribes", txt: "Cuando alguien escriba en `#nombre`, el párrafo `#saludo` debe decir «Hola, » seguido de lo escrito.",
    pista: "Escucha el evento `input` y usa `campo.value`.",
    ini: { html: "<label for=\"nombre\">Tu nombre</label>\n<input id=\"nombre\">\n<p id=\"saludo\"></p>", css: "", js: "// Escucha el evento input de #nombre\n" },
    prueba: function (H) { if (!H.q("#nombre") || !H.q("#saludo")) return "No borres #nombre ni #saludo."; H.escribir("#nombre", "Zoe"); if (!/Hola,?\s*Zoe/.test(H.texto("#saludo"))) return "Al escribir «Zoe», #saludo debería decir «Hola, Zoe»."; return true; } },
  { id: "r8c", lec: "18-8", t: "Botón de modo oscuro", txt: "Haz que el botón `#modo` ponga y quite la clase `oscuro` del `body` con cada clic (la regla CSS ya está escrita).",
    pista: "`document.body.classList.toggle(\"oscuro\");`",
    ini: { html: "<h1>Mi página</h1>\n<button id=\"modo\">Cambiar modo</button>", css: "body.oscuro { background: #111; color: #eee; }\n", js: "" },
    prueba: function (H) { if (!H.q("#modo")) return "No borres el botón #modo."; var a = document.body.classList.contains("oscuro"); H.clic("#modo"); if (document.body.classList.contains("oscuro") === a) return "Al hacer clic, la clase oscuro no cambia."; H.clic("#modo"); if (document.body.classList.contains("oscuro") !== a) return "Al segundo clic, la clase oscuro debe quitarse."; return true; } },
  { id: "r8d", lec: "18-8", t: "Lista de tareas", txt: "Al pulsar `#agregar`, crea un `li` con el texto de `#tarea` dentro de `#lista` y vacía el campo.",
    pista: "Revisa el ejemplo resuelto de esta lección: `createElement`, `textContent` y `appendChild`.",
    ini: { html: "<input id=\"tarea\" aria-label=\"Nueva tarea\">\n<button id=\"agregar\">Agregar</button>\n<ul id=\"lista\"></ul>", css: "", js: "" },
    prueba: function (H) { if (!H.q("#tarea") || !H.q("#agregar") || !H.q("#lista")) return "No borres #tarea, #agregar ni #lista."; var antes = H.qa("#lista li").length; H.q("#tarea").value = "Leer"; H.clic("#agregar"); var lis = H.qa("#lista li"); if (lis.length !== antes + 1) return "Al pulsar #agregar no apareció un li nuevo."; if (lis[lis.length - 1].textContent.trim() !== "Leer") return "El li nuevo no tiene el texto escrito."; if (H.q("#tarea").value !== "") return "Falta vaciar el campo después de agregar."; return true; } },

  // 18.9
  { id: "r9a", lec: "18-9", t: "Arregla lo inaccesible", txt: "Corrige el fragmento: usa un `button` en lugar del `div` con clic, agrega `alt` a la imagen y un `label` para el campo `#correo`.",
    pista: "Revisa el ejemplo resuelto de esta lección.",
    ini: { html: "<div onclick=\"alert('Enviado')\">Enviar</div>\n<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='60'%3E%3Crect width='80' height='60' fill='teal'/%3E%3C/svg%3E\">\n<input id=\"correo\" type=\"email\" placeholder=\"Correo\">", css: "", js: "" },
    prueba: function (H) { if (H.q("div[onclick]")) return "Todavía hay un div con onclick: usa button."; if (!H.q("button")) return "Falta el botón."; var im = H.qa("img"); for (var k = 0; k < im.length; k++) if ((im[k].getAttribute("alt") || "").trim().length < 4) return "La imagen necesita un alt descriptivo."; if (!H.q("#correo")) return "No borres el campo #correo."; if (!H.q('label[for="correo"]')) return "Falta un label for=\"correo\"."; return true; } },
  { id: "r9b", lec: "18-9", t: "Contraste suficiente", txt: "El texto gris claro casi no se lee. Cambia el `color` del párrafo para que el contraste con el fondo sea de al menos **4,5 a 1**.",
    pista: "Prueba con un gris oscuro como `#444` o con `black`.",
    ini: { html: "<p class=\"nota\">Este texto debe leerse bien.</p>", css: "body { background: white; }\n.nota { color: #bbbbbb; }\n", js: "" },
    prueba: function (H) { var p = H.q(".nota"); if (!p) return "No borres el párrafo .nota."; var c = H.contraste(H.css(p, "color"), H.css("body", "background-color")); if (c < 4.5) return "El contraste es de " + c.toFixed(1).replace(".", ",") + " a 1; necesita 4,5 o más."; return true; } },

  // 18.10
  { id: "r10", lec: "18-10", t: "Tu página personal", txt: "Construye tu página siguiendo los pasos del taller: `header` con `h1`, `main` con al menos dos `section` con su `h2`, `footer`, estilos propios en CSS, un botón que haga algo con JavaScript y `alt` en todas las imágenes. **Sin datos privados.**",
    pista: "Copia los tres bloques de código del taller (HTML, CSS y JavaScript) y personalízalos.",
    ini: { html: "<header>\n  <h1>Hola, soy …</h1>\n</header>\n<main>\n  <!-- tus secciones -->\n</main>\n<footer>\n  <p>Hecho en el curso «Cómo funciona el internet».</p>\n</footer>", css: "/* tus estilos */\n", js: "// tu interacción\n" },
    prueba: function (H) { if (!H.q("header h1")) return "Falta el h1 dentro del header."; if (!H.q("main")) return "Falta main."; var s = H.qa("main section"); if (s.length < 2) return "main necesita al menos dos section (hay " + s.length + ")."; for (var k = 0; k < s.length; k++) if (!s[k].querySelector("h2")) return "Cada section necesita su h2."; if (!H.q("footer")) return "Falta footer."; if (H.fuente.css.replace(/\/\*[\s\S]*?\*\//g, "").trim().length < 20) return "Agrega estilos propios en CSS."; if (!H.q("button")) return "Agrega al menos un botón."; if (!/addEventListener/.test(H.fuente.js)) return "Usa addEventListener para que el botón haga algo."; var im = H.qa("img"); for (var j = 0; j < im.length; j++) if (!(im[j].getAttribute("alt") || "").trim()) return "Hay una imagen sin alt."; if (/\b\d{8,}\b/.test(H.fuente.html)) return "Parece que escribiste un número largo (¿teléfono?): no pongas datos privados."; return true; } }
];
