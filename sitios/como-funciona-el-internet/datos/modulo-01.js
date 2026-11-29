// M1. Qué es el internet
registrarModulo({
  id: "m1", n: 1, nivel: 1, titulo: "Qué es el internet", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué es una red, qué es el internet como «red de redes», diferenciarlo de la web y reconocer quién lo administra.",
  clave: "internet red de redes web cliente servidor gobernanza brecha digital",
  actividades: ["**Dibuja la red de tu casa:** anota todos los aparatos que se conectan (celulares, computadoras, tele, consola, bocina…) y cómo se conectan (wifi, cable, datos móviles). Marca cuál es el router.", "**Clasifica 15 servicios** en «es la web» o «usa internet pero no es la web»: por ejemplo, Wikipedia, WhatsApp, un juego en línea, el correo en una app, una tienda en línea, una videollamada, una página de noticias…", "Usa la simulación [Red de redes](#/simulacion/S1): corta enlaces y comprueba que el mensaje busca otro camino."],
  sims: ["S1"], herr: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), al azar de las lecciones. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "Una red WAN es…", o: ["una red de área amplia, que cubre países o continentes", "la red de una sola casa", "un cable para conectar la impresora", "una red que solo funciona con Bluetooth"], c: 0, e: "WAN significa red de área amplia (*Wide Area Network*); internet es la WAN más grande.", lec: "1-2" },
    { t: "vf", p: "Si un proveedor de internet de un país se cae, se cae todo el internet del mundo.", c: false, e: "Internet está descentralizado: si una red falla, las demás siguen funcionando y el tráfico busca otros caminos.", lec: "1-3" },
    { t: "om", p: "¿Cuál de estos NO es un servicio de la web, aunque use internet?", o: ["Una página de noticias", "Wikipedia en el navegador", "Una llamada de voz por una app de mensajería", "Una tienda en línea abierta en el navegador"], c: 2, e: "Las llamadas de voz por internet usan sus propios protocolos, no las páginas web con HTTP.", lec: "1-4" },
    { t: "om", p: "En el modelo P2P (de igual a igual)…", o: ["solo hay un servidor central", "cada aparato puede ser cliente y servidor a la vez", "no se usa internet", "solo se comparten correos"], c: 1, e: "En P2P los participantes se reparten el trabajo: cada uno pide y también ofrece.", lec: "1-5" },
    { t: "om", p: "¿Qué organización coordina los nombres de dominio y las direcciones IP a nivel mundial?", o: ["La ONU", "ICANN (con la función IANA)", "Una sola empresa de telecomunicaciones", "El W3C"], c: 1, e: "ICANN, organización sin fines de lucro, coordina los identificadores únicos del internet a través de la función IANA.", lec: "1-6" }
  ],
  lecciones: [
    {
      id: "1-1", e: true, t: "El internet en tu día", d: "Todo lo que usa internet sin que lo notes: mapas, pagos, semáforos, TV.", min: 30,
      preg: "Si mañana se apagara el internet durante 24 horas, ¿qué cosas de tu día dejarían de funcionar… incluso algunas que no parecen «de internet»?",
      obj: ["Reconocer servicios cotidianos que dependen del internet.", "Distinguir entre usar internet de forma visible e invisible.", "Explicar por qué el internet se considera una infraestructura básica, como el agua o la electricidad."],
      txt: `Piensa en un día normal. Te despierta la alarma del celular, que ajustó la hora sola gracias a un servidor de tiempo en internet. Revisas mensajes, ves el clima, escuchas música en el camino y el mapa te avisa del tráfico. Pagas con tarjeta en la tienda: la terminal consulta a tu banco **por internet** en un par de segundos. En la noche ves una serie y haces una videollamada.

Hasta aquí todo parece obvio. Pero el internet también trabaja **sin que lo veas**:

- Los **semáforos inteligentes** de muchas ciudades se coordinan por red.
- Las **cajas registradoras**, los cajeros automáticos y las terminales de pago se conectan a sus bancos.
- Los **hospitales** comparten estudios y expedientes; las farmacias consultan recetas.
- Los **medidores** de luz y agua de algunas ciudades envían sus lecturas solos.
- Los camiones de reparto, los aviones y los barcos reportan su posición.
- Las **fábricas** vigilan sus máquinas a distancia.

## Internet visible e invisible
| Uso visible (tú decides usarlo) | Uso invisible (funciona por detrás) |
|---|---|
| Mensajería, redes sociales, video | Pagos con tarjeta y transferencias |
| Correo y videollamadas | Actualización automática de la hora y de las apps |
| Buscar información | Inventarios de tiendas, logística de paquetes |
| Juegos en línea | Cámaras, alarmas, sensores de la ciudad |

## Una infraestructura básica
Por eso se dice que internet es una **infraestructura crítica**, como la red eléctrica, el agua o las carreteras. Cuando falla, no solo se pierde el entretenimiento: se detienen pagos, comunicaciones, trámites y servicios de emergencia. En 2024, por ejemplo, una actualización defectuosa de un programa de seguridad dejó fuera de servicio millones de computadoras con Windows en todo el mundo durante horas: aeropuertos, bancos y hospitales tuvieron problemas el mismo día.

## Datos, no magia
Detrás de cada uno de esos usos hay algo en común: **información que viaja** de un aparato a otro. Una foto, un mensaje, un pago o la lectura de un medidor son, al final, **datos**: ceros y unos que se envían por cables, fibras y ondas de radio. Entender cómo viajan esos datos es el objetivo de este curso.

> Internet no es un lugar ni una empresa: es la forma en que miles de millones de aparatos se ponen de acuerdo para intercambiar datos.`,
      ej: { tit: "Un pago con tarjeta en 2 segundos", txt: `Pagas 150 pesos en una tienda. La terminal lee tu tarjeta, arma un mensaje cifrado con el monto y lo envía por internet (o por la red celular) al procesador de pagos. Este lo reenvía a la red de la tarjeta y de ahí a tu banco, que revisa tu saldo y posibles fraudes y responde «aprobado». La respuesta regresa por el mismo camino. Todo pasa por varias empresas y, a veces, por varios países, en unos 2 segundos.` },
      vida: "Haz una lista de todo lo que hiciste ayer y marca con una estrella lo que necesitó internet aunque no lo pareciera (por ejemplo, pagar con tarjeta o que tu celular ajustara la hora).",
      err: ["Pensar que solo usas internet cuando abres el navegador o las redes sociales.", "Creer que un pago con tarjeta en una tienda física no usa internet.", "Pensar que si «no hay internet» en tu casa, no hay internet en ningún lado: muchas veces solo falla tu conexión."],
      ejer: [["Nombra tres servicios que usan internet de forma invisible.", "Por ejemplo: pagos con tarjeta, actualización automática de la hora, semáforos coordinados, medidores inteligentes, inventarios de tiendas."], ["¿Por qué se dice que internet es una infraestructura crítica?", "Porque de él dependen servicios esenciales (pagos, salud, comunicaciones, transporte); si falla, se detienen actividades básicas."], ["¿Qué tienen en común una foto, un mensaje y un pago?", "Todos son datos (ceros y unos) que viajan de un aparato a otro por la red."]],
      quiz: [
        { t: "om", p: "¿Cuál de estos usos del internet es «invisible» para la mayoría de las personas?", o: ["Ver una serie", "Que la terminal de la tienda consulte a tu banco", "Enviar un mensaje", "Buscar una receta"], c: 1, e: "Al pagar con tarjeta no abres ninguna app, pero la terminal se conecta a tu banco por la red." },
        { t: "vf", p: "Internet es una infraestructura crítica, como la electricidad o el agua.", c: true, e: "De él dependen pagos, salud, comunicaciones y transporte." },
        { t: "om", p: "¿Qué viaja realmente por internet cuando envías una foto?", o: ["La foto impresa", "Datos: ceros y unos", "Ondas de sonido", "Electricidad de tu casa"], c: 1, e: "La foto se convierte en datos digitales (bits) que viajan por cables, fibras y ondas de radio." },
        { t: "om", p: "¿Por qué tu celular ajusta la hora solo?", o: ["Porque adivina", "Porque consulta un servidor de tiempo por la red", "Porque tiene un reloj atómico", "Porque se lo dice el wifi de tu vecino"], c: 1, e: "Los celulares y computadoras sincronizan la hora con servidores de tiempo (protocolo NTP) o con la red celular." },
        { t: "vf", p: "Si no tienes internet en tu casa, significa que se cayó el internet en todo el país.", c: false, e: "Lo más común es que falle solo tu conexión (el router, tu proveedor o la zona), no internet entero." }
      ],
      res: ["Usamos internet de forma visible (apps) e invisible (pagos, hora, logística).", "Internet es una infraestructura crítica.", "Todo lo que viaja por internet son datos: ceros y unos.", "Muchos servicios físicos (tiendas, hospitales, semáforos) dependen de la red.", "Internet no es un lugar ni una empresa, sino un acuerdo para intercambiar datos."]
    },
    {
      id: "1-2", e: true, t: "Qué es una red", d: "Nodos y enlaces; PAN, LAN, MAN y WAN; red de la casa, de la escuela, del país.", min: 35,
      preg: "Tu celular, tu laptop y tu tele están en la misma casa. ¿Cómo «saben» que pueden hablar entre ellos?",
      obj: ["Definir red, nodo y enlace.", "Clasificar redes por su tamaño: PAN, LAN, MAN y WAN.", "Reconocer los medios de enlace: cable, fibra y radio."],
      txt: `Una **red** es un conjunto de aparatos conectados para intercambiar información. Dos palabras sirven para describir cualquier red:

- **Nodo:** cada aparato que participa (celular, computadora, impresora, router, servidor).
- **Enlace:** la conexión entre dos nodos. Puede ser un **cable de cobre**, una **fibra óptica** o una **onda de radio** (wifi, Bluetooth, celular).

Con solo esas dos ideas puedes dibujar cualquier red, desde dos celulares compartiendo una foto hasta todo el planeta.

## Redes según su tamaño
!!dia tiposRed

| Tipo | Significado | Ejemplo |
|---|---|---|
| **PAN** | Red de área personal | Tu celular con tus audífonos Bluetooth y tu reloj |
| **LAN** | Red de área local | La red de tu casa, tu escuela o una oficina |
| **MAN** | Red de área metropolitana | La red que une las sucursales de un banco en una ciudad |
| **WAN** | Red de área amplia | La red de un proveedor que cubre un país; internet es la WAN más grande |

Las siglas vienen del inglés (*Personal, Local, Metropolitan, Wide Area Network*), pero las vas a encontrar así en todos lados.

## ¿Por qué conectar aparatos?
Una red permite **compartir**: una impresora para toda la oficina, una conexión a internet para toda la casa, archivos entre computadoras, o un juego entre consolas. Antes de las redes, para pasar un archivo había que copiarlo a un disquete y llevarlo caminando.

## Cómo se organiza una red
Los nodos se pueden conectar de varias formas (topologías). En casa casi siempre hay una **estrella**: todos los aparatos se conectan a un aparato central, el **router**. En las redes grandes se usa una **malla**: muchos nodos unidos por varios caminos, para que si uno falla haya alternativas. Esa idea —tener varios caminos— es la clave del internet, como verás en la siguiente lección.

## Las reglas: protocolos
Conectar aparatos no basta: tienen que **hablar el mismo idioma**. Ese idioma son los [[protocolo|protocolos]], reglas que dicen cómo empezar una conversación, cómo dividir los datos y qué hacer si algo se pierde. Los verás en el módulo 5.`,
      dentro: `Dentro de una LAN, los aparatos se identifican con una **dirección MAC** grabada en su tarjeta de red (por ejemplo \`3C:22:FB:1A:9E:04\`). El **switch** (conmutador) —que en casa viene dentro del router— aprende qué dirección MAC está en cada puerto y envía cada trama solo a quien corresponde. Para salir a otras redes se usa la dirección IP, que estudiarás en el módulo 4.`,
      ej: { tit: "La red de una escuela", txt: `Una secundaria tiene 40 computadoras en dos salas de cómputo, 6 impresoras y wifi en los salones. Todo forma una **LAN**: cables Ethernet llegan a **switches** en cada sala, y **puntos de acceso wifi** cubren los pasillos. Un router conecta la LAN con el proveedor de internet (WAN). Si la escuela tuviera tres planteles en la misma ciudad unidos por fibra, juntos formarían una **MAN**.` },
      vida: "Revisa los ajustes de Bluetooth de tu celular: los aparatos emparejados forman tu PAN. Luego revisa los aparatos conectados a tu wifi (si administras el router, aparecen en su página de configuración): esa es tu LAN.",
      err: ["Pensar que una red necesita forzosamente cables: el wifi y el Bluetooth también son enlaces.", "Creer que «red» e «internet» son sinónimos: internet es una red de redes, pero tu LAN funciona aunque no tengas internet.", "Confundir el router con el internet mismo: el router solo conecta tu red con la de tu proveedor."],
      ejer: [["Clasifica: tu reloj inteligente con tu celular; la red de un hospital; la red de un proveedor nacional.", "PAN; LAN (o MAN si une varios edificios en la ciudad); WAN."], ["¿Qué ventaja tiene una red en malla sobre una en estrella?", "Hay varios caminos entre nodos: si un enlace falla, el tráfico puede ir por otro."], ["Si se cae el internet en tu casa, ¿puedes seguir imprimiendo desde la laptop a la impresora wifi?", "Sí, en general: la LAN sigue funcionando aunque falle la salida a internet."]],
      quiz: [
        { t: "om", p: "En una red, ¿qué es un nodo?", o: ["El cable que une dos aparatos", "Cada aparato que participa en la red", "La contraseña del wifi", "La velocidad de la conexión"], c: 1, e: "Nodo es cada aparato; el enlace es la conexión entre dos nodos." },
        { t: "om", p: "La red de tu casa es una…", o: ["PAN", "LAN", "MAN", "WAN"], c: 1, e: "Una red de área local (LAN) cubre una casa, escuela u oficina." },
        { t: "vf", p: "Las ondas de radio del wifi son un tipo de enlace de red.", c: true, e: "Los enlaces pueden ser de cobre, fibra óptica u ondas de radio." },
        { t: "om", p: "¿Qué topología se usa normalmente en una casa?", o: ["Malla completa", "Estrella, con el router al centro", "Anillo", "Ninguna"], c: 1, e: "Todos los aparatos se conectan al router: es una estrella." },
        { t: "om", p: "¿Qué necesitan los aparatos, además de estar conectados, para comunicarse?", o: ["Ser de la misma marca", "Hablar el mismo idioma: protocolos", "Estar en el mismo cuarto", "Tener la misma pantalla"], c: 1, e: "Los protocolos son las reglas comunes que permiten entenderse a aparatos de cualquier marca." }
      ],
      res: ["Una red son nodos (aparatos) unidos por enlaces (cable, fibra o radio).", "Por tamaño: PAN, LAN, MAN y WAN.", "Las redes sirven para compartir recursos e información.", "En casa la topología es una estrella; en redes grandes, una malla con varios caminos.", "Los protocolos son el idioma común de la red."]
    },
    {
      id: "1-3", e: true, t: "Internet: la red de redes", d: "Miles de redes independientes que acuerdan un idioma común.", min: 35,
      preg: "Tu proveedor de internet es una empresa, la de tu amigo es otra y la universidad tiene su propia red. ¿Cómo es que todos pueden comunicarse?",
      obj: ["Explicar el internet como una red de redes independientes.", "Describir qué significa que sea descentralizado.", "Reconocer el papel de los protocolos comunes (TCP/IP)."],
      txt: `La palabra **internet** viene de *interconnected networks*: redes interconectadas. No es una sola red de una sola empresa, sino **decenas de miles de redes independientes** —de proveedores, universidades, empresas, gobiernos, centros de datos— que aceptan conectarse entre sí y hablar el mismo idioma.

!!dia redDeRedes

## Cada red es dueña de sí misma
Tu proveedor decide cómo es su red, qué equipos compra y cuánto cobra. La universidad administra la suya. Una empresa de videos tiene la suya. Ninguna manda sobre las demás. Lo que las une son dos cosas:

1. **Conexiones físicas** entre ellas: cables de fibra que se unen en edificios llamados **puntos de intercambio** (IXP) o en centros de datos, y contratos para pasarse tráfico.
2. **Un idioma común:** la familia de protocolos **TCP/IP**. Cualquier aparato que hable TCP/IP puede comunicarse con cualquier otro, sin importar la marca, el país o el tipo de conexión.

En el mundo hay más de 70 000 de estas redes independientes, llamadas **sistemas autónomos**, cada una con un número propio {dato} (registros regionales de internet, 2024).

## Descentralizado y con muchos caminos
Internet no tiene un «centro» ni un interruptor general. Los datos van de red en red, y si un camino falla, los routers buscan otro. Esta idea viene de su origen: en los años sesenta se buscaba una red que siguiera funcionando aunque algunas partes se dañaran (lo verás en el módulo 2).

Eso no significa que sea indestructible: un error de configuración en una red grande, un corte de energía o el corte de varios cables submarinos pueden dejar sin servicio a una región. Pero es muy raro que algo afecte a todo el internet a la vez.

## Una analogía: las carreteras
Piensa en las carreteras de un continente. Hay calles municipales, carreteras estatales, autopistas privadas y puentes internacionales. Cada una tiene un dueño distinto, pero todas usan las **mismas reglas** (manejar por la derecha, semáforos, señales) y están **conectadas**, así que puedes manejar de un país a otro. Internet funciona igual: muchos dueños, reglas comunes, caminos conectados.

?> En la simulación de abajo puedes cortar enlaces entre redes y ver cómo el mensaje encuentra otro camino… hasta que ya no hay alternativas.`,
      dentro: `Las redes independientes se anuncian unas a otras qué direcciones IP pueden alcanzar usando el protocolo **BGP** (*Border Gateway Protocol*). Cada red tiene un **número de sistema autónomo** (ASN). Cuando dos redes se conectan pueden tener un acuerdo de **tránsito** (una paga a la otra para llegar a todo internet) o de **intercambio entre pares** (*peering*: se pasan tráfico sin cobrarse). Lo verás en las lecciones 5.8 y 7.5.`,
      ej: { tit: "Tu mensaje cruza cuatro redes", txt: `Envías un correo desde tu casa en Bogotá a una amiga que estudia en una universidad de Madrid. El correo sale por la red de **tu proveedor**, pasa a la red de un **proveedor internacional** que lo lleva por un cable submarino, entra a la **red académica española** y finalmente a la **red de la universidad**. Cuatro redes de cuatro dueños distintos, una sola conversación.` },
      sim: "S1",
      vida: "Cuando «se cae» una app famosa pero las demás funcionan, el problema suele estar en la red o los servidores de esa empresa, no en todo internet. Revisar si otras páginas funcionan te ayuda a saber dónde está la falla.",
      err: ["Pensar que internet pertenece a una empresa o a un gobierno.", "Creer que existe un «servidor central» del que depende todo internet.", "Pensar que la descentralización hace a internet imposible de fallar: puede haber caídas regionales."],
      ejer: [["¿De qué palabras en inglés viene «internet»?", "De *interconnected networks*: redes interconectadas."], ["¿Qué dos cosas unen a las redes independientes?", "Las conexiones físicas entre ellas (con acuerdos para pasarse tráfico) y un idioma común: los protocolos TCP/IP."], ["Si un enlace entre dos redes se corta, ¿qué pasa con los datos?", "Los routers buscan otro camino disponible; si no hay alternativas, esa parte queda incomunicada."]],
      quiz: [
        { t: "om", p: "¿Qué es internet?", o: ["La red privada de una gran empresa", "Una red de redes independientes que usan protocolos comunes", "Un programa que se instala en la computadora", "Un satélite"], c: 1, e: "Internet son miles de redes independientes interconectadas que hablan TCP/IP." },
        { t: "om", p: "¿Cómo se llama la familia de protocolos que todas las redes de internet comparten?", o: ["HTML", "TCP/IP", "USB", "MP3"], c: 1, e: "TCP/IP es el idioma común del internet." },
        { t: "vf", p: "Internet tiene un interruptor central que lo puede apagar en todo el mundo.", c: false, e: "No hay un centro único; está descentralizado." },
        { t: "om", p: "¿Dónde se conectan físicamente muchas redes entre sí?", o: ["En puntos de intercambio (IXP) y centros de datos", "En las casas de los usuarios", "En los satélites solamente", "En las tiendas de celulares"], c: 0, e: "Los IXP y los centros de datos son los lugares donde las redes se unen con cables." },
        { t: "om", p: "En la analogía de las carreteras, ¿qué representan las reglas de tránsito?", o: ["Los cables", "Los protocolos comunes", "Los usuarios", "Los proveedores"], c: 1, e: "Como las reglas de tránsito, los protocolos son iguales para todas las redes." }
      ],
      res: ["Internet = redes interconectadas (más de 70 000 sistemas autónomos).", "Cada red tiene su propio dueño; ninguna manda sobre las demás.", "Las une la conexión física y el idioma común TCP/IP.", "Es descentralizado: si un camino falla, se busca otro.", "Aun así puede haber caídas regionales."]
    },
    {
      id: "1-4", e: true, t: "Internet y la web no son lo mismo", d: "Internet es la infraestructura; la web es un servicio encima, como el correo o los juegos.", min: 30,
      preg: "Cuando dices «me metí a internet», ¿entraste al internet o a la web?",
      obj: ["Distinguir internet (infraestructura) de la web (servicio).", "Nombrar otros servicios que funcionan sobre internet.", "Explicar qué hace que algo sea «la web»."],
      txt: `En la vida diaria decimos «busqué en internet» o «lo vi en internet», y casi siempre está bien. Pero técnicamente hay una diferencia importante:

- **Internet** es la **infraestructura**: las redes, los cables, los routers y los protocolos que permiten mover datos entre aparatos.
- **La web** (*World Wide Web*) es **un servicio** que funciona encima de internet: páginas enlazadas entre sí, que se piden con el protocolo **HTTP** y se ven en un **navegador**.

Una analogía: internet es la **red de carreteras**; la web es **una empresa de autobuses** que usa esas carreteras. Pero por las mismas carreteras también circulan camiones de carga, taxis y ambulancias: otros servicios.

## Otros servicios de internet que no son la web
| Servicio | Cómo funciona |
|---|---|
| Correo electrónico | Protocolos SMTP, IMAP y POP3 entre servidores de correo (M14) |
| Mensajería y llamadas | Protocolos propios de cada app, a menudo cifrados (M15) |
| Videojuegos en línea | Protocolos rápidos (UDP) entre consola y servidor de juego |
| Transferencia de archivos | FTP, SFTP, programas de sincronización |
| Acceso remoto | SSH, escritorio remoto |
| Nombres (DNS) | Un servicio que usan todos los demás (M6) |

Algunos se pueden usar **también** a través de la web: el correo en el navegador (correo web) es una página que, por detrás, habla con servidores de correo.

## ¿Qué hace que algo sea «la web»?
Tres inventos de **Tim Berners-Lee** en 1989–1991:
1. **HTML:** el lenguaje en que se escriben las páginas.
2. **URL:** la dirección única de cada página (\`https://es.wikipedia.org/wiki/Internet\`).
3. **HTTP:** el protocolo con el que el navegador pide y recibe las páginas.

Y una idea poderosa: el **hipervínculo**, un enlace que te lleva de una página a otra de cualquier servidor del mundo.

## ¿Y las apps?
Muchas apps del celular usan los mismos protocolos de la web (HTTP) por detrás, pero no muestran páginas: piden datos y los dibujan a su manera. Por eso la frontera es borrosa. Lo importante es la idea: **internet es el camino; la web y las apps son algunas de las cosas que viajan por él.**`,
      ej: { tit: "Un día sin la web, pero con internet", txt: `Imagina que mañana todos los servidores web dejaran de responder, pero internet siguiera funcionando. No podrías abrir páginas en el navegador… pero **seguirían** funcionando el correo en apps que usan IMAP, muchos juegos en línea, las llamadas por internet, la sincronización de algunos archivos y el DNS. Y al revés: si se corta tu conexión a internet, ni la web ni nada de eso funciona.` },
      vida: "Fíjate en tu celular: ¿qué apps abren páginas (aunque no lo parezca) y cuáles usan servicios propios? Una pista: si al tocar un enlace dentro de la app se abre un navegador, estás entrando a la web.",
      err: ["Usar «internet» y «la web» como si fueran lo mismo en contextos técnicos.", "Pensar que el correo electrónico es parte de la web: es un servicio distinto y más antiguo.", "Creer que la web nació junto con internet: internet es de los años setenta y la web de 1991."],
      ejer: [["Clasifica: una videollamada, una tienda en línea en el navegador, un correo enviado desde una app, Wikipedia.", "Web: tienda en línea en el navegador y Wikipedia. No web (aunque usan internet): videollamada y correo desde una app de correo."], ["¿Cuáles son los tres inventos que forman la web?", "HTML (lenguaje de las páginas), URL (direcciones) y HTTP (protocolo para pedirlas)."], ["Completa la analogía: si internet son las carreteras, la web es…", "…uno de los servicios que circulan por ellas, como una línea de autobuses."]],
      quiz: [
        { t: "vf", p: "Internet y la web son exactamente lo mismo.", c: false, e: "Internet es la infraestructura; la web es un servicio que funciona encima." },
        { t: "om", p: "¿Con qué protocolo se piden las páginas web?", o: ["SMTP", "HTTP", "FTP", "Bluetooth"], c: 1, e: "HTTP (y su versión cifrada, HTTPS) es el protocolo de la web." },
        { t: "om", p: "¿Quién inventó la web?", o: ["Vint Cerf", "Tim Berners-Lee", "Bill Gates", "Ray Tomlinson"], c: 1, e: "Tim Berners-Lee la creó en el CERN entre 1989 y 1991." },
        { t: "om", p: "¿Cuál de estos servicios NO es la web?", o: ["Una página de noticias", "El correo electrónico enviado con SMTP", "Un blog", "Una enciclopedia en línea"], c: 1, e: "El correo es un servicio propio de internet con sus protocolos (SMTP, IMAP, POP3)." },
        { t: "om", p: "¿Qué es un hipervínculo?", o: ["Un cable muy rápido", "Un enlace que lleva de una página a otra", "Un virus", "Una contraseña"], c: 1, e: "Los enlaces entre páginas de cualquier servidor son la idea central de la web." }
      ],
      res: ["Internet es la infraestructura; la web es un servicio sobre ella.", "Correo, mensajería, juegos y DNS son otros servicios de internet.", "La web = HTML + URL + HTTP + hipervínculos.", "La web nació en 1989–1991; internet es más antiguo.", "Muchas apps usan HTTP por detrás aunque no muestren páginas."]
    },
    {
      id: "1-5", t: "Clientes y servidores", d: "Quién pide y quién responde; P2P como alternativa.", min: 35,
      preg: "Cuando abres una página, tu celular «pide» algo. ¿A quién se lo pide y quién se lo da?",
      obj: ["Explicar el modelo cliente-servidor.", "Identificar clientes y servidores en servicios cotidianos.", "Comparar el modelo cliente-servidor con el P2P."],
      txt: `Casi todo lo que haces en internet sigue un patrón muy simple: **alguien pide y alguien responde**.

- El **cliente** es el que pide: tu navegador, la app de música, el juego en tu consola.
- El **servidor** es el que responde: una computadora (con su programa) que está esperando peticiones y entrega lo que se le pide.

!!dia clienteServidor

## Un ejemplo paso a paso
1. Escribes la dirección de una página de recetas. Tu navegador (**cliente**) envía una **petición**: «dame la página de pasteles».
2. El **servidor** de recetas recibe la petición, busca la página (quizá la arma en ese momento con datos de una base de datos) y envía una **respuesta**.
3. Tu navegador recibe la respuesta y la muestra.

La misma idea se repite en el correo (tu app pide los mensajes nuevos al servidor de correo), en el streaming (la app pide fragmentos de video), en los juegos (la consola envía tus movimientos y recibe los de los demás) y en la nube (tu celular envía fotos para que el servidor las guarde).

## Cliente y servidor son papeles, no tipos de aparato
Un servidor puede ser una máquina enorme en un centro de datos… o tu propia laptop si le instalas un programa servidor. Y una misma computadora puede ser cliente y servidor a la vez. Lo que define el papel es **quién pide y quién responde**.

## Ventajas del modelo cliente-servidor
- Los datos están en **un solo lugar** controlado (fácil de actualizar y respaldar).
- Los clientes pueden ser **sencillos**: tu celular no necesita guardar todo YouTube.
- Es más fácil **controlar el acceso** (contraseñas, permisos).

Su debilidad: si el servidor se cae o se satura, nadie recibe servicio. Por eso los servicios grandes tienen **miles** de servidores (M10).

## La alternativa: P2P (de igual a igual)
En una red **P2P** (*peer to peer*) no hay un servidor central: cada participante es cliente y servidor a la vez. Cuando descargas un archivo por P2P, recibes pedacitos de muchas personas y al mismo tiempo compartes los que ya tienes. Ventaja: no hay un punto único que se sature. Desventaja: es más difícil controlar qué se comparte, y por eso a veces se ha usado para distribuir material sin permiso. P2P también se usa de forma legítima: actualizaciones de videojuegos, algunas videollamadas y sistemas de archivos distribuidos.`,
      ej: { tit: "¿Quién es el cliente y quién el servidor?", txt: `| Situación | Cliente | Servidor |
|---|---|---|
| Ves un video | App de video | Servidor de video (o CDN) |
| Revisas tu correo | App de correo | Servidor de correo |
| Imprimes por wifi | Tu laptop | La impresora (ofrece el servicio de impresión) |
| Juegas en línea | Tu consola | Servidor del juego |
| Tu celular respalda fotos | Tu celular | Servidor de la nube |` },
      vida: "Cuando una app dice «no se pudo conectar con el servidor», ya sabes qué significa: tu app (cliente) envió una petición y nadie respondió, ya sea por tu conexión o porque el servidor tiene problemas.",
      err: ["Pensar que «servidor» es una marca o un tipo especial de aparato: es un papel que cumple una computadora.", "Creer que en P2P no hay riesgo: puedes descargar archivos con malware.", "Pensar que los servidores solo dan páginas web: también entregan correo, video, juegos, archivos y más."],
      ejer: [["En una videollamada entre dos personas, ¿quién es cliente y quién servidor?", "Las apps de ambas personas son clientes; normalmente hay servidores de la empresa que coordinan la llamada (aunque a veces el audio y video viajan directo entre ellas, como en P2P)."], ["Da una ventaja y una desventaja del modelo cliente-servidor.", "Ventaja: datos centralizados, fáciles de controlar y respaldar. Desventaja: si el servidor se cae o se satura, nadie recibe servicio."], ["¿Puede tu laptop ser un servidor?", "Sí, si ejecuta un programa que responde peticiones (por ejemplo, un servidor web o para compartir archivos)."]],
      quiz: [
        { t: "om", p: "En el modelo cliente-servidor, el cliente es…", o: ["el que responde", "el que pide", "el cable", "el proveedor"], c: 1, e: "El cliente envía peticiones; el servidor las responde." },
        { t: "vf", p: "Un servidor siempre es una computadora enorme en un centro de datos.", c: false, e: "Servidor es un papel: cualquier computadora con un programa servidor puede serlo." },
        { t: "om", p: "En una red P2P…", o: ["hay un único servidor central", "cada participante pide y ofrece", "no se comparten datos", "solo hay dos aparatos"], c: 1, e: "En P2P cada nodo es cliente y servidor a la vez." },
        { t: "om", p: "¿Cuál es una debilidad del modelo cliente-servidor?", o: ["Los datos están desordenados", "Si el servidor se satura, nadie recibe servicio", "Los clientes deben ser muy potentes", "No permite contraseñas"], c: 1, e: "Por eso los servicios grandes usan muchos servidores y balanceadores de carga." },
        { t: "om", p: "Cuando tu celular respalda fotos en la nube, ¿quién es el servidor?", o: ["Tu celular", "El servidor del servicio de nube", "El router", "La cámara"], c: 1, e: "Tu celular (cliente) envía las fotos; el servidor de la nube las recibe y guarda." }
      ],
      res: ["Cliente = el que pide; servidor = el que responde.", "Es el patrón de la web, el correo, el streaming y la nube.", "Cliente y servidor son papeles, no tipos de aparato.", "Cliente-servidor centraliza datos pero depende del servidor.", "En P2P cada participante pide y ofrece."]
    },
    {
      id: "1-6", t: "¿Quién es el dueño del internet?", d: "ISP, ICANN, IANA, IETF, W3C y gobiernos: la gobernanza multiactor.", min: 35,
      preg: "Si internet no es de nadie, ¿quién decide qué dominios existen, quién reparte las direcciones y quién inventa las reglas?",
      obj: ["Explicar por qué internet no tiene un único dueño.", "Identificar las organizaciones que coordinan internet y qué hace cada una.", "Describir el modelo de gobernanza multiactor."],
      txt: `Nadie es dueño del internet completo. Pero eso no significa que no haya reglas ni coordinación. Hay **muchos actores**, cada uno con un papel:

## Los dueños de las partes físicas
- **Proveedores de internet (ISP)** y empresas de telecomunicaciones: dueños de sus cables, antenas y routers.
- **Empresas de cables submarinos** (a menudo consorcios de varias compañías, y cada vez más empresas de tecnología).
- **Dueños de centros de datos** y de servidores: empresas, universidades, gobiernos.

## Los coordinadores
| Organización | Qué hace |
|---|---|
| **ICANN** | Organización sin fines de lucro que coordina los nombres de dominio y la asignación de números a nivel mundial. |
| **IANA** | Función operada por ICANN: administra la raíz del DNS, los bloques de direcciones IP y los números de protocolo. |
| **Registros regionales (RIR)** | Reparten direcciones IP en cada región: **LACNIC** (Latinoamérica y el Caribe), **RIPE NCC** (Europa), ARIN, APNIC y AFRINIC. |
| **Registros de dominios** | Administran cada extensión: por ejemplo, NIC México para **.mx** o Red.es para **.es**. |

## Los que escriben las reglas
- **IETF** (*Internet Engineering Task Force*): comunidad abierta de ingenieros que escribe los estándares técnicos (TCP, IP, HTTP…) en documentos llamados **RFC**. Cualquiera puede participar.
- **W3C**: consorcio que crea los estándares de la web (HTML, CSS, accesibilidad).
- **UIT** (Unión Internacional de Telecomunicaciones, de la ONU): estándares de telecomunicaciones como las redes móviles, en coordinación con otras organizaciones.

## Los gobiernos
Cada país tiene leyes sobre telecomunicaciones, privacidad, delitos informáticos y competencia, y reguladores que dan concesiones de espectro o vigilan precios. Algunos gobiernos también bloquean sitios o cortan el internet en momentos de crisis, algo muy debatido (lección 26.7).

## Gobernanza multiactor
Al modelo en el que gobiernos, empresas, comunidad técnica, academia y sociedad civil participan en las decisiones se le llama **gobernanza multiactor** (o multisectorial). Existe incluso un foro de la ONU, el **Foro para la Gobernanza de Internet (IGF)**, donde se discuten estos temas cada año.

> Internet funciona porque miles de organizaciones **eligen** seguir los mismos estándares abiertos. No hay una policía mundial que los obligue: lo hacen porque así sus redes pueden comunicarse con todas las demás.`,
      ej: { tit: "¿Quién interviene para que exista «mitienda.com.mx»?", txt: `1. **ICANN/IANA** mantienen la raíz del DNS, donde aparece **.mx**.
2. **NIC México** administra **.mx** y sus subdominios como **.com.mx**.
3. Un **registrador** (una empresa autorizada) te vende el nombre «mitienda.com.mx».
4. Tu **proveedor de hosting** te da un servidor con una dirección IP, que viene de un bloque que **LACNIC** asignó a esa empresa.
5. Tu sitio funciona con estándares escritos por la **IETF** (HTTP, TLS) y el **W3C** (HTML, CSS).
6. Las **leyes mexicanas** aplican a tu tienda (protección de datos, comercio electrónico).` },
      vida: "Cuando veas una extensión de dominio de tu país (.mx, .ar, .co, .es, .cl…), recuerda que detrás hay un registro nacional que la administra con reglas propias.",
      err: ["Creer que una empresa tecnológica es «dueña del internet».", "Pensar que la ONU gobierna internet: participa, pero la coordinación técnica es de organizaciones como ICANN e IETF.", "Pensar que los estándares de internet son secretos o de pago: la mayoría son abiertos y gratuitos."],
      ejer: [["¿Qué organización reparte direcciones IP en Latinoamérica?", "LACNIC, el registro regional de internet de Latinoamérica y el Caribe."], ["¿Qué hace la IETF?", "Escribe los estándares técnicos del internet (como TCP, IP y HTTP) en documentos llamados RFC, con participación abierta."], ["¿Qué significa gobernanza multiactor?", "Que las decisiones sobre internet involucran a gobiernos, empresas, comunidad técnica, academia y sociedad civil."]],
      quiz: [
        { t: "om", p: "¿Quién es dueño del internet completo?", o: ["Una gran empresa tecnológica", "La ONU", "Nadie: cada red tiene su dueño y hay coordinación entre muchos actores", "El gobierno de Estados Unidos"], c: 2, e: "Internet está formado por redes con dueños distintos, coordinadas por varias organizaciones." },
        { t: "om", p: "¿Qué organización escribe los estándares técnicos como TCP o HTTP?", o: ["IETF", "LACNIC", "FIFA", "UNESCO"], c: 0, e: "La IETF publica los estándares en documentos llamados RFC." },
        { t: "om", p: "¿Qué hace un registro regional como LACNIC?", o: ["Vende computadoras", "Reparte direcciones IP en su región", "Fabrica cables", "Escribe HTML"], c: 1, e: "Los RIR (LACNIC, RIPE NCC, ARIN, APNIC, AFRINIC) asignan bloques de direcciones IP." },
        { t: "vf", p: "Los estándares de internet son en su mayoría abiertos y gratuitos.", c: true, e: "Por eso cualquiera puede construir equipos y programas compatibles." },
        { t: "om", p: "¿Qué organización crea los estándares de la web como HTML y CSS?", o: ["W3C", "ICANN", "IANA", "BGP"], c: 0, e: "El W3C (World Wide Web Consortium) define los estándares de la web." }
      ],
      res: ["Nadie es dueño del internet completo.", "ICANN e IANA coordinan nombres y números; los RIR reparten direcciones IP.", "IETF y W3C escriben estándares abiertos.", "Los gobiernos ponen leyes y regulan, cada uno en su país.", "El modelo es de gobernanza multiactor."]
    },
    {
      id: "1-7", t: "La brecha digital", d: "Quién está conectado y quién no; acceso, costo, habilidades; Latinoamérica.", min: 30,
      preg: "¿Conoces a alguien que no use internet? ¿Es porque no quiere, porque no puede pagarlo, porque no llega a su casa o porque no sabe cómo?",
      obj: ["Definir la brecha digital y sus dimensiones.", "Describir la situación de conectividad en el mundo y en Latinoamérica.", "Proponer acciones para reducir la brecha."],
      txt: `Se llama **brecha digital** a la diferencia entre quienes pueden usar internet de forma útil y quienes no. No es una sola brecha, sino varias:

1. **Acceso (infraestructura):** ¿llega la red? En zonas rurales o montañosas puede no haber fibra ni antenas.
2. **Asequibilidad (costo):** ¿se puede pagar el servicio y el aparato? Un plan de datos puede costar una parte importante del ingreso de una familia.
3. **Habilidades:** ¿se sabe usar? Leer, buscar información, distinguir fuentes confiables y protegerse de fraudes.
4. **Calidad:** no es lo mismo una conexión lenta e inestable que una rápida y continua; tampoco lo es tener solo un celular compartido que una computadora.

## Las cifras
Según la **Unión Internacional de Telecomunicaciones (UIT)**, en 2024 alrededor del **68 % de la población mundial** usaba internet, unos 5 500 millones de personas; eso deja a unos **2 600 millones** sin conexión {dato} (UIT, *Facts and Figures* 2024). La brecha es mayor:
- entre zonas **urbanas y rurales**;
- entre países de **ingresos altos y bajos**;
- entre **hombres y mujeres** en varias regiones;
- entre **jóvenes y adultos mayores**.

En **Latinoamérica y el Caribe**, la mayoría de la población ya usa internet (alrededor de 3 de cada 4 personas), pero con diferencias enormes entre ciudades y campo y entre países {dato} (UIT y CEPAL, 2023–2024). Muchas personas se conectan **solo por el celular**, con datos limitados.

## Por qué importa
Durante la pandemia de 2020, millones de estudiantes en la región no pudieron tomar clases en línea por falta de conexión o de aparato. Hoy, trámites, empleos, bancos y servicios de salud se hacen cada vez más por internet: quien no está conectado queda en desventaja.

## Qué se hace para reducirla
- **Redes comunitarias:** comunidades que construyen y administran su propia red (por ejemplo, en pueblos indígenas de Oaxaca, México).
- **Puntos de acceso públicos:** wifi en plazas, bibliotecas y escuelas.
- **Internet satelital y redes móviles** en zonas remotas (M26).
- **Alfabetización digital:** enseñar a usar internet con seguridad, como este curso.

?> Reducir la brecha no es solo poner cables: también es bajar costos y enseñar habilidades.`,
      ej: { tit: "La misma tarea, dos realidades", txt: `Dos estudiantes deben entregar una investigación. Una vive en la ciudad, tiene fibra óptica en casa y una laptop: busca fuentes, ve videos y escribe con calma. El otro vive en una comunidad rural, comparte con su familia un celular con 2 GB de datos al mes y la señal solo llega en lo alto de una loma. La tarea es la misma; las oportunidades, no. Eso es la brecha digital.` },
      vida: "Si ayudas a un familiar mayor a usar el celular, estás reduciendo la brecha de habilidades. Enséñale primero a reconocer mensajes fraudulentos (M21).",
      err: ["Pensar que la brecha digital es solo «tener o no tener internet»: también importan el costo, la calidad y las habilidades.", "Creer que en Latinoamérica ya todos están conectados: hay grandes diferencias entre zonas.", "Pensar que tener celular equivale a tener acceso pleno: los datos limitados restringen mucho el uso."],
      ejer: [["Nombra las cuatro dimensiones de la brecha digital.", "Acceso (infraestructura), asequibilidad (costo), habilidades y calidad de la conexión."], ["Aproximadamente, ¿cuántas personas en el mundo no usaban internet en 2024 según la UIT?", "Unos 2 600 millones (alrededor del 32 % de la población)."], ["Propón una acción para reducir la brecha en tu comunidad.", "Por ejemplo: talleres para adultos mayores, wifi público en la biblioteca, compartir conocimientos sobre seguridad, apoyar redes comunitarias."]],
      quiz: [
        { t: "om", p: "¿Qué es la brecha digital?", o: ["Un tipo de cable", "La diferencia entre quienes pueden usar internet de forma útil y quienes no", "Un error del wifi", "Una red social"], c: 1, e: "Incluye acceso, costo, habilidades y calidad." },
        { t: "om", p: "Según la UIT, ¿qué porcentaje aproximado de la población mundial usaba internet en 2024?", o: ["10 %", "35 %", "68 %", "99 %"], c: 2, e: "Alrededor del 68 %, unos 5 500 millones de personas." },
        { t: "vf", p: "La brecha digital solo depende de que haya cables en la zona.", c: false, e: "También dependen el costo, las habilidades y la calidad de la conexión." },
        { t: "om", p: "¿Qué es una red comunitaria?", o: ["Una red social de un barrio", "Una red de internet construida y administrada por la propia comunidad", "Un grupo de WhatsApp", "Un tipo de virus"], c: 1, e: "Hay redes comunitarias en zonas rurales donde las empresas no llegan." },
        { t: "om", p: "¿Entre qué grupos suele ser mayor la brecha?", o: ["Entre zonas urbanas y rurales", "Entre usuarios de distintas marcas de celular", "Entre quienes prefieren video o música", "Entre quienes usan modo claro u oscuro"], c: 0, e: "La conectividad rural suele ser mucho menor que la urbana." }
      ],
      res: ["La brecha digital tiene varias dimensiones: acceso, costo, habilidades y calidad.", "Cerca de un tercio de la humanidad no usa internet (UIT 2024).", "En Latinoamérica la mayoría está conectada, con grandes diferencias internas.", "Estar desconectado hoy significa desventaja en educación, trabajo y trámites.", "Redes comunitarias, acceso público y alfabetización digital ayudan a reducirla."]
    },
    {
      id: "1-8", t: "El internet en números", d: "Usuarios, datos por minuto, sitios y correos, con fuente y fecha.", min: 30,
      preg: "¿Cuántos correos crees que se envían en el mundo cada día? ¿Mil millones? ¿Cien mil millones?",
      obj: ["Dimensionar el tamaño del internet con cifras confiables.", "Leer cifras con su fuente y fecha.", "Reconocer por qué las cifras cambian y cómo verificarlas."],
      txt: `Las cifras del internet son tan grandes que cuesta imaginarlas. Aquí tienes algunas, **siempre con su fuente y su año**, porque cambian rápido. Todas llevan la etiqueta {dato}.

| Medida | Cifra aproximada | Fuente |
|---|---|---|
| Personas que usan internet | ≈ 5 500 millones (68 % del mundo) | UIT, 2024 |
| Suscripciones de telefonía móvil | más de 8 000 millones (más que personas) | UIT, 2024 |
| Cables submarinos activos o en construcción | ≈ 600 | TeleGeography, 2025 |
| Correos enviados al día | más de 350 000 millones (incluido el spam) | Radicati Group, 2024 |
| Nombres de dominio registrados | ≈ 360 millones | Verisign, 2024 |
| Sistemas autónomos (redes independientes) | más de 70 000 | Registros regionales, 2024 |

## ¿Cómo se miden estas cosas?
- **Encuestas** de hogares que hacen los institutos de estadística de cada país (por ejemplo, la ENDUTIH del INEGI en México).
- **Registros**: los dominios y las direcciones IP se cuentan en las bases de datos de los registros.
- **Mediciones de tráfico** en los puntos de intercambio y en las redes de los proveedores.
- **Estimaciones** de empresas de investigación, que a veces usan métodos distintos y dan cifras diferentes.

## Leer cifras con espíritu crítico
1. **¿Quién lo dice?** Un organismo internacional, un instituto de estadística o una empresa que vende un producto.
2. **¿Cuándo?** Una cifra de 2015 sobre internet ya es historia.
3. **¿Qué mide exactamente?** «Usuarios de internet» puede significar «usó internet al menos una vez en los últimos tres meses».
4. **¿Es una medición o una estimación?**

## El tráfico crece y crece
El volumen de datos que se mueve por internet crece cada año, impulsado sobre todo por el **video**, que representa la mayor parte del tráfico de los usuarios. Las redes móviles también crecen rápido: cada persona usa más gigabytes al mes que el año anterior. Por eso los proveedores siempre están ampliando cables, antenas y centros de datos.

?> Las infografías del tipo «en un minuto de internet pasa…» se comparten mucho; antes de creerles, busca de dónde salen sus números.`,
      ej: { tit: "Calculando con cifras reales", txt: `Si se envían unos 350 000 millones de correos al día y en el mundo hay unos 4 500 millones de usuarios de correo {dato} (Radicati, 2024), en promedio serían unos **78 correos por usuario al día**. Como mucha gente recibe pocos, ese promedio delata algo: una gran parte es **spam** y correos automáticos (notificaciones, boletines). Lo verás en el módulo 14.` },
      vida: "Busca en el sitio de tu instituto nacional de estadística la encuesta sobre uso de tecnologías en los hogares. ¿Qué porcentaje de personas de tu país usa internet? ¿De qué año es el dato?",
      err: ["Creer una cifra sin revisar su fuente y su fecha.", "Comparar cifras que miden cosas distintas (por ejemplo, «suscripciones» con «personas»).", "Pensar que las cifras de internet se mantienen: cambian cada año."],
      ejer: [["¿Por qué hay más suscripciones móviles que personas en el mundo?", "Porque muchas personas tienen más de una línea (trabajo y personal, tabletas, módems, aparatos conectados)."], ["Menciona tres preguntas para evaluar una cifra.", "¿Quién lo dice? ¿Cuándo? ¿Qué mide exactamente? ¿Es medición o estimación?"], ["¿Qué tipo de contenido representa la mayor parte del tráfico de los usuarios?", "El video."]],
      quiz: [
        { t: "om", p: "Según la UIT, ¿cuántas personas usaban internet en 2024, aproximadamente?", o: ["550 millones", "5 500 millones", "55 000 millones", "8 000 millones"], c: 1, e: "Unos 5 500 millones, el 68 % de la población mundial." },
        { t: "om", p: "¿Qué contenido genera la mayor parte del tráfico de los usuarios de internet?", o: ["Texto", "Correos", "Video", "Música"], c: 2, e: "El video es, por mucho, lo que más datos consume." },
        { t: "vf", p: "Una cifra sobre internet de hace diez años sigue siendo válida hoy.", c: false, e: "Las cifras de internet cambian rápido; siempre revisa la fecha." },
        { t: "om", p: "¿Cuántos cables submarinos activos o en construcción hay, aproximadamente?", o: ["6", "60", "600", "60 000"], c: 2, e: "Unos 600, según TeleGeography (2025)." },
        { t: "om", p: "¿Por qué la cifra de correos diarios es tan alta?", o: ["Porque cada persona escribe cientos de cartas", "Porque incluye mucho spam y correos automáticos", "Porque se cuentan las letras", "Porque es un error"], c: 1, e: "Una gran parte del correo es spam y notificaciones automáticas." }
      ],
      res: ["Unos 5 500 millones de personas usan internet (UIT 2024).", "Hay alrededor de 600 cables submarinos y más de 70 000 redes independientes.", "Las cifras se obtienen de encuestas, registros, mediciones y estimaciones.", "Siempre revisa quién da la cifra, cuándo y qué mide.", "El tráfico crece cada año, impulsado por el video."]
    }
  ]
});
