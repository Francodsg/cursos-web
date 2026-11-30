// M10. Qué es un servidor
registrarModulo({
  id: "m10", n: 10, nivel: 4, titulo: "Qué es un servidor", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué es un servidor, sus tipos y cómo los servicios crecen para atender a millones de personas.",
  clave: "servidor hardware rack linux tipos de servidores base de datos maquina virtual contenedor balanceador escalar nas raspberry",
  actividades: ["**¿Qué servidores usé hoy?** Haz una lista de 10 cosas que hiciste en internet y relaciona cada una con el tipo de servidor que la atendió (web, correo, base de datos, archivos, juego, DNS…).", "En la simulación [S14](#/simulacion/S14), atiende una venta de boletos con miles de usuarios: ¿cuántos servidores necesitas para que no se caiga?", "Investiga (sin instalar nada) qué es una Raspberry Pi y para qué la usan algunas personas como servidor en casa."],
  sims: ["S14"], herr: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Se aprueba con el 70 %.",
  extra: [
    { t: "rel", p: "Relaciona cada servicio con el tipo de servidor que lo atiende.", pares: [["Abrir una página", "Servidor web"], ["Recibir un correo", "Servidor de correo"], ["Consultar tu saldo", "Servidor de base de datos"], ["Traducir un nombre a IP", "Servidor DNS"]], e: "Cada servicio tiene programas especializados.", lec: "10-4" },
    { t: "om", p: "¿Qué sistema operativo usa la gran mayoría de los servidores de internet?", o: ["Linux", "Un sistema de celular", "Ninguno", "El de las consolas"], c: 0, e: "Linux domina en servidores web y en la nube.", lec: "10-3" },
    { t: "vf", p: "Un servidor físico puede ejecutar muchos servidores virtuales a la vez.", c: true, e: "Es la virtualización, base de la nube.", lec: "10-6" },
    { t: "om", p: "¿Qué hace un balanceador de carga?", o: ["Reparte las peticiones entre varios servidores", "Pesa los servidores", "Enfría el centro de datos", "Asigna dominios"], c: 0, e: "Evita que un solo servidor se sature.", lec: "10-7" }
  ],
  lecciones: [
    {
      id: "10-1", e: true, t: "Qué es un servidor", d: "Una computadora que «sirve»: hardware y programa.", min: 35,
      preg: "¿Es tu laptop un servidor? ¿Y la computadora que guarda los videos de una plataforma? ¿Qué las hace distintas?",
      obj: ["Definir servidor como combinación de hardware y programa.", "Distinguir un servidor de una computadora personal.", "Reconocer las características que exige un servidor."],
      txt: `Un **servidor** es una **computadora que ofrece un servicio a otras a través de la red**: entrega páginas, guarda archivos, recibe correos, responde consultas o coordina un juego. La palabra tiene dos sentidos que conviene distinguir:

- **El programa servidor:** el software que espera peticiones y las responde (por ejemplo, un servidor web o un servidor de correo).
- **La máquina servidor:** la computadora donde corre ese programa.

Como viste en la lección 1.5, «servidor» es un **papel**: tu laptop podría serlo si le instalas un programa servidor. Pero los servidores de verdad, los que mueven internet, son máquinas **diseñadas para ese trabajo**.

## ¿En qué se parece a tu computadora?
Por dentro tiene las mismas piezas: **procesador**, **memoria**, **almacenamiento**, **tarjeta de red** y **fuente de poder**. Ejecuta un **sistema operativo** y programas.

## ¿En qué se diferencia?
| Tu computadora | Un servidor |
|---|---|
| La usa una persona, con pantalla y teclado | La usan miles o millones de personas a la vez, por la red; casi nunca tiene pantalla |
| Se apaga en la noche | Funciona **24 horas, 365 días** |
| Si falla, se reinicia y listo | Si falla, afecta a muchas personas: tiene **piezas duplicadas** |
| Optimizada para la experiencia del usuario | Optimizada para **atender muchas peticiones** sin parar |
| Está en tu casa | Está en un **centro de datos** con energía de respaldo y enfriamiento |

## Lo que se le exige a un servidor
1. **Disponibilidad:** estar siempre encendido y conectado (lección 11.5).
2. **Confiabilidad:** no perder datos aunque falle una pieza.
3. **Rendimiento:** responder rápido aunque lleguen miles de peticiones por segundo.
4. **Seguridad:** está expuesto a internet todo el tiempo, así que debe estar actualizado y protegido.
5. **Administración remota:** se maneja a distancia, sin ir físicamente al lugar (con SSH, lección 5.7).

> Cada vez que usas internet, al otro lado hay un servidor trabajando para ti… y casi siempre, muchos.`,
      ej: { tit: "Un día de un servidor web", txt: `Un servidor de una tienda en línea en un día normal:
- Recibe **2 millones** de peticiones (páginas, imágenes, búsquedas).
- En la hora pico, unas **150 por segundo**.
- Funciona las 24 horas sin que nadie esté frente a él.
- Si se cae una hora en la temporada de ofertas, la tienda pierde miles de ventas. Por eso nunca se usa uno solo (lección 10.7).` },
      vida: "Cuando una app dice «estamos en mantenimiento», sus servidores se están actualizando o reparando. Los servicios grandes lo hacen por partes para no detenerse por completo.",
      err: ["Pensar que «servidor» es solo la máquina: también es el programa.", "Creer que un servidor es una computadora especial imposible de entender: tiene las mismas piezas que tu computadora.", "Pensar que un gran servicio funciona con un solo servidor."],
      ejer: [["¿Qué dos sentidos tiene la palabra servidor?", "El programa que responde peticiones y la máquina donde corre."], ["Da tres diferencias entre un servidor y tu computadora.", "El servidor funciona 24/7, atiende a muchas personas por la red sin pantalla y tiene piezas duplicadas; además está en un centro de datos."], ["¿Por qué un servidor debe estar siempre actualizado?", "Porque está expuesto a internet todo el tiempo y los atacantes buscan fallas conocidas."]],
      quiz: [
        { t: "om", p: "¿Qué es un servidor?", o: ["Una computadora (con su programa) que ofrece un servicio a otras por la red", "Un cable de red", "Una persona de soporte", "Un tipo de pantalla"], c: 0, e: "Responde peticiones de clientes." },
        { t: "vf", p: "Un servidor tiene piezas básicas parecidas a las de una computadora personal.", c: true, e: "Procesador, memoria, almacenamiento, red y fuente." },
        { t: "om", p: "¿Cuánto tiempo debe funcionar normalmente un servidor?", o: ["Solo en horario de oficina", "24 horas, 365 días", "Una hora al día", "Solo los fines de semana"], c: 1, e: "Por eso está en centros de datos con respaldo." },
        { t: "om", p: "¿Cómo se administra normalmente un servidor?", o: ["A distancia, por la red", "Con un control remoto de tele", "Siempre en persona con teclado", "No se administra"], c: 0, e: "Con herramientas como SSH." },
        { t: "om", p: "¿Por qué los servidores tienen piezas duplicadas?", o: ["Para que una falla no detenga el servicio", "Por moda", "Para pesar más", "Para gastar menos luz"], c: 0, e: "Confiabilidad y disponibilidad." }
      ],
      res: ["Un servidor es programa + máquina que responde peticiones.", "Tiene las mismas piezas básicas que una computadora.", "Funciona 24/7 y atiende a muchísimas personas.", "Se le exige disponibilidad, confiabilidad, rendimiento y seguridad.", "Se administra a distancia."]
    },
    {
      id: "10-2", e: true, t: "Por dentro de un servidor", d: "Procesadores, memoria, discos, fuentes redundantes y formato de rack.", min: 35,
      preg: "Si abrieras un servidor de un centro de datos, ¿qué encontrarías que no tiene tu computadora?",
      obj: ["Describir los componentes de un servidor y sus diferencias con los de una PC.", "Explicar el formato de rack y las unidades U.", "Reconocer las técnicas de redundancia en el hardware."],
      txt: `## El formato: rack
Los servidores de los centros de datos no son torres sobre un escritorio: son **cajas planas** que se atornillan en **racks** (armarios metálicos estándar de 19 pulgadas de ancho). La altura se mide en **unidades U** (1 U = 4,45 cm). Un servidor típico mide **1U o 2U**, y un rack completo tiene unos **42U**: caben decenas de servidores, más los switches de red.

## Los componentes
| Componente | En un servidor típico |
|---|---|
| **Procesadores** | 1 o 2 procesadores con muchos núcleos (de 16 a más de 100 cada uno) |
| **Memoria RAM** | de 128 GB a varios terabytes, con **corrección de errores** (ECC), que detecta y corrige bits alterados |
| **Almacenamiento** | varios discos SSD o duros, **intercambiables en caliente** (se cambian sin apagar) |
| **Red** | tarjetas de 10, 25, 100 Gbps o más, a menudo **dos** por si una falla |
| **Fuentes de poder** | **dos**, conectadas a circuitos eléctricos distintos |
| **Ventiladores** | muchos y potentes; el aire entra por el frente y sale por atrás |
| **Controlador de administración** | una pequeña computadora independiente para encender, apagar y revisar el servidor a distancia, aunque el sistema principal no responda |

Algunos servidores llevan además **aceleradores** (tarjetas gráficas o chips especiales) para inteligencia artificial y cálculos científicos (lección 25.5).

## RAID: discos que se cubren entre sí
Con **RAID**, varios discos trabajan juntos. En los modos más comunes, los datos se **duplican** o se reparten con información de **paridad** (lección 3.7), de modo que si **un disco se daña, no se pierde nada**: se cambia por uno nuevo y el arreglo se reconstruye.

?> RAID protege contra la falla de un disco, **no** contra borrar un archivo por error ni contra un ransomware. Para eso hacen falta **respaldos** (lección 12.4).

## Sin pantalla, sin teclado
Los servidores no tienen monitor ni teclado conectados. Se administran **por la red**: con SSH, paneles web o el controlador de administración.

## ¿Y los servidores de la nube?
Los grandes proveedores diseñan sus propios servidores, más **sencillos y baratos**, sin piezas innecesarias (ni siquiera carcasa en algunos casos), porque compran cientos de miles. Su estrategia: en lugar de que cada máquina sea perfecta, tener **tantas** que, si una falla, otra toma su lugar al instante.`,
      ej: { tit: "Cuántos servidores caben", txt: `Un rack de 42U con servidores de 1U:
- Reserva 2U para los switches de red → quedan 40U.
- 40 servidores × 2 procesadores × 64 núcleos = **5 120 núcleos** en un solo armario.
- Un centro de datos grande tiene **miles de racks**.` },
      vida: "Tu computadora probablemente no tiene memoria ECC ni discos duplicados: por eso tus respaldos son tan importantes (lección 12.4).",
      err: ["Creer que RAID sustituye a los respaldos.", "Pensar que los servidores tienen pantalla y teclado.", "Imaginar que los servidores de la nube son súper computadoras únicas: son miles de máquinas sencillas y reemplazables."],
      ejer: [["¿Cuánto mide 1U?", "4,45 cm (1,75 pulgadas)."], ["¿Para qué sirven dos fuentes de poder?", "Para que el servidor siga funcionando si una fuente o un circuito eléctrico falla."], ["¿Qué protege RAID y qué no?", "Protege contra la falla de un disco; no protege contra borrados accidentales, ransomware ni desastres: para eso se necesitan respaldos."]],
      quiz: [
        { t: "om", p: "¿Cómo se llaman los armarios donde se atornillan los servidores?", o: ["Racks", "Routers", "Módems", "Cajones"], c: 0, e: "Miden 19 pulgadas de ancho y unas 42U de alto." },
        { t: "om", p: "¿Qué tiene de especial la memoria ECC?", o: ["Detecta y corrige errores en los bits", "Es más bonita", "No necesita electricidad", "Guarda fotos"], c: 0, e: "Evita que un bit alterado corrompa datos." },
        { t: "vf", p: "RAID sustituye a los respaldos.", c: false, e: "RAID protege contra la falla de un disco, no contra borrados o ransomware." },
        { t: "om", p: "¿Qué significa que un disco sea intercambiable en caliente?", o: ["Que se puede cambiar sin apagar el servidor", "Que se calienta mucho", "Que es de metal", "Que se instala en verano"], c: 0, e: "Así no se detiene el servicio." },
        { t: "om", p: "¿Por qué los servidores tienen dos tarjetas de red?", o: ["Por si una falla", "Para tener dos pantallas", "Para conectar dos teclados", "Por decoración"], c: 0, e: "Redundancia." }
      ],
      res: ["Los servidores van en racks; se miden en unidades U.", "Tienen muchos núcleos, mucha memoria ECC y discos intercambiables en caliente.", "Duplican fuentes, red y discos (RAID).", "RAID no sustituye a los respaldos.", "La nube usa miles de servidores sencillos y reemplazables."]
    },
    {
      id: "10-3", t: "Sistemas operativos de servidor", d: "Linux y Windows Server; por qué casi todo internet corre en Linux.", min: 30,
      preg: "Tu computadora usa Windows o macOS, tu celular Android o iOS. ¿Qué sistema operativo usan los servidores que te atienden?",
      obj: ["Identificar los sistemas operativos de servidor más comunes.", "Explicar por qué Linux domina en internet.", "Reconocer los programas servidor más usados."],
      txt: `Un **sistema operativo** es el programa base que administra el hardware y permite ejecutar otros programas. En los servidores, los más usados son:

## Linux
**Linux** es un sistema operativo de **código abierto**, creado en **1991** por el estudiante finlandés **Linus Torvalds** y desarrollado desde entonces por miles de personas y empresas. Existen muchas **distribuciones** (versiones) como Ubuntu, Debian, Red Hat o Rocky Linux.

Domina el mundo de los servidores:
- La gran mayoría de los **servidores web** y de las máquinas de la **nube** usan Linux.
- **Todas** las 500 supercomputadoras más potentes del mundo usan Linux desde 2017 {dato} (lista TOP500).
- **Android**, el sistema de la mayoría de los celulares, usa el núcleo de Linux.

¿Por qué?
1. **Gratis** y sin licencias por máquina: importa cuando tienes cientos de miles.
2. **Código abierto:** se puede revisar, adaptar y corregir.
3. **Estable** y eficiente: puede funcionar meses sin reiniciarse y sin interfaz gráfica.
4. **Se administra con comandos** por la red, fácil de automatizar.

## Windows Server
De Microsoft, con licencia de pago. Es común en **empresas** que usan programas de Microsoft (directorios de usuarios, correo corporativo, bases de datos de ciertos fabricantes).

## Otros
Sistemas tipo Unix como FreeBSD, usados en algunos servidores y en equipos de red.

## Los programas servidor más conocidos
| Función | Programas comunes |
|---|---|
| Servidor web | **Nginx**, **Apache**, servidores incluidos en lenguajes como Node.js |
| Bases de datos | PostgreSQL, MySQL/MariaDB, SQL Server, MongoDB |
| Correo | Postfix, Exim (envío); Dovecot (lectura) |
| DNS | BIND, Unbound, PowerDNS |

Muchos de ellos también son **código abierto**: internet se construyó en buena medida con software libre compartido.

## Sin ventanas
En un servidor Linux normalmente **no hay escritorio ni ventanas**: se trabaja escribiendo comandos en una **terminal**, a distancia por SSH. Por ejemplo:
\`\`\`
$ df -h        ← ¿cuánto espacio queda en los discos?
$ top          ← ¿qué programas usan más procesador?
$ systemctl restart nginx   ← reiniciar el servidor web
\`\`\``,
      ej: { tit: "¿Qué hay detrás de una página?", txt: `Una página de noticias típica funciona así:
- **Sistema operativo:** Linux (Ubuntu).
- **Servidor web:** Nginx, que entrega las páginas y las imágenes.
- **Aplicación:** un programa que arma cada nota con datos de…
- **Base de datos:** PostgreSQL, donde están guardadas las noticias.
Todo eso es software de código abierto y gratuito.` },
      vida: "Tu celular Android usa el núcleo Linux, el mismo que la mayoría de los servidores de internet. Así de extendido está.",
      err: ["Pensar que los servidores usan el mismo sistema que tu computadora de casa.", "Creer que «código abierto» significa inseguro: muchas personas revisan el código y corrigen fallas.", "Pensar que siempre hay que pagar licencias para tener un servidor."],
      ejer: [["¿Quién creó Linux y en qué año?", "Linus Torvalds, en 1991."], ["Da dos razones por las que Linux domina en los servidores.", "Es gratis y de código abierto, estable, eficiente y fácil de administrar y automatizar por comandos."], ["Nombra dos programas de servidor web.", "Nginx y Apache."]],
      quiz: [
        { t: "om", p: "¿Qué sistema operativo usa la mayoría de los servidores de internet?", o: ["Linux", "macOS", "iOS", "Ninguno"], c: 0, e: "Por ser libre, estable y fácil de automatizar." },
        { t: "om", p: "¿Qué sistema de celular usa el núcleo de Linux?", o: ["Android", "iOS", "Ninguno", "Todos"], c: 0, e: "Android se basa en el núcleo Linux." },
        { t: "vf", p: "Linux es de código abierto.", c: true, e: "Cualquiera puede ver y mejorar su código." },
        { t: "om", p: "¿Qué es Nginx?", o: ["Un programa de servidor web", "Un antivirus", "Una red social", "Un cable"], c: 0, e: "Junto con Apache, de los más usados." },
        { t: "om", p: "¿Cómo se administra normalmente un servidor Linux?", o: ["Con comandos en una terminal, a distancia", "Con un control de videojuegos", "Solo con el ratón", "No se administra"], c: 0, e: "Por SSH, sin interfaz gráfica." }
      ],
      res: ["Linux (1991, Linus Torvalds) domina en servidores y en la nube.", "Es gratis, de código abierto, estable y automatizable.", "Windows Server se usa en muchas empresas.", "Nginx, Apache, PostgreSQL y MySQL son programas servidor comunes.", "Los servidores se manejan con comandos, sin ventanas."]
    },
    {
      id: "10-4", e: true, t: "Tipos de servidores", d: "Web, correo, archivos, bases de datos, juegos y DNS.", min: 35,
      preg: "Para que puedas pedir comida por una app, ¿cuántos tipos distintos de servidores crees que intervienen?",
      obj: ["Clasificar los servidores según el servicio que ofrecen.", "Describir lo que hace cada tipo.", "Analizar cómo colaboran varios servidores en un mismo servicio."],
      txt: `Los servidores se nombran según el **servicio** que ofrecen. Un mismo servicio grande (una red social, una tienda, un banco) usa **muchos tipos a la vez**.

| Tipo | Qué hace | Ejemplo cotidiano |
|---|---|---|
| **Servidor web** | Entrega páginas, imágenes y archivos por HTTP(S) | abrir cualquier sitio |
| **Servidor de aplicaciones** | Ejecuta la lógica: calcula, decide, arma respuestas | calcular el total de tu carrito |
| **Servidor de API** | Responde a las apps con datos (no páginas) | la app del clima pide el pronóstico |
| **Servidor de base de datos** | Guarda y busca información organizada | tu saldo, tus mensajes, tu historial |
| **Servidor de archivos / almacenamiento** | Guarda archivos grandes | tus fotos en la nube |
| **Servidor de correo** | Envía y recibe correos (SMTP, IMAP) | tu correo |
| **Servidor DNS** | Traduce nombres a direcciones | cualquier conexión |
| **Servidor de juegos** | Coordina partidas en tiempo real | juegos en línea |
| **Servidor de streaming** | Entrega audio y video en fragmentos | series y música |
| **Servidor de autenticación** | Verifica quién eres (inicio de sesión, verificación en dos pasos) | «Iniciar sesión con…» |

## Un pedido de comida, por dentro
1. Abres la app: un **servidor de API** te envía restaurantes cercanos, consultando un **servidor de base de datos**.
2. Las fotos de los platillos llegan desde una **CDN** (servidores de archivos cercanos, lección 7.8).
3. Inicias sesión: un **servidor de autenticación** te reconoce.
4. Pagas: un **servidor de pagos** habla con tu banco.
5. Te llega un correo de confirmación: un **servidor de correo**.
6. Una **notificación** llega a tu celular a través de los servidores de notificaciones de tu sistema operativo.
7. Mapas en tiempo real del repartidor: otro servicio más.

Una sola acción tuya pone a trabajar **decenas de servidores** en varios centros de datos.

## Arquitectura en capas
Los servicios grandes separan los papeles: unos servidores solo atienden peticiones web, otros solo calculan y otros solo guardan datos. Así cada parte puede **crecer por separado** según la demanda, y una falla en una no tumba a las demás. A esta forma de dividir en piezas pequeñas e independientes se le llama a veces **microservicios**.`,
      ej: { tit: "Clasificar servidores", txt: `| Acción | Servidores que intervienen |
|---|---|
| Ver una foto en una red social | API, base de datos (quién la publicó, comentarios), almacenamiento/CDN (la imagen) |
| Enviar un correo con adjunto | servidor de correo (SMTP), almacenamiento, DNS (registro MX) |
| Jugar una partida en línea | autenticación, servidor de juego, base de datos (tu nivel) |` },
      sim: "S14",
      vida: "Cuando una app funciona a medias (carga el texto pero no las imágenes, o muestra el menú pero no deja pagar), es que falló un tipo de servidor y los demás siguen funcionando.",
      err: ["Pensar que una app usa un solo servidor.", "Confundir servidor web con base de datos: uno entrega páginas, el otro guarda información.", "Creer que si falla una parte de un servicio, todo está caído."],
      ejer: [["¿Qué diferencia hay entre un servidor web y uno de API?", "El web entrega páginas para el navegador; el de API entrega datos (normalmente en formato JSON) para que una app los muestre."], ["¿Qué servidor guarda tu saldo bancario?", "Un servidor de base de datos."], ["¿Qué son los microservicios?", "Dividir un servicio en piezas pequeñas e independientes, cada una en sus servidores, que pueden crecer y fallar por separado."]],
      quiz: [
        { t: "rel", p: "Relaciona cada tipo de servidor con lo que hace.", pares: [["Web", "Entrega páginas"], ["Base de datos", "Guarda información organizada"], ["Autenticación", "Verifica quién eres"], ["Juegos", "Coordina partidas en tiempo real"]], e: "Cada uno se especializa." },
        { t: "om", p: "¿Qué servidor responde a una app con datos (no páginas)?", o: ["Servidor de API", "Servidor DNS", "Servidor de correo", "Servidor de impresión"], c: 0, e: "Las apps piden datos a una API." },
        { t: "vf", p: "Una sola acción en una app puede poner a trabajar decenas de servidores.", c: true, e: "API, bases de datos, CDN, pagos, correo, notificaciones…" },
        { t: "om", p: "La app carga el menú pero no deja pagar. ¿Qué probablemente falló?", o: ["El servicio de pagos", "Todo internet", "Tu pantalla", "El DNS de tu casa"], c: 0, e: "Los demás servicios siguen funcionando." },
        { t: "om", p: "¿De dónde suelen venir las imágenes de una app grande?", o: ["De una CDN", "Del celular de otra persona", "Del servidor DNS", "Del router de tu casa"], c: 0, e: "Copias cercanas en servidores de archivos." }
      ],
      res: ["Los servidores se nombran por su servicio: web, API, base de datos, archivos, correo, DNS, juegos…", "Un servicio grande usa muchos tipos a la vez.", "Una acción tuya activa decenas de servidores.", "Separar en capas o microservicios permite crecer y fallar por partes.", "Una falla parcial explica que una app funcione a medias."]
    },
    {
      id: "10-5", t: "Bases de datos", d: "Tablas y consultas: dónde viven tus mensajes y tus fotos.", min: 35,
      preg: "Tu red social sabe al instante quiénes son tus amigos, qué publicaste hace cinco años y cuántos «me gusta» tiene cada foto. ¿Dónde guarda todo eso?",
      obj: ["Explicar qué es una base de datos y para qué sirve.", "Leer una tabla y una consulta sencilla.", "Distinguir bases de datos relacionales y no relacionales."],
      txt: `Una **base de datos** es un sistema para **guardar información organizada** y **buscarla rápido**. Casi todo lo que haces en internet termina en una: tu perfil, tus mensajes, tus compras, tus fotos (o al menos los datos de dónde están guardadas).

## Tablas: como hojas de cálculo gigantes
Las bases de datos **relacionales** guardan la información en **tablas** con columnas y filas:

**Tabla «usuarios»**
| id | nombre | ciudad |
|---|---|---|
| 1 | Ana | Lima |
| 2 | Luis | Quito |

**Tabla «publicaciones»**
| id | id_usuario | texto | fecha |
|---|---|---|---|
| 501 | 1 | ¡Hola, mundo! | 2026-03-02 |
| 502 | 2 | Mi primer viaje | 2026-03-05 |

La columna **id_usuario** **relaciona** cada publicación con su autor. Por eso se llaman relacionales.

## Consultas: preguntarle a la base de datos
Para pedir información se usa un lenguaje llamado **SQL**. Por ejemplo, «dame las publicaciones de Ana»:
\`\`\`
SELECT texto, fecha
FROM publicaciones
WHERE id_usuario = 1;
\`\`\`
La base de datos usa **índices** (como el índice de un libro) para encontrar la respuesta entre **millones** de filas en milisegundos.

## Bases de datos no relacionales
Algunos servicios necesitan guardar datos con formas muy variables o a escalas gigantescas. Para eso hay bases de datos **no relacionales** (llamadas *NoSQL*): de documentos (cada registro es como una ficha flexible), de clave-valor (muy rápidas, como un diccionario), de grafos (ideales para redes de amigos)…

## Lo que una buena base de datos garantiza
1. **No perder datos** aunque se vaya la luz a la mitad de una operación.
2. **Coherencia:** si transfieres dinero, se resta de una cuenta y se suma a otra **o no pasa nada**: nunca la mitad. A eso se le llama **transacción**.
3. **Acceso de muchos a la vez** sin que se mezclen los cambios.
4. **Copias:** se duplican en varios servidores (réplicas) y se respaldan.

## Tus datos y la seguridad
Las bases de datos guardan información muy sensible. Cuando se habla de una **fuga de datos** (lección 20.7), casi siempre alguien logró copiar una base de datos. Por eso las contraseñas deben guardarse **cifradas con hash**, nunca en texto (lección 22.8).`,
      ej: { tit: "Una transferencia como transacción", txt: `Transfieres 500 pesos de tu cuenta a la de tu amigo:
1. INICIO de la transacción.
2. Restar 500 a tu cuenta.
3. Sumar 500 a la de tu amigo.
4. CONFIRMAR.

Si el servidor se apaga entre el paso 2 y el 3, la base de datos **deshace** el paso 2 al reiniciar: el dinero no desaparece. O se hace todo, o no se hace nada.` },
      vida: "Cuando una app te pide «revisa tus datos antes de confirmar», está a punto de guardar esa información en una base de datos. Lo que escribes ahí puede quedar guardado muchos años.",
      err: ["Pensar que las bases de datos guardan solo números: guardan texto, fechas, ubicaciones y referencias a archivos.", "Creer que una base de datos es una hoja de cálculo cualquiera: está hecha para millones de datos y muchos usuarios a la vez.", "Pensar que las empresas guardan las contraseñas tal cual: las buenas guardan solo su hash."],
      ejer: [["¿Qué es una base de datos relacional?", "Una que guarda la información en tablas relacionadas entre sí por columnas comunes (como id_usuario)."], ["¿Qué es una transacción?", "Un grupo de operaciones que se hacen todas o ninguna, para mantener los datos coherentes."], ["¿Para qué sirve un índice en una base de datos?", "Para encontrar datos rápido sin revisar todas las filas, como el índice de un libro."]],
      quiz: [
        { t: "om", p: "¿Cómo organizan los datos las bases de datos relacionales?", o: ["En tablas relacionadas", "En carpetas de fotos", "En correos", "Al azar"], c: 0, e: "Filas y columnas, relacionadas por identificadores." },
        { t: "om", p: "¿Qué lenguaje se usa para consultar bases de datos relacionales?", o: ["SQL", "HTML", "CSS", "MP3"], c: 0, e: "Por ejemplo: SELECT … FROM … WHERE …" },
        { t: "vf", p: "En una transacción bancaria bien hecha, si el sistema falla a la mitad, el dinero puede quedarse «en el aire».", c: false, e: "La transacción se deshace: todo o nada." },
        { t: "om", p: "¿Qué tipo de base de datos es ideal para redes de amigos?", o: ["De grafos", "De imágenes", "De audio", "Ninguna"], c: 0, e: "Modela conexiones entre personas." },
        { t: "om", p: "En una fuga de datos, ¿qué suele haber robado el atacante?", o: ["Una copia de una base de datos", "Un cable", "Un router", "Una antena"], c: 0, e: "Por eso deben protegerse y cifrarse los datos sensibles." }
      ],
      res: ["Una base de datos guarda información organizada y la busca rápido.", "Las relacionales usan tablas y el lenguaje SQL.", "Las no relacionales (NoSQL) son flexibles y escalan mucho.", "Las transacciones garantizan «todo o nada».", "Las fugas de datos suelen ser copias de bases de datos."]
    },
    {
      id: "10-6", t: "Máquinas virtuales y contenedores", d: "Un servidor físico, muchos servidores virtuales.", min: 40,
      preg: "Si un servidor físico tiene 128 núcleos y una página pequeña solo necesita 2, ¿se desperdicia todo lo demás?",
      obj: ["Explicar qué es la virtualización y una máquina virtual.", "Describir qué es un contenedor y en qué se diferencia de una máquina virtual.", "Relacionar la virtualización con la nube."],
      txt: `Antes, cada servicio solía tener **su propio servidor físico**, que muchas veces trabajaba al 10 o 15 % de su capacidad. Era un desperdicio de dinero, espacio y electricidad. La solución fue la **virtualización**.

## Máquinas virtuales
Un programa llamado **hipervisor** se instala en el servidor físico y lo «reparte» en varias **máquinas virtuales** (VM). Cada VM:
- Cree que es una computadora completa, con su procesador, memoria, disco y red **virtuales**.
- Tiene **su propio sistema operativo** (puede haber Linux en una y Windows en otra).
- Está **aislada** de las demás: si una falla o se infecta, las otras no se enteran.

Ventajas:
1. **Aprovechamiento:** un servidor físico atiende a decenas de VM.
2. **Flexibilidad:** se crea una VM nueva en minutos, sin comprar hardware.
3. **Movilidad:** una VM se puede **mover** a otro servidor físico, incluso sin apagarla, por ejemplo para darle mantenimiento al primero.
4. **Copias instantáneas:** se guarda el estado completo de una VM antes de un cambio riesgoso.

**La nube se basa en esto:** cuando «rentas un servidor» en la nube (IaaS, lección 13.3), en realidad obtienes una máquina virtual en un servidor físico que compartes con otros clientes, sin verlos.

## Contenedores: más ligeros todavía
Un **contenedor** empaqueta una aplicación **con todo lo que necesita** (bibliotecas, configuración), pero **comparte** el sistema operativo del anfitrión en lugar de traer uno propio.
- Ocupan mucho menos y arrancan en **segundos**.
- Se ejecutan igual en la laptop del programador, en el servidor de pruebas y en la nube: se acaba el «en mi computadora sí funcionaba».
- Herramientas populares: **Docker** (2013) para crearlos y **Kubernetes** (2014) para administrar miles de ellos en muchos servidores.

| | Máquina virtual | Contenedor |
|---|---|---|
| Incluye | sistema operativo completo | solo la aplicación y sus dependencias |
| Tamaño | gigabytes | megabytes |
| Arranque | minutos | segundos |
| Aislamiento | muy fuerte | fuerte, pero comparten el núcleo |

## La analogía del edificio
- **Servidor físico sin virtualizar:** una casa para una sola familia, aunque use dos cuartos.
- **Máquinas virtuales:** un edificio de departamentos: cada uno con su cocina, baño y puerta (su sistema operativo).
- **Contenedores:** cuartos en una casa compartida: cada quien con su espacio cerrado, pero compartiendo la cocina (el núcleo del sistema).`,
      ej: { tit: "Aprovechar un servidor", txt: `Un servidor físico de 64 núcleos y 512 GB de RAM.
- **Sin virtualizar:** una tienda en línea pequeña lo usa al 8 %.
- **Con VM:** se crean 20 máquinas virtuales de 2 a 4 núcleos para 20 clientes distintos, y el servidor trabaja al 60 %.
- **Con contenedores:** caben cientos de aplicaciones pequeñas.` },
      vida: "Algunas personas usan máquinas virtuales en su computadora para probar otro sistema operativo o abrir archivos sospechosos sin arriesgar su sistema principal.",
      err: ["Pensar que un servidor de la nube es una máquina física solo para ti: normalmente es una VM.", "Creer que los contenedores y las VM son lo mismo: los contenedores no incluyen sistema operativo propio.", "Pensar que la virtualización hace las cosas más lentas siempre: la pérdida es pequeña y el ahorro enorme."],
      ejer: [["¿Qué hace un hipervisor?", "Reparte un servidor físico en varias máquinas virtuales aisladas."], ["Da dos diferencias entre una VM y un contenedor.", "La VM incluye un sistema operativo completo y es más pesada; el contenedor comparte el sistema del anfitrión, es más ligero y arranca en segundos."], ["¿Por qué la virtualización es la base de la nube?", "Porque permite repartir servidores físicos entre muchos clientes y crear servidores virtuales en minutos."]],
      quiz: [
        { t: "om", p: "¿Qué programa reparte un servidor físico en máquinas virtuales?", o: ["El hipervisor", "El navegador", "El DNS", "El antivirus"], c: 0, e: "Crea computadoras virtuales aisladas." },
        { t: "om", p: "¿Qué ventaja tienen los contenedores frente a las máquinas virtuales?", o: ["Son más ligeros y arrancan en segundos", "Tienen su propio sistema operativo completo", "No necesitan servidor", "Funcionan sin electricidad"], c: 0, e: "Comparten el núcleo del sistema anfitrión." },
        { t: "vf", p: "Cuando rentas un servidor en la nube, normalmente obtienes una máquina virtual.", c: true, e: "En un servidor físico compartido." },
        { t: "om", p: "¿Para qué sirve Kubernetes?", o: ["Para administrar miles de contenedores en muchos servidores", "Para editar fotos", "Para enviar correos", "Para medir el ping"], c: 0, e: "Orquesta contenedores." },
        { t: "om", p: "En la analogía del edificio, las máquinas virtuales son…", o: ["departamentos con su propia cocina", "una sola casa", "un parque", "un estacionamiento"], c: 0, e: "Cada una con su propio sistema operativo." }
      ],
      res: ["La virtualización reparte un servidor físico en varias VM aisladas.", "Cada VM tiene su propio sistema operativo.", "Los contenedores empaquetan apps y comparten el núcleo: más ligeros.", "Docker y Kubernetes son herramientas populares de contenedores.", "La nube se basa en la virtualización."]
    },
    {
      id: "10-7", t: "Escalar: balanceadores de carga", d: "Qué pasa cuando millones entran a la vez, como en una venta de boletos.", min: 35,
      preg: "Salen a la venta los boletos de un concierto y un millón de personas entran al mismo segundo. ¿Por qué a veces la página se cae y otras no?",
      obj: ["Distinguir escalar verticalmente y horizontalmente.", "Explicar cómo funciona un balanceador de carga.", "Describir estrategias para soportar picos de demanda."],
      txt: `Un solo servidor, por potente que sea, tiene un límite: puede atender cierto número de peticiones por segundo. Cuando la demanda crece, hay que **escalar**.

## Dos formas de escalar
- **Vertical** (hacia arriba): cambiar el servidor por uno **más grande** (más núcleos, más memoria). Es sencillo, pero tiene un techo y, si ese único servidor falla, se cae todo.
- **Horizontal** (hacia los lados): agregar **más servidores** iguales que trabajan en paralelo. No tiene techo práctico y, si uno falla, los demás siguen. Es lo que hacen los servicios grandes.

## El balanceador de carga
Para escalar horizontalmente hace falta alguien que **reparta** las peticiones: el **balanceador de carga**. Es como la persona que en un banco dice «pase a la caja 3».
1. Todos los usuarios se conectan a la dirección del balanceador.
2. El balanceador envía cada petición a uno de los servidores disponibles: **por turnos**, al que tiene **menos trabajo** o al más cercano.
3. Revisa constantemente la **salud** de cada servidor: si uno deja de responder, deja de enviarle peticiones.

## Escalado automático
En la nube se puede configurar que, cuando la carga sube (por ejemplo, el procesador pasa del 70 %), se **creen servidores nuevos automáticamente** en minutos, y cuando baja, se apaguen para no pagar de más (lección 13.2).

## Picos extremos: la venta de boletos
Algunos eventos generan picos tan grandes y repentinos que ni siquiera el escalado automático alcanza a reaccionar. Estrategias:
- **Fila virtual:** te ponen en una «sala de espera» y te dejan entrar por turnos.
- **CDN** para todo el contenido que no cambia (imágenes, estilos), así los servidores solo atienden lo indispensable.
- **Cachés** en memoria para no consultar la base de datos a cada rato.
- **Preparar capacidad** con anticipación si se sabe que habrá un pico.
- Limitar a cada usuario un número de peticiones por segundo (contra programas automáticos que compran todo).

## El cuello de botella se mueve
Agregar servidores web no sirve si todos esperan a **una sola base de datos** saturada. Escalar bien significa encontrar y ampliar cada cuello de botella: servidores, base de datos, red, pagos…`,
      ej: { tit: "Cuántos servidores hacen falta", txt: `Cada servidor de una tienda atiende **500 peticiones por segundo**. En la venta de boletos llegan **60 000 por segundo**.
- 60 000 ÷ 500 = **120 servidores**.
- Con margen del 25 % (por si alguno falla): **150 servidores**.
- Y la base de datos debe aguantar también: quizá con réplicas de lectura y una fila virtual.

Pruébalo en la simulación de abajo.` },
      sim: "S14",
      vida: "Cuando entres a una «fila virtual» para comprar boletos, no recargues la página: perderías tu lugar. Esa fila existe para que el sitio no se caiga.",
      err: ["Pensar que basta con un servidor más grande para cualquier demanda.", "Creer que más servidores web resuelven todo aunque la base de datos esté saturada.", "Recargar sin parar una página saturada: empeora la carga."],
      ejer: [["¿Qué diferencia hay entre escalar vertical y horizontalmente?", "Vertical: un servidor más grande. Horizontal: más servidores en paralelo."], ["¿Qué hace un balanceador de carga?", "Reparte las peticiones entre varios servidores y deja de enviar a los que fallan."], ["Si cada servidor atiende 200 peticiones/s y llegan 10 000/s, ¿cuántos necesitas sin margen?", "10 000 ÷ 200 = 50 servidores."]],
      quiz: [
        { t: "om", p: "Escalar horizontalmente significa…", o: ["agregar más servidores", "comprar un servidor más alto", "poner el servidor acostado", "reducir los usuarios"], c: 0, e: "Más máquinas en paralelo." },
        { t: "om", p: "¿Qué hace un balanceador si un servidor deja de responder?", o: ["Deja de enviarle peticiones", "Lo apaga para siempre", "Apaga todo el sitio", "Nada"], c: 0, e: "Revisa la salud de cada servidor." },
        { t: "num", p: "Cada servidor atiende 400 peticiones por segundo. ¿Cuántos se necesitan para 20 000 peticiones por segundo (sin margen)?", r: 50, tol: 0, e: "20 000 ÷ 400 = 50." },
        { t: "vf", p: "Agregar servidores web siempre resuelve la lentitud, aunque la base de datos esté saturada.", c: false, e: "El cuello de botella estaría en la base de datos." },
        { t: "om", p: "¿Para qué sirve una fila virtual en una venta de boletos?", o: ["Para dejar entrar a los usuarios por turnos y que el sitio no se caiga", "Para cobrar más", "Para cerrar la tienda", "Para borrar cuentas"], c: 0, e: "Controla el pico de demanda." }
      ],
      res: ["Escalar vertical: servidor más grande; horizontal: más servidores.", "El balanceador reparte peticiones y evita servidores caídos.", "En la nube se escala automáticamente según la carga.", "Picos extremos: filas virtuales, CDN, cachés y preparación.", "Hay que ampliar cada cuello de botella, incluida la base de datos."]
    },
    {
      id: "10-8", t: "Un servidor en casa", d: "Raspberry Pi, NAS y servidor de juegos; riesgos de abrir puertos.", min: 30,
      preg: "¿Podrías tener tu propio servidor en casa para guardar las fotos de la familia o jugar con tus amigos? ¿Qué tendrías que cuidar?",
      obj: ["Reconocer opciones de servidor doméstico.", "Identificar usos razonables de un servidor en casa.", "Evaluar los riesgos de exponer un servidor doméstico a internet."],
      txt: `No hace falta un centro de datos para tener un servidor: cualquier computadora con el programa adecuado puede serlo. Algunas opciones populares en casa:

## Opciones
- **NAS** (almacenamiento conectado a la red): una cajita con uno o varios discos que guarda los archivos de toda la familia, hace respaldos de las computadoras y puede reproducir películas en la tele. Muchos permiten RAID (lección 10.2).
- **Raspberry Pi**: una computadora del tamaño de una tarjeta, creada en **2012** en el Reino Unido para enseñar programación. Consume muy poca electricidad y se usa como servidor web de pruebas, bloqueador de anuncios para toda la red, servidor de domótica (M24) o servidor de juegos pequeño.
- **Una computadora vieja** con Linux instalado.
- **Servidores de juegos**: algunos juegos permiten que un jugador hospede la partida para sus amigos.

## Usos razonables
1. **Respaldo local** de las fotos y documentos de la familia (una de las copias de la regla 3-2-1, lección 12.4).
2. **Aprender:** practicar Linux, servidores web y redes sin pagar nube.
3. **Domótica** que funcione aunque se caiga internet.
4. **Compartir** archivos dentro de casa.

## Los riesgos de abrirlo a internet
Dentro de tu red local, un servidor casero está relativamente protegido por el NAT del router (lección 4.6). Si lo **abres a internet** (con reenvío de puertos, para entrar desde fuera o que entren tus amigos), cambia todo:
- Programas automáticos **escanean** internet todo el día buscando puertos abiertos y servicios con fallas conocidas.
- Si el servidor tiene una contraseña débil o software sin actualizar, puede ser **tomado** y usado para atacar a otros, minar criptomonedas o espiar tu red.
- Muchos NAS fueron atacados con **ransomware** precisamente por estar expuestos a internet {dato} (avisos de fabricantes, 2019–2024).

## Si de verdad necesitas acceso desde fuera
1. **Mantén todo actualizado** (sistema y programas).
2. Usa **contraseñas largas** y, si se puede, verificación en dos pasos.
3. Prefiere una **VPN** hacia tu casa en lugar de abrir muchos puertos (lección 23.3).
4. Abre **solo** el puerto indispensable y nunca el de administración.
5. Pon el servidor en una **red separada** (como la de invitados) si es posible.
6. ¡Ten **respaldos** de lo que guardas ahí!

> Para la mayoría de las personas, un servidor casero **sin exponer a internet** es seguro y útil; exponerlo requiere conocimientos y mantenimiento constante.`,
      ej: { tit: "Un NAS familiar bien configurado", txt: `- Dos discos de 4 TB en RAID 1 (espejo): si uno falla, el otro tiene todo.
- Respaldo automático de las fotos de los celulares de la familia cada noche, por wifi.
- Una copia semanal cifrada a la nube (la copia «fuera de casa» de la regla 3-2-1).
- **No** expuesto a internet: para ver fotos fuera de casa se usa la app del fabricante con verificación en dos pasos o una VPN.
- Actualizaciones automáticas activadas.` },
      vida: "Si en casa tienen un NAS o una cámara con «acceso remoto», revisa (con permiso) que tenga actualizaciones automáticas y una contraseña que no sea la de fábrica.",
      err: ["Abrir puertos en el router sin entender qué expones.", "Usar la contraseña de fábrica en un NAS o una cámara.", "Pensar que RAID en el NAS es un respaldo completo."],
      ejer: [["¿Qué es un NAS?", "Un aparato de almacenamiento conectado a la red que guarda archivos para toda la casa."], ["¿Por qué es riesgoso exponer un servidor casero a internet?", "Porque programas automáticos buscan servicios abiertos con fallas o contraseñas débiles para tomarlos."], ["Da tres medidas si necesitas acceso desde fuera.", "Mantener todo actualizado, contraseñas largas y 2FA, usar una VPN en lugar de abrir puertos, abrir solo lo indispensable, red separada y respaldos."]],
      quiz: [
        { t: "om", p: "¿Para qué se creó originalmente la Raspberry Pi?", o: ["Para enseñar programación", "Para minar criptomonedas", "Para jugar videojuegos de última generación", "Para reemplazar centros de datos"], c: 0, e: "En 2012, en el Reino Unido." },
        { t: "om", p: "¿Cuál es la forma más segura de acceder a tu servidor casero desde fuera?", o: ["Una VPN hacia tu casa", "Abrir todos los puertos", "Desactivar la contraseña", "Publicar la IP en redes"], c: 0, e: "Evita exponer servicios directamente." },
        { t: "vf", p: "Programas automáticos recorren internet buscando servidores con puertos abiertos y fallas conocidas.", c: true, e: "Por eso exponer un servidor requiere cuidado." },
        { t: "om", p: "¿Qué ataque ha afectado a muchos NAS expuestos a internet?", o: ["Ransomware", "Lluvia ácida", "Interferencia del microondas", "Ninguno"], c: 0, e: "Cifraron los archivos y pidieron rescate." },
        { t: "om", p: "¿Qué uso de un servidor casero es seguro y útil?", o: ["Respaldo local de las fotos sin exponerlo a internet", "Guardar contraseñas en un archivo de texto abierto a internet", "Usar la contraseña de fábrica", "Abrirlo a todo el mundo sin actualizar"], c: 0, e: "Es una de las copias de la regla 3-2-1." }
      ],
      res: ["NAS, Raspberry Pi o una PC vieja pueden ser servidores en casa.", "Usos útiles: respaldo local, aprender, domótica, compartir archivos.", "Dentro de la red local está relativamente protegido.", "Exponerlo a internet lo vuelve blanco de escaneos y ataques.", "Si lo necesitas: actualizar, contraseñas fuertes, VPN y respaldos."]
    }
  ]
});
