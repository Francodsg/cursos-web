// M7. La tarjeta madre y cómo se conectan las partes
registrarModulo({
  id: "m7", n: 7, nivel: 2, titulo: "La tarjeta madre y cómo se conectan las partes", quizMin: 25, quizN: 15,
  objetivo: "Identificar cada zona de la tarjeta madre, entender los buses, el chipset, PCI Express, los formatos, la UEFI y la compatibilidad, y seguir el viaje de un dato.",
  clave: "tarjeta madre placa base zocalo socket chipset bus pcie atx micro-atx mini-itx panel trasero uefi bios pila cmos compatibilidad",
  actividades: ["Explorar todas las zonas de la [tarjeta madre interactiva](#/simulacion/S9) hasta que el contador llegue a 11 de 11.", "Identificar el modelo de tu tarjeta madre (en Windows: busca «Información del sistema» y revisa «Fabricante de la placa base» y «Producto de la placa base») y descargar su manual.", "Seguir en el simulador [El viaje de un clic](#/simulacion/S10) los 8 pasos y explicar cuál te pareció más sorprendente."],
  ejemplos: ["Un módulo DDR4 no entra en una ranura DDR5 porque la muesca está en otro lugar: la placa impide el error físicamente.", "Al presionar una tecla, la señal viaja por USB al chipset, de ahí al procesador y al sistema operativo, y la tarjeta gráfica dibuja la letra: todo en unos milisegundos."],
  sims: ["S9", "S10"], calcs: [], gen: [],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con preguntas para señalar zonas de la tarjeta madre. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Señala el conector de 24 pines de la fuente de poder.", dia: "placa", c: "atx24", cTexto: "el conector de 24 pines", e: "Es el conector alargado vertical del borde derecho de la placa.", lec: "7-2" },
    { t: "diag", p: "Señala el chipset.", dia: "placa", c: "chipset", cTexto: "el chipset", e: "Está en la parte inferior, normalmente bajo un disipador plano.", lec: "7-3" },
    { t: "diag", p: "Señala la ranura donde va la tarjeta gráfica.", dia: "placa", c: "pcie", cTexto: "la ranura PCIe x16", e: "Es la ranura larga horizontal debajo del procesador.", lec: "7-4" },
    { t: "diag", p: "Señala la pila que conserva la configuración y la hora.", dia: "placa", c: "pila", cTexto: "la pila CMOS", e: "Es la pila de botón de la esquina inferior izquierda en este diagrama.", lec: "7-7" },
    { t: "ord", p: "Ordena el viaje de un clic.", o: ["El mouse detecta el clic", "La señal viaja por USB", "El controlador USB avisa al procesador", "El sistema operativo entrega el evento al programa", "La tarjeta gráfica dibuja y la pantalla lo muestra"], e: "Del mouse a la pantalla en milisegundos.", lec: "7-9" }
  ],
  lecciones: [
    {
      id: "7-1", t: "La tarjeta madre", d: "La ciudad donde viven y se comunican las piezas.", min: 30,
      preg: "El procesador, la memoria y el disco son piezas separadas. ¿Cómo se ponen de acuerdo para trabajar juntas?",
      obj: ["Explicar la función de la tarjeta madre.", "Usar la comparación de la ciudad para describirla."],
      txt: `La **[[tarjeta madre]]** (también llamada **placa base**, placa madre o *motherboard*) es la placa de circuito más grande de la computadora. **Todas las demás piezas se conectan a ella**, directamente o por cables: el procesador, la memoria RAM, el almacenamiento, la tarjeta gráfica, la fuente de poder y los puertos.

## Una ciudad
Imagina la tarjeta madre como una **ciudad**:
- El **procesador** es el ayuntamiento, donde se toman las decisiones.
- La **RAM** es el mercado central, siempre lleno de actividad.
- La **tarjeta gráfica** es el estudio de cine.
- El **almacenamiento** es la gran bodega.
- Las **pistas de cobre** grabadas en la placa son las calles y avenidas: los **[[bus|buses]]** por donde viajan los datos.
- El **[[chipset]]** es el centro de distribución que dirige el tráfico hacia los barrios (USB, audio, red).
- Los **reguladores de voltaje** son la planta que reparte la energía a cada edificio con el voltaje justo.

## Qué hace
1. **Conecta** físicamente todas las piezas.
2. **Comunica:** sus buses llevan los datos entre ellas.
3. **Alimenta:** recibe la energía de la fuente y la reparte, bajándola a los voltajes que necesita cada parte (por ejemplo, alrededor de 1 V para el procesador).
4. **Arranca el sistema:** guarda el [[firmware]] [[UEFI]], que despierta a la computadora al encenderla.
5. **Integra funciones:** sonido, red por cable, a veces wifi y bluetooth, y puertos USB.

## Por dentro de la placa
Una tarjeta madre no es una sola capa: tiene entre **6 y 12 capas** de fibra de vidrio y cobre apiladas, con miles de pistas finísimas en cada una. Algunas pistas, como las que van a la RAM, deben tener exactamente la misma longitud para que las señales lleguen al mismo tiempo: ¡por eso a veces verás pistas que hacen zigzag!

## La placa decide qué puedes usar
La tarjeta madre determina:
- Qué **procesadores** aceptas (su zócalo y chipset).
- Qué **RAM** (DDR4 o DDR5) y cuánta.
- Cuántas unidades **M.2** y **SATA** puedes conectar.
- Qué **puertos** tendrás.
- Qué tamaño de **gabinete** necesitas.

Por eso, al armar una PC, se elige con mucho cuidado (lección 7.8).

?> En laptops y celulares también hay una placa principal, pero mucho más compacta y con casi todo soldado.`,
      fig: "placa", figTxt: "Mapa de una tarjeta madre con sus zonas principales.",
      vida: "Cuando una laptop «no prende» y el técnico dice que «falló la placa», se refiere a la tarjeta madre: como todo depende de ella, suele ser la reparación más cara.",
      ej: { enun: "Describe con la comparación de la ciudad qué pasa al abrir una foto.", pasos: ["El ayuntamiento (procesador) recibe la orden del usuario.", "Pide a la bodega (SSD) la foto por las avenidas (buses), pasando por el centro de distribución (chipset) o por una vía directa (M.2).", "La foto se deja en el mercado central (RAM).", "El estudio de cine (tarjeta gráfica) la dibuja en la pantalla."], res: "La tarjeta madre es la ciudad que conecta a todos los participantes." },
      act: "Abre el simulador de la tarjeta madre y toca cada zona. Anota en una lista qué pieza se conecta en cada una.", sim: "S9",
      err: ["Pensar que la tarjeta madre «procesa» datos: los transporta y conecta; procesa el procesador.", "Comprar piezas sin revisar si la placa las acepta.", "Tocar la placa por la superficie de los componentes en lugar de por los bordes."],
      quiz: [
        { t: "om", p: "¿Qué hace la tarjeta madre?", o: ["Conecta, comunica y alimenta a todas las piezas", "Dibuja la imagen", "Guarda los archivos para siempre", "Enfría el procesador"], c: 0, e: "Es la ciudad donde viven las piezas." },
        { t: "om", p: "¿Qué son las pistas de cobre de la placa?", o: ["Los caminos (buses) por donde viajan los datos", "Decoración", "Antenas de wifi", "Sensores de temperatura"], c: 0, e: "Son las calles y avenidas." },
        { t: "vf", p: "La tarjeta madre determina qué procesador y qué RAM puedes usar.", c: true, e: "Por su zócalo, chipset y ranuras." },
        { t: "om", p: "¿Cuál es otro nombre de la tarjeta madre?", o: ["Placa base", "Tarjeta gráfica", "Fuente", "Disco"], c: 0, e: "También se le dice placa madre (en inglés, *motherboard*)." },
        { t: "om", p: "¿Cuántas capas suele tener una tarjeta madre?", o: ["Entre 6 y 12", "Una", "Cien", "Ninguna"], c: 0, e: "Capas de fibra de vidrio y cobre." }
      ],
      res: ["La tarjeta madre conecta todas las piezas de la computadora.", "Es como una ciudad: las pistas son las avenidas y el chipset, el centro de distribución.", "Conecta, comunica, alimenta, arranca el sistema e integra funciones.", "Tiene varias capas con miles de pistas de cobre.", "Determina qué procesador, RAM, discos y gabinete puedes usar."]
    },
    {
      id: "7-2", t: "Recorrido por la placa", d: "Zócalo, ranuras de RAM, PCIe, M.2, SATA y conectores de energía.", min: 45,
      preg: "Si abres una PC, ves una placa llena de ranuras, conectores y piezas. ¿Qué es cada cosa?",
      obj: ["Identificar las zonas principales de una tarjeta madre.", "Explicar qué se conecta en cada una."],
      txt: `Vamos a recorrer una tarjeta madre de PC de escritorio de arriba abajo. Usa el [simulador de la tarjeta madre](#/simulacion/S9) para ver cada zona mientras lees.

## 1. Zócalo del procesador
El **[[zócalo]]** (*socket*) es un cuadro con cientos o miles de contactos donde se coloca el procesador. Tiene una palanca o marco metálico que lo sujeta. Alrededor hay agujeros o soportes para montar el **disipador**.

## 2. Reguladores de voltaje (VRM)
Alrededor del zócalo hay pequeñas piezas cuadradas, a menudo bajo disipadores metálicos: son los **reguladores** que convierten los 12 V de la fuente en el voltaje bajo y preciso del procesador. En placas para procesadores potentes son más grandes.

## 3. Ranuras de RAM
Dos o cuatro ranuras largas y paralelas, junto al procesador, con pestañas en los extremos. Reciben los módulos de memoria (lección 5.5).

## 4. Conector de energía de 24 pines
Un conector grande, normalmente en el borde derecho: recibe el cable principal de la [[fuente de poder]].

## 5. Conector EPS de 8 pines
Arriba a la izquierda, cerca del procesador: lleva 12 V directamente para el procesador. Si se olvida, la PC no arranca.

## 6. Ranuras PCI Express
Ranuras horizontales. La más larga y cercana al procesador (**x16**) es para la **tarjeta gráfica**; otras más cortas sirven para tarjetas de red, de sonido o de captura (lección 7.4).

## 7. Ranuras M.2
Ranuras pequeñas y planas, a veces bajo un disipador, para SSD NVMe (lección 6.4).

## 8. Chipset
Un chip en la parte inferior, bajo un disipador plano (lección 7.3).

## 9. Puertos SATA
Conectores en forma de L en el borde: para discos duros y SSD de 2,5 pulgadas.

## 10. Panel trasero
Los puertos que asoman por detrás del gabinete: USB, red, audio y video (lección 7.6).

## 11. Conectores internos
- **Panel frontal:** pines pequeños para el botón de encendido, el de reinicio y las luces.
- **USB frontales** y **audio frontal:** para los puertos del frente del gabinete.
- **Ventiladores:** conectores de 4 pines marcados como CPU_FAN, SYS_FAN o CHA_FAN.

## 12. Pila CMOS
Una pila de botón (CR2032) que conserva la hora y la configuración (lección 7.7).

## 13. Otros detalles
- Algunos chips de **audio** y **red**.
- **LED de diagnóstico** (CPU, DRAM, VGA, BOOT) en muchas placas modernas: se encienden si algo falla al arrancar (lección 16.6).
- Serigrafía: todo está **rotulado** con letras blancas impresas en la placa. ¡Léelas!

?> El manual de la placa trae un dibujo con cada componente numerado. Tenerlo a la mano evita casi todos los errores al armar.`,
      fig: "placa", figTxt: "Las zonas principales de una tarjeta madre ATX.",
      vida: "Las letras impresas en la placa (como CPU_FAN, SATA1, M2_1 o F_PANEL) dicen qué va en cada lugar. Los técnicos las leen antes de conectar nada.",
      ej: { enun: "¿Dónde conectas cada cosa: el ventilador del disipador, un disco duro y la tarjeta gráfica?", pasos: ["Ventilador del disipador: al conector CPU_FAN, cerca del zócalo.", "Disco duro: cable de datos a un puerto SATA de la placa y cable de energía SATA de la fuente.", "Tarjeta gráfica: en la ranura PCIe x16 más cercana al procesador, con sus cables de energía PCIe de la fuente."], res: "CPU_FAN, SATA y PCIe x16, respectivamente." },
      act: "Explora todas las zonas del simulador. Si tienes una PC de escritorio y permiso, apágala, desenchúfala, descárgate de estática y, sin tocar nada, identifica estas zonas en la placa real.", sim: "S9", seg: "amarillo",
      err: ["Conectar el ventilador del procesador a un conector de ventilador del gabinete: la placa puede no detectarlo y mostrar un error.", "Olvidar el conector EPS de 8 pines.", "Poner la tarjeta gráfica en una ranura PCIe que no es la x16 principal."],
      quiz: [
        { t: "om", p: "¿Dónde va la tarjeta gráfica?", o: ["En la ranura PCIe x16", "En una ranura de RAM", "En un puerto SATA", "En el zócalo"], c: 0, e: "La más larga y cercana al procesador." },
        { t: "om", p: "¿Qué hace el conector EPS de 8 pines?", o: ["Alimenta al procesador con 12 V", "Conecta el mouse", "Conecta el monitor", "Lleva la red"], c: 0, e: "Sin él, la PC no arranca." },
        { t: "om", p: "¿Para qué son los reguladores de voltaje (VRM)?", o: ["Convertir los 12 V en el voltaje bajo del procesador", "Guardar datos", "Conectar a internet", "Enfriar la RAM"], c: 0, e: "Están alrededor del zócalo." },
        { t: "vf", p: "Los conectores de la placa están rotulados con letras impresas.", c: true, e: "CPU_FAN, SATA1, F_PANEL, etcétera." },
        { t: "om", p: "¿A qué conector va el ventilador del disipador del procesador?", o: ["CPU_FAN", "SATA1", "USB", "HDMI"], c: 0, e: "Así la placa controla su velocidad y lo vigila." }
      ],
      res: ["El zócalo recibe el procesador; alrededor están los reguladores de voltaje.", "Las ranuras largas junto al procesador son para la RAM.", "El conector de 24 pines y el EPS de 8 pines reciben la energía.", "La ranura PCIe x16 es para la tarjeta gráfica; las M.2, para SSD NVMe.", "Todo está rotulado en la placa y explicado en su manual."]
    },
    {
      id: "7-3", t: "Chipset y buses", d: "Las carreteras de los datos y el ancho de la carretera.", min: 35,
      preg: "Hay decenas de aparatos conectados a la placa. ¿Todos hablan directamente con el procesador?",
      obj: ["Explicar qué es un bus y su ancho de banda.", "Describir el papel del chipset.", "Distinguir lo que se conecta al procesador y al chipset."],
      txt: `## Los buses: las carreteras
Un **[[bus]]** es un camino compartido por donde viajan los datos entre piezas. Como una carretera, se describe por:
- **Ancho:** cuántos bits viajan a la vez (como el número de carriles).
- **Velocidad:** cuántas veces por segundo se envían datos.
- **[[Ancho de banda]]:** cuántos datos pasan por segundo en total = ancho × velocidad.

Los buses modernos (como PCI Express o USB) son **en serie**: envían los bits uno tras otro, pero a velocidades altísimas, por varios «carriles» independientes.

## Conexiones directas al procesador
Los procesadores actuales tienen integrados varios **controladores** y se conectan directamente con lo que necesita más velocidad:
- La **memoria RAM**, por el bus de memoria.
- La **tarjeta gráfica**, por 16 carriles PCIe.
- Uno o dos **SSD NVMe**, por 4 carriles PCIe cada uno.
- Algunos puertos USB rápidos, en ciertos modelos.

## El chipset: el centro de distribución
Todo lo demás pasa por el **[[chipset]]**, un chip de la placa conectado al procesador por un enlace rápido. El chipset reparte ese enlace entre muchos dispositivos más lentos:
- Puertos **USB** adicionales.
- Puertos **[[SATA]]** para discos.
- Ranuras **M.2** y **PCIe** extra.
- **Red** por cable, **wifi** y **audio**.

Es como una central de autobuses: los viajeros de muchos barrios llegan a la central y de ahí sale un tren rápido hacia el centro.

| Conectado al procesador | Conectado al chipset |
|---|---|
| RAM | USB adicionales |
| Tarjeta gráfica | SATA |
| SSD NVMe principal | Red, wifi, audio |
| | M.2 y PCIe adicionales |

## Por qué importa
- El enlace entre chipset y procesador es **compartido**: si copias datos entre dos SSD conectados al chipset mientras usas la red y varios USB, pueden competir por el ancho de banda.
- El **modelo de chipset** determina cuántos puertos y ranuras tiene la placa, si permite acelerar el procesador (*overclocking*) y qué procesadores acepta. Por eso hay placas «de entrada» y «de gama alta» con el mismo zócalo.

## En las laptops y celulares
Muchos procesadores de laptop y todos los de celular integran el chipset dentro del mismo chip (un SoC), para ahorrar espacio y energía.

?> Antiguamente había dos chipsets llamados «puente norte» y «puente sur». El puente norte se metió dentro del procesador hace años; el chipset actual es el heredero del puente sur.`,
      form: [["Ancho de banda total = carriles × velocidad por carril", "4 carriles a 2 000 MB/s = 8 000 MB/s."]],
      fig: "buses", figTxt: "Lo más rápido va directo al procesador; lo demás, a través del chipset.",
      vida: "Si una memoria USB copia más lento en un puerto que en otro, puede ser que uno esté conectado directamente a un controlador más rápido y el otro comparta ancho de banda o sea de una versión USB más antigua.",
      ej: { enun: "Un bus tiene 4 carriles y cada carril transporta unos 2 000 MB/s. ¿Cuál es su ancho de banda total?", pasos: ["Ancho de banda total = carriles × velocidad por carril.", "4 × 2 000 = 8 000 MB/s."], res: "Unos 8 000 MB/s (8 GB/s)." },
      act: "Busca en la página del fabricante de tu placa (o en su manual) el diagrama de bloques: muestra qué está conectado al procesador y qué al chipset.",
      err: ["Pensar que todo se conecta directamente al procesador.", "Ignorar que el enlace del chipset se comparte.", "Creer que dos placas con el mismo zócalo son iguales: el chipset cambia lo que ofrecen."],
      quiz: [
        { t: "om", p: "¿Qué es un bus?", o: ["Un camino por donde viajan los datos", "Un tipo de procesador", "Un programa", "Un ventilador"], c: 0, e: "Como una carretera." },
        { t: "om", p: "¿Qué se conecta normalmente de forma directa al procesador?", o: ["La RAM y la tarjeta gráfica", "El audio y la red", "Los puertos SATA", "El panel frontal"], c: 0, e: "Lo que necesita más velocidad." },
        { t: "om", p: "¿Qué hace el chipset?", o: ["Reparte un enlace rápido entre muchos dispositivos más lentos", "Dibuja la imagen", "Guarda la configuración", "Convierte la corriente alterna"], c: 0, e: "Es el centro de distribución." },
        { t: "vf", p: "El enlace entre el chipset y el procesador es compartido por varios dispositivos.", c: true, e: "Pueden competir por el ancho de banda." },
        { t: "num", p: "Un bus de 16 carriles a 1 000 MB/s por carril, ¿cuántos MB/s mueve en total?", r: 16000, tol: 0, e: "16 × 1 000 = 16 000 MB/s." }
      ],
      res: ["Un bus es un camino de datos; su ancho de banda es cuántos datos pasan por segundo.", "La RAM, la tarjeta gráfica y el SSD principal van directo al procesador.", "El chipset conecta USB, SATA, red, audio y ranuras extra.", "El enlace del chipset al procesador se comparte.", "El chipset determina las funciones y puertos de la placa."]
    },
    {
      id: "7-4", t: "PCI Express", d: "Carriles (x1, x4, x16) y generaciones.", min: 35,
      preg: "¿Por qué la tarjeta gráfica usa la ranura más larga de la placa?",
      obj: ["Explicar qué son los carriles de PCI Express.", "Comparar las generaciones de PCIe.", "Elegir la ranura correcta para cada tarjeta."],
      txt: `**[[PCI Express]]** (PCIe) es el bus de alta velocidad que conecta las piezas más exigentes: la tarjeta gráfica, los SSD NVMe y tarjetas de expansión.

## Los carriles
PCIe se organiza en **carriles** (*lanes*). Cada carril es un par de líneas para enviar y otro para recibir, al mismo tiempo. Una conexión puede usar 1, 4, 8 o 16 carriles:

| Ranura | Carriles | Uso típico |
|---|---|---|
| x1 | 1 | Tarjeta wifi, de sonido o de red |
| x4 | 4 | SSD NVMe (en M.2), tarjetas de captura |
| x16 | 16 | Tarjeta gráfica |

Más carriles = más ancho de banda, como una autopista con más carriles. La tarjeta gráfica mueve enormes cantidades de datos (texturas, modelos 3D), por eso usa **16 carriles**.

## Ranuras y carriles no siempre coinciden
A veces una ranura tiene el **tamaño** de x16 pero solo **4 carriles** conectados (se rotula «x16 (x4)» en el manual). Además, una tarjeta x1 puede ir en una ranura x16 y funcionará: PCIe es flexible. Lo que no se puede es meter una tarjeta larga en una ranura corta cerrada.

## Las generaciones
Cada generación **duplica** la velocidad por carril:

| Generación | Velocidad por carril (aprox.) | x4 (SSD) | x16 (gráfica) |
|---|---|---|---|
| PCIe 3.0 | ≈ 1 GB/s | ≈ 4 GB/s | ≈ 16 GB/s |
| PCIe 4.0 | ≈ 2 GB/s | ≈ 8 GB/s | ≈ 32 GB/s |
| PCIe 5.0 | ≈ 4 GB/s | ≈ 16 GB/s | ≈ 64 GB/s |

Las generaciones son **compatibles entre sí**: una tarjeta PCIe 4.0 funciona en una ranura 3.0, pero a la velocidad de 3.0 (la menor de las dos).

## ¿Importa la generación?
- Para **tarjetas gráficas**, la diferencia entre PCIe 3.0 y 4.0 x16 suele ser muy pequeña en juegos.
- Para **SSD NVMe**, la generación limita la velocidad máxima (lección 6.4).
- Algunas tarjetas gráficas económicas solo usan 8 o 4 carriles: en placas antiguas de PCIe 3.0 pueden perder algo de rendimiento.

## Cuántos carriles tienes
El procesador y el chipset tienen un **número limitado de carriles**. Por ejemplo, un procesador puede dar 16 carriles para la gráfica y 4 para un SSD, y el chipset otros tantos para ranuras extra. Si llenas todas las ranuras M.2, a veces la placa desactiva algún puerto SATA o reduce carriles de otra ranura: el manual lo explica.

?> Una tarjeta gráfica grande se sujeta con un tornillo al gabinete y un seguro en la ranura. Para sacarla, hay que soltar ambos.`,
      form: [["Velocidad por carril PCIe ≈ 1 GB/s (3.0), 2 GB/s (4.0), 4 GB/s (5.0)", "Cada generación duplica la anterior; una conexión x16 multiplica por 16."]],
      fig: "placa", figTxt: "La ranura PCIe x16 está justo debajo del procesador.",
      vida: "Si agregas una tarjeta wifi a tu PC de escritorio, normalmente es una tarjeta PCIe x1: cabe en cualquier ranura PCIe libre.",
      ej: { enun: "Tienes una tarjeta gráfica PCIe 4.0 x16 y una placa con PCIe 3.0. ¿A qué velocidad funcionará el enlace?", pasos: ["Las generaciones son compatibles.", "Funciona a la menor de las dos: PCIe 3.0.", "x16 en PCIe 3.0 ≈ 16 GB/s."], res: "A unos 16 GB/s (PCIe 3.0 x16); en juegos, la diferencia suele ser pequeña." },
      act: "Busca en el manual de tu placa (o en su página) cuántas ranuras PCIe y M.2 tiene, de qué generación y cuántos carriles usa cada una.",
      err: ["Instalar la tarjeta gráfica en una ranura con solo 4 carriles.", "Creer que una tarjeta PCIe 4.0 no funciona en una ranura 3.0.", "Llenar ranuras M.2 sin revisar si desactivan otros puertos."],
      quiz: [
        { t: "om", p: "¿Cuántos carriles usa normalmente una tarjeta gráfica?", o: ["16", "1", "4", "64"], c: 0, e: "Por eso usa la ranura x16." },
        { t: "om", p: "¿Qué pasa con la velocidad por carril en cada nueva generación de PCIe?", o: ["Se duplica", "Se reduce", "Se queda igual", "Se triplica siempre"], c: 0, e: "3.0 ≈ 1 GB/s, 4.0 ≈ 2 GB/s, 5.0 ≈ 4 GB/s por carril." },
        { t: "vf", p: "Una tarjeta PCIe 4.0 funciona en una ranura PCIe 3.0.", c: true, e: "A la velocidad de 3.0." },
        { t: "om", p: "Un SSD NVMe en M.2 suele usar…", o: ["4 carriles PCIe", "16 carriles", "1 carril SATA", "Un cable USB"], c: 0, e: "Usa 4 carriles (x4): suficiente para miles de MB/s." },
        { t: "num", p: "¿Cuántos GB/s aproximados da PCIe 4.0 x4 si cada carril da 2 GB/s?", r: 8, tol: 0, e: "4 × 2 = 8 GB/s." }
      ],
      res: ["PCI Express conecta la gráfica, los SSD NVMe y tarjetas de expansión.", "Usa carriles: x1, x4, x8 o x16.", "Cada generación duplica la velocidad por carril.", "Las generaciones son compatibles a la velocidad de la menor.", "Los carriles son limitados: revisa el manual al llenar ranuras."]
    },
    {
      id: "7-5", t: "Formatos de tarjeta madre", d: "ATX, Micro-ATX y Mini-ITX, y el tamaño del gabinete.", min: 25,
      preg: "¿Por qué hay gabinetes enormes y otros del tamaño de una caja de zapatos?",
      obj: ["Distinguir los formatos ATX, Micro-ATX y Mini-ITX.", "Elegir el formato según el uso.", "Relacionar formato de placa y gabinete."],
      txt: `Las tarjetas madre se fabrican en **tamaños estándar** llamados **[[formato|formatos]]** (o factores de forma). El estándar define las medidas, la posición de los tornillos y del panel trasero, para que cualquier placa de un formato quepa en cualquier gabinete que lo acepte.

## Los tres formatos más comunes
| Formato | Medidas aproximadas | Ranuras de RAM | Ranuras PCIe | Para qué |
|---|---|---|---|---|
| ATX | 30,5 × 24,4 cm | 4 | 3 a 7 | PC completas, con espacio para crecer |
| Micro-ATX | 24,4 × 24,4 cm | 2 a 4 | 2 a 4 | PC compactas y económicas |
| Mini-ITX | 17 × 17 cm | 2 | 1 | PC muy pequeñas |

Hay otros formatos más grandes (E-ATX) para estaciones de trabajo y servidores.

## Ventajas y desventajas
- **ATX:** más ranuras, más M.2, más puertos y mejor espacio para enfriar. Necesita un gabinete mediano o grande.
- **Micro-ATX:** buen equilibrio; muchas veces la opción más económica. Suficiente para una PC de juegos con una tarjeta gráfica.
- **Mini-ITX:** ideal para PC pequeñas en la sala o el escritorio. Solo una ranura PCIe (para la gráfica) y dos de RAM. Armar en un gabinete pequeño es más difícil: poco espacio para cables y para el calor.

## El gabinete
Los gabinetes indican qué formatos aceptan. Un gabinete **ATX** suele aceptar **ATX, Micro-ATX y Mini-ITX** (los agujeros para tornillos de los formatos pequeños coinciden con los de ATX). Un gabinete **Mini-ITX** solo acepta placas Mini-ITX.

Además del formato de la placa, revisa en el gabinete:
- El **largo máximo de la tarjeta gráfica** (en milímetros).
- La **altura máxima del disipador** del procesador.
- El tipo de **fuente** que acepta (ATX normal o SFX pequeña).

## ¿Cuál elegir?
| Situación | Formato recomendado |
|---|---|
| Primera PC, quieres crecer después | ATX o Micro-ATX |
| Presupuesto ajustado | Micro-ATX |
| PC pequeña para la sala | Mini-ITX |
| Muchas tarjetas de expansión | ATX |

?> El formato no hace la PC más rápida: dos placas con el mismo chipset rinden igual. Cambia el espacio y las posibilidades de ampliar.`,
      fig: "compat", figTxt: "El formato de la placa debe caber en el gabinete.",
      vida: "Muchas «mini PC» de oficina usan placas aún más pequeñas que Mini-ITX, con el procesador soldado: caben detrás del monitor y gastan poca energía.",
      ej: { enun: "Quieres una PC de juegos pequeña para poner junto al televisor. ¿Qué formato y gabinete eliges?", pasos: ["Necesitas una sola tarjeta gráfica y dos módulos de RAM: basta Mini-ITX.", "Elige un gabinete Mini-ITX donde quepa el largo de tu tarjeta gráfica.", "Revisa la altura máxima del disipador y el tipo de fuente."], res: "Placa Mini-ITX en un gabinete Mini-ITX que acepte tu tarjeta gráfica y tu disipador." },
      act: "Busca el formato de tu tarjeta madre (en su manual o en la página del fabricante) y el formato de tu gabinete. ¿Qué otros formatos aceptaría tu gabinete?",
      err: ["Comprar un gabinete Mini-ITX para una placa ATX.", "Olvidar revisar el largo de la tarjeta gráfica.", "Pensar que una placa más grande es más rápida."],
      quiz: [
        { t: "om", p: "¿Cuál es el formato de placa más pequeño de estos?", o: ["Mini-ITX", "ATX", "Micro-ATX", "E-ATX"], c: 0, e: "Mide unos 17 × 17 cm." },
        { t: "om", p: "Un gabinete ATX normalmente acepta…", o: ["ATX, Micro-ATX y Mini-ITX", "Solo ATX", "Solo Mini-ITX", "Ninguna placa"], c: 0, e: "Los agujeros de los formatos pequeños coinciden." },
        { t: "vf", p: "Una placa ATX es más rápida que una Micro-ATX con el mismo chipset.", c: false, e: "El formato cambia el espacio, no la velocidad." },
        { t: "om", p: "¿Qué medida del gabinete debes revisar para la tarjeta gráfica?", o: ["El largo máximo en milímetros", "El color", "El peso", "El número de luces"], c: 0, e: "Algunas tarjetas miden más de 30 cm." },
        { t: "om", p: "¿Cuántas ranuras PCIe suele tener una Mini-ITX?", o: ["Una", "Siete", "Cuatro", "Ninguna"], c: 0, e: "Suficiente para la tarjeta gráfica." }
      ],
      res: ["Los formatos estándar son ATX, Micro-ATX y Mini-ITX.", "ATX ofrece más ranuras; Mini-ITX es el más pequeño.", "Un gabinete ATX acepta los tres formatos.", "Revisa también el largo de la gráfica y la altura del disipador.", "El formato cambia el espacio, no la velocidad."]
    },
    {
      id: "7-6", t: "Conectores traseros y frontales", d: "USB, red, audio, video y panel frontal.", min: 35,
      preg: "Conectaste el monitor y no hay imagen, aunque la PC está encendida. ¿Lo conectaste en el lugar correcto?",
      obj: ["Identificar los puertos del panel trasero.", "Conectar el panel frontal del gabinete.", "Saber dónde conectar el monitor."],
      txt: `## El panel trasero (I/O)
Es la fila de puertos de la placa que asoma por detrás del gabinete, enmarcada por una placa metálica (a veces integrada).

| Puerto | Para qué |
|---|---|
| USB-A y USB-C | Teclado, mouse, memorias, celular |
| Red (RJ45) | Cable de internet |
| Audio (3,5 mm, varios colores) | Bocinas (verde), micrófono (rosa), entrada de línea (azul) |
| HDMI o DisplayPort | Monitor, **solo** si el procesador tiene gráficos integrados |
| Antenas wifi | Si la placa tiene wifi integrado |
| Botones especiales | Borrar la configuración (CMOS) o actualizar la UEFI |

## ¿Dónde conecto el monitor?
Esta es una de las dudas más comunes:
- Si tienes **tarjeta gráfica**, conecta el monitor a los puertos **de la tarjeta gráfica** (más abajo, en posición horizontal, dentro de una ranura del gabinete).
- Si **no** tienes tarjeta gráfica, conéctalo a los puertos de video **de la placa**, y solo funcionará si el procesador tiene [[gráficos integrados]].

Conectarlo a la placa teniendo tarjeta gráfica es la causa número uno de «la PC enciende pero no da imagen».

## Los colores
Muchas placas usan colores: USB azules (USB 3), rojos o turquesa (más rápidos), y los conectores de audio con su color. También hay letras: «SS» (*SuperSpeed*) indica USB 3.

## El panel frontal del gabinete
El frente del gabinete tiene el botón de encendido, a veces el de reinicio, luces, puertos USB y audio. Se conectan a la placa con cables internos:
- **USB 3:** un conector grande de 19 pines.
- **USB-C frontal:** un conector pequeño específico.
- **Audio frontal (HD Audio):** un conector de 9 pines.
- **Panel frontal (F_PANEL):** varios cables delgaditos con dos pines cada uno: POWER SW (botón de encendido), RESET SW, POWER LED (+ y −) y HDD LED (+ y −).

El conector del panel frontal es **el más temido al armar** porque los cables son pequeños y hay que respetar el orden y la polaridad de las luces. La placa trae el esquema impreso y el manual lo explica. Muchas placas incluyen un adaptador que facilita la conexión.

?> Si el botón de encendido no hace nada, revisa primero que los cables POWER SW estén en los pines correctos. A los botones no les importa la orientación; a las luces sí.`,
      fig: "puertos", figTxt: "Los puertos más comunes del panel trasero.",
      vida: "En las PC de escritorio, los puertos USB traseros suelen ser más confiables que los frontales para aparatos que necesitan mucha energía o velocidad, como un disco externo.",
      ej: { enun: "Tienes una PC con tarjeta gráfica y un procesador sin gráficos integrados. Conectas el HDMI a la placa y no hay imagen. ¿Qué haces?", pasos: ["Identifica que el procesador no tiene gráficos integrados (por ejemplo, Intel con F).", "Los puertos de video de la placa no funcionan sin gráficos integrados.", "Pasa el cable HDMI o DisplayPort a la tarjeta gráfica."], res: "Al conectar el monitor a la tarjeta gráfica, aparece la imagen." },
      act: "Revisa el panel trasero de una computadora de escritorio e identifica cada puerto con la tabla. ¿Dónde está conectado el monitor?",
      err: ["Conectar el monitor a la placa teniendo tarjeta gráfica.", "Invertir la polaridad de las luces del panel frontal (no daña, pero no encienden).", "Forzar un conector interno al revés."],
      quiz: [
        { t: "om", p: "Si tu PC tiene tarjeta gráfica, ¿dónde conectas el monitor?", o: ["En los puertos de la tarjeta gráfica", "En los puertos de video de la placa", "En un USB", "En el puerto de red"], c: 0, e: "Es la causa número uno de «no da imagen»." },
        { t: "om", p: "¿Qué conecta el cable POWER SW?", o: ["El botón de encendido del gabinete", "La fuente a la pared", "El monitor", "El micrófono"], c: 0, e: "Va en los pines del panel frontal." },
        { t: "om", p: "El conector de audio verde es para…", o: ["Bocinas o audífonos", "El micrófono", "La red", "El teclado"], c: 0, e: "El rosa es para el micrófono." },
        { t: "vf", p: "A las luces del panel frontal les importa la polaridad (+ y −).", c: true, e: "Si se invierten, no encienden." },
        { t: "om", p: "¿Qué indica «SS» junto a un puerto USB?", o: ["Que es USB 3 (SuperSpeed)", "Que es para el monitor", "Que está apagado", "Que es de sonido"], c: 0, e: "Es más rápido que USB 2.0." }
      ],
      res: ["El panel trasero tiene USB, red, audio y salidas de video.", "Con tarjeta gráfica, el monitor va en la tarjeta gráfica.", "Las salidas de video de la placa necesitan gráficos integrados.", "El panel frontal se conecta con cables pequeños: POWER SW, RESET, LED.", "Respeta el esquema de la placa y la polaridad de las luces."]
    },
    {
      id: "7-7", t: "BIOS/UEFI y la pila de la placa", d: "Qué guarda, la hora que se pierde y actualizar con cuidado.", min: 35,
      preg: "Si la computadora está apagada y desenchufada, ¿cómo sabe la hora al volver a encender?",
      obj: ["Explicar qué es la UEFI y para qué sirve.", "Entrar a la configuración de la UEFI.", "Explicar la función de la pila CMOS."],
      txt: `## BIOS y UEFI
Cuando enciendes la computadora, lo primero que se ejecuta no es Windows ni Linux, sino un programa guardado en un chip flash de la placa: el [[firmware]] de arranque.
- La **[[BIOS]]** (sistema básico de entrada y salida) fue el firmware de las PC desde 1981.
- La **[[UEFI]]** es su reemplazo moderno (desde 2010 aproximadamente). Muchas personas la siguen llamando «BIOS».

Sus funciones:
1. **Revisar el hardware** al encender (el [[POST]], lección 11.1).
2. **Encontrar y arrancar** el sistema operativo.
3. **Ofrecer una configuración** con opciones del equipo.

## Qué puedes configurar
| Opción | Para qué |
|---|---|
| Orden de arranque | Elegir arrancar desde una USB para instalar un sistema |
| XMP / EXPO | Usar la velocidad anunciada de la RAM |
| Curvas de ventiladores | Equilibrar silencio y temperatura |
| Virtualización | Usar máquinas virtuales |
| Arranque seguro (Secure Boot) | Evitar que arranque software no firmado |
| Fecha y hora | Ajustar el reloj del equipo |

## Cómo entrar
Al encender, presiona varias veces una tecla antes de que aparezca el logotipo del sistema. Suele ser **Supr (Del)**, **F2**, **F10** o **Esc**: la pantalla inicial o el manual lo indican. En Windows también puedes entrar desde Configuración → Recuperación → Inicio avanzado → Configuración de firmware UEFI.

La UEFI moderna se puede usar con mouse y suele tener un «modo fácil» y un «modo avanzado».

## La pila CMOS
En la placa hay una **pila de botón** (CR2032). Alimenta un pequeño reloj y una memoria con la configuración, incluso con la computadora desenchufada. Dura varios años. Si se agota:
- La fecha y la hora se reinician cada vez que desconectas la PC.
- Puede aparecer un aviso al encender («CMOS checksum error»).
- Algunos ajustes vuelven a los de fábrica.

Cambiarla es sencillo: con el equipo desenchufado, se libera la pila y se pone una nueva del mismo modelo.

## Borrar la configuración (CMOS)
Si cambiaste algo y la PC ya no arranca, puedes **volver a la configuración de fábrica**: con un botón «Clear CMOS», un puente en la placa o quitando la pila un minuto con el equipo desenchufado.

## Actualizar la UEFI
Los fabricantes publican versiones nuevas para corregir errores o aceptar procesadores más recientes. Actualizar es útil, pero delicado: **si se corta la energía a la mitad, la placa puede quedar inservible**. Hazlo solo si lo necesitas, siguiendo las instrucciones del fabricante y, de preferencia, con un no-break.`,
      fig: "arranque", figTxt: "La UEFI es lo primero que se ejecuta al encender.",
      vida: "Para instalar un sistema operativo desde una memoria USB, normalmente hay que entrar a la UEFI (o al menú de arranque con F8, F11 o F12) y elegir arrancar desde la USB (lección 11.10).",
      ej: { enun: "Cada vez que desenchufas la PC, la hora vuelve a 2010 y aparece un aviso al encender. ¿Qué pasa y qué haces?", pasos: ["La pila CMOS ya no alimenta el reloj ni la configuración.", "Apaga y desenchufa; descárgate de estática.", "Libera la pila CR2032 de su soporte y coloca una nueva.", "Enciende, entra a la UEFI y ajusta fecha, hora y tus preferencias."], res: "Con la pila nueva, la configuración y la hora se conservan." },
      act: "Averigua qué tecla abre la UEFI de tu computadora (busca el modelo en internet). Si te animas, entra, mira sin cambiar nada y sal con «Salir sin guardar».",
      err: ["Cambiar opciones de la UEFI sin saber qué hacen.", "Actualizar la UEFI sin necesidad o sin energía estable.", "Pensar que la BIOS/UEFI es parte de Windows: es firmware de la placa."],
      quiz: [
        { t: "om", p: "¿Qué es la UEFI?", o: ["El firmware moderno de la placa que arranca el equipo", "Un antivirus", "Un tipo de RAM", "Una red"], c: 0, e: "Reemplaza a la antigua BIOS." },
        { t: "om", p: "¿Para qué sirve la pila de la placa?", o: ["Conservar la hora y la configuración sin corriente", "Encender la PC", "Cargar la laptop", "Alimentar el monitor"], c: 0, e: "Es una pila de botón CR2032." },
        { t: "om", p: "¿Qué opción de la UEFI cambias para arrancar desde una USB?", o: ["El orden de arranque", "La curva del ventilador", "XMP", "La fecha"], c: 0, e: "También existe el menú de arranque rápido." },
        { t: "vf", p: "Cortar la energía mientras se actualiza la UEFI puede dejar la placa inservible.", c: true, e: "Hazlo con energía estable." },
        { t: "om", p: "¿Qué tecla suele abrir la configuración UEFI?", o: ["Supr o F2", "Enter", "Espacio", "Ctrl + C"], c: 0, e: "Depende del fabricante." }
      ],
      res: ["La BIOS y su sucesora, la UEFI, son el firmware de arranque de la placa.", "Revisan el hardware, arrancan el sistema y ofrecen configuración.", "Se entra con teclas como Supr o F2 al encender.", "La pila CMOS conserva la hora y la configuración.", "Actualiza la UEFI solo si lo necesitas y con energía estable."]
    },
    {
      id: "7-8", t: "Compatibilidad", d: "Zócalo, chipset, tipo de RAM, tamaño y energía.", min: 40,
      preg: "¿Cómo saber, antes de comprar, si todas las piezas van a funcionar juntas?",
      obj: ["Revisar la compatibilidad entre procesador, placa, RAM, gabinete y fuente.", "Usar las fichas técnicas para comprobarla."],
      txt: `Elegir piezas sueltas es como armar un rompecabezas: cada pieza tiene que encajar con las demás. La **tarjeta madre** está en el centro, así que casi todo se revisa contra ella.

## 1. Procesador y placa: zócalo y chipset
- El **[[zócalo]]** debe ser el mismo. Por ejemplo, un procesador para zócalo AM5 no entra en una placa LGA1700, y al revés. Los zócalos de Intel y AMD son completamente distintos.
- Aun con el mismo zócalo, el **chipset y la versión de UEFI** deben admitir ese procesador. Revisa la **lista de procesadores compatibles** (CPU support list) en la página de la placa: a veces un procesador nuevo necesita actualizar la UEFI primero.

## 2. RAM y placa
- Misma **generación** (DDR4 o DDR5).
- Mismo **formato** (DIMM en escritorio, SO-DIMM en laptop).
- Capacidad máxima y velocidades que acepta la placa (lista QVL de memorias probadas).

## 3. Almacenamiento
- ¿Cuántas ranuras **M.2** tiene la placa y si aceptan **NVMe**, SATA o ambos?
- ¿Cuántos puertos **SATA**? ¿Se desactiva alguno al usar M.2?

## 4. Tarjeta gráfica
- Una ranura **PCIe x16** libre (todas las placas de escritorio la tienen).
- **Largo** de la tarjeta frente al espacio del gabinete.
- Los **conectores de energía** que pide (8 pines, 16 pines) y que la fuente los tenga.

## 5. Gabinete
- **[[formato]]** de la placa (ATX, Micro-ATX, Mini-ITX).
- Largo máximo de la tarjeta gráfica y altura máxima del disipador.
- Tipo y tamaño de fuente.

## 6. Fuente de poder
- **Potencia** suficiente con margen (calculadora C3 en el módulo 9).
- Los **conectores**: 24 pines, EPS de 8 pines (uno o dos), PCIe para la gráfica y SATA para discos.

## 7. Disipador
- Compatible con el **zócalo** (trae soportes para unos u otros).
- Capaz de retirar el calor del procesador (su **TDP**).
- Que no choque con la RAM alta ni con la tapa del gabinete.

## Herramientas que ayudan
- La **ficha técnica** y el **manual** de cada pieza.
- Los **configuradores en línea** de algunas tiendas o sitios especializados que avisan de incompatibilidades (revisa igual las fichas).
- El [ensamblador virtual](#/simulacion/S11) de este curso para practicar.

?> Regla práctica: elige primero procesador y placa (zócalo, chipset, RAM), luego el resto alrededor de ellos.`,
      fig: "compat", figTxt: "La tarjeta madre es el centro de la compatibilidad.",
      vida: "Las tiendas suelen aceptar devoluciones de piezas sin abrir, pero no siempre de piezas instaladas. Revisar la compatibilidad antes de comprar ahorra tiempo y dinero.",
      ej: { enun: "Revisa esta lista: procesador AM5, placa AM5 Micro-ATX con DDR5, RAM DDR4, gabinete Mini-ITX y fuente de 650 W. ¿Qué está mal?", pasos: ["Procesador y placa: ambos AM5 ✓.", "RAM DDR4 en placa DDR5 ✗: hay que cambiar a DDR5.", "Placa Micro-ATX en gabinete Mini-ITX ✗: hay que usar un gabinete Micro-ATX o ATX.", "Fuente de 650 W: suficiente para la mayoría de configuraciones de gama media ✓."], res: "Hay que cambiar la RAM a DDR5 y el gabinete por uno Micro-ATX o ATX." },
      act: "Usa el ensamblador virtual para probar combinaciones incompatibles a propósito y lee qué problema detecta en cada caso.", sim: "S11",
      err: ["Comprar un procesador sin revisar la lista de compatibilidad de la placa.", "Olvidar medir el largo de la tarjeta gráfica y la altura del disipador.", "Elegir la fuente al final con lo que sobre del presupuesto."],
      quiz: [
        { t: "om", p: "¿Qué debe coincidir entre procesador y placa?", o: ["El zócalo (y que el chipset lo admita)", "El color", "La marca del gabinete", "El tamaño del monitor"], c: 0, e: "Por ejemplo, AM5 con AM5." },
        { t: "om", p: "¿Qué lista de la placa indica qué procesadores acepta?", o: ["La lista de procesadores compatibles", "La lista de precios", "El manual del monitor", "La garantía"], c: 0, e: "A veces piden actualizar la UEFI." },
        { t: "vf", p: "Una placa DDR5 acepta memoria DDR4.", c: false, e: "Las generaciones no son intercambiables." },
        { t: "om", p: "¿Qué debes revisar del gabinete para la tarjeta gráfica?", o: ["Su largo máximo", "Su color", "Su número de USB", "Su peso"], c: 0, e: "En milímetros." },
        { t: "om", p: "¿Con qué piezas se empieza al elegir?", o: ["Procesador y tarjeta madre", "Mouse y teclado", "Gabinete y luces", "Monitor y bocinas"], c: 0, e: "El resto se elige alrededor de ellas." }
      ],
      res: ["El zócalo y el chipset deben aceptar el procesador.", "La RAM debe ser de la generación y el formato que pide la placa.", "La placa, la gráfica y el disipador deben caber en el gabinete.", "La fuente necesita potencia y conectores suficientes.", "Elige primero procesador y placa, y revisa las fichas técnicas."]
    },
    {
      id: "7-9", t: "El viaje de un clic", d: "Del mouse a la pantalla, pasando por todas las piezas.", min: 35,
      preg: "Das un clic en una carpeta y se abre casi al instante. ¿Cuántas piezas trabajaron en ese momento?",
      obj: ["Describir el recorrido de un clic por la computadora.", "Relacionar cada paso con una pieza estudiada.", "Estimar el tiempo de cada etapa."],
      txt: `Vamos a juntar todo lo que has aprendido siguiendo un clic, paso a paso. Usa el simulador [El viaje de un clic](#/simulacion/S10) mientras lees.

## 1. El mouse
Al presionar el botón, se cierra un pequeño interruptor. El **microcontrolador** del [[mouse]] lo detecta y arma un mensaje digital: «botón izquierdo presionado, el puntero se movió tanto». Cientos o miles de veces por segundo envía su estado.

## 2. El cable o el receptor
El mensaje viaja como bits (voltajes altos y bajos) por el cable [[USB]], o por radio hasta un receptor USB o por bluetooth.

## 3. El controlador USB y el chipset
El controlador USB (en el **chipset** o en el procesador) recibe el mensaje y genera una **[[interrupción]]**: una señal que avisa al procesador «¡llegó algo urgente!».

## 4. El procesador y el sistema operativo
El procesador pausa un instante lo que hacía y ejecuta el **[[controlador]]** del mouse, parte del sistema operativo. El sistema calcula dónde está el puntero y **sobre qué ventana** se hizo el clic.

## 5. El programa
El sistema operativo entrega el evento «clic en este lugar» al **programa** correspondiente, por ejemplo el explorador de archivos, que decide qué hacer: abrir la carpeta.

## 6. La memoria y el almacenamiento
Para mostrar la carpeta, el programa necesita la lista de archivos. Primero la busca en la **RAM** (quizá ya estaba ahí, en la caché del sistema). Si no, la pide al **SSD**, que la entrega en fracciones de milisegundo.

## 7. La tarjeta gráfica
El programa pide al sistema dibujar la nueva ventana. La **GPU** calcula el color de cada píxel (íconos, nombres, fondo) y guarda la imagen en su memoria.

## 8. La pantalla
En el siguiente **refresco** (cada 16,7 ms en una pantalla de 60 Hz), la imagen sale por el cable de video y la pantalla enciende sus píxeles.

| Paso | Pieza | Tiempo aproximado |
|---|---|---|
| 1–2 | Mouse y USB | ≈ 1–8 ms |
| 3–4 | Chipset, procesador, sistema | microsegundos |
| 5–6 | Programa, RAM, SSD | ≈ 1–20 ms |
| 7 | Tarjeta gráfica | ≈ 1–5 ms |
| 8 | Pantalla | hasta ≈ 16 ms |

**Total: unas decenas de milisegundos**, menos que un parpadeo (unos 300 ms). Y en ese tiempo participaron casi todas las piezas del curso, comunicándose a través de la **tarjeta madre**.

?> Los jugadores competitivos buscan mouse, monitores y tarjetas gráficas que reduzcan cada uno de estos tiempos: a la suma la llaman «latencia del sistema».`,
      fig: "clic", figTxt: "Del mouse a la pantalla en unas decenas de milisegundos.",
      vida: "Cuando la computadora está muy ocupada (el procesador al 100 % o la RAM llena), notas que el puntero «se arrastra» o los clics tardan: algún paso del viaje está esperando.",
      ej: { enun: "Suma los tiempos de un clic: mouse 2 ms, sistema 0,1 ms, programa y SSD 8 ms, tarjeta gráfica 3 ms y espera de la pantalla 10 ms.", pasos: ["2 + 0,1 = 2,1 ms.", "2,1 + 8 = 10,1 ms.", "10,1 + 3 = 13,1 ms.", "13,1 + 10 = 23,1 ms."], res: "Unos 23 milisegundos: más de diez veces menos que un parpadeo." },
      act: "Recorre los 8 pasos del simulador. Después, escribe el viaje de una tecla presionada en el teclado hasta que aparece la letra en un documento.", sim: "S10",
      err: ["Pensar que el mouse habla directamente con la pantalla.", "Olvidar el papel del sistema operativo y los controladores.", "Creer que el retraso siempre es culpa de internet: muchas esperas están dentro del equipo."],
      quiz: [
        { t: "om", p: "¿Qué avisa al procesador que llegó un clic?", o: ["Una interrupción", "Un correo", "La pila", "El monitor"], c: 0, e: "Es una señal de «atiende esto»." },
        { t: "om", p: "¿Quién decide qué hacer con el clic (por ejemplo, abrir una carpeta)?", o: ["El programa sobre el que se hizo clic", "El mouse", "La fuente", "La pila CMOS"], c: 0, e: "El sistema operativo le entrega el evento." },
        { t: "om", p: "¿Qué pieza dibuja la nueva ventana?", o: ["La tarjeta gráfica", "El disco duro", "La fuente", "El teclado"], c: 0, e: "Calcula el color de cada píxel." },
        { t: "vf", p: "Todo el viaje de un clic suele durar unas decenas de milisegundos.", c: true, e: "Menos que un parpadeo." },
        { t: "ord", p: "Ordena el viaje.", o: ["Mouse", "USB", "Chipset y procesador", "Programa", "Tarjeta gráfica y pantalla"], e: "Del mouse a la pantalla." }
      ],
      res: ["El mouse envía un mensaje digital por USB o radio.", "El controlador USB genera una interrupción para el procesador.", "El sistema operativo entrega el evento al programa.", "El programa usa RAM y SSD, y la GPU dibuja el resultado.", "Todo ocurre en unas decenas de milisegundos a través de la tarjeta madre."]
    }
  ]
});
