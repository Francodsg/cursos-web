// M17. El navegador y el viaje de una página
registrarModulo({
  id: "m17", n: 17, nivel: 6, titulo: "El navegador y el viaje de una página", quizMin: 25, quizN: 15,
  objetivo: "Explicar todo lo que ocurre entre escribir una dirección y ver la página en pantalla.",
  clave: "navegador url dominio ruta parametros http codigos 404 cookies sesiones estatica dinamica front end back end api herramientas de desarrollador",
  actividades: ["**Cuenta los archivos de una página:** en una computadora, abre las herramientas de desarrollador (tecla F12), ve a la pestaña «Red» y recarga una página de noticias. ¿Cuántas peticiones hizo? ¿Cuántos MB bajó? ¿Cuánto tardó? (Guía en la lección [17.8](#/leccion/17-8).)", "**Desarma URL** con el [analizador de direcciones](#/herramienta/H10): prueba con tres direcciones reales que uses y con las direcciones sospechosas de ejemplo.", "En la simulación [S21](#/simulacion/S21), compara la carga de una página la primera vez y la segunda (con caché)."],
  sims: ["S21"], herr: ["H10"], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas de ordenar los pasos de la carga de una página. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena lo que ocurre al abrir una página por primera vez.", o: ["Resolver el nombre con el DNS", "Abrir la conexión (TCP o QUIC)", "Acordar el cifrado (TLS)", "Enviar la petición HTTP", "Recibir el HTML y pedir los demás archivos", "Dibujar la página"], e: "DNS → conexión → cifrado → petición → archivos → dibujo.", lec: "17-1" },
    { t: "rel", p: "Relaciona cada parte de la URL https://tienda.ejemplo.mx/zapatos?talla=26#opiniones.", pares: [["https", "Protocolo"], ["tienda.ejemplo.mx", "Servidor (dominio)"], ["/zapatos", "Ruta"], ["talla=26", "Parámetro"]], e: "El ancla «opiniones» lleva a una sección de la página.", lec: "17-2" },
    { t: "om", p: "¿Qué son las cookies de terceros?", o: ["Cookies de dominios distintos al sitio que visitas, usadas a menudo para seguimiento publicitario", "Galletas de regalo", "Contraseñas del sitio", "Virus"], c: 0, e: "Por eso los navegadores las limitan cada vez más.", lec: "17-5" },
    { t: "vf", p: "El back-end es la parte de una aplicación web que se ejecuta en el servidor.", c: true, e: "El front-end es la que se ejecuta en tu navegador.", lec: "17-7" }
  ],
  lecciones: [
    {
      id: "17-1", e: true, t: "Qué pasa al escribir una dirección", d: "DNS, conexión, cifrado, petición HTTP y dibujo: el resumen de todo el curso.", min: 40,
      preg: "Escribes una dirección, pulsas Enter y en medio segundo aparece la página. ¿Cuántos pasos crees que hubo en medio?",
      obj: ["Enumerar en orden los pasos de la carga de una página.", "Relacionar cada paso con lo aprendido en módulos anteriores.", "Estimar en qué pasos se va el tiempo."],
      txt: `Esta lección **junta todo lo que has aprendido**. Escribes \`https://www.ejemplo.com/noticias\` y pulsas Enter:

## 1. El navegador entiende la dirección
Separa el **protocolo** (\`https\`), el **servidor** (\`www.ejemplo.com\`) y la **ruta** (\`/noticias\`) (lección 17.2). Si escribiste algo que no parece dirección, lo manda a tu buscador.

## 2. DNS: ¿dónde está el servidor?
Pregunta la IP de \`www.ejemplo.com\`: primero a su propia caché, luego al sistema y luego al resolutor (M6). Respuesta: \`198.51.100.7\`. Tiempo: de 0 a ~50 ms.

## 3. La conexión
Abre una conexión **TCP** con el saludo de tres vías (lección 5.3) al puerto **443**, o una conexión **QUIC** sobre UDP (lección 5.4). Los paquetes viajan por tu wifi, tu proveedor y routers del camino (M4, M7). Tiempo: un viaje de ida y vuelta.

## 4. El cifrado
Con **TLS**, el servidor presenta su certificado, el navegador lo verifica y acuerdan una clave (lección 5.6). Tiempo: uno o dos viajes más (con QUIC, se junta con el paso 3).

## 5. La petición HTTP
El navegador envía \`GET /noticias\` con sus encabezados y cookies (lecciones 5.5 y 17.5). El servidor (quizá un balanceador frente a muchos servidores, lección 10.7) arma la respuesta, tal vez consultando una base de datos (lección 10.5), y responde \`200 OK\` con el **HTML**.

## 6. Más archivos
El navegador lee el HTML y descubre que necesita **más cosas**: hojas de estilo (CSS), programas (JavaScript), imágenes, fuentes. Las pide —muchas en paralelo, varias desde una **CDN** (lección 7.8)—. Una página típica hace **decenas o cientos** de peticiones.

## 7. Dibujar la página
El navegador construye la estructura (DOM), aplica los estilos, calcula la posición de cada elemento y **pinta** la pantalla (lección 17.3). El JavaScript agrega interacción.

## 8. Y sigue
La página puede seguir pidiendo datos (más noticias al bajar, notificaciones…).

## ¿Dónde se va el tiempo?
En una conexión típica, los pasos 2 a 4 suman varios **viajes de ida y vuelta**: con 50 ms de ping, ya son 100–200 ms antes de pedir la página. Por eso la **latencia** (lección 3.6) y las **CDN** importan tanto, y por eso la segunda visita es más rápida: hay **caché** de DNS, de conexión y de archivos.`,
      ej: { tit: "Un cronómetro de 600 ms", txt: `| Paso | Tiempo |
|---|---|
| DNS (en caché del resolutor) | 15 ms |
| Conexión TCP | 40 ms |
| Cifrado TLS 1.3 | 40 ms |
| Petición y respuesta HTML | 120 ms |
| CSS, JavaScript e imágenes (en paralelo, desde CDN) | 300 ms |
| Dibujar | 85 ms |
| **Total** | **≈ 600 ms** |
Pruébalo con la simulación de abajo.` },
      sim: "S21",
      vida: "La próxima vez que una página tarde, piensa en qué paso podría estar el problema: ¿el wifi?, ¿el DNS?, ¿el servidor?, ¿muchas imágenes pesadas?",
      err: ["Pensar que una página es un solo archivo.", "Creer que la carga depende solo de tus megas: la latencia y el número de viajes importan mucho.", "Olvidar que la segunda visita es más rápida gracias a las cachés."],
      ejer: [["Ordena: TLS, DNS, petición HTTP, conexión TCP.", "DNS → conexión TCP → TLS → petición HTTP."], ["¿Por qué una página hace decenas de peticiones?", "Porque el HTML pide además hojas de estilo, programas, imágenes y fuentes."], ["¿Por qué la segunda visita a una página es más rápida?", "Por las cachés de DNS, de conexiones y de archivos en el navegador."]],
      quiz: [
        { t: "om", p: "¿Qué es lo primero que hace el navegador tras entender la dirección?", o: ["Preguntar al DNS la IP del servidor", "Dibujar la página", "Enviar un correo", "Pedir las imágenes"], c: 0, e: "Sin IP no puede conectarse." },
        { t: "om", p: "¿En qué paso se verifica el certificado del sitio?", o: ["En el cifrado TLS", "En el DNS", "Al dibujar", "Nunca"], c: 0, e: "Antes de enviar la petición." },
        { t: "vf", p: "Una página moderna puede hacer decenas o cientos de peticiones al cargarse.", c: true, e: "HTML, CSS, JavaScript, imágenes, fuentes…" },
        { t: "om", p: "¿Qué reduce más el tiempo de los primeros pasos de la carga?", o: ["Baja latencia y servidores cercanos (CDN)", "Una pantalla más grande", "Más memoria en el celular", "Un fondo oscuro"], c: 0, e: "Hay varios viajes de ida y vuelta antes de pedir la página." },
        { t: "om", p: "¿Qué código responde el servidor si todo salió bien?", o: ["200", "404", "500", "301"], c: 0, e: "200 OK." }
      ],
      res: ["El navegador separa protocolo, servidor y ruta.", "DNS → conexión (TCP o QUIC) → cifrado (TLS) → petición HTTP.", "El HTML pide muchos archivos más, a menudo desde una CDN.", "El navegador construye y pinta la página.", "La latencia y las cachés determinan gran parte del tiempo."]
    },
    {
      id: "17-2", e: true, t: "La URL por partes", d: "Protocolo, dominio, ruta, parámetros y ancla.", min: 30,
      preg: "En «https://tienda.ejemplo.mx/zapatos?talla=26#opiniones», ¿qué parte dice a qué empresa estás entrando?",
      obj: ["Identificar las partes de una URL.", "Reconocer el dominio registrado dentro del nombre del servidor.", "Usar la lectura de URL para detectar enlaces engañosos."],
      txt: `Una **URL** (localizador uniforme de recursos) es la **dirección completa** de un recurso en internet. Tiene partes con funciones distintas:

\`\`\`
https://tienda.ejemplo.mx:443/zapatos/tenis?talla=26&color=rojo#opiniones
└─┬─┘   └──────┬────────┘└┬┘└─────┬──────┘└─────────┬──────────┘└───┬───┘
protocolo   servidor     puerto   ruta          parámetros       ancla
\`\`\`

| Parte | Qué es | En el ejemplo |
|---|---|---|
| **Protocolo** (esquema) | cómo se pide | \`https\` (cifrado) |
| **Servidor** (host) | a qué computadora | \`tienda.ejemplo.mx\` |
| **Puerto** | a qué «puerta» (casi siempre implícito) | \`443\` |
| **Ruta** | qué recurso dentro del servidor | \`/zapatos/tenis\` |
| **Parámetros** (consulta) | datos extra, después de \`?\`, separados por \`&\` | \`talla=26\`, \`color=rojo\` |
| **Ancla** (fragmento) | una sección de la página, después de \`#\` | \`opiniones\` |

## El dominio registrado: la parte que manda
En el nombre del servidor, lo que identifica **quién controla** el sitio es el **dominio registrado**: la parte justo antes de la extensión, leyendo de **derecha a izquierda** (lección 6.2):
- \`tienda.ejemplo.mx\` → dominio **ejemplo.mx** (tienda es un subdominio).
- \`www.banco.com.mx\` → dominio **banco.com.mx** (en México, «com.mx» es la extensión).
- \`banco.com.mx.verificar-cuenta.xyz\` → dominio **verificar-cuenta.xyz**. ¡No es el banco!

Los estafadores construyen URL largas que **empiezan** con el nombre de una empresa conocida para engañar a quien lee de izquierda a derecha (lección 21.4).

## Otros detalles
- **Mayúsculas:** el dominio no distingue mayúsculas; la ruta a veces sí.
- **Caracteres especiales:** los espacios y símbolos se codifican, por ejemplo un espacio se vuelve \`%20\`.
- **Parámetros de seguimiento:** muchas URL compartidas llevan parámetros como \`utm_source=…\` que indican de dónde vino el clic; puedes borrarlos antes de compartir.
- **Acortadores:** servicios que convierten una URL larga en una corta (\`bit.ly/…\`); ocultan el destino real.`,
      ej: { tit: "Desarmar una URL sospechosa", txt: `\`http://www.mibanco.com.seguridad-clientes.site/acceso?id=8872\`
- Protocolo: **http** (sin cifrar) ⚠
- Servidor: www.mibanco.com.seguridad-clientes.site
- Dominio registrado: **seguridad-clientes.site** ⚠ (no es mibanco.com)
- Ruta: /acceso
Conclusión: sitio falso que imita al banco. Analiza tus propios ejemplos con la herramienta de abajo.` },
      herr: "H10",
      vida: "Antes de escribir datos en una página, mira la barra de direcciones y busca el dominio registrado leyendo de derecha a izquierda.",
      err: ["Leer la URL de izquierda a derecha y confiar en el primer nombre que aparece.", "Pensar que «com.mx» o «com» en medio de la dirección garantiza algo.", "Compartir enlaces con parámetros de seguimiento o datos personales sin revisarlos."],
      ejer: [["En https://noticias.ejemplo.org/deportes?dia=hoy, ¿cuál es la ruta y cuál el parámetro?", "Ruta: /deportes; parámetro: dia=hoy."], ["¿Cuál es el dominio registrado de login.cuenta.ejemplo.com.ar?", "ejemplo.com.ar"], ["¿Para qué sirve el ancla (#)?", "Para llevar a una sección específica dentro de la página."]],
      quiz: [
        { t: "om", p: "En https://tienda.ejemplo.mx/zapatos, ¿cuál es el dominio registrado?", o: ["ejemplo.mx", "tienda", "zapatos", "https"], c: 0, e: "Tienda es un subdominio de ejemplo.mx." },
        { t: "om", p: "¿Qué va después del signo «?» en una URL?", o: ["Los parámetros", "El protocolo", "El dominio", "La contraseña"], c: 0, e: "Pares nombre=valor separados por &." },
        { t: "om", p: "¿Cuál es el dominio registrado de banco.com.mx.ofertas-seguras.xyz?", o: ["ofertas-seguras.xyz", "banco.com.mx", "com.mx", "banco"], c: 0, e: "Se lee de derecha a izquierda.", crit: true },
        { t: "vf", p: "Un acortador de enlaces oculta el destino real hasta que lo abres.", c: true, e: "Por eso hay que tener cuidado con ellos." },
        { t: "om", p: "¿Qué parte de la URL te lleva a una sección dentro de la página?", o: ["El ancla (#)", "El puerto", "El protocolo", "El dominio"], c: 0, e: "Por ejemplo #opiniones." }
      ],
      res: ["Una URL tiene protocolo, servidor, puerto, ruta, parámetros y ancla.", "El dominio registrado (de derecha a izquierda) dice quién controla el sitio.", "Los estafadores ponen nombres conocidos al inicio de URL falsas.", "Los acortadores ocultan el destino; los parámetros pueden rastrearte.", "Usa el analizador H10 para practicar."]
    },
    {
      id: "17-3", e: true, t: "El navegador por dentro", d: "Motor de renderizado, motor de JavaScript, pestañas y caché.", min: 40,
      preg: "Un navegador abre páginas, ejecuta programas, guarda contraseñas y protege de sitios peligrosos. ¿Qué piezas tiene por dentro?",
      obj: ["Describir los componentes principales de un navegador.", "Explicar cómo se convierte el HTML en una página dibujada.", "Reconocer las funciones de seguridad del navegador."],
      txt: `Un **navegador** es uno de los programas **más complejos** que usas: es casi un sistema operativo dentro de tu sistema operativo.

## Las piezas
| Pieza | Qué hace |
|---|---|
| **Interfaz** | barra de direcciones, pestañas, botones, marcadores |
| **Red** | DNS, conexiones, TLS, HTTP, caché (lección 17.1) |
| **Motor de renderizado** | convierte HTML y CSS en una página dibujada |
| **Motor de JavaScript** | ejecuta los programas de las páginas |
| **Almacenamiento** | caché, cookies, historial, datos de sitios (como el progreso de este curso) |
| **Seguridad** | aislamiento de pestañas, alertas de sitios peligrosos, permisos |

Hay pocos motores en el mundo: **Blink** (en Chrome, Edge, Opera, Brave y otros), **Gecko** (Firefox) y **WebKit** (Safari, y todos los navegadores en iPhone). Por eso la mayoría de los navegadores se comportan parecido.

## De HTML a píxeles
1. **Analizar el HTML** y construir el **DOM**: un árbol con cada elemento de la página (títulos, párrafos, imágenes).
2. **Analizar el CSS** y calcular el **estilo** de cada elemento (color, tamaño, fuente).
3. **Disposición** (*layout*): calcular dónde va cada caja en la pantalla y de qué tamaño.
4. **Pintar**: dibujar los píxeles, por capas.
5. **Componer**: juntar las capas (a menudo con ayuda de la tarjeta gráfica).

Cuando el JavaScript cambia algo (por ejemplo, abre un menú), parte de estos pasos se repite.

## El motor de JavaScript
Convierte el código JavaScript en instrucciones rápidas para el procesador mientras la página funciona. Gracias a motores muy optimizados, en el navegador hoy corren editores de documentos, juegos y hasta programas de edición de video.

## Seguridad
- **Aislamiento (*sandbox*):** cada pestaña o sitio corre en un **proceso separado** con permisos limitados. Si una página maliciosa aprovecha una falla, le cuesta mucho salir de su caja.
- **Política del mismo origen:** una página de un sitio no puede leer los datos de otro sitio abierto en otra pestaña.
- **Navegación segura:** listas de sitios de phishing y malware conocidos; el navegador te avisa antes de entrar.
- **Permisos:** cámara, micrófono, ubicación y notificaciones solo si los autorizas.
- **Actualizaciones automáticas:** los navegadores corrigen fallas de seguridad cada pocas semanas; **mantenlo actualizado** (lección 23.1).

## La caché del navegador
Guarda copias de archivos (imágenes, estilos, programas) para no volver a bajarlos. Por eso la segunda visita es más rápida. Si una página se ve «rara» tras una actualización del sitio, recargar forzando (Ctrl + F5 o Cmd + Shift + R) baja todo de nuevo.`,
      ej: { tit: "El DOM de una página mínima", txt: `\`\`\`
<html>
  <body>
    <h1>Hola</h1>
    <p>Bienvenida a <b>mi página</b></p>
  </body>
</html>
\`\`\`
El navegador construye un árbol: html → body → (h1 → «Hola»), (p → «Bienvenida a», b → «mi página»). Con JavaScript se puede cambiar cualquier rama de ese árbol (lección 18.8).` },
      sim: "S21",
      vida: "Revisa en la configuración de tu navegador qué sitios tienen permiso de usar tu cámara, micrófono, ubicación y notificaciones, y quita los que no necesiten.",
      err: ["Pensar que todos los navegadores son completamente distintos: pocos motores los mueven.", "Dejar el navegador sin actualizar.", "Aceptar notificaciones de cualquier sitio: algunos las usan para enviar spam o engaños."],
      ejer: [["¿Qué es el DOM?", "La representación en forma de árbol de todos los elementos de una página, que el navegador construye a partir del HTML."], ["Ordena: pintar, construir el DOM, calcular estilos, disposición.", "Construir el DOM → calcular estilos → disposición → pintar."], ["¿Qué es el aislamiento (sandbox) de pestañas?", "Ejecutar cada sitio en un proceso separado con permisos limitados, para que una página maliciosa no pueda afectar el resto."]],
      quiz: [
        { t: "om", p: "¿Qué parte del navegador convierte HTML y CSS en una página dibujada?", o: ["El motor de renderizado", "El DNS", "El router", "El antivirus"], c: 0, e: "Por ejemplo Blink, Gecko o WebKit." },
        { t: "om", p: "¿Qué motor usan todos los navegadores en el iPhone?", o: ["WebKit", "Gecko", "Blink", "Ninguno"], c: 0, e: "Por las reglas de la plataforma." },
        { t: "vf", p: "Una página puede leer libremente los datos de otro sitio abierto en otra pestaña.", c: false, e: "La política del mismo origen lo impide." },
        { t: "om", p: "¿Por qué debes mantener actualizado el navegador?", o: ["Porque corrige fallas de seguridad con frecuencia", "Para cambiar los colores", "Para tener más pestañas", "No hace falta"], c: 0, e: "Es tu puerta principal a internet." },
        { t: "om", p: "¿Qué construye el navegador a partir del HTML?", o: ["El DOM, un árbol de elementos", "Una base de datos", "Un certificado", "Un router"], c: 0, e: "Luego le aplica estilos y lo dibuja." }
      ],
      res: ["El navegador tiene interfaz, red, motor de renderizado, motor de JavaScript, almacenamiento y seguridad.", "Blink, Gecko y WebKit son los motores principales.", "HTML → DOM → estilos → disposición → pintura.", "Aislamiento, mismo origen, navegación segura y permisos te protegen.", "Mantén el navegador actualizado y revisa los permisos."]
    },
    {
      id: "17-4", t: "Códigos de respuesta", d: "200, 301, 404, 500 y qué significan.", min: 35,
      preg: "«Error 404», «Error 500», «Error 503»… ¿Te dicen algo esos números? ¿El problema es tuyo o del sitio?",
      obj: ["Interpretar los grupos de códigos de estado HTTP.", "Identificar los códigos más comunes.", "Decidir qué hacer ante cada tipo de error."],
      txt: `Cada respuesta HTTP empieza con un **código de estado** de tres cifras (lección 5.5). La **primera cifra** indica el tipo:

| Grupo | Significado | Mensaje para ti |
|---|---|---|
| **1xx** | información | (casi nunca los verás) |
| **2xx** | éxito | todo bien |
| **3xx** | redirección | «ve a otra dirección» |
| **4xx** | error del **cliente** | algo de la petición está mal |
| **5xx** | error del **servidor** | el sitio tiene un problema |

## Los más comunes
| Código | Nombre | Qué significa | Qué hacer |
|---|---|---|---|
| **200** | OK | aquí está lo que pediste | nada |
| **301** | movido permanentemente | la página tiene una nueva dirección | el navegador te lleva solo; actualiza tu marcador |
| **302 / 307** | redirección temporal | por ahora, ve a otra dirección | nada |
| **304** | no modificado | usa tu copia en caché | nada (¡ahorra datos!) |
| **400** | petición incorrecta | la petición está mal formada | revisa la dirección o el formulario |
| **401** | no autorizado | necesitas iniciar sesión | inicia sesión |
| **403** | prohibido | no tienes permiso | no insistas; quizá es un área privada |
| **404** | no encontrado | esa ruta no existe | revisa la dirección; quizá el enlace es viejo |
| **429** | demasiadas peticiones | estás pidiendo demasiado rápido | espera un poco |
| **500** | error interno | el programa del servidor falló | inténtalo más tarde |
| **502 / 504** | puerta de enlace incorrecta / tiempo agotado | un servidor intermedio no obtuvo respuesta | inténtalo más tarde |
| **503** | servicio no disponible | saturado o en mantenimiento | inténtalo más tarde |

## Por qué importan
- Los **4xx** suelen depender de **ti**: una dirección mal escrita, falta de sesión o permisos.
- Los **5xx** dependen del **sitio**: no puedes hacer nada más que esperar o avisar.
- Los buscadores usan los códigos: un **301** les dice que actualicen la dirección; un **404** que quiten la página de sus resultados.

## Páginas de error personalizadas
Muchos sitios diseñan su página 404 con humor o con un buscador para ayudarte a encontrar lo que buscabas. Este curso tiene la suya: prueba escribir una dirección que no exista, como \`#/algo-que-no-existe\`.

?> Un detalle: algunos sitios responden «200» con un mensaje de error en la página. El código no siempre es perfecto, pero es una muy buena pista.`,
      ej: { tit: "Un enlace viejo", txt: `Guardaste hace años \`https://ejemplo.com/cursos/redes.html\`. Hoy al abrirlo:
- Si el sitio se reorganizó bien, responde **301** hacia \`https://ejemplo.com/aprende/redes\` y llegas sin notarlo.
- Si no, responde **404**. Busca en el sitio o en un buscador el nuevo lugar.
- Si responde **503**, el sitio está caído o en mantenimiento: vuelve más tarde.` },
      sim: "S21",
      vida: "Cuando veas un error en una página, fíjate en el número: si empieza con 4, revisa lo que hiciste; si empieza con 5, espera o intenta más tarde.",
      err: ["Pensar que un 404 significa que no tienes internet: el servidor sí respondió.", "Insistir recargando un sitio con 503 o 429: empeora la saturación.", "Creer que todos los errores son culpa del usuario."],
      ejer: [["¿Qué significa un código que empieza con 5?", "Un error del servidor."], ["¿Qué hace el navegador con un 301?", "Te lleva automáticamente a la nueva dirección permanente."], ["Te sale 401 al abrir una sección. ¿Qué haces?", "Iniciar sesión, porque se necesita autorización."]],
      quiz: [
        { t: "rel", p: "Relaciona cada código con su significado.", pares: [["200", "Todo bien"], ["404", "No encontrado"], ["503", "Servicio no disponible"], ["301", "Movido permanentemente"]], e: "La primera cifra da el tipo." },
        { t: "om", p: "¿De quién suele ser el problema en un error 4xx?", o: ["Del cliente (la petición)", "Del servidor", "Del cable submarino", "De la CDN siempre"], c: 0, e: "Por ejemplo, una dirección mal escrita." },
        { t: "om", p: "¿Qué significa el código 304?", o: ["Usa tu copia en caché: no cambió", "Error grave", "Prohibido", "Página nueva"], c: 0, e: "Ahorra datos y tiempo." },
        { t: "vf", p: "Ante un error 503, recargar sin parar ayuda al sitio a recuperarse.", c: false, e: "Lo satura más; mejor espera." },
        { t: "om", p: "¿Qué indica un error 429?", o: ["Demasiadas peticiones en poco tiempo", "Página no encontrada", "Error del servidor", "Todo bien"], c: 0, e: "Espera un poco antes de intentar otra vez." }
      ],
      res: ["Los códigos HTTP indican el resultado: 2xx éxito, 3xx redirección, 4xx cliente, 5xx servidor.", "200 OK, 301 movido, 304 usa tu caché.", "401 inicia sesión, 403 prohibido, 404 no existe, 429 espera.", "500, 502, 503 y 504: problema del sitio, intenta más tarde.", "Los buscadores también usan estos códigos."]
    },
    {
      id: "17-5", t: "Cookies y sesiones", d: "Por qué la página «te recuerda»; cookies de terceros y avisos.", min: 35,
      preg: "Cierras una tienda en línea, la abres al día siguiente y tu carrito sigue ahí. Si HTTP no recuerda nada, ¿quién lo recordó?",
      obj: ["Explicar qué es una cookie y cómo mantiene una sesión.", "Distinguir cookies propias, de terceros y otros métodos de almacenamiento.", "Tomar decisiones informadas en los avisos de cookies."],
      txt: `HTTP es **sin estado**: cada petición es independiente (lección 5.5). Para que un sitio «te recuerde», usa **cookies**.

## Qué es una cookie
Es un **pequeño texto** que un sitio pide al navegador que guarde, y que el navegador **envía de vuelta** a ese sitio en cada petición:
1. Inicias sesión. El servidor responde con: \`Set-Cookie: sesion=a8F3k29Lx…; Secure; HttpOnly\`.
2. Tu navegador la guarda.
3. En cada petición siguiente a ese sitio, el navegador envía: \`Cookie: sesion=a8F3k29Lx…\`.
4. El servidor busca ese identificador en su base de datos y sabe que eres tú.

## Para qué se usan
- **Sesión:** mantenerte conectado.
- **Preferencias:** idioma, tema oscuro, moneda.
- **Carrito de compras.**
- **Estadísticas:** cuántas personas visitan y qué páginas.
- **Publicidad y seguimiento** (lección 15.4).

## Propias y de terceros
- **Propias:** las pone el sitio que estás visitando.
- **De terceros:** las ponen **otros dominios** incluidos en la página (por ejemplo, una red de publicidad cuyo anuncio aparece en muchos sitios). Así esa red puede reconocerte en **todos** esos sitios y armar un perfil de lo que ves. Por eso muchos navegadores las **bloquean o limitan** cada vez más.

## Riesgos y protecciones
- Si alguien **roba tu cookie de sesión**, puede entrar a tu cuenta **sin tu contraseña**. Por eso las cookies importantes se marcan como **Secure** (solo por HTTPS) y **HttpOnly** (el JavaScript de la página no puede leerlas), y las sesiones caducan.
- **Cierra sesión** en computadoras públicas o compartidas.
- Malware que roba cookies del navegador es una amenaza real (lección 20.5).

## Los avisos de cookies
En muchos países (como los de la Unión Europea) la ley exige **pedir tu consentimiento** para cookies que no son necesarias (estadísticas, publicidad). Por eso ves esos avisos. Tus opciones:
- **Aceptar todo.**
- **Rechazar** las no necesarias (debería ser igual de fácil que aceptar).
- **Configurar** por categorías.
Rechazar las no necesarias casi nunca impide usar el sitio.

## Otras formas de recordar
Los sitios también usan el **almacenamiento local** del navegador (como hace este curso con tu progreso, lección 0.2). Borrar los «datos de sitios» del navegador elimina cookies y ese almacenamiento.`,
      ej: { tit: "Una cookie de terceros en acción", txt: `- Visitas una tienda de tenis; la página incluye un píxel de una red de anuncios que guarda una cookie con tu identificador «X123».
- Luego visitas un sitio de noticias que muestra anuncios de esa misma red: tu navegador envía la cookie «X123».
- La red sabe que «X123» vio tenis → te muestra anuncios de tenis en las noticias.
Sin cookies de terceros, esa conexión entre sitios es mucho más difícil.` },
      vida: "La próxima vez que veas un aviso de cookies, busca la opción «Rechazar» o «Solo necesarias». Y en computadoras compartidas, siempre cierra sesión.",
      err: ["Pensar que las cookies son programas o virus: son pequeños textos.", "Creer que borrar las cookies no tiene efectos: cerrarás sesión en los sitios.", "No cerrar sesión en computadoras públicas."],
      ejer: [["¿Qué es una cookie?", "Un pequeño texto que un sitio pide guardar al navegador y que este envía de vuelta en cada petición a ese sitio."], ["¿Qué diferencia hay entre cookies propias y de terceros?", "Las propias las pone el sitio que visitas; las de terceros, otros dominios incluidos en la página, a menudo para seguimiento entre sitios."], ["¿Por qué es peligroso que roben tu cookie de sesión?", "Porque permite entrar a tu cuenta sin tu contraseña mientras la sesión esté activa."]],
      quiz: [
        { t: "om", p: "¿Para qué sirve una cookie de sesión?", o: ["Para que el sitio sepa que ya iniciaste sesión", "Para acelerar el wifi", "Para cifrar el disco", "Para enviar correos"], c: 0, e: "Contiene un identificador de tu sesión." },
        { t: "om", p: "¿Qué son las cookies de terceros?", o: ["Cookies de otros dominios incluidos en la página, usadas a menudo para seguimiento", "Cookies del sitio que visitas", "Contraseñas", "Virus"], c: 0, e: "Permiten seguirte entre sitios." },
        { t: "vf", p: "Rechazar las cookies no necesarias normalmente impide usar el sitio.", c: false, e: "Casi siempre puedes usarlo igual." },
        { t: "om", p: "¿Qué hace la marca HttpOnly en una cookie?", o: ["Impide que el JavaScript de la página la lea", "La borra", "La hace pública", "La envía por correo"], c: 0, e: "Protege contra el robo de sesiones." },
        { t: "om", p: "Usaste una computadora de la biblioteca para entrar a tu correo. ¿Qué haces al terminar?", o: ["Cerrar sesión", "Dejarla abierta", "Apagar el monitor solamente", "Nada"], c: 0, e: "Así la cookie de sesión deja de servir.", crit: true }
      ],
      res: ["Las cookies son textos que el sitio guarda en tu navegador para recordarte.", "Sirven para sesiones, preferencias, carritos, estadísticas y publicidad.", "Las de terceros permiten seguirte entre sitios; los navegadores las limitan.", "Si roban tu cookie de sesión, pueden entrar a tu cuenta: cierra sesión en equipos ajenos.", "Puedes rechazar las cookies no necesarias."]
    },
    {
      id: "17-6", t: "Páginas estáticas y dinámicas", d: "Archivos fijos contra páginas generadas al momento.", min: 30,
      preg: "La página de un museo es igual para todos, pero tu página de inicio de una red social es única para ti. ¿Cómo se construye cada una?",
      obj: ["Distinguir sitios estáticos y dinámicos.", "Describir cómo se genera una página dinámica.", "Elegir el tipo de sitio adecuado para un proyecto."],
      txt: `## Páginas estáticas
Una página **estática** es un **archivo** (HTML, CSS, imágenes) que el servidor entrega **tal cual**, igual para todas las personas.
- ✓ **Muy rápidas** y baratas: el servidor solo entrega archivos, que además se pueden poner en una CDN.
- ✓ **Seguras:** no hay programa ni base de datos que atacar.
- ✓ Se pueden publicar **gratis** en muchos servicios (lección 19.6).
- ✗ Para cambiar el contenido hay que editar y volver a subir los archivos.
- Ejemplos: la página de un evento, un portafolio, documentación, **este curso** (que funciona incluso sin servidor).

## Páginas dinámicas
Una página **dinámica** se **genera en el momento** de cada petición, por un **programa** en el servidor, normalmente consultando una **base de datos**:
1. Llega \`GET /mi-perfil\` con tu cookie de sesión.
2. El programa del servidor identifica quién eres.
3. Consulta la base de datos: tu nombre, tus publicaciones, tus notificaciones.
4. Arma el HTML (o los datos) con esa información.
5. Lo envía.
- ✓ Contenido **personalizado** y siempre actualizado: tiendas, redes sociales, bancos, buscadores.
- ✗ Más **complejas**, necesitan servidores, bases de datos, mantenimiento y más cuidado de **seguridad**.

## Lo dinámico en el navegador
Muchas apps web modernas envían una página **casi vacía** con mucho **JavaScript**, que luego pide **datos** al servidor (por una API, lección 17.7) y construye la página **en tu navegador**. Es dinámico, pero el trabajo de dibujar se hace del lado del cliente.

## Lo mejor de ambos
Muchos sitios combinan: generan páginas estáticas **por adelantado** (por ejemplo, cada vez que se publica un artículo) y las sirven desde una CDN, y solo usan partes dinámicas para lo personal (comentarios, inicio de sesión).

| | Estática | Dinámica |
|---|---|---|
| Contenido | igual para todos | personalizado |
| Se genera | una vez | en cada petición |
| Velocidad | muy rápida | depende del servidor |
| Costo | muy bajo o gratis | mayor |
| Seguridad | menos riesgos | más superficie de ataque |`,
      ej: { tit: "¿Estática o dinámica?", txt: `| Sitio | Tipo |
|---|---|
| Invitación a una boda con fecha, lugar y mapa | estática |
| Tienda en línea con carrito e inventario | dinámica |
| Blog personal que se actualiza una vez por semana | estática (generada al publicar) |
| Banca en línea | dinámica |
| Este curso | estática (todo ocurre en tu navegador) |` },
      sim: "S21",
      vida: "Si algún día haces una página para un proyecto escolar o un negocio pequeño, probablemente una página estática sea suficiente, gratis y más segura.",
      err: ["Pensar que todo sitio necesita una base de datos.", "Creer que una página estática no puede tener interacción: puede tener JavaScript.", "Subestimar el mantenimiento y la seguridad de un sitio dinámico."],
      ejer: [["¿Qué es una página estática?", "Un archivo que el servidor entrega igual a todas las personas."], ["Describe los pasos para generar una página dinámica.", "Llega la petición, el programa identifica al usuario, consulta la base de datos, arma la página y la envía."], ["¿Qué tipo de sitio harías para una invitación a una fiesta?", "Estático: es igual para todos y no necesita base de datos."]],
      quiz: [
        { t: "om", p: "¿Qué caracteriza a una página estática?", o: ["Es igual para todas las personas y se entrega tal cual", "Cambia para cada usuario", "Siempre usa base de datos", "No funciona en celulares"], c: 0, e: "Archivos fijos." },
        { t: "om", p: "¿Qué tipo de página es tu inicio en una red social?", o: ["Dinámica", "Estática", "Ninguna", "Impresa"], c: 0, e: "Se genera con tus datos." },
        { t: "vf", p: "Las páginas estáticas suelen ser más rápidas y tener menos riesgos de seguridad.", c: true, e: "No hay programa ni base de datos que atacar." },
        { t: "om", p: "¿Qué suele consultar un programa para generar una página dinámica?", o: ["Una base de datos", "Un cable submarino", "Un satélite", "El router del usuario"], c: 0, e: "Para obtener la información personalizada." },
        { t: "om", p: "¿Qué tipo de sitio es este curso?", o: ["Estático: funciona en tu navegador sin servidor", "Dinámico con base de datos", "Una app nativa", "Un correo"], c: 0, e: "Todo ocurre en tu navegador." }
      ],
      res: ["Estática: archivos iguales para todos; rápida, barata y segura.", "Dinámica: se genera en cada petición con un programa y una base de datos.", "Muchas apps construyen la página en el navegador con datos de una API.", "Se pueden combinar: generar por adelantado y servir desde CDN.", "Elige según si necesitas contenido personalizado."]
    },
    {
      id: "17-7", t: "Front-end y back-end", d: "Lo que ves y lo que corre en el servidor; las API.", min: 35,
      preg: "En una app de comida, ¿qué parte hizo la persona que diseñó los botones y qué parte la que programó cómo se calcula el envío?",
      obj: ["Distinguir front-end y back-end.", "Explicar qué es una API y cómo comunica ambas partes.", "Reconocer las tecnologías y profesiones de cada lado."],
      txt: `Una aplicación web tiene dos grandes partes:

## Front-end (el lado del cliente)
Es **lo que ves y con lo que interactúas**, y se ejecuta en **tu navegador** (o en la app de tu celular):
- **HTML** (estructura), **CSS** (diseño) y **JavaScript** (interacción) (M18).
- Botones, formularios, animaciones, cómo se adapta al celular, accesibilidad.
- Quien lo hace: **desarrolladoras y desarrolladores front-end**, junto con diseño de interfaces (UI) y de experiencia (UX).

## Back-end (el lado del servidor)
Es **lo que no ves**, y se ejecuta en los **servidores**:
- La **lógica**: calcular precios, validar pagos, decidir qué mostrar.
- Las **bases de datos** (lección 10.5).
- La **autenticación**: inicio de sesión y permisos.
- La comunicación con otros servicios (pagos, correo, mapas).
- Lenguajes comunes: JavaScript (Node.js), Python, Java, PHP, Go, C#, entre otros.
- Quien lo hace: **desarrolladoras y desarrolladores back-end**, junto con equipos de bases de datos y de infraestructura (nube, M13).

## La API: el mesero entre ambos
Una **API** (interfaz de programación de aplicaciones) es un conjunto de **reglas** para que dos programas se comuniquen. En la web, el front-end pide datos al back-end a través de una API, normalmente por **HTTPS**, y recibe **datos** (no páginas), casi siempre en formato **JSON**:

\`\`\`
Petición:  GET https://api.comida.ejemplo/restaurantes?cerca=19.43,-99.13
Respuesta: [
  {"nombre": "Tacos Don Beto", "distancia_km": 0.8, "abierto": true},
  {"nombre": "Pizzas La Esquina", "distancia_km": 1.2, "abierto": false}
]
\`\`\`
La analogía clásica: en un restaurante, **tú** (front-end) no entras a la **cocina** (back-end); pides al **mesero** (la API), que lleva tu pedido y te trae el plato.

## APIs públicas
Muchos servicios ofrecen APIs para que otros programas las usen: mapas, clima, pagos, traducción, inteligencia artificial. Así una app pequeña puede mostrar mapas sin crear su propio sistema de mapas.

## Full-stack
Una persona **full-stack** trabaja en ambos lados. En equipos grandes, cada parte tiene especialistas.

## Por qué la separación importa para la seguridad
**Nunca** hay que confiar solo en el front-end: todo lo que corre en tu navegador lo puede modificar el usuario. Por eso las reglas importantes (precios, permisos, validaciones) siempre se **verifican en el back-end**.`,
      ej: { tit: "Pedir comida: quién hace qué", txt: `| Acción | Front-end | Back-end |
|---|---|---|
| Ver restaurantes | muestra la lista y el mapa | busca en la base de datos los cercanos (API) |
| Agregar al carrito | actualiza el botón y el total en pantalla | guarda el carrito |
| Pagar | formulario de tarjeta | valida, cobra con el servicio de pagos y crea el pedido |
| Seguir al repartidor | mueve el ícono en el mapa | recibe la ubicación del repartidor y la reenvía |` },
      sim: "S21",
      vida: "Cuando una app muestra «no se pudo cargar» pero el resto de la pantalla sí aparece, el front-end funcionó y la API (back-end) no respondió.",
      err: ["Pensar que lo que se ve en pantalla es toda la aplicación.", "Confiar en validaciones solo del front-end: el usuario puede alterarlas.", "Creer que una API es una página web: devuelve datos para otros programas."],
      ejer: [["¿Qué diferencia hay entre front-end y back-end?", "El front-end es la parte que ves y se ejecuta en tu navegador; el back-end corre en los servidores con la lógica, los datos y la autenticación."], ["¿Qué es una API? Usa la analogía del restaurante.", "Un conjunto de reglas para que programas se comuniquen; como el mesero que lleva tu pedido a la cocina y te trae el plato."], ["¿Por qué los precios deben validarse en el back-end?", "Porque el usuario puede modificar lo que corre en su navegador."]],
      quiz: [
        { t: "om", p: "¿Dónde se ejecuta el front-end de una aplicación web?", o: ["En el navegador del usuario", "En la base de datos", "En el router", "En el DNS"], c: 0, e: "HTML, CSS y JavaScript." },
        { t: "om", p: "¿Qué formato de datos usan normalmente las API web?", o: ["JSON", "MP3", "JPG", "ZIP"], c: 0, e: "Texto estructurado fácil de leer para programas." },
        { t: "vf", p: "Es seguro confiar solo en las validaciones del front-end.", c: false, e: "El usuario puede alterarlas; hay que validar en el back-end.", crit: true },
        { t: "om", p: "En la analogía del restaurante, ¿qué es la API?", o: ["El mesero", "La cocina", "El cliente", "El menú impreso"], c: 0, e: "Lleva y trae pedidos entre cliente y cocina." },
        { t: "om", p: "¿Qué hace una persona desarrolladora full-stack?", o: ["Trabaja en front-end y back-end", "Solo diseña logos", "Solo instala cables", "Solo vende computadoras"], c: 0, e: "Ambos lados." }
      ],
      res: ["Front-end: lo que ves, en el navegador (HTML, CSS, JavaScript).", "Back-end: lógica, datos y autenticación en los servidores.", "Las API comunican ambas partes, normalmente con JSON por HTTPS.", "Hay APIs públicas de mapas, pagos, clima, IA…", "Lo importante siempre se valida en el back-end."]
    },
    {
      id: "17-8", t: "Herramientas de desarrollador", d: "Pestañas Elementos, Red y Consola (guía para computadora).", min: 35,
      preg: "Tu navegador trae escondidas unas herramientas profesionales para ver «las tripas» de cualquier página. ¿Sabías que puedes abrirlas con una tecla?",
      obj: ["Abrir las herramientas de desarrollador del navegador.", "Usar las pestañas Elementos, Red y Consola para explorar una página.", "Medir peticiones, tamaño y tiempo de carga de una página."],
      txt: `Todos los navegadores de computadora incluyen **herramientas de desarrollador** (*DevTools*). Sirven para programar y depurar páginas, pero también para **aprender** cómo funciona la web por dentro. Explorarlas es completamente seguro: los cambios que hagas solo se ven en **tu** pantalla y desaparecen al recargar.

## Cómo abrirlas
- Tecla **F12**, o **Ctrl + Shift + I** (Windows y Linux) / **Cmd + Option + I** (Mac).
- O clic derecho sobre la página → **«Inspeccionar»**.
(En celulares no están disponibles de forma sencilla.)

## Pestaña «Elementos» (o «Inspector»)
Muestra el **HTML** de la página como un árbol (el DOM, lección 17.3) y, al lado, el **CSS** de cada elemento.
- Pasa el ratón sobre una línea y se resalta esa parte en la página.
- Puedes **editar** textos o colores para experimentar (solo en tu pantalla).
- Útil para ver cómo está construido un menú o un botón.

## Pestaña «Red» (o «Network»)
Muestra **cada petición** que hace la página:
- Recarga con la pestaña abierta y verás la lista: HTML, CSS, JS, imágenes, fuentes, llamadas a API.
- Columnas: **estado** (200, 304, 404…), **tipo**, **tamaño**, **tiempo**.
- Abajo, el resumen: número de peticiones, MB transferidos y tiempo total.
- El gráfico de **cascada** muestra el orden y la duración de cada paso (DNS, conexión, TLS, espera, descarga): ¡lo mismo que la lección 17.1!
- Puedes simular una conexión lenta («3G lento») para ver cómo carga una página con mala señal.

## Pestaña «Consola»
Muestra **mensajes y errores** de JavaScript, y permite escribir comandos. Por ejemplo:
\`\`\`
document.title          ← muestra el título de la página
2 + 2                   ← la consola calcula
\`\`\`

!> **Nunca pegues en la consola código que alguien te envió** «para obtener un premio» o «para desbloquear algo». Es una estafa conocida para robar cuentas: ese código se ejecuta con tu sesión abierta. Algunos sitios muestran una advertencia en la consola por eso.

## Otras pestañas
- **Aplicación / Almacenamiento:** cookies y almacenamiento local (aquí puedes ver el progreso guardado de este curso).
- **Rendimiento** y **Lighthouse:** analizan la velocidad y la accesibilidad de la página.`,
      ej: { tit: "Lo que muestra la pestaña Red en una página de noticias", txt: `Al recargar con la pestaña Red abierta:
- **142 peticiones** · **4,8 MB transferidos** · **carga completa en 2,3 s**.
- La más pesada: una imagen de portada de 900 KB.
- 38 peticiones a dominios de publicidad y estadísticas (¡casi un tercio!).
- Con «3G lento» simulado, la página tarda 25 s en estar completa.` },
      sim: "S21",
      vida: "Abre las herramientas de desarrollador en este mismo curso, ve a la pestaña de Almacenamiento o Aplicación y busca «internet-progreso-v1»: ahí está guardado tu avance.",
      err: ["Pensar que editar una página en las herramientas cambia el sitio real: solo cambia tu vista.", "Pegar en la consola código que te enviaron desconocidos.", "Creer que las herramientas de desarrollador son solo para programadores: sirven para aprender."],
      ejer: [["¿Con qué tecla se abren normalmente las herramientas de desarrollador?", "F12 (o Ctrl + Shift + I / Cmd + Option + I)."], ["¿Qué pestaña muestra cuántas peticiones hace una página?", "La pestaña Red (Network)."], ["¿Por qué no debes pegar código desconocido en la consola?", "Porque se ejecuta con tu sesión abierta y puede robar tu cuenta o tus datos."]],
      quiz: [
        { t: "om", p: "¿Qué pestaña muestra el HTML de la página como un árbol?", o: ["Elementos", "Red", "Consola", "Rendimiento"], c: 0, e: "También muestra el CSS de cada elemento." },
        { t: "om", p: "¿Qué pestaña muestra cada petición con su tamaño y tiempo?", o: ["Red", "Elementos", "Consola", "Ninguna"], c: 0, e: "Con un gráfico de cascada." },
        { t: "vf", p: "Si cambias un texto en la pestaña Elementos, el sitio cambia para todos los visitantes.", c: false, e: "Solo cambia en tu pantalla hasta que recargues." },
        { t: "om", p: "Alguien te pide pegar un código en la consola «para ganar seguidores». ¿Qué haces?", o: ["No lo pego", "Lo pego para probar", "Lo comparto", "Lo pego en otra página"], c: 0, e: "Es una estafa para robar cuentas.", crit: true },
        { t: "om", p: "¿Dónde puedes ver las cookies y el almacenamiento local de un sitio?", o: ["En la pestaña Aplicación o Almacenamiento", "En la Consola únicamente", "En el router", "En el DNS"], c: 0, e: "Ahí está también el progreso de este curso." }
      ],
      res: ["Las herramientas de desarrollador se abren con F12 o «Inspeccionar».", "Elementos: HTML y CSS; Red: peticiones, tamaños y tiempos; Consola: mensajes y comandos.", "Los cambios solo afectan tu vista.", "Nunca pegues en la consola código de desconocidos.", "Aplicación muestra cookies y almacenamiento local."]
    }
  ]
});
