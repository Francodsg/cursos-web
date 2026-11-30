// M5. Protocolos y capas
registrarModulo({
  id: "m5", n: 5, nivel: 2, titulo: "Protocolos y capas", quizMin: 30, quizN: 20,
  objetivo: "Explicar qué es un protocolo, el modelo de capas y el papel de TCP, UDP, HTTP, HTTPS y BGP.",
  clave: "protocolo capas tcp udp http https tls bgp osi encapsular rfc ietf",
  actividades: ["**El saludo TCP con tarjetas:** con dos compañeros (o tú solo con tres tarjetas) representa SYN, SYN-ACK y ACK, y luego envía un «mensaje» en tres tarjetas numeradas. Pierde una a propósito: ¿cómo se da cuenta el receptor?", "**Revisa el candado** en 5 sitios que uses: toca el ícono junto a la dirección y mira a nombre de quién está el certificado y quién lo emitió.", "En la simulación [S7](#/simulacion/S7), compara TCP y UDP con 20 % de pérdida: ¿cuál termina antes y cuál entrega todo?"],
  sims: ["S6", "S7"], herr: [],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas de ordenar capas y pasos del saludo TCP. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena las capas del modelo TCP/IP de la más cercana al usuario a la más cercana al cable.", o: ["Aplicación", "Transporte", "Internet (red)", "Acceso a la red"], e: "Aplicación → transporte → internet → acceso a la red.", lec: "5-2" },
    { t: "ord", p: "Ordena el saludo de tres vías de TCP.", o: ["SYN", "SYN-ACK", "ACK"], e: "Pregunta, respuesta con confirmación y confirmación final.", lec: "5-3" },
    { t: "rel", p: "Relaciona cada protocolo con su función.", pares: [["DHCP", "Dar direcciones IP automáticamente"], ["DNS", "Traducir nombres a direcciones IP"], ["SSH", "Acceso remoto cifrado"], ["NTP", "Sincronizar la hora"]], e: "Cada protocolo resuelve un problema concreto.", lec: "5-7" },
    { t: "om", p: "¿Qué código de respuesta HTTP significa «no encontrado»?", o: ["200", "301", "404", "500"], c: 2, e: "404: el recurso no existe en el servidor.", lec: "5-5" },
    { t: "vf", p: "Un sitio con candado (HTTPS) puede ser un sitio de phishing.", c: true, e: "El candado solo garantiza que la conexión va cifrada con ese dominio, no que el dueño sea honesto.", lec: "5-6" },
    { t: "om", p: "¿Qué protocolo usan los videojuegos en línea para enviar posiciones rápidamente, aunque se pierda alguna?", o: ["TCP", "UDP", "SMTP", "FTP"], c: 1, e: "UDP no espera confirmaciones: prioriza la rapidez.", lec: "5-4" }
  ],
  lecciones: [
    {
      id: "5-1", e: true, t: "Qué es un protocolo", d: "Reglas acordadas: el ejemplo de una llamada telefónica.", min: 30,
      preg: "Cuando contestas el teléfono dices «¿Bueno?» o «¿Diga?», y al colgar «adiós». ¿Qué pasaría si cada persona usara reglas distintas?",
      obj: ["Definir qué es un protocolo de comunicación.", "Reconocer los elementos de un protocolo: formato, orden y reacciones.", "Explicar por qué los estándares abiertos permiten la compatibilidad."],
      txt: `Un **protocolo** es un **conjunto de reglas acordadas** que permite que dos partes se comuniquen sin malentendidos. Los humanos usamos protocolos todo el tiempo sin llamarlos así.

## Un protocolo humano: la llamada telefónica
1. Suena el teléfono → contestas: «¿Bueno?» (indicas que estás listo).
2. Quien llama se identifica: «Hola, soy Ana».
3. Conversan por turnos; si no se oye: «¿Me repites?».
4. Se despiden: «Adiós» → «Adiós» → cuelgan.

Si alguien empezara a hablar sin esperar a que contestes, o colgara sin despedirse, la comunicación fallaría o sería incómoda.

## Los tres elementos de un protocolo de red
1. **Formato (sintaxis):** cómo se escriben los mensajes. Por ejemplo, qué va en cada byte del encabezado de un paquete.
2. **Significado (semántica):** qué quiere decir cada mensaje. «404» significa «no encontrado».
3. **Orden y reacciones (sincronización):** quién habla primero, qué responder a cada cosa, qué hacer si algo no llega o tarda demasiado.

## Por qué son tan importantes
Tu celular es de una marca, el router de otra, el servidor de otra y el programa de otra empresa. Aun así se entienden **porque todos siguen los mismos protocolos**. Es como si personas de cualquier país pudieran hablar sin traductor porque acordaron un idioma común.

## Muchos protocolos, cada uno con su tarea
Internet no usa un solo protocolo gigante, sino **muchos pequeños**, cada uno especializado:
| Protocolo | Tarea |
|---|---|
| **IP** | llevar paquetes de una dirección a otra |
| **TCP** | entregar los datos completos y en orden |
| **UDP** | entregar rápido, sin garantías |
| **HTTP / HTTPS** | pedir y entregar páginas web |
| **DNS** | traducir nombres a direcciones |
| **SMTP / IMAP** | enviar y leer correo |
| **DHCP** | dar direcciones IP automáticamente |

Se organizan en **capas**, unas sobre otras, como verás en la siguiente lección.

## Estándares abiertos
La mayoría de los protocolos de internet están escritos en documentos públicos y gratuitos (los **RFC**, lección 5.9). Cualquiera puede leerlos y construir un programa o aparato compatible sin pedir permiso ni pagar. Esa apertura es una de las razones del éxito de internet.`,
      ej: { tit: "Una conversación HTTP real", txt: `Tu navegador (cliente) y un servidor siguen el protocolo HTTP:
\`\`\`
Navegador:  GET /recetas/pastel.html HTTP/1.1
            Host: www.ejemplo.com
Servidor:   HTTP/1.1 200 OK
            Content-Type: text/html
            (la página)
\`\`\`
Formato (las líneas de texto), significado («GET» = dame; «200» = aquí está) y orden (primero pide el cliente, luego responde el servidor).` },
      vida: "Cuando una app dice «error de protocolo» o «versión no compatible», significa que los dos lados no se pusieron de acuerdo en las reglas: suele arreglarse actualizando la app.",
      err: ["Pensar que internet usa un único protocolo.", "Confundir protocolo con programa: el protocolo son las reglas; el programa las aplica.", "Creer que los protocolos son secretos de cada empresa: los de internet son abiertos."],
      ejer: [["Nombra los tres elementos de un protocolo.", "Formato (sintaxis), significado (semántica) y orden/reacciones (sincronización)."], ["Describe un protocolo humano distinto a la llamada.", "Por ejemplo, pedir en un restaurante: saludo, menú, pedido, confirmación, entrega, cuenta, pago."], ["¿Por qué aparatos de marcas distintas pueden comunicarse en internet?", "Porque todos siguen los mismos protocolos estándar y abiertos."]],
      quiz: [
        { t: "om", p: "¿Qué es un protocolo de red?", o: ["Un cable especial", "Un conjunto de reglas acordadas para comunicarse", "Un tipo de virus", "Una contraseña"], c: 1, e: "Define formato, significado y orden de los mensajes." },
        { t: "om", p: "¿Qué protocolo se encarga de dar direcciones IP automáticamente?", o: ["DHCP", "HTTP", "SMTP", "UDP"], c: 0, e: "DHCP asigna direcciones al conectarte a una red." },
        { t: "vf", p: "Los protocolos de internet son en su mayoría estándares abiertos y públicos.", c: true, e: "Se publican en documentos llamados RFC." },
        { t: "om", p: "En «HTTP/1.1 404 Not Found», ¿qué elemento del protocolo es que 404 signifique «no encontrado»?", o: ["El formato", "El significado (semántica)", "El cable", "La velocidad"], c: 1, e: "La semántica define qué quiere decir cada mensaje." },
        { t: "om", p: "¿Por qué tu celular de una marca puede abrir un servidor de otra marca?", o: ["Por casualidad", "Porque ambos siguen los mismos protocolos", "Porque son de la misma empresa", "Porque comparten contraseña"], c: 1, e: "Los protocolos comunes garantizan la compatibilidad." }
      ],
      res: ["Un protocolo es un conjunto de reglas acordadas.", "Tiene formato, significado y orden/reacciones.", "Gracias a ellos se entienden aparatos de cualquier marca.", "Internet usa muchos protocolos especializados.", "Son estándares abiertos (RFC)."]
    },
    {
      id: "5-2", e: true, t: "Las capas de red", d: "Modelo TCP/IP de 4 capas y OSI de 7 como mapa; encapsular es meter sobres dentro de sobres.", min: 40,
      preg: "Cuando envías una foto por wifi, ¿el programa de mensajería necesita saber si el camino es wifi, fibra o un cable submarino?",
      obj: ["Describir el modelo de capas TCP/IP y su relación con el modelo OSI.", "Explicar qué hace cada capa.", "Entender el encapsulado."],
      txt: `Construir una red es un problema enorme. Para hacerlo manejable, se divide en **capas**: cada una resuelve un problema y usa los servicios de la capa de abajo, **sin necesidad de saber cómo funciona por dentro**.

## El modelo TCP/IP (4 capas)
!!dia capas

| Capa | Pregunta que resuelve | Ejemplos |
|---|---|---|
| **4. Aplicación** | ¿Qué quiere hacer el programa? | HTTP, DNS, SMTP, IMAP |
| **3. Transporte** | ¿Cómo llevar los datos de programa a programa, completos o rápidos? | TCP, UDP (puertos) |
| **2. Internet** | ¿Cómo llegar de una red a otra por el mundo? | IP (direcciones, routers) |
| **1. Acceso a la red** | ¿Cómo enviar bits por este medio físico? | wifi, Ethernet, fibra, 4G |

Gracias a las capas, la app de mensajería **no sabe ni le importa** si vas por wifi o por 5G: le entrega los datos a la capa de transporte y listo. Y el wifi **no sabe** si lleva una foto o una página web: solo mueve bits.

## Encapsular: sobres dentro de sobres
Al **enviar**, cada capa toma lo que le da la de arriba y le pone **su propio encabezado** (un sobre):
1. La aplicación crea los datos: «GET /index.html».
2. Transporte (TCP) agrega puertos y número de orden → **segmento**.
3. Internet (IP) agrega direcciones de origen y destino → **paquete**.
4. Acceso a la red (wifi) agrega las direcciones físicas del tramo → **trama**.

!!dia encapsulado

Al **recibir**, se hace al revés: cada capa quita su sobre y pasa el contenido a la de arriba. Los routers del camino solo abren hasta el sobre de IP (para ver el destino) y lo vuelven a envolver para el siguiente tramo.

## El modelo OSI (7 capas)
En los años ochenta se propuso el modelo **OSI**, con 7 capas: física, enlace de datos, red, transporte, sesión, presentación y aplicación. Internet no lo siguió al pie de la letra, pero sus nombres se usan mucho como **mapa** para hablar de redes: «es un problema de capa 1» (el cable) o «de capa 7» (la aplicación).

| OSI | TCP/IP |
|---|---|
| 7 Aplicación, 6 Presentación, 5 Sesión | Aplicación |
| 4 Transporte | Transporte |
| 3 Red | Internet |
| 2 Enlace de datos, 1 Física | Acceso a la red |`,
      dentro: `En la capa de acceso a la red, cada tramo tiene sus propias direcciones físicas (**MAC**). Para saber qué MAC corresponde a una IP de la misma red local, se usa el protocolo **ARP**: «¿quién tiene la IP 192.168.1.1? Díganle a 3C:22:…». Cuando un paquete cruza un router, la trama cambia (nuevas MAC de origen y destino para el siguiente tramo), pero el paquete IP sigue con las mismas direcciones de origen y destino (salvo que haya NAT).`,
      ej: { tit: "Cuántos bytes de «sobres» lleva un paquete", txt: `Un paquete típico por Ethernet:
- Encabezado Ethernet: 14 bytes (+4 de verificación)
- Encabezado IPv4: 20 bytes
- Encabezado TCP: 20 bytes
- Datos: hasta 1 460 bytes

De 1 518 bytes que viajan, 58 son «sobres»: alrededor del **4 %**. Por eso nunca alcanzas el 100 % de tu velocidad contratada (lección 3.5).` },
      sim: "S6",
      vida: "Si el wifi funciona (estás conectado) pero ninguna página abre, el problema puede estar en otra capa: por ejemplo, el DNS (capa de aplicación) o la salida del router (capa de internet).",
      err: ["Pensar que cada capa es un aparato distinto: son funciones; un mismo aparato puede hacer varias.", "Creer que el modelo OSI describe exactamente cómo funciona internet: es un mapa de referencia.", "Pensar que los routers leen el contenido de tus mensajes: solo necesitan el encabezado IP."],
      ejer: [["¿En qué capa del modelo TCP/IP están los puertos?", "En la capa de transporte (TCP y UDP)."], ["Ordena los sobres de afuera hacia adentro de un paquete web por wifi.", "Trama wifi → paquete IP → segmento TCP → datos HTTP."], ["¿Por qué la app de mensajería no necesita saber si usas wifi o 5G?", "Porque las capas se independizan: la aplicación usa los servicios de transporte sin conocer el medio físico."]],
      quiz: [
        { t: "om", p: "¿Cuántas capas tiene el modelo TCP/IP?", o: ["2", "4", "7", "10"], c: 1, e: "Aplicación, transporte, internet y acceso a la red." },
        { t: "om", p: "¿En qué capa trabaja IP?", o: ["Aplicación", "Transporte", "Internet (red)", "Física"], c: 2, e: "IP direcciona y encamina entre redes." },
        { t: "om", p: "¿Qué es encapsular?", o: ["Cifrar un mensaje", "Que cada capa agregue su encabezado a los datos", "Borrar datos", "Comprimir una foto"], c: 1, e: "Sobres dentro de sobres." },
        { t: "vf", p: "El modelo OSI tiene 7 capas.", c: true, e: "Física, enlace, red, transporte, sesión, presentación y aplicación." },
        { t: "om", p: "¿En qué capa están HTTP y DNS?", o: ["Aplicación", "Transporte", "Internet", "Acceso a la red"], c: 0, e: "Son protocolos de aplicación." }
      ],
      res: ["Las redes se dividen en capas para simplificar.", "TCP/IP: aplicación, transporte, internet y acceso a la red.", "Cada capa usa la de abajo sin saber cómo funciona.", "Encapsular: cada capa agrega su encabezado; al recibir se quitan.", "OSI (7 capas) sirve como mapa de referencia."]
    },
    {
      id: "5-3", e: true, t: "TCP: entrega confiable", d: "Saludo de tres vías, acuses de recibo, reenvío y control de congestión.", min: 40,
      preg: "IP lleva paquetes «sin garantías»: pueden perderse o llegar desordenados. Entonces, ¿cómo es que tus descargas llegan completas y sin errores?",
      obj: ["Describir el saludo de tres vías de TCP.", "Explicar los números de secuencia, los acuses de recibo y el reenvío.", "Entender la idea del control de flujo y de congestión."],
      txt: `**TCP** (protocolo de control de transmisión) trabaja en la capa de transporte, en los **extremos** (tu aparato y el servidor). Su misión: que los datos lleguen **completos, sin errores y en orden**, aunque IP pierda o desordene paquetes.

## 1. El saludo de tres vías
Antes de enviar datos, TCP **establece una conexión**:
!!dia saludoTCP
1. **SYN:** tu equipo dice «quiero hablar; empiezo a numerar en el 1000».
2. **SYN-ACK:** el servidor responde «de acuerdo, recibí tu 1000; yo empiezo en el 5000».
3. **ACK:** tu equipo confirma «recibí tu 5000». Ya pueden enviar datos.

Este saludo cuesta **un viaje de ida y vuelta** antes de empezar: por eso la latencia importa tanto al abrir páginas (lección 3.6).

## 2. Números de orden y acuses de recibo
Cada byte enviado tiene un **número de secuencia**. El receptor responde con **acuses de recibo** (ACK): «recibí todo hasta el byte 7 000; mándame desde el 7 001». Con eso:
- Puede **ordenar** los paquetes que lleguen desordenados.
- Detecta **huecos**: si recibe del 7 001 al 8 400 y luego del 9 801 en adelante, sabe que falta un tramo.

## 3. Reenvío
Si el emisor no recibe el acuse de un tramo en cierto tiempo, o recibe varios acuses repetidos que delatan un hueco, **reenvía** ese tramo. El programa de arriba (tu navegador) nunca se entera de la pérdida: recibe los datos completos.

## 4. Control de flujo
El receptor anuncia cuánto espacio libre tiene (**ventana**): «puedo recibir 64 000 bytes más». Así un servidor potente no ahoga a un celular lento.

## 5. Control de congestión
TCP empieza enviando **poco** y aumenta poco a poco. Si detecta pérdidas (señal de que algún router está saturado), **baja el ritmo**. Este comportamiento «educado» de millones de conexiones evita que internet colapse. En 1986 hubo episodios de **colapso por congestión** en los que la red casi dejó de funcionar; los algoritmos de Van Jacobson (1988) lo resolvieron.

## 6. Cierre
Al terminar, ambos lados se despiden con mensajes **FIN** y confirmaciones, como al colgar el teléfono.

## ¿Quién usa TCP?
Todo lo que **no puede perder ni un byte**: páginas web, correo, descargas, mensajes, transferencias bancarias.`,
      dentro: `En los encabezados TCP hay **banderas**: SYN, ACK, FIN, RST (reinicio abrupto) y otras. La **ventana** puede crecer hasta miles de paquetes «en vuelo» sin confirmar, lo que permite aprovechar enlaces largos y rápidos. Hoy existen variantes del control de congestión, como CUBIC o BBR, que estiman la capacidad del camino de distintas formas.`,
      ej: { tit: "Un hueco y su reparación", txt: `El servidor envía cuatro segmentos: bytes 1–1 000, 1 001–2 000, 2 001–3 000 y 3 001–4 000.
- Se pierde el segundo.
- Tu equipo recibe el 1.º y responde «ACK 1 001» (espero el 1 001).
- Recibe el 3.º y el 4.º, pero sigue respondiendo «ACK 1 001», «ACK 1 001»: ¡falta un tramo!
- El servidor ve los acuses repetidos y **reenvía** 1 001–2 000.
- Tu equipo responde «ACK 4 001»: ya tiene todo.` },
      sim: "S7",
      vida: "Cuando una página se queda «cargando» un momento y luego sigue, a menudo es TCP esperando un reenvío. Cuando tu descarga empieza lenta y luego acelera, es el control de congestión probando cuánto aguanta la red.",
      err: ["Pensar que IP garantiza la entrega: es TCP quien la garantiza.", "Creer que TCP evita que se pierdan paquetes: no evita la pérdida, la detecta y reenvía.", "Pensar que el saludo de tres vías no cuesta nada: agrega un viaje de ida y vuelta."],
      ejer: [["¿Cuáles son los tres mensajes del saludo TCP?", "SYN, SYN-ACK y ACK."], ["¿Para qué sirven los números de secuencia?", "Para ordenar los datos y detectar qué tramos faltan."], ["¿Qué hace TCP cuando detecta pérdidas por congestión?", "Reduce su ritmo de envío para no saturar más la red."]],
      quiz: [
        { t: "om", p: "¿Qué garantiza TCP?", o: ["Que los datos lleguen completos y en orden", "Que no haya latencia", "Que todo vaya cifrado", "Que nunca se pierdan paquetes en la red"], c: 0, e: "Detecta pérdidas y reenvía; ordena con números de secuencia." },
        { t: "om", p: "¿Cuál es el primer mensaje del saludo de tres vías?", o: ["ACK", "FIN", "SYN", "GET"], c: 2, e: "SYN inicia la conexión." },
        { t: "vf", p: "Cuando TCP detecta congestión, aumenta su velocidad de envío.", c: false, e: "La reduce, para no empeorar la congestión." },
        { t: "om", p: "Si el receptor responde varias veces «ACK 3 001», ¿qué indica?", o: ["Que todo llegó", "Que falta el tramo que empieza en el byte 3 001", "Que se cerró la conexión", "Que hay un virus"], c: 1, e: "Los acuses repetidos delatan un hueco." },
        { t: "om", p: "¿Cuál de estos servicios usa TCP?", o: ["Descargar un archivo", "Una transmisión de radio en vivo que tolera cortes", "Un juego que envía posiciones 60 veces por segundo", "Ninguno"], c: 0, e: "Las descargas no pueden perder ni un byte." }
      ],
      res: ["TCP entrega los datos completos y en orden.", "Empieza con el saludo SYN, SYN-ACK, ACK.", "Usa números de secuencia y acuses para detectar huecos y reenviar.", "Controla el flujo (ventana) y la congestión (baja el ritmo si hay pérdidas).", "Lo usan la web, el correo, las descargas y los mensajes."]
    },
    {
      id: "5-4", t: "UDP: rápido y sin garantías", d: "Videollamadas, juegos y DNS: cuándo conviene perder datos.", min: 30,
      preg: "En una videollamada, si se pierde un pedacito de audio de hace medio segundo, ¿te sirve que llegue después?",
      obj: ["Describir UDP y compararlo con TCP.", "Identificar aplicaciones que usan UDP y por qué.", "Reconocer a QUIC como una evolución construida sobre UDP."],
      txt: `**UDP** (protocolo de datagramas de usuario) es el otro gran protocolo de transporte. Es mucho más simple que TCP:
- **No hay saludo:** envía de inmediato.
- **No hay acuses ni reenvíos:** si un paquete se pierde, se perdió.
- **No hay orden garantizado.**
- Su encabezado es pequeño: **8 bytes** (TCP usa al menos 20).

Parece peor… pero en ciertas aplicaciones **es justo lo que se necesita**.

## Cuando llegar tarde es peor que no llegar
En una **videollamada**, cada pedacito de audio dura unos 20 milisegundos. Si uno se pierde y TCP lo reenviara, llegaría tarde y todo lo que viene detrás tendría que **esperarlo**: la llamada se congelaría. Es mejor **saltarse** ese pedacito (se oye un pequeño chasquido) y seguir con lo nuevo.

Lo mismo pasa en:
- **Juegos en línea:** la posición de un jugador de hace 100 ms ya no sirve; importa la actual.
- **Transmisiones en vivo** de baja latencia.
- **DNS:** las consultas son tan pequeñas que, si no llega respuesta, es más rápido preguntar otra vez.

## Comparación
| | TCP | UDP |
|---|---|---|
| Conexión previa | Sí (saludo de 3 vías) | No |
| Entrega garantizada | Sí | No |
| Orden | Sí | No |
| Control de congestión | Sí | No (lo hace la aplicación si quiere) |
| Retraso | Mayor | Menor |
| Usos | Web, correo, descargas | Voz, video en vivo, juegos, DNS |

## Lo mejor de los dos: QUIC
Muchas aplicaciones modernas usan **QUIC**, un protocolo creado por Google y estandarizado por la IETF en 2021, que funciona **sobre UDP** pero agrega por su cuenta lo que necesita: confiabilidad, orden, control de congestión y **cifrado** integrado. Su ventaja: establece la conexión cifrada en **menos viajes de ida y vuelta** y, si se pierde un paquete de una imagen, no detiene a las demás. **HTTP/3**, la versión más reciente de la web, usa QUIC.

?> La responsabilidad cambia de lugar: con UDP, si la aplicación necesita algo de confiabilidad, la programa ella misma.`,
      ej: { tit: "El mismo dato, dos estrategias", txt: `Un juego envía la posición de tu personaje 60 veces por segundo. Se pierde la posición número 30.
- **Con TCP:** las posiciones 31, 32, 33… esperan hasta que llegue el reenvío de la 30 (quizá 80 ms). El personaje se congela y luego «salta».
- **Con UDP:** la 30 se pierde; la 31 llega 16 ms después y el juego simplemente dibuja la nueva posición. Nadie lo nota.` },
      sim: "S7",
      vida: "Si en una videollamada la imagen se pixela o el audio tiene pequeños cortes pero la llamada sigue, estás viendo UDP en acción: prefiere seguir con datos nuevos antes que esperar los perdidos.",
      err: ["Pensar que UDP es «malo» o anticuado: es la mejor opción para tiempo real.", "Creer que UDP es más rápido en todo: transmite con menos retraso, pero no garantiza nada.", "Pensar que todo el tráfico web es TCP: con HTTP/3 una gran parte va por QUIC sobre UDP."],
      ejer: [["Da dos diferencias entre TCP y UDP.", "UDP no hace saludo ni reenvía paquetes perdidos; tampoco garantiza el orden. TCP sí."], ["¿Por qué las videollamadas prefieren UDP?", "Porque un dato de audio que llega tarde ya no sirve; es mejor perderlo que detener la llamada esperándolo."], ["¿Qué es QUIC?", "Un protocolo moderno sobre UDP que agrega confiabilidad, control de congestión y cifrado; lo usa HTTP/3."]],
      quiz: [
        { t: "om", p: "¿Qué hace UDP si un paquete se pierde?", o: ["Lo reenvía", "Nada: se pierde", "Cierra la conexión", "Avisa al usuario"], c: 1, e: "UDP no tiene acuses ni reenvíos." },
        { t: "om", p: "¿Cuál de estas aplicaciones suele usar UDP?", o: ["Descargar un documento", "Una videollamada", "Enviar un correo", "Una transferencia bancaria"], c: 1, e: "En tiempo real, llegar tarde es peor que no llegar." },
        { t: "vf", p: "UDP establece una conexión con un saludo de tres vías antes de enviar.", c: false, e: "UDP envía de inmediato, sin saludo." },
        { t: "om", p: "¿Sobre qué protocolo funciona QUIC?", o: ["TCP", "UDP", "SMTP", "FTP"], c: 1, e: "QUIC funciona sobre UDP y agrega sus propias garantías." },
        { t: "om", p: "¿Qué versión de HTTP usa QUIC?", o: ["HTTP/1.0", "HTTP/1.1", "HTTP/2", "HTTP/3"], c: 3, e: "HTTP/3 funciona sobre QUIC." }
      ],
      res: ["UDP envía sin saludo, sin acuses y sin orden garantizado.", "Es ideal cuando llegar tarde es peor que no llegar.", "Lo usan voz, video en vivo, juegos y DNS.", "TCP prioriza la confiabilidad; UDP, la rapidez.", "QUIC (HTTP/3) construye confiabilidad y cifrado sobre UDP."]
    },
    {
      id: "5-5", e: true, t: "HTTP: el idioma de la web", d: "Petición y respuesta, métodos GET y POST, encabezados y códigos.", min: 40,
      preg: "Cada vez que tocas un enlace, tu navegador envía un mensaje a un servidor. ¿Qué dice ese mensaje?",
      obj: ["Describir la estructura de una petición y una respuesta HTTP.", "Distinguir los métodos GET y POST.", "Interpretar los códigos de estado más comunes."],
      txt: `**HTTP** (protocolo de transferencia de hipertexto) es el protocolo de la web: define cómo un **cliente** (navegador o app) **pide** recursos y cómo un **servidor** los **entrega**. Funciona sobre TCP (o QUIC en HTTP/3).

## La petición
Una petición tiene:
1. **Método:** qué se quiere hacer.
2. **Ruta:** qué recurso.
3. **Encabezados:** datos extra (qué navegador es, qué idiomas acepta, cookies…).
4. **Cuerpo** (a veces): datos que se envían, como un formulario.

\`\`\`
GET /noticias/hoy.html HTTP/1.1
Host: www.ejemplo.com
User-Agent: (tu navegador)
Accept-Language: es-MX, es
\`\`\`

## Los métodos más usados
| Método | Para qué | Ejemplo |
|---|---|---|
| **GET** | pedir un recurso | abrir una página, ver una foto |
| **POST** | enviar datos para procesar | enviar un formulario, iniciar sesión |
| PUT / PATCH | reemplazar o modificar algo | editar tu perfil en una app |
| DELETE | borrar | eliminar una publicación |

## La respuesta
\`\`\`
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 18342

<!doctype html> … (la página)
\`\`\`
La primera línea lleva un **código de estado**:
| Código | Significado |
|---|---|
| **200** | OK: aquí está |
| **301 / 302** | se mudó: ve a esta otra dirección |
| **304** | no cambió: usa tu copia guardada (caché) |
| **403** | prohibido: no tienes permiso |
| **404** | no encontrado |
| **500** | error interno del servidor |
| **503** | servicio no disponible (saturado o en mantenimiento) |

Regla rápida: **2xx** todo bien, **3xx** redirección, **4xx** error tuyo (del cliente), **5xx** error del servidor.

## Una página, muchas peticiones
Una página moderna no es un solo archivo: el HTML pide después hojas de estilo, programas JavaScript, imágenes, fuentes… Abrir una página puede generar **decenas o cientos de peticiones** (lección 17.1).

## HTTP no recuerda
HTTP es **sin estado**: cada petición es independiente; el servidor no recuerda la anterior. Para que un sitio sepa que ya iniciaste sesión, se usan **cookies** (lección 17.5).

## Versiones
HTTP/1.1 (1997) enviaba texto; **HTTP/2** (2015) envía varias peticiones a la vez por una sola conexión; **HTTP/3** (2022) usa QUIC. El significado (métodos, códigos) es el mismo.`,
      ej: { tit: "Iniciar sesión con POST", txt: `\`\`\`
POST /entrar HTTP/1.1
Host: tienda.ejemplo.com
Content-Type: application/x-www-form-urlencoded

usuario=ana&clave=••••••••
\`\`\`
Respuesta: \`302 Found\` + una **cookie** de sesión + «ve a /mi-cuenta». Fíjate: la contraseña viaja en el cuerpo. Si la conexión no fuera **HTTPS**, cualquiera en el camino podría leerla (siguiente lección).` },
      vida: "Cuando ves una página de «Error 404», ya sabes qué pasó: el servidor respondió bien, pero la dirección no existe (quizá un enlace viejo o mal escrito). Un «Error 500» o «503», en cambio, es problema del sitio, no tuyo.",
      err: ["Pensar que un error 404 significa que no tienes internet: el servidor sí respondió.", "Creer que una página es un solo archivo: son muchas peticiones.", "Enviar datos privados por formularios en sitios sin HTTPS."],
      ejer: [["¿Qué método usarías para pedir una foto? ¿Y para enviar un formulario de contacto?", "GET para la foto; POST para el formulario."], ["¿Qué significan los códigos que empiezan con 4 y con 5?", "4xx: error del cliente (por ejemplo, 404 no encontrado); 5xx: error del servidor."], ["¿Qué quiere decir que HTTP sea «sin estado»?", "Que cada petición es independiente y el servidor no recuerda las anteriores; para recordar se usan cookies."]],
      quiz: [
        { t: "om", p: "¿Qué método HTTP se usa para pedir una página?", o: ["GET", "POST", "DELETE", "SYN"], c: 0, e: "GET pide un recurso." },
        { t: "om", p: "¿Qué significa el código 200?", o: ["Error del servidor", "No encontrado", "Todo bien: aquí está", "Prohibido"], c: 2, e: "200 OK." },
        { t: "om", p: "¿Qué tipo de error indica un código 503?", o: ["Del cliente", "Del servidor (no disponible)", "De tu wifi", "De la tarjeta de crédito"], c: 1, e: "Los 5xx son errores del servidor; 503 = no disponible." },
        { t: "vf", p: "HTTP recuerda automáticamente quién eres entre una petición y otra.", c: false, e: "Es sin estado; para recordar se usan cookies." },
        { t: "rel", p: "Relaciona cada código con su significado.", pares: [["301", "Se mudó a otra dirección"], ["403", "Prohibido"], ["404", "No encontrado"], ["304", "No cambió: usa tu copia"]], e: "3xx redirecciones, 4xx errores del cliente." }
      ],
      res: ["HTTP es el protocolo de petición y respuesta de la web.", "La petición tiene método, ruta, encabezados y a veces cuerpo.", "GET pide; POST envía datos.", "Códigos: 2xx bien, 3xx redirección, 4xx cliente, 5xx servidor.", "HTTP es sin estado; versiones 1.1, 2 y 3."]
    },
    {
      id: "5-6", e: true, t: "HTTPS y TLS: el candado", d: "Qué protege y qué no; certificados; por qué «candado» no significa «sitio confiable».", min: 40,
      preg: "Te conectas al wifi de un café y entras al sitio de tu banco. ¿Puede el dueño del wifi ver tu contraseña?",
      obj: ["Explicar qué agrega TLS a HTTP.", "Describir qué es un certificado y quién lo emite.", "Distinguir lo que el candado garantiza de lo que no."],
      txt: `**HTTPS** es HTTP **dentro de un túnel cifrado** creado por el protocolo **TLS** (seguridad de la capa de transporte; su antecesor se llamaba SSL). Hoy la gran mayoría de las páginas se cargan por HTTPS {dato} (informes de transparencia de navegadores, 2025: más del 90 % de las páginas).

## Lo que protege TLS
1. **Confidencialidad:** lo que viaja va **cifrado**. El dueño del wifi, tu proveedor o alguien que intercepte el cable solo ve datos sin sentido.
2. **Integridad:** si alguien **modifica** los datos en el camino, se detecta.
3. **Autenticación del servidor:** tu navegador comprueba que realmente hablas con el **dominio** que escribiste (por ejemplo, \`mibanco.com\`) y no con un impostor en medio.

Así que, en el café: con HTTPS, el dueño del wifi **no puede** ver tu contraseña.

## El certificado
¿Cómo sabe tu navegador que \`mibanco.com\` es de verdad \`mibanco.com\`? El servidor presenta un **certificado digital**: un documento que dice «esta clave pública pertenece a mibanco.com», **firmado** por una **autoridad de certificación** (AC) en la que tu navegador confía. Tu navegador trae una lista de unas pocas decenas de autoridades confiables.

Si el certificado está vencido, es de otro dominio o no lo firmó una autoridad confiable, el navegador muestra una **advertencia grande**. **No la ignores** en sitios donde escribirás datos.

Desde 2015, la autoridad sin fines de lucro **Let's Encrypt** emite certificados **gratis y automáticos**, lo que ayudó a que HTTPS se volviera universal (lección 19.5).

## El saludo TLS (resumen)
1. Tu navegador y el servidor acuerdan los métodos de cifrado.
2. El servidor envía su certificado; el navegador lo verifica.
3. Con **criptografía de clave pública** (lección 22.7) acuerdan una **clave secreta** que solo ellos conocen.
4. Todo lo demás viaja cifrado con esa clave.

En TLS 1.3 (2018), esto toma solo **un viaje de ida y vuelta**.

## Lo que el candado NO garantiza
!> El candado dice que la conexión es **privada con ese dominio**. **No** dice que el dueño del dominio sea honesto. Un sitio falso como \`mibanco-seguro-acceso.com\` también puede tener candado: los estafadores obtienen certificados gratis igual que cualquiera.

Además, HTTPS no oculta **a qué sitio** te conectas: el nombre del dominio y la IP siguen siendo visibles para tu proveedor. Y no protege lo que pase **dentro** de tu aparato (malware) ni en el servidor (si lo hackean).

> Revisa siempre el **dominio**, no solo el candado (lecciones 19.1 y 21.4).`,
      dentro: `TLS combina dos tipos de criptografía: **asimétrica** (clave pública/privada) solo al principio, para autenticar y acordar la clave, y **simétrica** (como AES o ChaCha20) para todo lo demás, porque es mucho más rápida. Con el intercambio de claves **Diffie-Hellman efímero**, aunque alguien robara en el futuro la clave privada del servidor, no podría descifrar conversaciones pasadas («secreto hacia adelante»).`,
      ej: { tit: "Lo que ve el dueño del wifi", txt: `| | Sin HTTPS (http://) | Con HTTPS |
|---|---|---|
| A qué sitio vas | sí | sí (el dominio) |
| Qué página exacta | sí | no |
| Lo que escribes (contraseña) | **sí** | no |
| Lo que recibes | sí | no |
| Puede modificar la página | sí | no (se detectaría) |` },
      vida: "Toca el candado en la barra de direcciones: verás si la conexión es segura y, en «certificado», a qué dominio pertenece y quién lo emitió. Antes de escribir una contraseña, lee el dominio completo.",
      err: ["Pensar que el candado significa que el sitio es confiable: solo significa que la conexión va cifrada.", "Ignorar las advertencias de certificado del navegador.", "Creer que HTTPS oculta qué sitios visitas: el dominio sigue siendo visible."],
      ejer: [["Nombra las tres cosas que garantiza TLS.", "Confidencialidad (cifrado), integridad (detecta cambios) y autenticación del servidor (dominio verificado)."], ["¿Qué es una autoridad de certificación?", "Una organización en la que confían los navegadores que firma certificados que vinculan un dominio con su clave pública."], ["Un sitio de phishing tiene candado. ¿Es posible? ¿Por qué?", "Sí: cualquiera puede obtener un certificado gratis para su propio dominio falso; el candado no verifica honestidad."]],
      quiz: [
        { t: "om", p: "¿Qué protocolo cifra la conexión en HTTPS?", o: ["TLS", "UDP", "DHCP", "FTP"], c: 0, e: "TLS crea el túnel cifrado." },
        { t: "vf", p: "Con HTTPS, el dueño de un wifi público no puede ver la contraseña que escribes en el sitio.", c: true, e: "El contenido viaja cifrado." },
        { t: "om", p: "¿Qué indica el candado?", o: ["Que el dueño del sitio es honesto", "Que la conexión con ese dominio va cifrada y el certificado es válido", "Que el sitio no tiene virus", "Que el sitio es del gobierno"], c: 1, e: "Solo garantiza la conexión, no la honestidad.", crit: true },
        { t: "om", p: "¿Qué hace Let's Encrypt?", o: ["Emite certificados gratis y automáticos", "Vende antivirus", "Bloquea sitios", "Fabrica routers"], c: 0, e: "Ayudó a que HTTPS se volviera universal." },
        { t: "om", p: "El navegador muestra «La conexión no es privada: el certificado no es válido» al entrar a tu banco. ¿Qué haces?", o: ["Continuar de todas formas", "No continuar; revisar la dirección y entrar escribiéndola tú o desde la app oficial", "Desactivar el antivirus", "Llamar al número que aparece en la página"], c: 1, e: "Puede ser un intento de suplantación o un problema de red: no escribas datos." }
      ],
      res: ["HTTPS = HTTP dentro de un túnel cifrado con TLS.", "TLS da confidencialidad, integridad y autenticación del servidor.", "El certificado vincula un dominio con su clave, firmado por una autoridad.", "No ignores las advertencias de certificado.", "El candado no garantiza que el sitio sea honesto: revisa el dominio."]
    },
    {
      id: "5-7", t: "Otros protocolos", d: "DHCP, ARP, FTP, SSH, NTP y QUIC/HTTP/3.", min: 35,
      preg: "Al conectarte a un wifi nuevo, en un segundo tu celular ya tiene IP, sabe cuál es el router y qué DNS usar. ¿Quién se lo dijo?",
      obj: ["Describir protocolos auxiliares que hacen funcionar la red.", "Explicar los pasos de DHCP.", "Reconocer protocolos de acceso remoto y transferencia de archivos."],
      txt: `Además de los famosos (IP, TCP, UDP, HTTP), hay muchos protocolos que trabajan **en segundo plano** para que todo funcione.

## DHCP: tu configuración automática
Cuando te conectas a una red, tu aparato no tiene IP. Con **DHCP** (protocolo de configuración dinámica de anfitrión) la obtiene en cuatro pasos:
1. **Descubrir:** «¿hay algún servidor DHCP?» (mensaje a todos).
2. **Ofrecer:** el router responde «te ofrezco la 192.168.1.37».
3. **Solicitar:** «acepto la 192.168.1.37».
4. **Confirmar:** «es tuya por 24 horas; tu puerta de enlace es 192.168.1.1 y tu DNS es…».

A ese «préstamo» se le llama **concesión**: al vencer, el aparato la renueva. Pruébalo en la simulación [S8](#/simulacion/S8).

## ARP: de IP a dirección física
Dentro de la red local, para entregar una trama hay que conocer la **dirección MAC** del destino. **ARP** pregunta a todos: «¿quién tiene la 192.168.1.1?» y el dueño responde con su MAC. (En IPv6 hace lo mismo un protocolo llamado NDP.)

## NTP: la hora exacta
**NTP** sincroniza los relojes con servidores de tiempo, con precisión de milisegundos. Parece un detalle, pero sin la hora correcta fallan los certificados de HTTPS (tienen fecha de vencimiento), los registros de seguridad y los pagos.

## SSH: entrar a otra computadora de forma segura
**SSH** permite controlar una computadora a distancia escribiendo comandos, todo **cifrado**. Es la forma en que los administradores manejan los servidores de la nube. Su antecesor, **Telnet**, enviaba todo (incluidas las contraseñas) sin cifrar.

## FTP y SFTP: transferir archivos
**FTP** es uno de los protocolos más antiguos (1971) para subir y bajar archivos. No cifra nada, por lo que hoy se prefiere **SFTP** (transferencia sobre SSH) o simplemente HTTPS.

## Protocolos de correo
**SMTP** envía correos entre servidores; **IMAP** y **POP3** los leen desde tu app (M14).

## ICMP: los mensajes de control
**ICMP** lleva avisos de la red: «destino inalcanzable», «tiempo excedido» (el que usa traceroute, lección 4.8) y el **ping** («¿estás ahí?» → «sí»).

## QUIC y HTTP/3
Como viste en 5.4, **QUIC** combina transporte confiable y cifrado sobre UDP, y es la base de **HTTP/3**.

| Protocolo | Capa | Para qué |
|---|---|---|
| DHCP | aplicación | configuración automática |
| ARP | enlace | IP → MAC |
| ICMP | internet | avisos y ping |
| NTP | aplicación | hora exacta |
| SSH | aplicación | acceso remoto cifrado |
| SFTP | aplicación | archivos cifrados |`,
      ej: { tit: "El ping, paso a paso", txt: `\`\`\`
> ping 192.168.1.1
Respuesta desde 192.168.1.1: bytes=32 tiempo=2ms TTL=64
Respuesta desde 192.168.1.1: bytes=32 tiempo=1ms TTL=64
\`\`\`
Tu equipo envía un mensaje ICMP «solicitud de eco» y el router contesta con una «respuesta de eco». Si no hay respuesta, puede que el aparato esté apagado… o que tenga bloqueado el ping por seguridad.` },
      vida: "Si tu celular dice «conectado, sin internet» o «obteniendo dirección IP…» y no avanza, el problema suele estar en DHCP: reiniciar el router lo resuelve muchas veces.",
      err: ["Pensar que la IP se configura a mano en cada aparato: DHCP lo hace solo.", "Usar Telnet o FTP sin cifrar para contraseñas.", "Creer que si un aparato no responde al ping, está apagado: puede bloquear el ping."],
      ejer: [["Ordena los pasos de DHCP.", "Descubrir, ofrecer, solicitar y confirmar."], ["¿Por qué es importante NTP para HTTPS?", "Porque los certificados tienen fechas de validez; con la hora mal, el navegador los consideraría vencidos o aún no válidos."], ["¿Qué protocolo usarías para administrar un servidor de la nube a distancia?", "SSH."]],
      quiz: [
        { t: "ord", p: "Ordena los pasos de DHCP.", o: ["Descubrir", "Ofrecer", "Solicitar", "Confirmar"], e: "El aparato busca, el servidor ofrece, el aparato acepta y el servidor confirma." },
        { t: "om", p: "¿Qué protocolo traduce una IP local a una dirección MAC?", o: ["ARP", "DNS", "NTP", "SSH"], c: 0, e: "ARP pregunta «¿quién tiene esta IP?»." },
        { t: "om", p: "¿Qué protocolo permite controlar una computadora remota de forma cifrada?", o: ["Telnet", "FTP", "SSH", "HTTP"], c: 2, e: "SSH cifra la sesión remota." },
        { t: "vf", p: "El ping usa mensajes ICMP.", c: true, e: "Solicitud y respuesta de eco." },
        { t: "om", p: "¿Para qué sirve NTP?", o: ["Para sincronizar la hora", "Para enviar correos", "Para comprimir videos", "Para asignar dominios"], c: 0, e: "Mantiene los relojes exactos." }
      ],
      res: ["DHCP configura automáticamente IP, puerta de enlace y DNS.", "ARP traduce IP a MAC dentro de la red local.", "NTP sincroniza la hora (clave para certificados y seguridad).", "SSH y SFTP permiten acceso remoto y archivos cifrados.", "ICMP lleva avisos de la red y el ping."]
    },
    {
      id: "5-8", t: "BGP: cómo se ponen de acuerdo las redes", d: "Sistemas autónomos y caídas famosas por errores de BGP.", min: 35,
      preg: "Hay más de 70 000 redes independientes en internet. ¿Cómo sabe cada una por cuál de sus vecinas llegar a las demás?",
      obj: ["Explicar qué es un sistema autónomo.", "Describir cómo BGP anuncia rutas entre redes.", "Analizar incidentes causados por errores de BGP."],
      txt: `Dentro de una red, los routers de un mismo dueño se ponen de acuerdo fácilmente. Pero **entre redes de dueños distintos** hace falta un protocolo especial: **BGP** (protocolo de pasarela de frontera). A veces se le llama «el pegamento del internet».

## Sistemas autónomos
Cada red independiente que participa en el enrutamiento global es un **sistema autónomo** (AS) y tiene un número único (**ASN**), asignado por los registros regionales. Por ejemplo, un proveedor nacional, una universidad grande, una empresa de nube o una red de contenidos tienen su propio ASN.

## Cómo funciona BGP
Los routers de frontera de cada AS **conversan** con los de los AS vecinos y se **anuncian** qué direcciones pueden alcanzar:
1. La universidad (AS 64500) anuncia: «yo tengo las direcciones \`198.51.100.0/24\`».
2. Su proveedor (AS 64501) recibe el anuncio y lo pasa a sus vecinos: «por mí se llega a \`198.51.100.0/24\`, a través de 64501 → 64500».
3. El anuncio se propaga por el mundo. Cada red elige el camino que prefiere según sus **políticas** (costo, acuerdos comerciales, número de saltos).

BGP no busca necesariamente el camino más corto, sino el que cada red **prefiere** según sus contratos: pagar tránsito o intercambiar gratis (*peering*) (lección 7.5).

## Basado en la confianza
BGP se diseñó en 1989, cuando las redes se conocían entre sí. Por defecto, cada red **cree** lo que anuncian sus vecinas. Eso ha causado incidentes:
- **2008:** un proveedor de Pakistán, por orden de bloquear YouTube en su país, anunció por error esa ruta al mundo; durante unas dos horas, gran parte del tráfico mundial de YouTube fue a parar ahí.
- **4 de octubre de 2021:** un error en una actualización de configuración hizo que Facebook retirara sus propios anuncios BGP. Durante unas **seis horas**, Facebook, Instagram y WhatsApp desaparecieron del internet: ni su DNS se podía encontrar.

## Cómo se hace más seguro
- **RPKI:** un sistema de certificados que permite comprobar que una red está **autorizada** a anunciar ciertas direcciones. Su adopción crece cada año {dato} (mediciones de RPKI, 2025).
- Filtros y buenas prácticas acordadas entre proveedores (como la iniciativa MANRS).

> Internet funciona porque decenas de miles de redes se anuncian rutas y confían unas en otras. Cuando alguien se equivoca, el error puede propagarse por el mundo en minutos.`,
      ej: { tit: "Elegir entre dos caminos", txt: `Tu proveedor (AS A) puede llegar a un sitio por dos rutas:
- A → B → Sitio (B cobra por tránsito).
- A → C → D → Sitio (C es socio de *peering*: no cobra).

Aunque la segunda tiene más saltos, la política de A puede **preferirla** por ser más barata. BGP permite expresar esas preferencias.` },
      vida: "Cuando una app gigante «desaparece» por completo durante horas, como en 2021, a menudo el problema está en BGP o en el DNS de esa empresa, no en tu conexión.",
      err: ["Pensar que BGP siempre elige el camino más corto: elige según políticas y contratos.", "Creer que los anuncios BGP están verificados por defecto: históricamente se basan en la confianza.", "Pensar que una caída de una gran app es culpa de tu proveedor."],
      ejer: [["¿Qué es un sistema autónomo?", "Una red independiente con su propia política de enrutamiento y un número ASN único."], ["¿Qué pasó el 4 de octubre de 2021?", "Facebook retiró por error sus anuncios BGP y sus servicios desaparecieron de internet durante unas seis horas."], ["¿Para qué sirve RPKI?", "Para verificar con certificados que una red está autorizada a anunciar ciertas direcciones IP."]],
      quiz: [
        { t: "om", p: "¿Qué hace BGP?", o: ["Cifra páginas web", "Intercambia rutas entre redes independientes (sistemas autónomos)", "Da IP a tu celular", "Envía correos"], c: 1, e: "Es el protocolo de enrutamiento entre redes." },
        { t: "om", p: "¿Qué es un ASN?", o: ["Un número que identifica a un sistema autónomo", "Una contraseña", "Un tipo de cable", "Un navegador"], c: 0, e: "Cada red independiente tiene su número de sistema autónomo." },
        { t: "vf", p: "BGP siempre elige la ruta con menos saltos.", c: false, e: "Elige según las políticas de cada red." },
        { t: "om", p: "¿Qué servicios desaparecieron durante unas seis horas en octubre de 2021 por un error de BGP?", o: ["Facebook, Instagram y WhatsApp", "Todo internet", "Solo el correo", "Wikipedia"], c: 0, e: "Un cambio de configuración retiró sus rutas." },
        { t: "om", p: "¿Qué tecnología ayuda a verificar que una red puede anunciar ciertas direcciones?", o: ["RPKI", "HTTP", "NAT", "UDP"], c: 0, e: "RPKI usa certificados para validar los orígenes de las rutas." }
      ],
      res: ["BGP intercambia rutas entre sistemas autónomos.", "Cada red independiente tiene un número ASN.", "Las rutas se eligen por políticas y acuerdos, no solo por distancia.", "BGP se basa en la confianza; los errores se propagan rápido.", "RPKI y buenas prácticas lo hacen más seguro."]
    },
    {
      id: "5-9", t: "Estándares abiertos", d: "La IETF y los RFC, el W3C; por qué nadie paga por usar TCP/IP.", min: 30,
      preg: "¿Quién decide cómo debe funcionar el protocolo HTTP? ¿Y cuánto hay que pagar para usarlo?",
      obj: ["Explicar qué es un estándar abierto.", "Describir cómo trabajan la IETF y el W3C.", "Valorar el papel de los estándares abiertos en la innovación."],
      txt: `Un **estándar** es una especificación acordada que muchos fabricantes siguen. Un **estándar abierto** es aquel que **cualquiera puede leer, usar e implementar** sin pagar licencias ni pedir permiso.

## La IETF y los RFC
La **IETF** (Grupo de Trabajo de Ingeniería de Internet) es una comunidad abierta de ingenieros de todo el mundo. No tiene miembros formales: **cualquiera puede participar** en sus listas de correo y reuniones. Trabaja en **grupos** por tema (transporte, seguridad, DNS…).

Sus documentos se llaman **RFC** (*Request for Comments*, «solicitud de comentarios»), un nombre humilde que viene de 1969: el primero, el **RFC 1**, lo escribió **Steve Crocker** para ARPANET. Hoy hay más de 9 000 RFC. Algunos famosos:
| RFC | Tema |
|---|---|
| RFC 791 (1981) | IP (versión 4) |
| RFC 793 / 9293 | TCP |
| RFC 1034/1035 (1987) | DNS |
| RFC 5321 | SMTP (correo) |
| RFC 8446 (2018) | TLS 1.3 |
| RFC 9000 (2021) | QUIC |

Su lema informal: **«consenso aproximado y código que funciona»**. Un estándar se aprueba cuando hay acuerdo amplio y ya existen programas que lo implementan y se comunican entre sí. (Hay incluso RFC humorísticos que se publican el 1 de abril, como uno sobre enviar paquetes con palomas mensajeras.)

## El W3C y otros
- **W3C:** estándares de la web (HTML, CSS, accesibilidad). HTML hoy lo mantiene principalmente el grupo **WHATWG**, formado por los fabricantes de navegadores.
- **IEEE:** estándares de Ethernet y wifi (802.3 y 802.11).
- **3GPP** y la **UIT:** redes móviles 4G y 5G.

## Por qué importa que sean abiertos
1. **Compatibilidad:** cualquier marca puede fabricar aparatos que se entiendan con todos.
2. **Competencia e innovación:** una empresa pequeña puede crear un navegador, un router o una app sin pagar a nadie.
3. **Revisión pública:** expertos de todo el mundo pueden encontrar errores, sobre todo en seguridad.
4. **Permanencia:** el estándar no depende de que una empresa siga existiendo.

Muchos historiadores creen que internet ganó frente a otras redes de los años ochenta y noventa (más cerradas y de pago) justamente por ser **abierto**.

> Usar TCP/IP, HTTP o el DNS es gratis. Lo que pagas a tu proveedor es el servicio de conectarte, no las reglas.`,
      ej: { tit: "Cómo nace un estándar (simplificado)", txt: `1. Un ingeniero publica un **borrador** (*Internet-Draft*) con una idea.
2. Un grupo de trabajo lo discute por correo y en reuniones abiertas.
3. Varias empresas lo **implementan** y prueban que sus programas se entienden.
4. Cuando hay **consenso aproximado**, se publica como **RFC**.
5. Años después, si hace falta, se publica una versión actualizada (por ejemplo, TCP se actualizó en el RFC 9293 de 2022).` },
      vida: "Gracias a los estándares abiertos, puedes cambiar de marca de celular, de navegador o de proveedor y todo sigue funcionando con los mismos sitios.",
      err: ["Pensar que una empresa es dueña de HTTP o de TCP/IP.", "Creer que solo los gobiernos pueden participar en la IETF: es abierta a cualquiera.", "Confundir «estándar abierto» con «programa gratuito»: el estándar son las reglas; los programas pueden ser libres o comerciales."],
      ejer: [["¿Qué significa RFC y de dónde viene el nombre?", "Request for Comments (solicitud de comentarios); viene de los documentos humildes de ARPANET en 1969."], ["Da dos ventajas de los estándares abiertos.", "Compatibilidad entre marcas, innovación sin pagar licencias, revisión pública y permanencia."], ["¿Qué organización define los estándares del wifi?", "El IEEE (familia 802.11)."]],
      quiz: [
        { t: "om", p: "¿Cómo se llaman los documentos donde la IETF publica sus estándares?", o: ["RFC", "PDF", "HTML", "ASN"], c: 0, e: "Request for Comments." },
        { t: "om", p: "¿Quién puede participar en la IETF?", o: ["Solo gobiernos", "Solo grandes empresas", "Cualquier persona", "Solo universidades de Estados Unidos"], c: 2, e: "Es una comunidad abierta." },
        { t: "vf", p: "Para usar el protocolo TCP/IP hay que pagar una licencia.", c: false, e: "Es un estándar abierto y gratuito." },
        { t: "om", p: "¿Qué organización define los estándares de wifi?", o: ["IEEE", "W3C", "ICANN", "IETF"], c: 0, e: "La familia IEEE 802.11." },
        { t: "om", p: "¿Cuál es el lema informal de la IETF?", o: ["«Primero el dinero»", "«Consenso aproximado y código que funciona»", "«Solo lo aprobamos nosotros»", "«Más rápido, más caro»"], c: 1, e: "Se aprueba lo que tiene acuerdo amplio y ya funciona en la práctica." }
      ],
      res: ["Un estándar abierto se puede leer y usar sin pagar ni pedir permiso.", "La IETF publica los estándares del internet en RFC.", "W3C/WHATWG (web), IEEE (wifi, Ethernet) y 3GPP/UIT (móviles) son otros organismos.", "Lo abierto permite compatibilidad, competencia y revisión pública.", "Internet triunfó en buena medida por ser abierto."]
    }
  ]
});
