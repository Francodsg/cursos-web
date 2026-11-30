// M18. HTML, CSS y JavaScript
registrarModulo({
  id: "m18", n: 18, nivel: 6, titulo: "HTML, CSS y JavaScript", quizMin: 30, quizN: 20,
  objetivo: "Crear una página sencilla con HTML, darle estilo con CSS y agregarle interacción con JavaScript.",
  clave: "html css javascript etiquetas enlaces imagenes listas tablas formularios selectores modelo de caja flexbox responsive dom eventos accesibilidad editor",
  actividades: ["**Resuelve los retos del editor** en cada lección: cada uno se comprueba solo y se guarda en tu progreso. Con 10 retos superados ganas la insignia «Creador web».", "**Construye tu página personal** en el taller (lección [18.10](#/leccion/18-10)) y descárgala como archivo `.html`. Ábrela con doble clic: ¡funciona sin internet!", "Abre las herramientas de desarrollador (F12) en una página que te guste y busca qué etiquetas HTML y qué colores CSS usa."],
  sims: ["S22"], herr: [], gen: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas de «encuentra el error en el código». Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué tiene de malo este código? `<p>Hola <b>mundo</p></b>`", o: ["Las etiquetas están mal anidadas: b debe cerrarse antes que p", "Falta un punto y coma", "No se puede usar b", "Nada"], c: 0, e: "Lo correcto: `<p>Hola <b>mundo</b></p>`.", lec: "18-2" },
    { t: "om", p: "¿Qué tiene de malo esta regla CSS? `h1 { color red; }`", o: ["Faltan los dos puntos después de color", "h1 no existe", "red no es un color", "Nada"], c: 0, e: "Debe ser `color: red;`.", lec: "18-5" },
    { t: "om", p: "¿Qué hace `document.querySelector(\"h1\").textContent = \"Hola\";`?", o: ["Cambia el texto del primer h1 a «Hola»", "Borra la página", "Crea un archivo", "Envía un correo"], c: 0, e: "Selecciona un elemento del DOM y cambia su texto.", lec: "18-8" },
    { t: "vf", p: "El atributo alt de una imagen ayuda a las personas que usan lectores de pantalla.", c: true, e: "Describe la imagen para quien no puede verla.", lec: "18-9" },
    { t: "rel", p: "Relaciona cada lenguaje con su papel.", pares: [["HTML", "Estructura y contenido"], ["CSS", "Presentación y diseño"], ["JavaScript", "Comportamiento e interacción"]], e: "Esqueleto, ropa y músculos.", lec: "18-1" }
  ],
  lecciones: [
    {
      id: "18-1", e: true, t: "Las tres capas de una página", d: "Estructura, presentación y comportamiento: esqueleto, ropa y músculos.", min: 30,
      preg: "Si una página web fuera una persona, ¿qué sería su esqueleto, qué su ropa y qué sus músculos?",
      obj: ["Distinguir el papel de HTML, CSS y JavaScript.", "Reconocer cada lenguaje en el código de una página.", "Usar el editor en vivo del curso."],
      txt: `Casi todas las páginas web se construyen con **tres lenguajes**, cada uno con un trabajo distinto:

!!dia tresCapas

| Lenguaje | Qué hace | Analogía |
|---|---|---|
| **HTML** | la **estructura** y el **contenido**: títulos, párrafos, imágenes, enlaces | el **esqueleto** |
| **CSS** | la **presentación**: colores, tipografías, tamaños, posiciones, diseño para celular | la **ropa** |
| **JavaScript** | el **comportamiento**: qué pasa al hacer clic, cálculos, cargar datos | los **músculos** |

Separarlos tiene ventajas: puedes cambiar todo el diseño (CSS) sin tocar el contenido (HTML), o el mismo contenido puede verse bien en una pantalla grande y en un celular.

## Un ejemplo con las tres capas
\`\`\`
<!-- HTML -->
<h1>Mi primera página</h1>
<button id="saludo">Saludar</button>

/* CSS */
h1 { color: teal; }

// JavaScript
document.querySelector("#saludo").addEventListener("click", function () {
  alert("¡Hola!");
});
\`\`\`
- El **HTML** dice: «hay un título y un botón».
- El **CSS** dice: «el título es de color verde azulado».
- El **JavaScript** dice: «cuando hagan clic en el botón, saluda».

## Son lenguajes distintos
- HTML y CSS no son lenguajes de programación en sentido estricto: **describen** cosas (HTML es de **marcado**; CSS, de **estilos**).
- JavaScript **sí** es un lenguaje de programación: tiene variables, condiciones, ciclos y funciones.

## Todo es texto
Los tres se escriben en **archivos de texto** (\`.html\`, \`.css\`, \`.js\`) con cualquier editor, incluso el bloc de notas. El navegador los lee y los convierte en la página (lección 17.3). Este mismo curso está hecho así: \`index.html\`, \`estilos.css\` y varios archivos \`.js\`.

## Tu laboratorio
Abajo está el **editor en vivo**: escribes a la izquierda y ves el resultado a la derecha al instante. Cada lección de este módulo trae **retos** que se comprueban solos. Tu código se ejecuta en una caja aislada y se guarda solo en tu navegador.`,
      ej: { tit: "Identificar las capas", txt: `| Fragmento | Lenguaje |
|---|---|
| \`<img src="perro.jpg" alt="Mi perro">\` | HTML |
| \`body { background: #f0f0f0; }\` | CSS |
| \`let total = precio * cantidad;\` | JavaScript |
| \`<a href="contacto.html">Contacto</a>\` | HTML |
| \`.boton:hover { color: white; }\` | CSS |` },
      sim: "S22",
      vida: "Abre cualquier página y pulsa Ctrl + U (o «Ver código fuente»): verás su HTML. Busca etiquetas como <h1>, <p> y <a>.",
      err: ["Pensar que una página se hace con un solo lenguaje.", "Poner los colores y tamaños en el HTML en lugar de en el CSS.", "Creer que se necesita un programa especial para escribir páginas: basta un editor de texto."],
      ejer: [["¿Qué lenguaje usarías para cambiar el color de los títulos?", "CSS."], ["¿Qué lenguaje usarías para que aparezca un mensaje al hacer clic?", "JavaScript."], ["¿Por qué conviene separar estructura, diseño y comportamiento?", "Para cambiar uno sin tocar los otros y adaptar el mismo contenido a distintas pantallas."]],
      quiz: [
        { t: "om", p: "¿Qué lenguaje define la estructura y el contenido de una página?", o: ["HTML", "CSS", "JavaScript", "SQL"], c: 0, e: "Es el esqueleto." },
        { t: "om", p: "¿Qué lenguaje define colores y tamaños?", o: ["CSS", "HTML", "JavaScript", "JSON"], c: 0, e: "Es la ropa." },
        { t: "om", p: "¿Qué lenguaje hace que la página reaccione a los clics?", o: ["JavaScript", "CSS", "HTML", "HTTP"], c: 0, e: "Son los músculos." },
        { t: "vf", p: "HTML, CSS y JavaScript se escriben en archivos de texto.", c: true, e: "Cualquier editor de texto sirve." },
        { t: "vf", p: "HTML es un lenguaje de programación con variables y ciclos.", c: false, e: "Es un lenguaje de marcado: describe la estructura." }
      ],
      res: ["HTML = estructura (esqueleto).", "CSS = presentación (ropa).", "JavaScript = comportamiento (músculos).", "Separarlos permite cambiar uno sin tocar los demás.", "Todo se escribe en archivos de texto; practica en el editor."]
    },
    {
      id: "18-2", e: true, t: "HTML: etiquetas y estructura", d: "El documento mínimo, encabezados y párrafos.", min: 45,
      preg: "¿Cómo sabe el navegador que «Mi viaje» es un título y no un párrafo?",
      obj: ["Escribir un documento HTML mínimo.", "Usar etiquetas de encabezado y párrafo.", "Anidar etiquetas correctamente."],
      txt: `**HTML** (lenguaje de marcado de hipertexto) usa **etiquetas** para decir qué es cada parte del contenido.

## Etiquetas
Una etiqueta se escribe entre **picoparéntesis**. La mayoría tiene **apertura** y **cierre** (con \`/\`), y el contenido va en medio:
\`\`\`
<p>Este es un párrafo.</p>
\`\`\`
Al conjunto se le llama **elemento**. Algunas etiquetas no tienen cierre, como el salto de línea \`<br>\` o la imagen \`<img>\`.

## El documento mínimo
\`\`\`
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <title>Mi página</title>
  </head>
  <body>
    <h1>¡Hola, mundo!</h1>
    <p>Esta es mi primera página.</p>
  </body>
</html>
\`\`\`
- \`<!doctype html>\`: «esto es HTML moderno».
- \`<html lang="es">\`: todo el documento, en español.
- \`<head>\`: información **sobre** la página (título de la pestaña, codificación de caracteres UTF-8 para que salgan bien la ñ y los acentos).
- \`<body>\`: el **contenido visible**.

## Encabezados y párrafos
- \`<h1>\` a \`<h6>\`: encabezados, de más importante a menos. Usa **un solo** \`<h1>\` por página (el título principal) y luego \`<h2>\`, \`<h3>\` en orden, como el índice de un libro.
- \`<p>\`: párrafo.
- \`<strong>\` (importante, en negritas) y \`<em>\` (énfasis, en cursiva).

## Anidar bien
Las etiquetas se meten unas dentro de otras como **cajas**: la que se abre al último se cierra primero.
- ✓ \`<p>Hola <strong>mundo</strong></p>\`
- ✗ \`<p>Hola <strong>mundo</p></strong>\`

## Estructura semántica
HTML moderno tiene etiquetas que dicen **qué papel** cumple cada zona: \`<header>\` (encabezado), \`<nav>\` (menú), \`<main>\` (contenido principal), \`<section>\`, \`<article>\`, \`<footer>\` (pie). Ayudan a los buscadores y a los lectores de pantalla (lección 18.9).

## Comentarios
\`<!-- Esto es un comentario: no se ve en la página -->\`

> El navegador es muy tolerante: aunque cometas errores, intenta mostrar algo. Por eso conviene revisar con cuidado.`,
      ej: { tit: "De texto plano a HTML", txt: `Texto: «Receta de agua de jamaica. Ingredientes y pasos.»
\`\`\`
<h1>Agua de jamaica</h1>
<p>Una bebida <strong>refrescante</strong> y fácil de preparar.</p>
<h2>Ingredientes</h2>
<p>Flor de jamaica, agua y azúcar al gusto.</p>
<h2>Preparación</h2>
<p>Hierve la flor en agua, cuela y endulza.</p>
\`\`\`` },
      sim: "S22",
      vida: "Si escribes en un blog o una plataforma escolar con un editor de texto enriquecido, muchas veces puedes cambiar a «HTML» y ver estas mismas etiquetas.",
      err: ["Olvidar cerrar las etiquetas.", "Anidar mal (cerrar en distinto orden del que se abrió).", "Usar varios h1 o saltar de h1 a h4 solo para que el texto se vea más chico (para eso está el CSS)."],
      ejer: [["Escribe el HTML de un título principal «Mi escuela» y un párrafo «Está en Puebla».", "<h1>Mi escuela</h1> <p>Está en Puebla</p>"], ["¿Qué va dentro de <head> y qué dentro de <body>?", "En head, información sobre la página (título, codificación); en body, el contenido visible."], ["Corrige: <h1>Hola<h1>", "<h1>Hola</h1> (la segunda etiqueta debe ser de cierre)."]],
      quiz: [
        { t: "om", p: "¿Cómo se cierra la etiqueta <p>?", o: ["</p>", "<p/>", "<close p>", "<\\p>"], c: 0, e: "Con una barra antes del nombre." },
        { t: "om", p: "¿Dónde va el contenido visible de la página?", o: ["En <body>", "En <head>", "En <title>", "En <meta>"], c: 0, e: "Head es información sobre la página." },
        { t: "om", p: "¿Cuál está bien anidado?", o: ["<p><em>Hola</em></p>", "<p><em>Hola</p></em>", "<em><p>Hola</em></p>", "<p>Hola</em>"], c: 0, e: "La última abierta se cierra primero." },
        { t: "vf", p: "Conviene usar un solo <h1> por página.", c: true, e: "Es el título principal." },
        { t: "om", p: "¿Para qué sirve <meta charset=\"utf-8\">?", o: ["Para que se vean bien acentos y ñ", "Para cambiar el color", "Para cifrar la página", "Para agregar imágenes"], c: 0, e: "Indica la codificación de caracteres (lección 3.3)." }
      ],
      res: ["HTML usa etiquetas de apertura y cierre que forman elementos.", "Documento mínimo: doctype, html, head (con charset y title) y body.", "h1–h6 para encabezados (un solo h1); p para párrafos.", "Anida bien: lo último que abres es lo primero que cierras.", "Usa etiquetas semánticas: header, nav, main, section, footer."]
    },
    {
      id: "18-3", t: "HTML: enlaces, imágenes, listas y tablas", d: "Atributos, rutas relativas y texto alternativo.", min: 40,
      preg: "La «H» de HTML viene de hipertexto. ¿Cómo se hace un enlace a otra página?",
      obj: ["Crear enlaces e imágenes con sus atributos.", "Distinguir rutas absolutas y relativas.", "Construir listas y tablas."],
      txt: `## Atributos
Muchas etiquetas llevan **atributos**: datos extra dentro de la etiqueta de apertura, con la forma \`nombre="valor"\`.

## Enlaces: la etiqueta <a>
\`\`\`
<a href="https://es.wikipedia.org/wiki/Internet">Lee sobre internet</a>
\`\`\`
- \`href\`: a dónde lleva.
- El texto entre las etiquetas es lo que se ve y se toca.
- \`target="_blank"\` abre en otra pestaña.

**Rutas:**
- **Absoluta:** la dirección completa, con \`https://…\` (para otros sitios).
- **Relativa:** dentro de tu propio sitio: \`contacto.html\` (misma carpeta), \`fotos/viaje.jpg\` (subcarpeta), \`../index.html\` (carpeta de arriba).
- **Ancla:** \`#seccion2\` lleva a un elemento con \`id="seccion2"\` en la misma página.

## Imágenes: la etiqueta <img>
\`\`\`
<img src="fotos/perro.jpg" alt="Mi perro Toby jugando en el parque" width="300">
\`\`\`
- \`src\`: el archivo de la imagen.
- \`alt\`: **texto alternativo**: describe la imagen para quien no la puede ver (lectores de pantalla) y aparece si la imagen no carga. ¡Siempre ponlo!

## Listas
\`\`\`
<ul>                <ol>
  <li>Pan</li>        <li>Hierve agua</li>
  <li>Leche</li>      <li>Agrega el café</li>
</ul>               </ol>
\`\`\`
- \`<ul>\`: lista **sin orden** (viñetas).
- \`<ol>\`: lista **ordenada** (números).
- \`<li>\`: cada elemento.

## Tablas
\`\`\`
<table>
  <tr><th>Día</th><th>Materia</th></tr>
  <tr><td>Lunes</td><td>Matemáticas</td></tr>
  <tr><td>Martes</td><td>Historia</td></tr>
</table>
\`\`\`
- \`<tr>\`: fila; \`<th>\`: celda de encabezado; \`<td>\`: celda de datos.
- Usa tablas para **datos tabulares** (horarios, precios), no para acomodar el diseño de la página (para eso, CSS).

## Cómo se organiza un sitio
Un sitio pequeño suele ser una carpeta con varios archivos que se enlazan entre sí con **rutas relativas**:
\`\`\`
mi-sitio/
├── index.html        (la portada)
├── contacto.html
├── estilos.css
└── fotos/
    └── viaje.jpg
\`\`\`
Desde \`index.html\`, el enlace a la página de contacto es \`contacto.html\` y la foto es \`fotos/viaje.jpg\`. La ventaja de las rutas relativas es que el sitio sigue funcionando si mueves la carpeta completa a otra computadora o la publicas en un servidor (módulo 19). Si escribes rutas absolutas de tu disco, como \`C:/Usuarios/Ana/fotos/viaje.jpg\`, la página solo funcionará en tu computadora.

## Buenas prácticas
- Nombra los archivos **sin espacios, acentos ni mayúsculas** (\`mi-viaje.jpg\` mejor que \`Mi Viaje Ñandú.JPG\`): los servidores distinguen mayúsculas y los espacios se convierten en \`%20\`.
- Reduce el tamaño de las fotos antes de subirlas: una imagen de 5 MB tarda en cargar en el celular (lección 3.4).
- Escribe textos de enlace que tengan sentido por sí solos.
- Comprueba que todos los enlaces lleven a donde dicen.`,
      ej: { tit: "Una minipágina de recomendaciones", txt: `\`\`\`
<h2>Mis libros favoritos</h2>
<ol>
  <li><a href="https://es.wikipedia.org/wiki/Cien_a%C3%B1os_de_soledad">Cien años de soledad</a></li>
  <li>El principito</li>
</ol>
<img src="portada.jpg" alt="Portada de El principito: un niño sobre un pequeño planeta">
\`\`\`` },
      sim: "S22",
      vida: "Fíjate en los enlaces de las páginas que visitas: al pasar el ratón por encima, abajo a la izquierda el navegador muestra el href real. Es un buen hábito antes de hacer clic (lección 21.4).",
      err: ["Olvidar el atributo alt en las imágenes.", "Poner textos de enlace como «clic aquí» en lugar de describir el destino.", "Usar tablas para acomodar el diseño de toda la página."],
      ejer: [["Escribe un enlace con el texto «Mi escuela» que lleve a https://ejemplo.edu.", "<a href=\"https://ejemplo.edu\">Mi escuela</a>"], ["¿Qué diferencia hay entre <ul> y <ol>?", "ul es una lista sin orden (viñetas); ol, una lista numerada."], ["¿Para qué sirve el atributo alt?", "Para describir la imagen a quien no la ve (lectores de pantalla) y mostrarse si no carga."]],
      quiz: [
        { t: "om", p: "¿Qué atributo indica a dónde lleva un enlace?", o: ["href", "src", "alt", "id"], c: 0, e: "<a href=\"…\">." },
        { t: "om", p: "¿Qué atributo indica el archivo de una imagen?", o: ["src", "href", "alt", "title"], c: 0, e: "<img src=\"…\">." },
        { t: "om", p: "¿Qué etiqueta crea una lista numerada?", o: ["<ol>", "<ul>", "<li>", "<table>"], c: 0, e: "Ordered list." },
        { t: "vf", p: "fotos/perro.jpg es una ruta relativa.", c: true, e: "Es relativa a la carpeta de la página." },
        { t: "om", p: "En una tabla, ¿qué etiqueta crea una fila?", o: ["<tr>", "<td>", "<th>", "<row>"], c: 0, e: "Table row." }
      ],
      res: ["Los atributos dan datos extra: nombre=\"valor\".", "<a href> crea enlaces; rutas absolutas, relativas o anclas.", "<img src alt>: siempre describe la imagen con alt.", "<ul>/<ol> con <li> para listas.", "<table>, <tr>, <th>, <td> para datos tabulares."]
    },
    {
      id: "18-4", t: "Formularios", d: "Campos, botones y qué pasa al enviar.", min: 35,
      preg: "Cada vez que inicias sesión, buscas algo o compras en línea, llenas un formulario. ¿Cómo se construye y a dónde van los datos?",
      obj: ["Crear un formulario con distintos tipos de campos.", "Asociar etiquetas a los campos para la accesibilidad.", "Explicar qué ocurre al enviar un formulario y sus riesgos."],
      txt: `Los **formularios** permiten que las personas **envíen información** al sitio: buscar, registrarse, comentar, pagar.

## Un formulario básico
\`\`\`
<form action="/registro" method="post">
  <label for="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" required>

  <label for="correo">Correo</label>
  <input id="correo" name="correo" type="email" required>

  <label for="grado">Grado</label>
  <select id="grado" name="grado">
    <option>1.º</option><option>2.º</option><option>3.º</option>
  </select>

  <label><input type="checkbox" name="avisos"> Quiero recibir avisos</label>

  <button type="submit">Registrarme</button>
</form>
\`\`\`

## Tipos de campos
| Tipo | Para qué |
|---|---|
| \`text\` | texto corto |
| \`email\` | correo (el navegador revisa que tenga @) |
| \`password\` | contraseña (se muestra con puntos) |
| \`number\`, \`date\`, \`tel\` | números, fechas, teléfonos (en el celular sale el teclado adecuado) |
| \`checkbox\` | casillas (varias opciones) |
| \`radio\` | una sola opción de un grupo |
| \`<select>\` | lista desplegable |
| \`<textarea>\` | texto largo |

Atributos útiles: \`required\` (obligatorio), \`placeholder\` (texto de ejemplo), \`maxlength\`, \`min\`, \`max\`.

## Etiquetas para cada campo
La etiqueta \`<label for="id">\` **asocia** un texto con su campo: al tocar el texto se activa el campo (más fácil en el celular) y los lectores de pantalla saben qué pedir (lección 18.9).

## ¿Qué pasa al enviar?
1. El navegador revisa las reglas (required, email…).
2. Arma una petición **HTTP** con los datos: con \`method="get"\` van **en la URL** (\`?nombre=Ana\`), útil para búsquedas; con \`method="post"\` van **en el cuerpo** de la petición, para datos privados (lección 5.5).
3. La envía a la dirección de \`action\`.
4. El **back-end** recibe los datos, los **valida de nuevo** (lección 17.7), los guarda y responde.

## Seguridad
- Solo escribe datos privados en formularios de páginas con **HTTPS** y del **dominio correcto**.
- Los sitios deben validar en el servidor y protegerse de datos maliciosos.
- En este curso, los formularios del editor **no se envían a ningún lado**: todo queda en tu navegador.`,
      ej: { tit: "Un buscador mínimo", txt: `\`\`\`
<form action="https://www.ejemplo.com/buscar" method="get">
  <label for="q">Buscar</label>
  <input id="q" name="q" type="search">
  <button>Buscar</button>
</form>
\`\`\`
Si escribes «gatos» y envías, el navegador va a \`https://www.ejemplo.com/buscar?q=gatos\`. Por eso las búsquedas aparecen en la URL.` },
      sim: "S22",
      vida: "Cuando llenes un formulario en el celular, fíjate cómo cambia el teclado: numérico para teléfonos, con @ para correos. Es el atributo type trabajando.",
      err: ["Poner campos sin <label>.", "Usar method get para enviar contraseñas (quedarían en la URL y el historial).", "Confiar en que el navegador valida todo: el servidor debe validar de nuevo."],
      ejer: [["¿Qué tipo de campo usarías para una contraseña?", "input type=\"password\"."], ["¿Qué diferencia hay entre get y post?", "Con get los datos van en la URL; con post, en el cuerpo de la petición."], ["¿Para qué sirve <label for>?", "Para asociar un texto con su campo: mejora la accesibilidad y facilita tocarlo."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de input muestra puntos al escribir?", o: ["password", "text", "email", "number"], c: 0, e: "Oculta lo que escribes." },
        { t: "om", p: "Con method=\"get\", ¿dónde van los datos?", o: ["En la URL", "En el cuerpo", "En una cookie", "En el DNS"], c: 0, e: "Por eso se usa para búsquedas." },
        { t: "vf", p: "El atributo required hace que el campo sea obligatorio.", c: true, e: "El navegador no deja enviar sin llenarlo." },
        { t: "om", p: "¿Qué campo usarías para elegir una sola opción entre varias visibles?", o: ["radio", "checkbox", "password", "textarea"], c: 0, e: "Los radio de un mismo grupo son excluyentes." },
        { t: "om", p: "¿Por qué el servidor debe validar los datos aunque el navegador ya lo hizo?", o: ["Porque el usuario puede saltarse la validación del navegador", "No debe", "Por estética", "Para ir más rápido"], c: 0, e: "Nunca confíes solo en el front-end." }
      ],
      res: ["<form> agrupa campos y define action y method.", "Hay campos para texto, correo, contraseña, números, fechas, casillas, opciones y listas.", "<label for> asocia cada texto con su campo.", "get envía en la URL; post en el cuerpo.", "El servidor siempre debe validar de nuevo."]
    },
    {
      id: "18-5", e: true, t: "CSS: colores, fuentes y cajas", d: "Selectores, propiedades y el modelo de caja.", min: 45,
      preg: "La misma página HTML puede verse sobria, colorida, oscura o elegante sin cambiar una palabra. ¿Cómo?",
      obj: ["Escribir reglas CSS con selectores, propiedades y valores.", "Aplicar colores, tipografías y tamaños.", "Explicar el modelo de caja: contenido, relleno, borde y margen."],
      txt: `**CSS** (hojas de estilo en cascada) describe **cómo se ve** el HTML.

## Una regla CSS
\`\`\`
h1 {
  color: navy;
  font-size: 32px;
}
\`\`\`
- **Selector** (\`h1\`): a qué elementos se aplica.
- **Propiedad** (\`color\`) y **valor** (\`navy\`), separados por **dos puntos** y terminados en **punto y coma**.

## Dónde se escribe
- En un archivo aparte, enlazado desde el \`<head>\`: \`<link rel="stylesheet" href="estilos.css">\` (lo recomendado).
- Dentro de \`<style>…</style>\` en el HTML.
- En el atributo \`style="…"\` de un elemento (solo para casos puntuales).

## Selectores básicos
| Selector | Selecciona | Ejemplo |
|---|---|---|
| \`p\` | todos los párrafos | \`p { line-height: 1.6; }\` |
| \`.aviso\` | elementos con \`class="aviso"\` | \`.aviso { background: yellow; }\` |
| \`#menu\` | el elemento con \`id="menu"\` | \`#menu { display: flex; }\` |
| \`nav a\` | enlaces dentro de nav | \`nav a { color: white; }\` |
| \`a:hover\` | enlaces con el ratón encima | \`a:hover { text-decoration: underline; }\` |

## Colores
Por nombre (\`red\`, \`teal\`), en hexadecimal (\`#1d4ed8\`) o en RGB (\`rgb(29, 78, 216)\`): ¡los mismos valores de rojo, verde y azul de la lección 3.3! Propiedades: \`color\` (texto) y \`background-color\` o \`background\` (fondo).

## Tipografía
\`font-family\` (tipo de letra), \`font-size\` (tamaño, en \`px\`, \`rem\` o \`em\`), \`font-weight\` (grosor, como \`bold\`), \`text-align\` (alineación), \`line-height\` (interlineado).

## El modelo de caja
Para CSS, **cada elemento es una caja** con cuatro capas, de adentro hacia afuera:
1. **Contenido** (\`width\`, \`height\`).
2. **Relleno** (\`padding\`): espacio entre el contenido y el borde.
3. **Borde** (\`border\`).
4. **Margen** (\`margin\`): espacio afuera, que separa de otras cajas.
\`\`\`
.tarjeta {
  padding: 16px;
  border: 2px solid gray;
  border-radius: 12px;   /* esquinas redondeadas */
  margin: 20px;
}
\`\`\`
Una línea muy usada: \`* { box-sizing: border-box; }\` hace que el ancho incluya relleno y borde, lo que facilita los cálculos.

## La «cascada»
Si dos reglas chocan, gana la **más específica** (un id gana a una clase, una clase a una etiqueta) y, a igual especificidad, la **última** escrita.`,
      ej: { tit: "Darle estilo a una tarjeta", txt: `\`\`\`
<div class="tarjeta">
  <h2>Ana López</h2>
  <p>Me gusta la astronomía.</p>
</div>

.tarjeta { background: #eef6ff; padding: 16px; border-radius: 12px; max-width: 320px; }
.tarjeta h2 { color: #0b5cad; margin-top: 0; }
\`\`\`
El mismo HTML, con otra hoja de estilos, se podría ver totalmente distinto.` },
      sim: "S22",
      vida: "Usa las herramientas de desarrollador (F12) en una página, selecciona un título y cambia su color en el panel de estilos: es CSS en vivo.",
      err: ["Olvidar los dos puntos o el punto y coma.", "Confundir margin (afuera) con padding (adentro).", "Escribir el selector de clase sin punto o el de id sin #."],
      ejer: [["Escribe una regla para que todos los párrafos sean de color gris.", "p { color: gray; }"], ["¿Qué diferencia hay entre margin y padding?", "padding es el espacio dentro del borde (entre contenido y borde); margin, el espacio fuera del borde."], ["¿Cómo seleccionas los elementos con class=\"destacado\"?", "Con .destacado"]],
      quiz: [
        { t: "om", p: "En `h1 { color: red; }`, ¿qué es h1?", o: ["El selector", "La propiedad", "El valor", "Un comentario"], c: 0, e: "Indica a qué elementos se aplica." },
        { t: "om", p: "¿Qué selector elige elementos con class=\"aviso\"?", o: [".aviso", "#aviso", "aviso", "*aviso"], c: 0, e: "El punto indica clase." },
        { t: "om", p: "¿Qué capa del modelo de caja separa un elemento de los demás?", o: ["margin", "padding", "content", "font"], c: 0, e: "El margen está afuera del borde." },
        { t: "vf", p: "En CSS, un selector de id es más específico que uno de clase.", c: true, e: "Por eso gana si chocan." },
        { t: "om", p: "¿Qué propiedad cambia el color de fondo?", o: ["background-color", "color", "font-color", "border"], c: 0, e: "color cambia el texto." }
      ],
      res: ["Regla CSS = selector { propiedad: valor; }.", "Selectores: etiqueta, .clase, #id, combinados y :hover.", "Colores por nombre, hexadecimal o RGB; tipografía con font-*.", "Modelo de caja: contenido, padding, border, margin.", "Gana la regla más específica; a igualdad, la última."]
    },
    {
      id: "18-6", t: "CSS: diseño adaptable", d: "Flexbox, media queries, PC y celular, modo oscuro.", min: 40,
      preg: "Este curso se ve bien en tu celular y en una computadora grande con el mismo HTML. ¿Cómo lo logra?",
      obj: ["Acomodar elementos con Flexbox.", "Usar media queries para adaptar el diseño al tamaño de pantalla.", "Aplicar el modo claro y oscuro con variables CSS."],
      txt: `Más de la mitad de las visitas a la web vienen de **celulares**. Un **diseño adaptable** (*responsive*) se ajusta a cualquier pantalla.

## 1. La etiqueta viewport
En el \`<head>\`:
\`\`\`
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`
Sin ella, el celular muestra la página «como en computadora», diminuta.

## 2. Tamaños flexibles
- Usa porcentajes y \`max-width\` en lugar de anchos fijos: \`img { max-width: 100%; }\` evita que las imágenes se salgan de la pantalla.
- Usa \`rem\` para textos (relativo al tamaño base) y deja respirar con \`padding\`.

## 3. Flexbox: acomodar en fila o columna
\`\`\`
.menu {
  display: flex;           /* hijos en fila */
  gap: 12px;               /* espacio entre ellos */
  justify-content: center; /* centrados en horizontal */
  flex-wrap: wrap;         /* si no caben, bajan a otra línea */
}
\`\`\`
Con \`flex-direction: column\` los pones en columna. También existe **CSS Grid** para rejillas más complejas.

## 4. Media queries: reglas según la pantalla
\`\`\`
.tarjetas { display: grid; grid-template-columns: 1fr; }

@media (min-width: 600px) {
  .tarjetas { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 960px) {
  .tarjetas { grid-template-columns: 1fr 1fr 1fr; }
}
\`\`\`
Se diseña primero para el **celular** (una columna) y se agregan columnas cuando hay espacio: «móvil primero».

## 5. Modo claro y oscuro con variables
\`\`\`
:root { --fondo: white; --texto: #222; }
@media (prefers-color-scheme: dark) {
  :root { --fondo: #111; --texto: #eee; }
}
body { background: var(--fondo); color: var(--texto); }
\`\`\`
Las **variables** (\`--nombre\`) guardan colores y se reutilizan; la media query \`prefers-color-scheme\` respeta la preferencia del sistema. **Este curso usa exactamente esta técnica** (mira \`estilos.css\`).

## Probarlo
En las herramientas de desarrollador hay un botón de **modo dispositivo** que simula pantallas de celular. Y no olvides probar en un celular real.`,
      ej: { tit: "Un menú que se adapta", txt: `\`\`\`
nav { display: flex; flex-direction: column; gap: 8px; }
@media (min-width: 700px) {
  nav { flex-direction: row; justify-content: space-between; }
}
\`\`\`
En el celular, los enlaces del menú se apilan; en la computadora, quedan en una fila.` },
      sim: "S22",
      vida: "Cambia tu celular a modo oscuro y abre este curso: verás cómo cambian los colores gracias a prefers-color-scheme.",
      err: ["Olvidar la etiqueta viewport.", "Poner anchos fijos en píxeles que se salen de la pantalla del celular.", "Diseñar solo para computadora y «arreglar» el celular al final."],
      ejer: [["¿Qué hace display: flex?", "Acomoda los hijos del elemento en fila (o columna) con opciones de alineación y espacio."], ["Escribe una media query para pantallas de al menos 800 px.", "@media (min-width: 800px) { … }"], ["¿Para qué sirven las variables CSS en el modo oscuro?", "Para definir los colores una vez y cambiarlos todos según la preferencia del sistema."]],
      quiz: [
        { t: "om", p: "¿Qué etiqueta evita que la página se vea diminuta en el celular?", o: ["<meta name=\"viewport\" …>", "<title>", "<link>", "<br>"], c: 0, e: "Ajusta el ancho al del aparato." },
        { t: "om", p: "¿Qué propiedad pone los hijos de un elemento en fila?", o: ["display: flex", "color: flex", "font: row", "margin: flex"], c: 0, e: "Flexbox." },
        { t: "om", p: "¿Para qué sirve @media (min-width: 600px)?", o: ["Para aplicar reglas solo en pantallas de 600 px o más", "Para cambiar el idioma", "Para imprimir", "Para cargar videos"], c: 0, e: "Es una media query." },
        { t: "vf", p: "«Móvil primero» significa diseñar primero para celular y agregar mejoras para pantallas grandes.", c: true, e: "Es la estrategia recomendada." },
        { t: "om", p: "¿Qué media query detecta el modo oscuro del sistema?", o: ["prefers-color-scheme: dark", "min-width: dark", "screen: night", "dark-mode: on"], c: 0, e: "Respeta la preferencia de la persona." }
      ],
      res: ["Diseño adaptable: se ajusta a cualquier pantalla.", "Usa la etiqueta viewport y tamaños flexibles (max-width: 100%).", "Flexbox (y Grid) acomodan elementos.", "Media queries aplican reglas según el ancho: móvil primero.", "Variables y prefers-color-scheme permiten el modo oscuro."]
    },
    {
      id: "18-7", e: true, t: "JavaScript: dar vida a la página", d: "Variables, funciones y condiciones.", min: 45,
      preg: "Una calculadora en una página hace cuentas y decide qué mostrar. ¿Qué lenguaje «piensa» dentro del navegador?",
      obj: ["Declarar variables y usar operaciones básicas.", "Escribir funciones y condiciones.", "Ejecutar código JavaScript y leer sus resultados."],
      txt: `**JavaScript** es el lenguaje de programación de la web: se ejecuta en el navegador (y también en servidores). Fue creado en **1995** por Brendan Eich en solo unos días, y hoy es uno de los lenguajes más usados del mundo. (A pesar del nombre, no tiene relación con Java.)

## Dónde se escribe
- En un archivo \`.js\` enlazado: \`<script src="app.js"></script>\` (normalmente al final del \`<body>\`).
- Dentro de \`<script>…</script>\` en el HTML.

## Variables: cajas con nombre
\`\`\`
let nombre = "Ana";        // texto (entre comillas)
let edad = 14;             // número
const PI = 3.1416;         // constante: no cambia
let esEstudiante = true;   // verdadero o falso
\`\`\`
- \`let\` crea una variable que puede cambiar; \`const\`, una que no.
- Los comentarios empiezan con \`//\`.

## Operaciones
\`\`\`
let precio = 25;
let cantidad = 3;
let total = precio * cantidad;           // 75
let saludo = "Hola, " + nombre + "!";    // une textos
\`\`\`

## Condiciones: decidir
\`\`\`
if (edad >= 18) {
  mensaje = "Puedes votar";
} else {
  mensaje = "Aún no puedes votar";
}
\`\`\`
Comparaciones: \`===\` (igual), \`!==\` (distinto), \`>\`, \`<\`, \`>=\`, \`<=\`.

## Funciones: recetas reutilizables
\`\`\`
function areaRectangulo(base, altura) {
  return base * altura;
}
let a = areaRectangulo(4, 5);   // 20
\`\`\`
Una función recibe **datos** (parámetros), hace algo y puede **devolver** un resultado.

## Ciclos: repetir
\`\`\`
for (let i = 1; i <= 5; i++) {
  console.log("Vuelta " + i);
}
\`\`\`

## Ver resultados
- \`console.log(valor)\` escribe en la **consola** (lección 17.8).
- \`alert("texto")\` muestra un aviso (úsalo poco).
- Lo más útil: **cambiar la página** con el DOM (siguiente lección).

## Errores
Si te equivocas (por ejemplo, olvidas cerrar un paréntesis), el código se detiene y la consola muestra el **error** con la línea. Leer los errores es parte normal de programar. En el editor del curso los errores aparecen bajo la vista previa.`,
      ej: { tit: "Calcular una propina", txt: `\`\`\`
function propina(cuenta, porcentaje) {
  return cuenta * porcentaje / 100;
}
let cuenta = 480;
let p = propina(cuenta, 10);
if (p < 50) {
  console.log("Propina: " + p + " (mínimo sugerido 50)");
} else {
  console.log("Propina: " + p);
}
\`\`\`
Resultado en la consola: «Propina: 48 (mínimo sugerido 50)».` },
      sim: "S22",
      vida: "Abre la consola del navegador (F12 → Consola) en una página cualquiera y escribe 2 + 2 o \"Hola\".length. Estás ejecutando JavaScript.",
      err: ["Usar = (asignar) en lugar de === (comparar) en una condición.", "Olvidar las comillas en los textos.", "Ignorar los mensajes de error de la consola: dicen qué y dónde falló."],
      ejer: [["Declara una variable ciudad con el texto «Lima».", "let ciudad = \"Lima\";"], ["¿Qué devuelve una función doble(n) que hace return n * 2, si la llamas con 7?", "14."], ["Escribe una condición que diga «Aprobado» si calificacion es 6 o más.", "if (calificacion >= 6) { mensaje = \"Aprobado\"; }"]],
      quiz: [
        { t: "om", p: "¿Qué palabra crea una variable que puede cambiar?", o: ["let", "const", "var-fija", "html"], c: 0, e: "const es para valores que no cambian." },
        { t: "num", p: "¿Cuánto vale total después de: let total = 4 * 5 + 2;?", r: 22, tol: 0, e: "Primero la multiplicación: 20 + 2 = 22." },
        { t: "om", p: "¿Qué operador compara si dos valores son iguales?", o: ["===", "=", "=>", "!="], c: 0, e: "= asigna; === compara." },
        { t: "vf", p: "JavaScript y Java son el mismo lenguaje.", c: false, e: "Solo comparten parte del nombre." },
        { t: "om", p: "¿Qué hace console.log(\"Hola\")?", o: ["Escribe «Hola» en la consola", "Borra la página", "Envía un correo", "Cambia el título"], c: 0, e: "Útil para revisar valores." }
      ],
      res: ["JavaScript es el lenguaje de programación de la web (1995).", "Variables con let y const; textos, números y verdadero/falso.", "Condiciones con if/else y comparaciones como ===.", "Funciones reciben parámetros y devuelven resultados.", "console.log y los mensajes de error ayudan a programar."]
    },
    {
      id: "18-8", t: "JavaScript: eventos y DOM", d: "Reaccionar a clics y cambiar la página.", min: 40,
      preg: "Tocas «Me gusta» y el corazón se pone rojo y el contador sube, sin recargar la página. ¿Qué pasó?",
      obj: ["Seleccionar elementos del DOM desde JavaScript.", "Cambiar textos, estilos y clases.", "Reaccionar a eventos como clics y escritura."],
      txt: `El poder de JavaScript en la web está en **modificar la página mientras la usas**. Para eso usa el **DOM** (el árbol de elementos, lección 17.3).

## 1. Seleccionar elementos
\`\`\`
const titulo = document.querySelector("h1");        // el primer h1
const boton = document.querySelector("#enviar");    // el elemento con id="enviar"
const items = document.querySelectorAll(".item");   // todos los de clase item
\`\`\`
\`querySelector\` usa los **mismos selectores que CSS** (lección 18.5).

## 2. Cambiar contenido y estilo
\`\`\`
titulo.textContent = "¡Bienvenida!";      // cambia el texto
titulo.style.color = "crimson";            // cambia un estilo
caja.classList.add("activa");              // agrega una clase CSS
caja.classList.toggle("oculta");           // pone o quita una clase
\`\`\`
Lo más ordenado es definir el aspecto en CSS (\`.activa { … }\`) y desde JavaScript solo **poner o quitar clases**.

## 3. Eventos: reaccionar
Un **evento** es algo que pasa: un clic, una tecla, escribir en un campo, que la página termine de cargar. Se «escucha» con \`addEventListener\`:
\`\`\`
let contador = 0;
const boton = document.querySelector("#megusta");
const texto = document.querySelector("#cuenta");

boton.addEventListener("click", function () {
  contador = contador + 1;
  texto.textContent = contador + " me gusta";
  boton.classList.add("rojo");
});
\`\`\`
Eventos comunes: \`click\`, \`input\` (al escribir), \`change\`, \`submit\` (al enviar un formulario), \`keydown\` (al presionar una tecla).

## 4. Leer lo que escribe la persona
\`\`\`
const campo = document.querySelector("#nombre");
campo.addEventListener("input", function () {
  saludo.textContent = "Hola, " + campo.value;
});
\`\`\`

## 5. Crear elementos
\`\`\`
const li = document.createElement("li");
li.textContent = "Nueva tarea";
lista.appendChild(li);
\`\`\`

## Así funcionan las apps web
Todo lo que «se mueve» sin recargar —menús que se abren, carritos que se actualizan, juegos en el navegador, este mismo curso con sus quizzes y simulaciones— es JavaScript cambiando el DOM en respuesta a eventos, a veces pidiendo datos a una API (lección 17.7).`,
      ej: { tit: "Una lista de tareas mínima", txt: `\`\`\`
<input id="tarea"> <button id="agregar">Agregar</button>
<ul id="lista"></ul>

document.querySelector("#agregar").addEventListener("click", function () {
  const campo = document.querySelector("#tarea");
  if (campo.value === "") return;
  const li = document.createElement("li");
  li.textContent = campo.value;
  document.querySelector("#lista").appendChild(li);
  campo.value = "";
});
\`\`\`
Pruébalo en el editor: ¡es una app real de 10 líneas!` },
      sim: "S22",
      vida: "Cada vez que una página cambia sin recargarse (un menú, un contador, un mensaje de error en un formulario), es JavaScript escuchando un evento y cambiando el DOM.",
      err: ["Buscar un elemento antes de que exista en la página (el script debe ir al final del body).", "Escribir el selector sin # o sin punto.", "Cambiar estilos uno por uno en JavaScript en lugar de usar clases CSS."],
      ejer: [["¿Cómo seleccionas el elemento con id=\"precio\"?", "document.querySelector(\"#precio\")"], ["¿Qué hace addEventListener(\"click\", …)?", "Ejecuta la función indicada cada vez que se hace clic en ese elemento."], ["¿Cómo lees lo que escribió alguien en un campo de texto?", "Con la propiedad value del campo."]],
      quiz: [
        { t: "om", p: "¿Qué método selecciona un elemento usando un selector CSS?", o: ["document.querySelector", "document.getColor", "window.select", "html.find"], c: 0, e: "Usa los mismos selectores que CSS." },
        { t: "om", p: "¿Qué evento se dispara al hacer clic?", o: ["click", "input", "load", "submit"], c: 0, e: "Se escucha con addEventListener." },
        { t: "om", p: "¿Qué hace elemento.textContent = \"Hola\"?", o: ["Cambia el texto del elemento", "Cambia su color", "Lo borra", "Crea otro elemento"], c: 0, e: "Reemplaza su texto." },
        { t: "vf", p: "classList.toggle pone una clase si no está y la quita si está.", c: true, e: "Muy útil para mostrar u ocultar cosas." },
        { t: "om", p: "¿Cuál es el error? `document.querySelector(\"precio\")` para el elemento con id=\"precio\"", o: ["Falta el # antes de precio", "Falta un punto y coma dentro", "querySelector no existe", "No hay error"], c: 0, e: "Para un id el selector es \"#precio\"." }
      ],
      res: ["JavaScript cambia la página a través del DOM.", "querySelector selecciona elementos con selectores CSS.", "textContent, style y classList cambian contenido y aspecto.", "addEventListener reacciona a eventos (click, input, submit…).", "Así funcionan todas las apps web que cambian sin recargar."]
    },
    {
      id: "18-9", t: "Accesibilidad", d: "Contraste, lectores de pantalla y uso con teclado.", min: 30,
      preg: "¿Cómo usaría tu página una persona ciega, alguien que no puede usar el ratón o tu abuelo que ve poco?",
      obj: ["Explicar qué es la accesibilidad web y a quién beneficia.", "Aplicar prácticas básicas: texto alternativo, etiquetas, encabezados, contraste y teclado.", "Revisar la accesibilidad de una página sencilla."],
      txt: `La **accesibilidad web** significa que **todas las personas** puedan usar una página, incluidas quienes tienen discapacidades visuales, auditivas, motrices o cognitivas. Según la OMS, alrededor de **1 300 millones de personas** viven con alguna discapacidad significativa {dato} (OMS, 2023). Y la accesibilidad también ayuda a todos: con el sol en la pantalla, con un brazo ocupado o con una conexión lenta.

## Cómo navegan algunas personas
- **Lectores de pantalla:** programas que leen en voz alta la página (incluidos en los celulares y computadoras). Dependen de que el HTML esté bien hecho.
- **Teclado:** quien no usa ratón navega con **Tab** (siguiente elemento), **Enter** (activar) y flechas.
- **Ampliación** del texto o de la pantalla.
- **Subtítulos** para videos.

## Prácticas básicas
1. **Texto alternativo** en las imágenes: \`alt="Niña leyendo bajo un árbol"\`. Si una imagen es solo decorativa, \`alt=""\` para que el lector la salte.
2. **Encabezados en orden** (\`h1\`, \`h2\`, \`h3\`…): los lectores de pantalla permiten saltar de encabezado en encabezado.
3. **Etiquetas en los formularios** (\`<label for>\`, lección 18.4).
4. **Contraste suficiente** entre texto y fondo: gris claro sobre blanco es difícil de leer para muchas personas. Las pautas recomiendan una proporción de al menos **4,5 a 1** para texto normal.
5. **Usable con teclado:** todo lo que se hace con clic debe poder hacerse con teclado; usa \`<button>\` para botones (no un \`<div>\` con clic) y no quites el **contorno de foco**.
6. **Enlaces descriptivos:** «Descarga el horario (PDF)» en vez de «clic aquí».
7. **Idioma declarado:** \`<html lang="es">\` para que el lector use la pronunciación correcta.
8. **No depender solo del color:** «los campos en rojo son obligatorios» no sirve a quien no distingue colores; agrega un asterisco o texto.
9. **Respetar el movimiento reducido:** algunas personas se marean con animaciones (media query \`prefers-reduced-motion\`).

## Estándares
Las **Pautas de Accesibilidad para el Contenido Web (WCAG)** del W3C son la referencia internacional, y muchos países las exigen por ley a los sitios de gobierno y de servicios.

## Este curso
Intenta cumplirlas: puedes recorrerlo con **Tab**, tiene «Saltar al contenido», textos alternativos en los diagramas, buen contraste en modo claro y oscuro y respeta el movimiento reducido.`,
      ej: { tit: "Arreglar un fragmento inaccesible", txt: `**Antes:**
\`\`\`
<div onclick="enviar()" style="color:#bbb">Enviar</div>
<img src="mapa.png">
<input placeholder="Correo">
\`\`\`
**Después:**
\`\`\`
<button type="submit">Enviar</button>
<img src="mapa.png" alt="Mapa: la escuela está en la esquina de Juárez e Hidalgo">
<label for="correo">Correo</label> <input id="correo" type="email">
\`\`\`
Ahora funciona con teclado y lector de pantalla, y el texto se lee bien.` },
      sim: "S22",
      vida: "Activa por un minuto el lector de pantalla de tu celular (VoiceOver en iPhone o TalkBack en Android, en Accesibilidad) y escucha cómo lee una página. Desactívalo con el mismo menú.",
      err: ["Olvidar el texto alternativo o poner «imagen» como alt.", "Usar <div> con clic en lugar de <button>.", "Quitar el contorno de foco «porque se ve feo»."],
      ejer: [["Escribe un buen alt para una foto de un perro café corriendo en la playa.", "alt=\"Perro café corriendo en la playa\""], ["¿Por qué usar <button> en lugar de un <div> con clic?", "Porque <button> funciona con teclado y los lectores de pantalla lo anuncian como botón."], ["Menciona tres prácticas de accesibilidad.", "Texto alternativo, encabezados en orden, etiquetas en formularios, buen contraste, uso con teclado, enlaces descriptivos, idioma declarado."]],
      quiz: [
        { t: "om", p: "¿Qué atributo describe una imagen para los lectores de pantalla?", o: ["alt", "src", "href", "class"], c: 0, e: "Texto alternativo." },
        { t: "om", p: "¿Con qué tecla se pasa al siguiente elemento al navegar con teclado?", o: ["Tab", "F5", "Esc", "Supr"], c: 0, e: "Y Enter para activar." },
        { t: "vf", p: "La accesibilidad solo beneficia a personas con discapacidad.", c: false, e: "Ayuda a todos en muchas situaciones." },
        { t: "om", p: "¿Cuál es el mejor texto para un enlace?", o: ["«Descarga el horario (PDF)»", "«Clic aquí»", "«Aquí»", "«Enlace»"], c: 0, e: "Describe el destino." },
        { t: "om", p: "¿Cómo se llaman las pautas internacionales de accesibilidad web?", o: ["WCAG", "HTTP", "DNS", "RGB"], c: 0, e: "Del W3C." }
      ],
      res: ["Accesibilidad: que todas las personas puedan usar la página.", "Lectores de pantalla, teclado y ampliación dependen de un buen HTML.", "Alt en imágenes, encabezados en orden, labels, contraste y teclado.", "Enlaces descriptivos, idioma declarado y no depender del color.", "Las WCAG del W3C son la referencia."]
    },
    {
      id: "18-10", e: true, t: "Taller: tu primera página", d: "Una página personal completa, paso a paso.", min: 50,
      preg: "Con lo que aprendiste en este módulo, ¿podrías hacer tu propia página personal desde cero? ¡Sí!",
      obj: ["Construir una página personal completa con HTML, CSS y JavaScript.", "Aplicar diseño adaptable y accesibilidad.", "Descargar la página como archivo y abrirla sin internet."],
      txt: `En este taller construirás **tu página personal** en el editor de abajo. Al final la puedes **descargar** como archivo \`.html\` y abrirla con doble clic en cualquier computadora, incluso sin internet. En el módulo 19 aprenderás a **publicarla**.

!> No pongas en tu página datos privados: dirección, teléfono, escuela con horario, ni fotos que permitan ubicarte (lección 15.8). Usa tu nombre o un apodo y temas que te gusten.

## Paso 1: la estructura (HTML)
\`\`\`
<header>
  <h1>Hola, soy Ana</h1>
  <p>Me gusta la astronomía, el futbol y dibujar.</p>
</header>
<main>
  <section>
    <h2>Mis intereses</h2>
    <ul>
      <li>Observar la Luna con binoculares</li>
      <li>Jugar de portera</li>
    </ul>
  </section>
  <section>
    <h2>Un dato curioso</h2>
    <p id="dato">Pulsa el botón para ver un dato.</p>
    <button id="otro">Otro dato</button>
  </section>
</main>
<footer><p>Hecho en el curso «Cómo funciona el internet».</p></footer>
\`\`\`

## Paso 2: el estilo (CSS)
\`\`\`
body { font-family: system-ui, sans-serif; margin: 0; background: #f4f7fb; color: #1a1a1a; }
header { background: #0b5cad; color: white; padding: 24px; }
main { max-width: 700px; margin: auto; padding: 16px; }
section { background: white; padding: 16px; border-radius: 12px; margin: 16px 0; }
button { background: #0f766e; color: white; border: 0; padding: 10px 16px; border-radius: 8px; font-size: 1rem; }
@media (prefers-color-scheme: dark) {
  body { background: #111; color: #eee; } section { background: #222; }
}
\`\`\`

## Paso 3: la interacción (JavaScript)
\`\`\`
const datos = ["La Luna se aleja de la Tierra unos 3,8 cm al año.", "Un día en Venus dura más que su año.", "Los cables submarinos llevan casi todo el internet entre continentes."];
let i = 0;
document.querySelector("#otro").addEventListener("click", function () {
  document.querySelector("#dato").textContent = datos[i];
  i = (i + 1) % datos.length;
});
\`\`\`

## Paso 4: revisa
- ¿Se ve bien en pantalla angosta? (Achica la vista previa o prueba en el celular.)
- ¿Las imágenes (si pusiste) tienen \`alt\`?
- ¿Se puede usar el botón con el teclado (Tab + Enter)?
- ¿El texto se lee bien en modo claro y oscuro?

## Paso 5: descarga
Pulsa **«Descargar mi página»** en el editor. Se guarda un archivo con tu HTML, CSS y JavaScript juntos.

## Rúbrica
Evalúa tu página con la rúbrica de abajo; se guarda en tu progreso.`,
      ej: { tit: "Ideas para personalizar", txt: `- Una sección «Mis libros, series o juegos favoritos» con una lista.
- Una tabla con tu horario de entrenamiento (sin datos privados).
- Un botón que cambie el color del fondo (con \`classList.toggle\`).
- Un contador de «me gusta» (lección 18.8).
- Un formulario que, al escribir tu nombre, muestre un saludo (sin enviarlo a ningún lado).` },
      sim: "S22",
      rubrica: [
        ["Estructura HTML", "Faltan partes básicas o hay etiquetas mal cerradas", "Tiene título y algunas secciones", "Usa header, main, secciones con h2 y footer, bien anidados", "Además usa listas, enlaces o tablas con buen criterio y HTML sin errores"],
        ["Diseño CSS", "Sin estilos propios", "Colores y tipografía básicos", "Diseño ordenado con modelo de caja y se ve bien en celular", "Además tiene modo oscuro o variables y un diseño cuidado"],
        ["Interacción JavaScript", "No tiene JavaScript", "Tiene código pero no funciona", "Un botón o evento funciona correctamente", "Varias interacciones bien organizadas y sin errores en la consola"],
        ["Accesibilidad y privacidad", "Sin alt ni contraste; datos privados expuestos", "Algunos cuidados", "alt en imágenes, buen contraste, usable con teclado y sin datos privados", "Además enlaces descriptivos, lang declarado y revisión completa"]
      ],
      vida: "Guarda tu archivo descargado en una carpeta de proyectos (lección 12.8). En el próximo módulo aprenderás a publicarlo para que cualquiera lo vea con una dirección web.",
      err: ["Poner datos privados en la página personal.", "Olvidar revisar cómo se ve en el celular.", "Copiar código sin entenderlo: cambia cosas y mira qué pasa."],
      ejer: [["¿Qué etiquetas semánticas usarías para el encabezado, el contenido principal y el pie?", "<header>, <main> y <footer>."], ["¿Cómo harías que un botón cambie el color de fondo?", "Con addEventListener(\"click\", …) que haga document.body.classList.toggle(\"oscuro\") y una regla CSS para .oscuro."], ["¿Qué datos NO deberías poner en tu página personal?", "Dirección, teléfono, escuela con horario, documentos y fotos que permitan ubicarte."]],
      quiz: [
        { t: "om", p: "¿Dónde conviene poner el título principal de tu página?", o: ["En un <h1> dentro de <header>", "En un <p> al final", "En el <footer>", "En el CSS"], c: 0, e: "Un solo h1, al inicio." },
        { t: "om", p: "¿Qué dato es apropiado para una página personal pública?", o: ["Tus pasatiempos", "Tu dirección", "Tu número de teléfono", "La foto de tu credencial"], c: 0, e: "Cuida tu privacidad." },
        { t: "vf", p: "Una página HTML descargada se puede abrir con doble clic sin internet.", c: true, e: "Si todo (HTML, CSS y JS) está en el archivo o en la misma carpeta." },
        { t: "om", p: "¿Cómo compruebas que tu página es usable con teclado?", o: ["Navegando con Tab y Enter", "Subiendo el volumen", "Cambiando el fondo de pantalla", "No se puede comprobar"], c: 0, e: "Todo lo que se hace con clic debe poder hacerse con teclado." },
        { t: "om", p: "¿Qué hace `i = (i + 1) % datos.length;` en el ejemplo?", o: ["Avanza al siguiente dato y vuelve al primero al llegar al final", "Borra los datos", "Ordena la lista", "Cambia el color"], c: 0, e: "El operador % da el residuo: crea un ciclo." }
      ],
      res: ["Construiste una página con estructura (HTML), diseño (CSS) e interacción (JS).", "Usaste etiquetas semánticas, modelo de caja, diseño adaptable y modo oscuro.", "Revisaste accesibilidad y privacidad.", "Descargaste tu página como archivo .html.", "En el módulo 19 la publicarás en internet."]
    }
  ]
});
