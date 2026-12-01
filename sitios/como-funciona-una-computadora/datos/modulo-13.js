// M13. Redes, internet, wifi y bluetooth
registrarModulo({
  id: "m13", n: 13, nivel: 4, titulo: "Redes, internet, wifi y bluetooth", quizMin: 30, quizN: 20,
  objetivo: "Explicar cómo viajan los datos en una red y en internet, qué hace cada aparato de la red de casa, cómo funcionan el wifi y el bluetooth, y cómo medir y mejorar la conexión.",
  clave: "red lan wan paquete ip mac puerto router modem switch ethernet fibra optica wifi bluetooth nfc internet dns http https velocidad mbps latencia",
  actividades: ["Ver tu dirección IP local: en Windows escribe ipconfig en la terminal (o revisa Configuración → Red e internet → Propiedades).", "Enviar un mensaje en el simulador [Viaje de un paquete](#/simulacion/S12), primero normal y después perdiendo un paquete.", "Dibujar un plano de tu casa marcando dónde está el router y dónde la señal wifi es buena, regular o mala."],
  ejemplos: ["Una conexión de 100 Mbps descarga como máximo unos 12,5 MB por segundo.", "Descargar un juego de 50 GB tarda unos 67 minutos a 100 Mbps y unos 7 minutos a 1 000 Mbps, en condiciones ideales."],
  sims: ["S12"], calcs: ["C2"], gen: ["mbps", "descarga"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con cálculos de velocidad y descargas. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena el camino de una petición web desde tu casa.", o: ["Tu equipo", "Router de casa", "Módem y proveedor de internet", "Routers de internet", "Servidor de la página"], e: "Luego la respuesta hace el camino inverso.", lec: "13-1" },
    { t: "om", p: "¿Qué banda de wifi llega más lejos y atraviesa mejor las paredes?", o: ["2,4 GHz", "5 GHz", "6 GHz", "Todas igual"], c: 0, e: "Las más altas son más rápidas pero de menor alcance.", lec: "13-6" },
    { t: "diag", p: "Señala el puerto de red por cable.", dia: "puertos", c: "rj45", cTexto: "el puerto RJ45", e: "Es el cuadrado con una pestaña abajo.", lec: "13-5" }
  ],
  lecciones: [
    {
      id: "13-1", t: "¿Qué es una red?", d: "Computadoras que conversan; LAN y WAN.", min: 30,
      preg: "Tu celular, la impresora y la televisión de tu casa se «ven» entre sí. ¿Qué los une?",
      obj: ["Definir qué es una red y para qué sirve.", "Distinguir LAN y WAN.", "Identificar los elementos de la red de una casa."],
      txt: `Una **[[red]]** es un conjunto de computadoras y aparatos **conectados** para intercambiar datos y compartir recursos.

## ¿Para qué sirve?
- Compartir **internet** entre todos los aparatos de la casa.
- Compartir **archivos** e **impresoras**.
- **Comunicarse:** mensajes, correo, videollamadas.
- Usar servicios de **otras computadoras**: páginas web, videos, juegos en línea, la nube.

## LAN y WAN
- **[[LAN]]** (red de área local): la red de tu casa, escuela u oficina. Los aparatos están cerca y conectados al mismo router, por cable o wifi.
- **[[WAN]]** (red de área amplia): conecta redes lejanas entre sí: ciudades, países. **[[Internet]]** es la WAN más grande: la **red de redes**, que une millones de redes de todo el mundo.

## Los elementos de una red
| Elemento | Qué es |
|---|---|
| Dispositivos | Computadoras, celulares, impresoras, consolas, televisores |
| Medio | Cable de cobre, fibra óptica u ondas de radio (wifi) |
| Equipos de red | Router, switch, módem, puntos de acceso |
| Protocolos | Reglas para entenderse (TCP/IP, HTTP, wifi) |

## Los [[protocolo|protocolos]]
Para que dos computadoras se entiendan, deben seguir las **mismas reglas**, como dos personas que hablan el mismo idioma y respetan turnos al conversar. Esas reglas son los protocolos. El conjunto más importante es **TCP/IP**, que usa todo internet desde 1983.

Los protocolos se organizan en **capas**, como un servicio de mensajería:
1. **Física:** cables, luz u ondas de radio (el camión).
2. **Enlace:** cómo hablan los aparatos de la misma red local (el reparto dentro del barrio).
3. **Red (IP):** direcciones y rutas entre redes (el sistema postal con códigos postales).
4. **Transporte (TCP):** que lleguen todos los paquetes, completos y en orden (el seguimiento del envío).
5. **Aplicación:** el servicio que usas: web, correo, videollamadas (el contenido de la carta).

## Clientes y servidores
Casi todo en internet sigue el modelo **cliente-servidor**: tu navegador (cliente) **pide** una página y una computadora remota (el [[servidor]]) la **entrega**. También hay redes «de igual a igual», donde todos piden y entregan, como en algunas videollamadas o descargas.`,
      fig: "red", figTxt: "La red de una casa conectada a internet.",
      vida: "Cuando mandas a imprimir desde el celular a la impresora wifi, ambos aparatos están en la misma LAN: el router los conecta sin salir a internet.",
      ej: { enun: "Clasifica: la red wifi de tu escuela, internet, la conexión entre dos sucursales de un banco en ciudades distintas.", pasos: ["Wifi de la escuela: LAN (red local).", "Internet: WAN (la red de redes).", "Sucursales en distintas ciudades: WAN."], res: "Una LAN y dos WAN." },
      act: "Cuenta cuántos aparatos están conectados a la red de tu casa (muchos routers lo muestran en su aplicación o página de configuración) y clasifícalos.",
      err: ["Pensar que internet es una sola computadora gigante: es una red de redes.", "Confundir wifi con internet: el wifi conecta tu aparato al router; internet llega por el módem.", "Creer que los aparatos de la casa solo se comunican a través de internet."],
      quiz: [
        { t: "om", p: "¿Qué es una red?", o: ["Aparatos conectados que intercambian datos", "Un solo cable", "Un programa", "Un tipo de pantalla"], c: 0, e: "Comparten datos y recursos." },
        { t: "om", p: "¿Qué tipo de red es la de tu casa?", o: ["LAN", "WAN", "Internet completa", "Ninguna"], c: 0, e: "Red de área local." },
        { t: "om", p: "¿Qué es un protocolo?", o: ["Un conjunto de reglas para comunicarse", "Un cable", "Un virus", "Una contraseña"], c: 0, e: "Como hablar el mismo idioma." },
        { t: "vf", p: "Internet es una red de redes.", c: true, e: "Une millones de redes en todo el mundo." },
        { t: "om", p: "En el modelo cliente-servidor, tu navegador es…", o: ["El cliente", "El servidor", "El router", "El cable"], c: 0, e: "Pide páginas al servidor." }
      ],
      res: ["Una red conecta aparatos para intercambiar datos y compartir recursos.", "LAN es local; WAN conecta redes lejanas.", "Internet es la red de redes.", "Los protocolos son las reglas; TCP/IP es la base de internet.", "Casi todo funciona como cliente y servidor."]
    },
    {
      id: "13-2", t: "Paquetes", d: "Mandar un libro por correo en muchas cartas numeradas.", min: 35,
      preg: "Si mandas una foto de 4 MB por internet, ¿viaja de una sola pieza?",
      obj: ["Explicar por qué los datos viajan en paquetes.", "Describir qué contiene un paquete.", "Explicar cómo se recuperan los paquetes perdidos."],
      txt: `En internet, los datos **no viajan de una sola pieza**. Se dividen en trozos pequeños llamados **[[paquete|paquetes]]**, normalmente de hasta unos 1 500 bytes.

## Un libro en cartas
Imagina que mandas un libro por correo, pero el correo solo acepta cartas de una hoja. Lo divides en cientos de cartas **numeradas**, cada una con la dirección del destino y la tuya. Las cartas pueden ir por caminos distintos y llegar en desorden; quien las recibe las ordena por número y rearma el libro. Si falta alguna, pide que se la reenvíen.

Así funciona internet: una foto de 4 MB viaja en unos **2 700 paquetes**.

## Qué lleva un paquete
| Parte | Contenido |
|---|---|
| Encabezado | Dirección IP de origen y de destino, número de orden, tipo de datos, controles de errores |
| Carga útil | El trozo de datos (parte de la foto, del mensaje, del video) |

## ¿Por qué en paquetes?
- **Compartir los caminos:** los paquetes de millones de personas se intercalan por los mismos cables, en lugar de que una sola transmisión ocupe la línea.
- **Resistencia:** si un camino se corta, los paquetes toman otro.
- **Recuperación sencilla:** si se pierde un paquete, solo se reenvía ese, no todo el archivo.

## TCP: que llegue todo y en orden
El [[protocolo]] **TCP** se encarga de:
1. Numerar los paquetes.
2. Confirmar cuáles llegaron («recibí hasta el 57»).
3. **Reenviar** los perdidos.
4. Entregar los datos completos y en orden al programa.
Lo usan la web, el correo y las descargas.

## UDP: rápido, aunque se pierda algo
Para videollamadas, juegos en línea y transmisiones en vivo se usa a menudo **UDP**, que no espera reenvíos: es mejor perder un pedacito de imagen que congelar la llamada esperando un paquete viejo. Por eso, con mala conexión, la imagen se pixela en lugar de detenerse.

## Pérdida de paquetes
Una conexión con pérdida de paquetes (por wifi débil o red saturada) se siente lenta y entrecortada aunque «la velocidad» sea alta, porque hay que reenviar o se pierden datos.

?> En el [simulador](#/simulacion/S12) puedes ver los paquetes tomar caminos distintos, llegar en desorden y rearmarse, e incluso perder uno y ver cómo se reenvía.`,
      form: [["Paquetes ≈ tamaño del archivo ÷ datos por paquete", "3 000 000 bytes ÷ 1 500 bytes = 2 000 paquetes."]],
      fig: "paquetes", figTxt: "Un mensaje se divide en paquetes que pueden tomar caminos distintos.",
      vida: "Cuando una videollamada se ve pixelada un momento pero no se congela, está usando UDP: prefiere seguir con algunos datos perdidos que esperar reenvíos.",
      ej: { enun: "¿Cuántos paquetes necesita aproximadamente un archivo de 3 000 000 bytes si cada paquete lleva 1 500 bytes de datos?", pasos: ["Cada paquete lleva 1 500 bytes de datos.", "3 000 000 ÷ 1 500 = 2 000."], res: "Unos 2 000 paquetes (un poco más por los encabezados y controles)." },
      act: "Envía un mensaje en el simulador del viaje de un paquete y observa el orden de llegada. Luego usa «Enviar perdiendo un paquete» y fíjate cómo se recupera.", sim: "S12",
      err: ["Pensar que un archivo viaja entero por un solo cable.", "Creer que la velocidad lo es todo: la pérdida de paquetes también importa.", "Confundir TCP con UDP."],
      quiz: [
        { t: "om", p: "¿Cómo viajan los datos por internet?", o: ["Divididos en paquetes", "De una sola pieza", "En discos", "Por correo postal"], c: 0, e: "Cada paquete lleva un encabezado." },
        { t: "om", p: "¿Qué protocolo se asegura de que lleguen todos los paquetes en orden?", o: ["TCP", "UDP", "HDMI", "SATA"], c: 0, e: "Reenvía los perdidos." },
        { t: "om", p: "¿Qué lleva el encabezado de un paquete?", o: ["Las direcciones de origen y destino y el número de orden", "Solo la foto", "La contraseña del wifi", "Nada"], c: 0, e: "La carga útil lleva los datos." },
        { t: "vf", p: "Las videollamadas suelen usar UDP para no detenerse esperando reenvíos.", c: true, e: "Prefieren perder un poco de imagen." },
        { t: "om", p: "¿Qué ventaja tiene dividir en paquetes?", o: ["Si se pierde uno, solo se reenvía ese", "Ocupa más espacio", "Es más lento siempre", "No hay ventaja"], c: 0, e: "Además, todos comparten los caminos." }
      ],
      res: ["Los datos viajan en paquetes pequeños numerados.", "Cada paquete lleva encabezado (direcciones, orden) y datos.", "Los paquetes comparten caminos y pueden llegar en desorden.", "TCP asegura que todo llegue completo y en orden.", "UDP prioriza la rapidez en llamadas y juegos."]
    },
    {
      id: "13-3", t: "Direcciones IP, MAC y puertos", d: "Domicilio, número de serie y número de departamento.", min: 40,
      preg: "Entre miles de millones de aparatos conectados, ¿cómo llega un paquete justo al tuyo y a la aplicación correcta?",
      obj: ["Explicar qué son la dirección IP, la MAC y los puertos.", "Distinguir IP pública y privada.", "Consultar la IP de tu equipo."],
      txt: `Para que un paquete llegue, necesita tres datos de destino, como una carta a un edificio de departamentos.

## La dirección IP: el domicilio
La **[[dirección IP]]** identifica a un aparato dentro de una red. Las direcciones **IPv4** tienen 4 números del 0 al 255 separados por puntos, como **192.168.1.25** (32 bits, unos 4 300 millones de combinaciones). Como no alcanzan para todos los aparatos del mundo, existe **IPv6**, con direcciones mucho más largas en hexadecimal, como 2001:db8::1a2b.

## IP pública y privada
- La **IP privada** identifica tu aparato **dentro** de tu casa (por ejemplo 192.168.1.25). Se repiten en millones de casas.
- La **IP pública** identifica a **tu casa** en internet. Todos tus aparatos salen a internet compartiendo la IP pública del router.

El router hace la traducción (se llama NAT): cuando tu celular pide una página, el router la pide con la IP pública, recibe la respuesta y la reparte al aparato correcto.

## El DHCP: direcciones automáticas
Cuando un aparato se conecta, el router le **presta** una IP privada automáticamente con un servicio llamado DHCP. Por eso no tienes que configurarla a mano.

## La dirección MAC: el número de serie
La **[[dirección MAC]]** es un identificador **grabado de fábrica** en cada adaptador de red (wifi o cable), como 3C:52:82:A1:7F:0B. Se usa para la comunicación **dentro** de la red local. Muchos celulares usan una MAC «aleatoria» en cada red para proteger tu privacidad.

## Los puertos: el número de departamento
Un aparato tiene muchos programas usando la red a la vez. El **[[puerto]]** es un número que indica a **qué programa o servicio** va el paquete:

| Puerto | Servicio |
|---|---|
| 80 | Web sin cifrar (HTTP) |
| 443 | Web segura (HTTPS) |
| 53 | DNS |
| 25, 587 | Envío de correo |

Así, en la misma computadora, la música, el navegador y la videollamada reciben cada uno sus paquetes.

| Dato | Comparación | Ejemplo |
|---|---|---|
| IP | Domicilio | 192.168.1.25 |
| MAC | Número de serie del buzón | 3C:52:82:A1:7F:0B |
| Puerto | Número de departamento | 443 |

?> En Windows, escribe ipconfig en la terminal para ver tu IP privada y la del router (puerta de enlace). En Linux y Mac, usa ip a o la configuración de red.`,
      form: [["Direcciones IPv4 posibles = 2³² ≈ 4 300 millones", "No alcanzan para todos los aparatos: por eso existen NAT e IPv6."]],
      fig: "red", figTxt: "Cada aparato tiene una IP privada; la casa sale a internet con una IP pública.",
      vida: "Cuando un juego en línea o una cámara de seguridad piden «abrir un puerto» en el router, se trata de permitir que lleguen paquetes desde internet a un programa concreto de tu red. Hazlo solo si sabes lo que haces.",
      ej: { enun: "Tu laptop tiene la IP 192.168.1.30 y el celular la 192.168.1.31. Ambos abren la misma página. ¿Cómo sabe el router a quién darle cada respuesta?", pasos: ["Ambos salen a internet con la misma IP pública.", "El router anota qué aparato y qué puerto hizo cada petición (NAT).", "Cuando llegan las respuestas, consulta su tabla.", "Entrega cada respuesta a la IP privada y al puerto correctos."], res: "El router traduce y reparte gracias a su tabla de traducción." },
      act: "Busca la IP privada de tu computadora o celular en la configuración de red. Busca también la «puerta de enlace»: es la IP de tu router.",
      err: ["Pensar que tu IP privada es visible en internet.", "Creer que la IP identifica a una persona: identifica una conexión.", "Abrir puertos del router sin necesidad."],
      quiz: [
        { t: "om", p: "¿Qué identifica una dirección IP?", o: ["A un aparato dentro de una red", "A un archivo", "A un programa", "A una pantalla"], c: 0, e: "Como un domicilio." },
        { t: "om", p: "¿Qué es una dirección MAC?", o: ["El identificador de fábrica del adaptador de red", "La contraseña del wifi", "Una computadora de Apple", "Un puerto"], c: 0, e: "Se usa dentro de la red local." },
        { t: "om", p: "¿Qué puerto usa la web segura (HTTPS)?", o: ["443", "80", "25", "21"], c: 0, e: "80 es HTTP sin cifrar." },
        { t: "vf", p: "Todos los aparatos de una casa suelen compartir la misma IP pública.", c: true, e: "El router traduce con NAT." },
        { t: "om", p: "¿Qué servicio del router asigna IP automáticamente?", o: ["DHCP", "DNS", "HTTP", "USB"], c: 0, e: "Presta direcciones a cada aparato." }
      ],
      res: ["La IP es el domicilio del aparato en una red.", "La IP privada es dentro de casa; la pública, la de tu casa en internet.", "El router reparte IP privadas (DHCP) y traduce (NAT).", "La MAC es el identificador de fábrica del adaptador.", "Los puertos indican a qué programa va cada paquete."]
    },
    {
      id: "13-4", t: "Módem, router y switch", d: "Qué hace cada aparato de tu casa.", min: 35,
      preg: "La caja que te instaló tu compañía de internet, ¿es un módem, un router o las dos cosas?",
      obj: ["Distinguir módem, router, switch y punto de acceso.", "Identificar los aparatos de la red de tu casa.", "Reiniciar y configurar el router con seguridad."],
      txt: `## El módem: el traductor de la línea
El **[[módem]]** conecta tu casa con la red del **proveedor de internet**. Traduce las señales del medio que llega a tu casa (fibra óptica, cable coaxial, línea telefónica o señal celular) a datos que entiende tu red. Con fibra óptica, el aparato se llama **ONT**.

## El router: el cartero de la casa
El **[[router]]** dirige los paquetes **entre redes**: entre tu red local y internet. Además:
- Reparte las IP privadas (DHCP) y traduce a la IP pública (NAT).
- Tiene un **[[firewall]]** básico que bloquea conexiones no solicitadas desde internet.
- Suele incluir un **punto de acceso wifi**.
- Tiene unos cuantos puertos de red por cable.

## El switch: el repartidor por cable
Un **[[switch]]** conecta varios aparatos **por cable** dentro de la misma red local. Aprende la dirección MAC de cada aparato y envía cada paquete solo al puerto correcto. Útil cuando necesitas más puertos de red que los del router.

## El punto de acceso y las redes en malla
- Un **punto de acceso** agrega cobertura wifi conectado por cable al router.
- Los sistemas **en malla** (mesh) usan varios equipos que se coordinan para cubrir toda la casa con una sola red wifi.
- Los **repetidores** captan la señal y la retransmiten; son baratos, pero suelen reducir la velocidad.

## Todo en uno
Lo más común es que el proveedor instale **un solo aparato** que es módem + router + switch + wifi. Dentro, son funciones distintas.

| Aparato | Función | Comparación |
|---|---|---|
| Módem / ONT | Conecta con el proveedor | La puerta de la calle |
| Router | Dirige entre tu red e internet | El cartero de la casa |
| Switch | Conecta aparatos por cable | El repartidor de cada piso |
| Punto de acceso | Da wifi | Las antenas de la casa |

## Cuidados básicos del router
- **Cambia la contraseña de administración** de fábrica (la que usas para entrar a su configuración, distinta a la del wifi).
- Usa una **contraseña wifi** fuerte y seguridad **[[WPA3]]** o WPA2 (lección 14.8).
- Mantén su **firmware** actualizado.
- Ubícalo en un lugar **central y alto**, lejos de muros gruesos y del microondas.

?> El clásico «apágalo y vuelve a prenderlo» funciona con el router: desconéctalo, espera 30 segundos, conéctalo y espera 2 minutos. Libera su memoria y renegocia la conexión.`,
      fig: "red", figTxt: "Módem, router y los aparatos de la casa.",
      vida: "Si en la casa no hay internet en ningún aparato, el problema está en el módem, el router o el proveedor; si solo falla un aparato, el problema está en ese aparato (lección 16.9).",
      ej: { enun: "Tu router tiene 4 puertos de red y quieres conectar por cable 6 aparatos. ¿Qué haces?", pasos: ["Compra un switch de 8 puertos.", "Conecta un cable del router a un puerto del switch.", "Conecta los 6 aparatos a los puertos libres del switch (y los demás al router)."], res: "Con un switch tienes puertos de sobra en la misma red." },
      act: "Identifica los aparatos de la red de tu casa: ¿tienes un módem y un router separados o uno solo? Mira sus luces y averigua qué indica cada una en el manual.",
      err: ["Dejar la contraseña de administración del router de fábrica.", "Esconder el router dentro de un mueble o detrás de la televisión.", "Confundir un repetidor con un sistema en malla."],
      quiz: [
        { t: "om", p: "¿Qué hace el módem?", o: ["Conecta tu casa con la red del proveedor", "Imprime documentos", "Enfría la PC", "Guarda tus fotos"], c: 0, e: "Traduce las señales de la línea." },
        { t: "om", p: "¿Qué hace el router?", o: ["Dirige los paquetes entre tu red e internet", "Convierte la corriente", "Dibuja la pantalla", "Guarda contraseñas"], c: 0, e: "Además reparte IP y da wifi." },
        { t: "om", p: "¿Para qué sirve un switch?", o: ["Conectar varios aparatos por cable en la red local", "Dar internet sin proveedor", "Cargar celulares", "Ver la televisión"], c: 0, e: "Envía cada paquete al puerto correcto." },
        { t: "vf", p: "Muchos proveedores instalan un aparato que es módem, router y wifi a la vez.", c: true, e: "Son funciones distintas en una caja." },
        { t: "om", p: "¿Dónde conviene colocar el router?", o: ["En un lugar central y alto", "Dentro de un cajón metálico", "Junto al microondas", "En el sótano"], c: 0, e: "Para cubrir mejor la casa." }
      ],
      res: ["El módem conecta tu casa con el proveedor.", "El router dirige entre tu red e internet, reparte IP y tiene firewall.", "El switch conecta aparatos por cable.", "Los puntos de acceso y sistemas en malla amplían el wifi.", "Cambia la contraseña de administración y actualiza el firmware del router."]
    },
    {
      id: "13-5", t: "Cable de red y fibra óptica", d: "Ethernet, categorías y luz en un hilo de vidrio.", min: 30,
      preg: "Si el wifi es tan cómodo, ¿por qué los jugadores y las oficinas siguen usando cables?",
      obj: ["Explicar las ventajas del cable de red.", "Reconocer las categorías de cable Ethernet.", "Explicar cómo funciona la fibra óptica."],
      txt: `## El cable de red (Ethernet)
**[[Ethernet]]** es la tecnología de red por cable más usada, desde los años setenta. El cable tiene **8 hilos de cobre trenzados en 4 pares** (el trenzado reduce las interferencias) y termina en conectores **RJ45**, un poco más anchos que los de un teléfono fijo.

## Ventajas del cable
- **Estabilidad:** casi sin interferencias ni cortes.
- **Menor latencia:** responde más rápido (ideal para juegos y videollamadas).
- **Velocidad constante**, sin importar paredes ni distancia (hasta 100 metros).
- **Más seguro:** hay que conectarse físicamente.

Su desventaja: hay que pasar cables.

## Categorías
| Categoría | Velocidad máxima típica |
|---|---|
| Cat 5e | 1 Gbps (1 000 Mbps) |
| Cat 6 | 1 Gbps (10 Gbps en tramos cortos) |
| Cat 6a | 10 Gbps |
| Cat 7 y 8 | 10–40 Gbps (centros de datos) |

Para una casa, Cat 5e o Cat 6 basta para cualquier plan de internet actual. La velocidad también depende de los puertos: la mayoría son de 1 Gbps; algunos equipos nuevos tienen 2,5 Gbps o más.

## La fibra óptica: luz en un hilo de vidrio
La **[[fibra óptica]]** es un hilo de **vidrio** (o plástico) más delgado que un cabello. Los datos viajan como **pulsos de luz** (encendida = 1, apagada = 0) que rebotan dentro del hilo sin escapar (reflexión total interna), como en un tubo de espejos.

Ventajas frente al cobre:
- **Muchísima más capacidad:** un solo hilo puede llevar terabits por segundo usando varios colores de luz a la vez.
- **Distancias enormes** sin perder señal: kilómetros.
- **No le afectan** las interferencias eléctricas ni los rayos.

Por eso la fibra forma la **columna vertebral de internet**: une ciudades y países, y cruza los océanos en **cables submarinos** que llevan casi todo el tráfico entre continentes. Cada vez más casas reciben internet por fibra hasta un aparato llamado ONT.

## ¿Cable o wifi en casa?
| Usa cable para | Usa wifi para |
|---|---|
| PC de escritorio, consolas, televisor fijo | Celulares, tablets, laptops que se mueven |
| Juegos en línea y videollamadas importantes | Aparatos sin puerto de red |
| Transmisiones en vivo | Lugares donde no puedes pasar cable |

?> No dobles en exceso un cable de fibra óptica: el vidrio puede romperse por dentro y la luz deja de llegar.`,
      fig: "red", figTxt: "El cable y la fibra conectan los aparatos fijos de la red.",
      vida: "Si tu consola o PC de escritorio está cerca del router, conectarla por cable suele eliminar los tirones en los juegos en línea, aunque tu wifi parezca rápido.",
      ej: { enun: "Quieres conectar por cable una PC que está a 15 metros del router y tu plan es de 500 Mbps. ¿Qué cable compras?", pasos: ["15 metros está dentro del límite de 100 m.", "500 Mbps es menos de 1 Gbps.", "Un cable Cat 5e o Cat 6 de 15 metros es suficiente."], res: "Un cable Cat 6 de 15 metros (Cat 5e también sirve)." },
      act: "Si tienes una PC o consola cerca del router, haz una prueba de velocidad por wifi y luego por cable. Compara la velocidad y la latencia (ping).",
      err: ["Comprar cables de categoría altísima para una casa: no hacen más rápido el internet.", "Doblar o pisar los cables de fibra.", "Pensar que el wifi siempre es tan estable como el cable."],
      quiz: [
        { t: "om", p: "¿Qué conector usa el cable de red Ethernet?", o: ["RJ45", "HDMI", "USB-C", "SATA"], c: 0, e: "Un poco más ancho que el telefónico." },
        { t: "om", p: "¿Cómo viajan los datos por la fibra óptica?", o: ["Como pulsos de luz", "Como sonido", "Como imanes", "Como agua"], c: 0, e: "Rebotan dentro del vidrio." },
        { t: "om", p: "¿Cuál es una ventaja del cable sobre el wifi?", o: ["Menor latencia y más estabilidad", "No necesita cables", "Funciona sin router", "Es inalámbrico"], c: 0, e: "Ideal para juegos y videollamadas." },
        { t: "vf", p: "Los cables submarinos de fibra óptica llevan casi todo el tráfico entre continentes.", c: true, e: "Son la columna vertebral de internet." },
        { t: "om", p: "¿Qué categoría de cable basta para un plan de casa de 1 Gbps?", o: ["Cat 5e o Cat 6", "Cat 1", "Ninguna", "Solo fibra"], c: 0, e: "Cat 6a y superiores son para 10 Gbps o más." }
      ],
      res: ["Ethernet usa cables de cobre trenzado con conectores RJ45.", "El cable da estabilidad, baja latencia y velocidad constante.", "Cat 5e y Cat 6 bastan para una casa.", "La fibra óptica transmite pulsos de luz por vidrio, a grandes distancias.", "La fibra es la columna vertebral de internet."]
    },
    {
      id: "13-6", t: "Wifi", d: "Ondas de radio, 2,4, 5 y 6 GHz, estándares y dónde poner el router.", min: 45,
      preg: "¿Por qué el wifi funciona perfecto junto al router pero se corta en el cuarto del fondo?",
      obj: ["Explicar cómo transmite datos el wifi.", "Comparar las bandas y los estándares.", "Mejorar la cobertura y la velocidad del wifi en casa."],
      txt: `El **[[wifi]]** transmite datos con **ondas de radio**, como una radio FM pero en frecuencias mucho más altas. El router y tus aparatos tienen antenas que envían y reciben esas ondas, modulando bits en ellas.

## Las bandas
| Banda | Ventajas | Desventajas |
|---|---|---|
| **2,4 GHz** | Llega más lejos y atraviesa mejor las paredes | Más lenta y saturada (la usan vecinos, bluetooth, microondas) |
| **5 GHz** | Mucho más rápida, menos interferencias | Menor alcance, le afectan más las paredes |
| **6 GHz** (wifi 6E y 7) | La más rápida y despejada | El menor alcance; necesita aparatos compatibles |

Muchos routers transmiten en varias bandas a la vez. Algunos las juntan en un solo nombre y eligen automáticamente la mejor para cada aparato.

## Los estándares
| Nombre | Estándar | Año aproximado |
|---|---|---|
| Wifi 4 | 802.11n | 2009 |
| Wifi 5 | 802.11ac | 2013 |
| Wifi 6 / 6E | 802.11ax | 2019–2020 |
| Wifi 7 | 802.11be | 2024 |

Las versiones nuevas son más rápidas y, sobre todo, manejan **mejor muchos aparatos a la vez**. Para aprovecharlas, tanto el router como el aparato deben ser compatibles.

## Qué debilita la señal
- **Distancia:** la señal se debilita rápidamente al alejarse.
- **Obstáculos:** muros de concreto, ladrillo, metal, espejos, acuarios (el agua absorbe las ondas).
- **Interferencias:** microondas, teléfonos inalámbricos, otros routers vecinos en el mismo canal.
- **Muchos aparatos** compartiendo el mismo router.

## Cómo mejorar el wifi en casa
1. Coloca el router en un lugar **central, alto y despejado**, no dentro de un mueble ni en una esquina.
2. Usa **5 GHz** cerca del router y **2,4 GHz** lejos.
3. Si el router lo permite, elige un **canal** menos saturado (muchos lo hacen solos).
4. Para casas grandes o de varios pisos, usa un sistema **en malla** o un punto de acceso por cable.
5. Conecta por **cable** los aparatos fijos (televisor, consola, PC).
6. Actualiza el **firmware** del router y, si es muy antiguo, considera cambiarlo.

## ¿Es dañino el wifi?
El wifi usa ondas de radio de **muy baja potencia** (menos que un celular) y no ionizantes. Los organismos de salud no han encontrado daños a los niveles que se usan en casa.

?> La intensidad de la señal se indica con las barritas del ícono de wifi. Con una o dos barras, la velocidad baja mucho y la conexión se vuelve inestable.`,
      fig: "ondas", figTxt: "2,4 GHz llega más lejos; 5 y 6 GHz son más rápidas pero de menor alcance.",
      vida: "Si al calentar comida en el microondas se te corta la videollamada, es interferencia en la banda de 2,4 GHz: conectarte a la red de 5 GHz suele resolverlo.",
      ej: { enun: "En tu casa, la recámara del fondo tiene mala señal: está a dos muros de concreto del router, que está en una esquina dentro de un mueble. ¿Qué haces?", pasos: ["Saca el router del mueble y colócalo en alto.", "Si puedes, muévelo a un lugar más central.", "En la recámara, usa la banda de 2,4 GHz, que atraviesa mejor los muros.", "Si no basta, instala un punto de acceso o un sistema en malla."], res: "La cobertura mejora; con malla o punto de acceso, toda la casa queda cubierta." },
      act: "Recorre tu casa con el celular y anota en un plano cuántas barras de wifi hay en cada cuarto. Haz una prueba de velocidad cerca del router y en el cuarto más lejano.",
      err: ["Esconder el router en un mueble o detrás del televisor.", "Comprar un repetidor y colocarlo donde ya casi no llega la señal.", "Pensar que el wifi es internet: puedes tener wifi perfecto y que el proveedor esté caído."],
      quiz: [
        { t: "om", p: "¿Con qué transmite datos el wifi?", o: ["Ondas de radio", "Luz visible", "Sonido", "Cables invisibles"], c: 0, e: "En 2,4, 5 o 6 GHz." },
        { t: "om", p: "¿Qué banda es más rápida pero de menor alcance?", o: ["5 GHz", "2,4 GHz", "FM", "AM"], c: 0, e: "6 GHz todavía más." },
        { t: "om", p: "¿Qué debilita el wifi?", o: ["Muros gruesos, metal y distancia", "El color de las paredes", "La hora del día", "El idioma del sistema"], c: 0, e: "También el agua y las interferencias." },
        { t: "vf", p: "Un microondas puede interferir con el wifi de 2,4 GHz.", c: true, e: "Usan frecuencias cercanas." },
        { t: "om", p: "¿Qué sistema cubre toda una casa grande con una sola red wifi?", o: ["Un sistema en malla (mesh)", "Un cable HDMI", "Un switch sin wifi", "Un módem viejo"], c: 0, e: "Varios equipos coordinados." }
      ],
      res: ["El wifi transmite datos con ondas de radio.", "2,4 GHz llega más lejos; 5 y 6 GHz son más rápidas.", "Wifi 6 y 7 manejan mejor muchos aparatos.", "Distancia, muros, metal, agua e interferencias debilitan la señal.", "Router central y alto, banda adecuada, malla y cable para lo fijo."]
    },
    {
      id: "13-7", t: "Bluetooth y NFC", d: "Conexiones cercanas, emparejamiento y pago con el celular.", min: 30,
      preg: "Tus audífonos inalámbricos y el wifi usan ondas de radio. ¿En qué se diferencian?",
      obj: ["Explicar para qué sirve el bluetooth y cómo se empareja.", "Explicar cómo funciona el NFC.", "Usar estas conexiones con seguridad."],
      txt: `## Bluetooth: conexiones cercanas
El **[[bluetooth]]** conecta aparatos **cercanos** (hasta unos 10 metros, a veces más) con ondas de radio de **2,4 GHz** y **muy poca energía**. No está pensado para llevar internet a toda la casa, sino para unir dos aparatos: audífonos, bocinas, teclado, mouse, reloj, el celular con el auto.

Para evitar interferencias, el bluetooth **salta de frecuencia** cientos de veces por segundo entre decenas de canales, una idea emparentada con la que patentó [Hedy Lamarr](#/personajes/lamarr) en 1942.

## Emparejar
La primera vez, los dos aparatos se **emparejan**:
1. Pon el aparato en **modo de emparejamiento** (suele ser mantener presionado un botón hasta que parpadee una luz).
2. En tu celular o computadora, abre bluetooth y elígelo de la lista.
3. A veces hay que confirmar un código igual en ambas pantallas.

Después se reconectan solos cuando están cerca y encendidos.

## Versiones y energía
Las versiones nuevas (5.x) tienen más alcance y velocidad, y el **Bluetooth de baja energía** permite que relojes, pulseras y sensores funcionen meses con una pila pequeña. El audio por bluetooth se **comprime** y tiene un pequeño retraso (lección 10.4).

## NFC: tocar para conectar
El **[[NFC]]** (comunicación de campo cercano) funciona a **unos pocos centímetros**. Usa inducción magnética: el lector crea un campo que da energía a una antena pequeña, por eso muchas tarjetas NFC **no necesitan batería**. Se usa para:
- **Pagar** con el celular, el reloj o una tarjeta sin contacto.
- Tarjetas de **transporte** y de acceso a edificios.
- Emparejar audífonos o bocinas tocándolos con el celular.

Que funcione solo a pocos centímetros es una ventaja de seguridad: es difícil leerlo a distancia sin que lo notes.

| | Wifi | Bluetooth | NFC |
|---|---|---|---|
| Alcance | Decenas de metros | ≈ 10 m | Pocos centímetros |
| Velocidad | Muy alta | Media | Baja |
| Uso | Red de la casa e internet | Accesorios | Pagos y accesos |

## Seguridad
- Desactiva el bluetooth cuando no lo uses en lugares públicos.
- No aceptes solicitudes de emparejamiento de aparatos desconocidos.
- En el celular, los pagos NFC piden desbloquear o confirmar con huella o rostro.
- Revisa en la configuración qué aparatos están emparejados y elimina los que no reconozcas.

?> Si unos audífonos no se conectan, «olvídalos» en la lista de bluetooth del celular y vuelve a emparejarlos desde cero.`,
      fig: "ondas", figTxt: "Bluetooth y NFC también usan ondas, pero de corto alcance.",
      vida: "Cuando pagas acercando el celular a la terminal, usas NFC; cuando escuchas música en tus audífonos inalámbricos, bluetooth; y cuando ves un video en casa, wifi. Tres tipos de radio en un solo aparato.",
      ej: { enun: "Tus audífonos bluetooth se conectan a la laptop de tu hermano en lugar de a tu celular. ¿Qué haces?", pasos: ["Desactiva el bluetooth de la laptop o desconecta allí los audífonos.", "En tu celular, elige los audífonos en la lista de bluetooth.", "Si sigue fallando, «olvida» los audífonos en el celular y emparéjalos de nuevo en modo de emparejamiento."], res: "Los audífonos quedan conectados a tu celular." },
      act: "Revisa la lista de aparatos bluetooth emparejados en tu celular. Elimina los que ya no uses o no reconozcas.",
      err: ["Dejar el bluetooth activado y visible en lugares públicos.", "Aceptar solicitudes de emparejamiento desconocidas.", "Pensar que el NFC se puede leer a metros de distancia."],
      quiz: [
        { t: "om", p: "¿Para qué se usa principalmente el bluetooth?", o: ["Conectar accesorios cercanos", "Llevar internet a toda la casa", "Conectar ciudades", "Cargar la batería"], c: 0, e: "Audífonos, teclados, relojes." },
        { t: "om", p: "¿A qué distancia funciona el NFC?", o: ["Pocos centímetros", "100 metros", "Un kilómetro", "Cualquier distancia"], c: 0, e: "Por eso es seguro para pagos." },
        { t: "om", p: "¿Qué técnica usa el bluetooth para evitar interferencias?", o: ["Saltar de frecuencia muchas veces por segundo", "Usar cables", "Usar luz", "Apagarse"], c: 0, e: "Emparentada con la idea de Hedy Lamarr." },
        { t: "vf", p: "Muchas tarjetas NFC no necesitan batería.", c: true, e: "El lector les da energía por inducción." },
        { t: "om", p: "¿Qué es emparejar?", o: ["Conectar dos aparatos bluetooth por primera vez", "Cambiar la contraseña", "Formatear", "Instalar un controlador"], c: 0, e: "Luego se reconectan solos." }
      ],
      res: ["El bluetooth conecta aparatos cercanos con poca energía.", "Se emparejan una vez y luego se reconectan solos.", "Salta de frecuencia para evitar interferencias.", "El NFC funciona a centímetros y se usa para pagos y accesos.", "Desactiva el bluetooth en público y no aceptes emparejamientos desconocidos."]
    },
    {
      id: "13-8", t: "Internet y DNS", d: "La red de redes; el DNS como agenda de contactos.", min: 40,
      preg: "Escribes «ejemplo.com» en el navegador. Pero las computadoras se buscan por números. ¿Quién traduce el nombre?",
      obj: ["Explicar cómo está organizado internet.", "Explicar qué hace el DNS.", "Reconocer problemas de DNS."],
      txt: `## La red de redes
**[[Internet]]** no tiene un dueño ni un centro. Es la unión de **miles de redes**: las de los proveedores de internet de cada país, las de universidades, empresas y centros de datos. Se conectan entre sí en **puntos de intercambio** y mediante grandes cables de fibra óptica, incluidos los submarinos.

Los **[[router|routers]]** de internet reciben cada paquete y, consultando sus tablas de rutas, lo envían al siguiente router más cercano a su destino, salto a salto. Un paquete puede pasar por 10 o 20 routers antes de llegar. Si un camino se cae, las rutas se recalculan solas.

## El problema de los nombres
Las computadoras se encuentran por su **dirección IP** (números). Pero las personas recordamos mejor **nombres**: es más fácil «ejemplo.com» que 93.184.215.14. Hace falta alguien que traduzca.

## El DNS: la agenda de contactos
El **[[DNS]]** (sistema de nombres de dominio) es como la **agenda de contactos** de tu celular: buscas «Mamá» y el teléfono marca su número. Cuando escribes un nombre de sitio:
1. Tu equipo pregunta a un **servidor DNS** (normalmente el de tu proveedor o uno público).
2. Si no lo sabe, el DNS pregunta en cadena: a los servidores **raíz**, luego a los del dominio final (.com, .mx, .es) y luego a los del propio sitio.
3. Recibe la IP y te la devuelve.
4. Tu navegador se conecta a esa IP.

Las respuestas se guardan un tiempo en **caché** (en tu equipo, en el router y en el servidor DNS) para no repetir la búsqueda cada vez.

## Los nombres de dominio
En «www.escuela.edu.mx»:
- **.mx** es el dominio de país (México); otros son .es, .ar, .co, .cl.
- **.edu** indica educación; también hay .com, .org, .gob.
- **escuela** es el nombre registrado.
- **www** es un subdominio.

## Problemas de DNS
- Si el DNS falla, puede parecer que «no hay internet», aunque la conexión funcione: los sitios no abren porque no se traducen los nombres.
- Los estafadores registran **dominios parecidos** a los reales (bancco.com, ejemplo-seguro.info) para engañar (lección 14.4). Lee bien la dirección.

?> En algunos sistemas puedes elegir servidores DNS públicos diferentes a los de tu proveedor; algunos ofrecen filtros de seguridad o de contenido para niños.`,
      fig: "dns", figTxt: "El DNS traduce el nombre del sitio en una dirección IP.",
      vida: "Cuando un enlace en un mensaje te lleva a «banco-nacional.verifica-ya.info», el nombre que importa es el que está justo antes del dominio final: «verifica-ya.info», no «banco-nacional».",
      ej: { enun: "¿Cuál es el dominio real en «www.ejemplo.com.cuenta-segura.net/login»?", pasos: ["Lee la parte antes de la primera barra «/»: www.ejemplo.com.cuenta-segura.net.", "Lee de derecha a izquierda: .net, luego cuenta-segura.", "El dominio registrado es cuenta-segura.net; «www.ejemplo.com» es solo un subdominio engañoso."], res: "El sitio real es cuenta-segura.net, no ejemplo.com: es sospechoso." },
      act: "Escribe en la terminal de tu computadora nslookup seguido de un sitio conocido (por ejemplo nslookup wikipedia.org) y observa la dirección IP que devuelve el DNS.",
      err: ["Pensar que internet tiene un centro o un dueño.", "Leer el dominio de izquierda a derecha y caer en un subdominio engañoso.", "Creer que «no hay internet» cuando solo falla el DNS."],
      quiz: [
        { t: "om", p: "¿Qué hace el DNS?", o: ["Traduce nombres de sitios a direcciones IP", "Enfría los servidores", "Comprime videos", "Cobra el internet"], c: 0, e: "Como una agenda de contactos." },
        { t: "om", p: "¿Qué dirigen los routers de internet?", o: ["Los paquetes, salto a salto, hacia su destino", "Las llamadas telefónicas solamente", "La electricidad", "Las impresoras"], c: 0, e: "Usan tablas de rutas." },
        { t: "om", p: "En «escuela.edu.mx», ¿qué indica .mx?", o: ["El país (México)", "Que es una empresa", "Que es inseguro", "El tamaño del sitio"], c: 0, e: "Es el dominio de país." },
        { t: "vf", p: "Internet no tiene un único dueño ni un centro.", c: true, e: "Es la unión de miles de redes." },
        { t: "om", p: "¿Por qué el DNS guarda respuestas en caché?", o: ["Para no repetir la búsqueda cada vez", "Para cobrar más", "Para borrar sitios", "Para ocultar la IP"], c: 0, e: "Así los sitios abren más rápido." }
      ],
      res: ["Internet es la unión de miles de redes sin un centro.", "Los routers llevan cada paquete salto a salto.", "El DNS traduce nombres de dominio a direcciones IP.", "Lee el dominio de derecha a izquierda para no caer en engaños.", "Si falla el DNS, los sitios no abren aunque haya conexión."]
    },
    {
      id: "13-9", t: "¿Qué pasa al abrir una página web?", d: "HTTP y HTTPS paso a paso; el candado.", min: 35,
      preg: "Escribes una dirección y presionas Enter. En menos de un segundo aparece la página. ¿Qué ocurrió en ese segundo?",
      obj: ["Describir los pasos para cargar una página web.", "Explicar la diferencia entre HTTP y HTTPS.", "Interpretar el candado del navegador."],
      txt: `La **World Wide Web**, inventada por [Tim Berners-Lee](#/personajes/bernerslee), es un servicio que funciona sobre internet: páginas con enlaces que se piden con el protocolo **HTTP**.

## Paso a paso
1. **Escribes** la dirección (por ejemplo, https://ejemplo.com/noticias) y presionas Enter.
2. **DNS:** el navegador averigua la IP del servidor (lección 13.8).
3. **Conexión:** abre una conexión TCP con el servidor, al puerto 443.
4. **Cifrado:** como es **HTTPS**, el navegador y el servidor se presentan y acuerdan claves secretas. El servidor muestra un **certificado** que demuestra que es realmente ejemplo.com.
5. **Petición:** el navegador pide la página: «Dame /noticias, por favor».
6. **Respuesta:** el servidor envía el documento **HTML** (el texto y la estructura de la página) con un código de estado: 200 si todo salió bien, 404 si la página no existe.
7. **Más peticiones:** el HTML menciona imágenes, hojas de estilo (CSS) y programas (JavaScript); el navegador los pide también, a veces a otros servidores.
8. **Dibujar:** el navegador interpreta el HTML, aplica el CSS, ejecuta el JavaScript y la GPU dibuja la página en tu pantalla.

Todo en unas décimas de segundo.

## HTTP y HTTPS
- **HTTP:** los datos viajan **sin cifrar**. Cualquiera en el camino (por ejemplo, en un wifi público) podría leerlos o modificarlos.
- **[[HTTPS]]:** los datos viajan **cifrados**. Aunque alguien los capture, solo ve datos revueltos. Además, el certificado confirma que hablas con el sitio verdadero.

Hoy casi todos los sitios usan HTTPS y los navegadores marcan como «No seguro» los que no.

## El candado
El candado junto a la dirección significa que la conexión está **cifrada** y que el certificado es válido **para ese dominio**. Pero **no** significa que el sitio sea honesto: un sitio de estafa también puede tener candado. Siempre revisa que el **nombre del dominio** sea el correcto (lección 14.4).

## Los códigos de error
| Código | Significado |
|---|---|
| 200 | Todo bien |
| 301 / 302 | La página se movió a otra dirección |
| 404 | La página no existe |
| 403 | No tienes permiso |
| 500 | Error en el servidor |

## Las cookies
Muchos sitios guardan pequeños datos en tu navegador llamados **[[cookie|cookies]]**, para recordar tu sesión o tus preferencias, y algunos para seguir tu actividad con fines publicitarios. Puedes revisarlas y borrarlas en la configuración del navegador.

?> Nunca escribas contraseñas ni datos de tarjeta en un sitio sin HTTPS o con advertencias de certificado.`,
      fig: "dns", figTxt: "Primero se busca la IP; luego se pide la página.",
      vida: "Si el navegador muestra una advertencia grande de «Tu conexión no es privada», no la ignores: puede ser un sitio falso o alguien interceptando el wifi.",
      ej: { enun: "Un sitio muestra el candado y la dirección https://banco-nacional-seguro.info. ¿Es seguro escribir tu contraseña del banco?", pasos: ["El candado solo dice que la conexión está cifrada con ese dominio.", "El dominio es banco-nacional-seguro.info, no el dominio oficial del banco.", "Los estafadores también usan HTTPS."], res: "No: el dominio no es el oficial. El candado no garantiza que el sitio sea honesto." },
      act: "Abre un sitio conocido, haz clic en el candado y revisa la información del certificado: ¿a qué dominio pertenece? Busca también la sección de cookies del sitio.",
      err: ["Creer que el candado significa que el sitio es confiable.", "Ignorar las advertencias de certificado.", "Escribir contraseñas en sitios marcados «No seguro»."],
      quiz: [
        { t: "om", p: "¿Qué protocolo usan las páginas web cifradas?", o: ["HTTPS", "HTTP", "FTP", "SATA"], c: 0, e: "La S es de seguro." },
        { t: "om", p: "¿Qué significa el candado del navegador?", o: ["Que la conexión está cifrada con ese dominio", "Que el sitio es honesto", "Que no hay virus", "Que es gratis"], c: 0, e: "Revisa siempre el dominio." },
        { t: "num", p: "¿Qué código de estado indica que la página no existe?", r: 404, tol: 0, e: "404: no encontrado." },
        { t: "vf", p: "Un sitio de estafa puede tener candado.", c: true, e: "El candado no prueba honestidad." },
        { t: "om", p: "¿Qué lenguaje describe la estructura de una página web?", o: ["HTML", "SQL", "Ensamblador", "C"], c: 0, e: "El CSS le da estilo y el JavaScript, interactividad." }
      ],
      res: ["El navegador busca la IP, se conecta, cifra, pide y dibuja la página.", "HTTP no cifra; HTTPS cifra y verifica el sitio con un certificado.", "El candado indica cifrado, no honestidad: revisa el dominio.", "Los códigos 200, 404 y 500 indican el resultado.", "Las cookies guardan datos del sitio en tu navegador."]
    },
    {
      id: "13-10", t: "Velocidad de la conexión", d: "Megabits frente a megabytes, latencia y pruebas de velocidad.", min: 35,
      preg: "Contrataste 100 «megas», pero tu descarga avanza a 11 MB/s. ¿Te están dando menos de lo que pagas?",
      obj: ["Convertir Mbps a MB/s.", "Explicar la latencia y la diferencia entre bajada y subida.", "Hacer e interpretar una prueba de velocidad."],
      txt: `## Megabits y megabytes
Los proveedores anuncian la velocidad en **[[Mbps]]**: **megabits** por segundo (con b minúscula). Los programas de descarga muestran **MB/s**: **megabytes** por segundo (con B mayúscula). Como **1 byte = 8 bits**:

**MB/s = Mbps ÷ 8**

Así, 100 Mbps equivalen como máximo a **12,5 MB/s**. Si tu descarga va a 11 MB/s, estás recibiendo unos 88 Mbps: ¡muy cerca de lo contratado! Siempre hay algo de pérdida por los encabezados de los paquetes y otros controles.

| Plan | Máximo en MB/s |
|---|---|
| 20 Mbps | 2,5 MB/s |
| 100 Mbps | 12,5 MB/s |
| 300 Mbps | 37,5 MB/s |
| 1 000 Mbps (1 Gbps) | 125 MB/s |

## Bajada y subida
- **Bajada** (descarga): lo que recibes: páginas, videos, juegos.
- **Subida** (carga): lo que envías: tu imagen en videollamadas, archivos a la nube, transmisiones en vivo.
Muchos planes tienen menos subida que bajada; la fibra suele ofrecerlas iguales (simétricas).

## La latencia (ping)
La **[[latencia]]** es el **tiempo de ida y vuelta** de un paquete, en milisegundos. No es lo mismo que la velocidad:
- La **velocidad** es como el **ancho** de una carretera (cuántos autos pasan por segundo).
- La **latencia** es cuánto **tarda** cada auto en ir y volver.

| Latencia | Sensación |
|---|---|
| Menos de 20 ms | Excelente para juegos competitivos |
| 20–60 ms | Buena |
| 60–150 ms | Se nota en juegos y videollamadas |
| Más de 150 ms | Retraso molesto |

La latencia depende de la **distancia** al servidor, del tipo de conexión (la fibra y el cable son mejores que el wifi débil o el satelital tradicional) y de lo **saturada** que esté la red.

## ¿Cuánto necesito?
| Uso | Bajada aproximada por persona |
|---|---|
| Navegar y correo | 5 Mbps |
| Videollamada HD | 3–5 Mbps (subida también) |
| Video Full HD | 5–8 Mbps |
| Video 4K | 20–25 Mbps |
| Juegos en línea | 5–10 Mbps, pero importa más la latencia |

Suma lo que usa toda la casa a la vez.

## La prueba de velocidad
Las pruebas en línea miden bajada, subida y latencia. Para que sean justas:
1. Hazla **por cable** o junto al router (el wifi débil limita).
2. Cierra descargas y videos en otros aparatos.
3. Repítela a distintas horas: en la noche la red suele estar más saturada.

?> Usa la [calculadora C2](#/calculadora/C2) para saber cuánto tardará una descarga con tu plan.`,
      form: [["MB/s = Mbps ÷ 8", "100 Mbps ≈ 12,5 MB/s como máximo."], ["Tiempo de descarga (s) = tamaño (GB) × 8 000 ÷ velocidad (Mbps)", "60 GB a 200 Mbps: 60 × 8 000 ÷ 200 = 2 400 s = 40 min."]],
      fig: "red", figTxt: "La velocidad depende de todo el camino: wifi, router y proveedor.",
      vida: "Si tu videollamada se ve mal pero los videos cargan bien, puede ser la subida o la latencia: los videos solo necesitan bajada, y la videollamada necesita ambas.",
      ej: { enun: "¿Cuánto tarda en descargarse un juego de 60 GB con un plan de 200 Mbps, en el caso ideal?", pasos: ["200 Mbps ÷ 8 = 25 MB/s.", "60 GB = 60 000 MB.", "60 000 ÷ 25 = 2 400 s.", "2 400 s ÷ 60 = 40 minutos."], res: "Unos 40 minutos (en la práctica, algo más)." },
      act: "Haz una prueba de velocidad por wifi lejos del router, otra junto a él y, si puedes, otra por cable. Después usa la calculadora para estimar cuánto tardaría en bajar una película de 4 GB con tu velocidad real.", calc: "C2",
      err: ["Confundir Mbps con MB/s.", "Medir la velocidad con wifi débil y culpar al proveedor.", "Pensar que más velocidad siempre arregla la latencia."],
      quiz: [
        { t: "num", p: "¿A cuántos MB/s equivale como máximo un plan de 80 Mbps?", r: 10, e: "80 ÷ 8 = 10 MB/s." },
        { t: "om", p: "¿Qué es la latencia?", o: ["El tiempo de ida y vuelta de un paquete", "La cantidad de datos por segundo", "El precio del plan", "El tamaño del router"], c: 0, e: "Se mide en milisegundos (ping)." },
        { t: "om", p: "¿Qué es la velocidad de subida?", o: ["Lo que envías a internet", "Lo que descargas", "La latencia", "La señal del wifi"], c: 0, e: "Importa en videollamadas y transmisiones." },
        { t: "vf", p: "Para una prueba de velocidad justa conviene conectarse por cable o junto al router.", c: true, e: "El wifi débil limita el resultado." },
        { t: "om", p: "¿Qué importa más en los juegos en línea?", o: ["La latencia baja", "Tener 2 000 Mbps", "El color del cable", "El tamaño de la pantalla"], c: 0, e: "Basta poca velocidad con buena latencia." }
      ],
      res: ["Los planes se miden en megabits (Mbps); las descargas, en megabytes (MB/s).", "MB/s = Mbps ÷ 8.", "La bajada es lo que recibes; la subida, lo que envías.", "La latencia es el tiempo de ida y vuelta y pesa mucho en juegos y llamadas.", "Mide por cable, sin otras descargas y a distintas horas."]
    }
  ]
});
