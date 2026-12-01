// M9. Redes móviles: de 1G a 5G
registrarModulo({
  id: "m9", n: 9, nivel: 3, titulo: "Redes móviles: de 1G a 5G", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo funciona una red celular, comparar las generaciones y entender el consumo de datos móviles.",
  clave: "celular red movil antenas celdas 1g 2g 3g 4g lte 5g sim esim espectro datos moviles roaming bluetooth nfc",
  actividades: ["**Revisa tu consumo:** en los ajustes de tu celular busca «uso de datos móviles» y anota las tres apps que más gastaron el último mes. Calcula con la herramienta [H3](#/herramienta/H3) si tu plan te alcanza.", "**Compara redes (opcional):** haz una prueba de velocidad con datos móviles en dos lugares distintos (por ejemplo, en la calle y dentro de un edificio) y anota si dice 4G, 5G o LTE.", "En la simulación [S13](#/simulacion/S13), camina por la calle con 4G y con 5G milimétrico: ¿cuántas antenas necesita cada uno?"],
  sims: ["S13"], herr: ["H3"], gen: ["datosVideo"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min). Al terminar, presenta el examen del Nivel 3. Se aprueba con el 70 %.",
  extra: [
    { t: "ord", p: "Ordena las generaciones de telefonía móvil de la más antigua a la más reciente.", o: ["1G: voz analógica", "2G: voz digital y SMS", "3G: internet móvil", "4G: todo es IP y video", "5G: muy baja latencia y muchos aparatos"], e: "Cada década, aproximadamente, una nueva generación.", lec: "9-2" },
    { t: "om", p: "¿Qué banda de 5G tiene más velocidad pero menos alcance?", o: ["Banda baja", "Banda media", "Ondas milimétricas", "Todas igual"], c: 2, e: "A mayor frecuencia, más capacidad y menos alcance.", lec: "9-4" },
    { t: "vf", p: "La radiación de las antenas celulares es no ionizante.", c: true, e: "No tiene energía suficiente para romper enlaces químicos ni dañar el ADN.", lec: "9-7" },
    { t: "om", p: "¿Qué es el roaming?", o: ["Usar tu línea en la red de otro operador, normalmente en otro país", "Un tipo de virus", "La velocidad del 5G", "Una app de mapas"], c: 0, e: "Puede tener costos extra muy altos si no tienes un plan que lo incluya.", lec: "9-6" }
  ],
  lecciones: [
    {
      id: "9-1", e: true, t: "Cómo funciona una red celular", d: "Celdas, antenas, traspaso, la SIM y la eSIM.", min: 35,
      preg: "Vas en el camión hablando por teléfono y recorres 20 km sin que se corte la llamada. ¿Cómo «te sigue» la red?",
      obj: ["Explicar la idea de celda y de reutilización de frecuencias.", "Describir el traspaso entre antenas.", "Explicar para qué sirven la SIM y la eSIM."],
      txt: `Una red **celular** se llama así porque divide el territorio en **celdas**: zonas cubiertas cada una por una **antena** (estación base). En los mapas técnicos se dibujan como hexágonos que encajan como un panal.

## ¿Por qué celdas?
El **espectro** de radio (las frecuencias que puede usar un operador) es limitado. Si una sola antena gigante cubriera toda una ciudad, solo unas cuantas personas podrían hablar a la vez. Con muchas **celdas pequeñas**, la misma frecuencia se puede **reutilizar** en celdas que no están juntas. Más celdas = más personas atendidas.
- En el campo, una antena puede cubrir varios kilómetros.
- En el centro de una ciudad, las celdas miden cientos de metros o menos.

## El camino de tus datos
1. Tu celular habla por radio con la **antena** más conveniente.
2. La antena está conectada (casi siempre por **fibra**, a veces por radioenlaces) a la **red de transporte** del operador.
3. El **núcleo** de la red (*core*) autentica tu línea, lleva la cuenta de tus datos y te conecta con internet o con la red telefónica.

Es decir: **solo el primer tramo es inalámbrico**. Lo demás vuelve a ser fibra (lección 7.1).

## El traspaso (handover)
Mientras te mueves, tu celular mide constantemente la señal de las antenas cercanas y lo reporta. Cuando otra antena se oye mejor, la red **te pasa** a ella sin cortar la llamada ni la descarga. A esto se le llama **traspaso**. Pruébalo en la simulación de abajo.

## La SIM y la eSIM
La **SIM** es un pequeño chip con una **identidad** única de suscriptor y claves secretas. Sirve para que la red sepa **quién eres** (y qué plan tienes) y para cifrar la comunicación por radio. La **eSIM** hace lo mismo pero viene **integrada** en el celular y se programa a distancia (escaneando un código QR del operador).

?> Si te roban el celular, llama a tu operador para **bloquear la línea**: así nadie puede usar tu número para recibir códigos de verificación (lección 22.4).

## Las rayitas
Las «barras» de señal indican la **intensidad** con la que recibes la antena. Pero la velocidad también depende de **cuántas personas** usan esa antena: en un estadio lleno puedes tener todas las barras y casi no navegar.`,
      ej: { tit: "Una celda saturada", txt: `Una antena tiene capacidad para unos 300 Mbps en total. En un concierto, 3 000 personas intentan subir videos al mismo tiempo:
- 300 Mbps ÷ 3 000 = **0,1 Mbps** por persona, si se repartiera por igual.

Todas tienen buena señal (están cerca de la antena), pero el internet es lentísimo. Por eso en eventos grandes los operadores llevan **antenas móviles** extra.` },
      sim: "S13",
      vida: "Si tienes muchas barras pero el internet va lento en un lugar con mucha gente, la antena está saturada: es un problema de capacidad, no de señal.",
      err: ["Pensar que los datos del celular viajan por el aire todo el camino.", "Creer que más barras siempre significa más velocidad.", "Pensar que la SIM guarda tus fotos o contactos: guarda tu identidad en la red."],
      ejer: [["¿Por qué las redes se dividen en celdas?", "Para reutilizar las mismas frecuencias en celdas no vecinas y atender a más personas."], ["¿Qué es el traspaso?", "Cuando la red pasa tu conexión de una antena a otra mientras te mueves, sin cortarla."], ["¿Para qué sirve la SIM?", "Para identificar tu línea ante la red y cifrar la comunicación por radio."]],
      quiz: [
        { t: "om", p: "¿Qué es una celda en una red celular?", o: ["La zona cubierta por una antena", "Una batería", "Una app", "Un tipo de pantalla"], c: 0, e: "Por eso se llama red celular." },
        { t: "om", p: "¿Cómo se conectan las antenas con el resto de la red, casi siempre?", o: ["Por fibra óptica", "Por satélite siempre", "No se conectan", "Por bluetooth"], c: 0, e: "Solo el tramo celular–antena es inalámbrico." },
        { t: "vf", p: "Tener todas las barras de señal garantiza alta velocidad.", c: false, e: "Si la antena está saturada, la velocidad baja aunque la señal sea buena." },
        { t: "om", p: "¿Qué es la eSIM?", o: ["Una SIM integrada en el celular que se programa a distancia", "Una red social", "Un tipo de 5G", "Una batería externa"], c: 0, e: "Hace lo mismo que la SIM física." },
        { t: "om", p: "¿Por qué hay celdas más pequeñas en el centro de las ciudades?", o: ["Para atender a más personas en la misma zona", "Porque son más baratas", "Porque allá hay menos gente", "Por estética"], c: 0, e: "Más celdas = más capacidad." }
      ],
      res: ["La red se divide en celdas, cada una con su antena.", "Las celdas reutilizan frecuencias para atender a más personas.", "Solo el primer tramo es inalámbrico; luego es fibra.", "El traspaso te pasa de antena en antena sin cortar.", "La SIM o eSIM identifica tu línea."]
    },
    {
      id: "9-2", t: "De 1G a 3G", d: "Voz analógica, SMS y los primeros datos.", min: 30,
      preg: "Tus padres o abuelos quizá tuvieron un celular que solo servía para hablar. ¿Cuándo empezó a servir para algo más?",
      obj: ["Describir las tres primeras generaciones de telefonía móvil.", "Explicar el paso de lo analógico a lo digital.", "Reconocer el nacimiento del SMS y de los datos móviles."],
      txt: `Cada **generación** (la «G») de telefonía móvil trajo un cambio grande. Aproximadamente, hubo una nueva cada **diez años**.

## 1G: voz analógica (años ochenta)
- La primera red comercial celular se lanzó en **Japón en 1979**; en Estados Unidos, en **1983**; en México y otros países de la región, a finales de los ochenta.
- La voz viajaba como señal **analógica**, como una radio FM.
- Los teléfonos eran enormes (el primero portátil comercial pesaba casi 800 gramos y se le llamaba «el ladrillo») y la batería duraba unos 30 minutos de conversación.
- Problemas: poca capacidad, mala calidad y **nada de seguridad**: con un radio receptor se podían escuchar las llamadas ajenas.

## 2G: voz digital y SMS (años noventa)
- El estándar más extendido fue **GSM** (1991), nacido en Europa y adoptado en casi todo el mundo, incluida gran parte de Latinoamérica.
- La voz se volvió **digital**: mejor calidad, más llamadas por antena y **cifrado**.
- Apareció la **tarjeta SIM**.
- Nació el **SMS**: el primer mensaje de texto se envió el **3 de diciembre de 1992** y decía «Merry Christmas» (Feliz Navidad). Los mensajes tenían un límite de **160 caracteres**.
- Más tarde llegaron datos lentos (GPRS y EDGE, de decenas a unos cientos de kbps): suficientes para correos sencillos y las primeras páginas móviles.

## 3G: internet móvil (años 2000)
- A partir de **2001** (primero en Japón), las redes 3G ofrecieron velocidades de cientos de kbps a varios Mbps.
- Permitieron **navegar**, enviar fotos, usar mapas y hacer las primeras videollamadas móviles.
- Llegaron justo a tiempo para el **teléfono inteligente** (2007, lección 2.7).

## Las generaciones se apagan
Para liberar espectro para redes más nuevas, muchos operadores ya **apagaron** sus redes 2G y 3G {dato} (anuncios de operadores, 2020–2025). Los aparatos viejos que solo usan esas redes (algunos celulares básicos, alarmas o terminales de pago) dejan de funcionar.

| Generación | Década | Novedad |
|---|---|---|
| 1G | 1980 | celular analógico |
| 2G | 1990 | digital, SIM, SMS |
| 3G | 2000 | internet móvil |`,
      ej: { tit: "160 caracteres", txt: `¿Por qué 160? El SMS viajaba en un pequeño espacio libre de los mensajes de control de la red GSM: 140 bytes. Usando un alfabeto de 7 bits por carácter: 140 × 8 ÷ 7 = **160 caracteres**. Si escribías un emoji o ciertas letras especiales, el mensaje cambiaba a otra codificación y solo cabían **70 caracteres**.` },
      vida: "Si tienes un celular viejo o un aparato (alarma, GPS de auto) que solo funciona en 2G o 3G, pregunta a tu operador si esas redes seguirán activas en tu zona.",
      err: ["Pensar que la «G» significa gigas: significa generación.", "Creer que 1G ya tenía datos: solo era voz analógica.", "Pensar que 2G y 3G seguirán funcionando siempre: se están apagando."],
      ejer: [["¿Qué trajo de nuevo el 2G?", "Voz digital, mejor calidad y seguridad, la tarjeta SIM y el SMS."], ["¿Qué decía el primer SMS y cuándo se envió?", "«Merry Christmas», el 3 de diciembre de 1992."], ["¿Por qué los operadores apagan las redes 2G y 3G?", "Para reutilizar ese espectro en redes más nuevas y eficientes (4G y 5G)."]],
      quiz: [
        { t: "om", p: "¿Qué significa la «G» de 4G o 5G?", o: ["Gigabytes", "Generación", "Google", "Global"], c: 1, e: "Es la generación de la tecnología móvil." },
        { t: "om", p: "¿Qué generación introdujo el SMS?", o: ["1G", "2G", "3G", "4G"], c: 1, e: "Con GSM, en los noventa." },
        { t: "om", p: "¿Cómo viajaba la voz en 1G?", o: ["Digital y cifrada", "Analógica, como una radio", "Por fibra", "Como texto"], c: 1, e: "Por eso se podía escuchar con un radio." },
        { t: "vf", p: "El 3G permitió navegar por internet desde el celular.", c: true, e: "Con velocidades de cientos de kbps a varios Mbps." },
        { t: "om", p: "¿Cuántos caracteres cabían en un SMS con el alfabeto básico?", o: ["70", "140", "160", "280"], c: 2, e: "160 caracteres de 7 bits en 140 bytes." }
      ],
      res: ["1G (1980s): voz analógica, sin seguridad.", "2G (1990s): voz digital, SIM y SMS (primer SMS en 1992).", "3G (2000s): internet móvil.", "Cada generación llegó aproximadamente cada diez años.", "Muchas redes 2G y 3G ya se apagaron."]
    },
    {
      id: "9-3", e: true, t: "4G LTE", d: "Todo es IP, velocidades reales y VoLTE.", min: 35,
      preg: "Con 4G se volvió normal ver video en el celular en cualquier lugar. ¿Qué cambió por dentro respecto al 3G?",
      obj: ["Describir las características del 4G LTE.", "Explicar que en 4G todo el tráfico es IP, incluida la voz.", "Interpretar las velocidades reales de 4G."],
      txt: `La cuarta generación, **4G**, se basa casi siempre en la tecnología **LTE** (*Long Term Evolution*, «evolución a largo plazo»). Las primeras redes comerciales se lanzaron en **diciembre de 2009** en Noruega y Suecia, y se extendieron por Latinoamérica y España entre **2012 y 2016**.

## El gran cambio: todo es IP
Las redes anteriores tenían dos mundos separados: la **voz** (con conmutación de circuitos, como el teléfono fijo, lección 2.1) y los **datos**. En 4G, **todo** viaja en **paquetes IP**, como en internet.
- La voz se convirtió en una aplicación más sobre IP: **VoLTE** (voz sobre LTE). Por eso en 4G puedes hablar y navegar al mismo tiempo, y las llamadas suenan mejor (voz en alta definición) y conectan más rápido.
- La red se volvió más sencilla y barata de operar.

## Velocidades
- **Teóricas:** cientos de Mbps (y más de 1 Gbps en versiones avanzadas, LTE-Advanced).
- **Reales:** normalmente entre **10 y 60 Mbps** de bajada, según la saturación de la antena, la distancia, la banda y si estás dentro de un edificio {dato} (mediciones de velocidad móvil, 2024–2025).
- **Latencia:** unos **30 a 60 ms**.

Es suficiente para video en alta definición, videollamadas y casi cualquier app.

## Agregación de portadoras
El celular puede combinar **varias bandas** a la vez (por ejemplo, una baja para alcance y una media para velocidad), como sumar carriles de distintas carreteras.

## La «4G» en la pantalla
Según el país y el celular verás **4G**, **LTE**, **4G+** o **LTE+** (cuando se agregan bandas). Todos son variantes de la cuarta generación.

## 4G hoy
Aun con el 5G creciendo, el **4G sigue siendo la base** de la cobertura móvil en buena parte del mundo y de la región: llega a más lugares, y muchas redes 5G todavía se apoyan en el núcleo de la red 4G.`,
      ej: { tit: "¿Alcanza el 4G para una videollamada?", txt: `Una videollamada en HD necesita unos 4 Mbps de bajada y 4 de subida. En una zona con 4G a 25 Mbps de bajada y 8 de subida, sobra. Dentro de un sótano con 2 Mbps de subida, la imagen se pixelará o se congelará: el problema es la cobertura en interiores, no la tecnología.` },
      vida: "Si en tu casa la señal celular es mala, activa las «llamadas por wifi» en los ajustes de tu celular (si tu operador lo permite): la llamada viaja por tu internet de casa.",
      err: ["Pensar que en 4G la voz sigue un camino separado de los datos: con VoLTE la voz también es IP.", "Creer las velocidades teóricas como si fueran las reales.", "Pensar que el 4G ya es obsoleto: sigue siendo la base de la cobertura."],
      ejer: [["¿Qué significa que en 4G «todo es IP»?", "Que la voz y los datos viajan como paquetes IP, sin una red de circuitos aparte."], ["¿Qué es VoLTE?", "Voz sobre LTE: las llamadas viajan como datos IP por la red 4G, con mejor calidad."], ["¿Qué velocidad real de bajada es típica en 4G?", "Entre 10 y 60 Mbps, según la antena, la distancia y la saturación."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología se usa casi siempre para el 4G?", o: ["LTE", "GSM", "Bluetooth", "Wifi"], c: 0, e: "Long Term Evolution." },
        { t: "om", p: "¿Qué es VoLTE?", o: ["Voz sobre la red LTE como datos IP", "Un virus de celular", "Un plan de datos ilimitado", "Una marca de antena"], c: 0, e: "La voz viaja en paquetes." },
        { t: "vf", p: "En 4G, la voz y los datos viajan como paquetes IP.", c: true, e: "Por eso puedes hablar y navegar a la vez." },
        { t: "om", p: "¿Cuál es una latencia típica en 4G?", o: ["1 ms", "30 a 60 ms", "1 segundo", "10 segundos"], c: 1, e: "Suficiente para casi todo." },
        { t: "om", p: "¿Qué significa «4G+» o «LTE+» en la pantalla?", o: ["Que se combinan varias bandas para ir más rápido", "Que es 5G", "Que no hay señal", "Que estás en roaming"], c: 0, e: "Es agregación de portadoras." }
      ],
      res: ["4G se basa en LTE; llegó en 2009 y a la región entre 2012 y 2016.", "Todo es IP, incluida la voz (VoLTE).", "Velocidades reales: 10–60 Mbps; latencia 30–60 ms.", "Combina bandas (4G+) para ir más rápido.", "Sigue siendo la base de la cobertura móvil."]
    },
    {
      id: "9-4", e: true, t: "5G: qué cambia de verdad", d: "Bandas baja, media y milimétrica; latencia; usos industriales.", min: 40,
      preg: "Te dicen que el 5G es «cien veces más rápido». En tu celular, a veces casi no notas la diferencia. ¿Quién tiene razón?",
      obj: ["Describir las tres bandas del 5G y sus diferencias.", "Explicar las tres grandes metas del 5G.", "Distinguir lo que el 5G cambia para las personas y para la industria."],
      txt: `El **5G** es la quinta generación de redes móviles; las primeras redes comerciales se lanzaron en **2019** y se han extendido por grandes ciudades de Latinoamérica y España desde **2021–2022**.

## Tres metas
El 5G no busca solo más velocidad. Se diseñó para tres cosas:
1. **Banda ancha móvil mejorada:** mucha más capacidad y velocidad (de cientos de Mbps a varios Gbps en condiciones ideales).
2. **Comunicaciones de muy baja latencia y alta confiabilidad:** latencias de pocos milisegundos para controlar máquinas, robots o vehículos.
3. **Comunicaciones masivas de máquinas:** conectar **muchísimos** aparatos (sensores, medidores) por kilómetro cuadrado, con muy poca energía.

## Las tres bandas
| Banda | Frecuencias | Alcance | Velocidad | Uso típico |
|---|---|---|---|---|
| **Baja** | menos de 1 GHz | kilómetros | similar a un buen 4G | cobertura amplia y rural |
| **Media** | 1–6 GHz (por ejemplo, 3,5 GHz) | cientos de metros a ~1 km | cientos de Mbps | la «columna» del 5G en ciudades |
| **Ondas milimétricas** | más de 24 GHz | decenas a ~100 m, casi sin atravesar paredes | más de 1 Gbps | estadios, centros comerciales, fábricas |

Por eso tu experiencia depende de **qué 5G** tengas cerca: un 5G de banda baja puede sentirse casi igual que el 4G; uno de banda media se nota mucho; el milimétrico es rapidísimo pero solo en ciertos lugares.

## No solo radio: el núcleo nuevo
El 5G «completo» (llamado **independiente** o *standalone*) usa un **núcleo nuevo**, basado en software en la nube, que permite:
- **Rebanado de red** (*network slicing*): crear «redes virtuales» con garantías distintas sobre la misma infraestructura; por ejemplo, una para ambulancias, otra para una fábrica y otra para el público.
- **Computación en el borde** (*edge*): servidores muy cerca de las antenas para bajar la latencia (lección 26.5).

Muchas redes 5G actuales todavía son **no independientes**: usan antenas 5G apoyadas en el núcleo 4G.

## ¿Para qué sirve, en la práctica?
- Para personas: descargas más rápidas, menos saturación en lugares concurridos, internet fijo inalámbrico en casa.
- Para la industria: fábricas con robots inalámbricos, puertos y minas automatizados, cirugía asistida a distancia (en pruebas), redes de sensores en ciudades y campos.

> La latencia real del 5G que usamos hoy suele estar entre 10 y 30 ms {dato} (mediciones de redes comerciales, 2024): mejor que el 4G, pero aún lejos del milisegundo teórico.`,
      ej: { tit: "Tres 5G distintos, tres experiencias", txt: `| Lugar | Banda 5G | Velocidad medida |
|---|---|---|
| Pueblo, a 3 km de la antena | baja (700 MHz) | 40 Mbps |
| Centro de la ciudad | media (3,5 GHz) | 350 Mbps |
| Estadio con antenas milimétricas | 28 GHz | 1 500 Mbps (en la tribuna, con línea de vista) |

Mismo símbolo «5G» en la pantalla; resultados muy distintos.` },
      sim: "S13",
      vida: "Si tu celular muestra 5G pero va igual que el 4G, probablemente usas 5G de banda baja o una antena saturada. En los ajustes puedes ver la red y, en algunos modelos, la banda.",
      err: ["Pensar que todo 5G es «cien veces más rápido»: depende de la banda.", "Creer que el 5G reemplazará al wifi en casa: se complementan.", "Pensar que el 5G solo sirve para celulares: muchas de sus metas son industriales."],
      ejer: [["Nombra las tres bandas del 5G y una característica de cada una.", "Baja: gran alcance; media: buen equilibrio de alcance y velocidad; milimétrica: muy rápida pero de corto alcance."], ["¿Qué es el rebanado de red?", "Crear redes virtuales con distintas garantías (velocidad, latencia) sobre la misma infraestructura física."], ["¿Por qué el 5G milimétrico necesita muchas antenas?", "Porque su señal llega a muy corta distancia y casi no atraviesa paredes."]],
      quiz: [
        { t: "om", p: "¿Qué banda de 5G llega más lejos?", o: ["Baja (menos de 1 GHz)", "Media (3,5 GHz)", "Milimétrica (28 GHz)", "Todas igual"], c: 0, e: "Las frecuencias bajas viajan más lejos." },
        { t: "om", p: "¿Cuál de estas NO es una meta del 5G?", o: ["Más capacidad", "Muy baja latencia", "Conectar muchísimos aparatos", "Funcionar sin antenas"], c: 3, e: "Sigue necesitando antenas, y muchas." },
        { t: "vf", p: "El 5G de ondas milimétricas atraviesa fácilmente las paredes.", c: false, e: "Casi no las atraviesa; necesita línea de vista." },
        { t: "om", p: "¿Qué permite el rebanado de red?", o: ["Crear redes virtuales con distintas garantías sobre la misma infraestructura", "Cortar los cables de fibra", "Dividir la pantalla del celular", "Bajar el precio del plan"], c: 0, e: "Por ejemplo, una red para servicios de emergencia." },
        { t: "om", p: "¿Cuál es una latencia típica del 5G comercial hoy?", o: ["10 a 30 ms", "1 segundo", "Exactamente 0 ms", "500 ms"], c: 0, e: "Mejor que el 4G, aunque lejos del milisegundo teórico." }
      ],
      res: ["El 5G busca más capacidad, baja latencia y muchísimos aparatos.", "Banda baja: alcance; media: equilibrio; milimétrica: velocidad en corto alcance.", "La experiencia depende de qué banda tengas cerca.", "El 5G independiente trae rebanado de red y computación en el borde.", "Gran parte de su impacto será en la industria."]
    },
    {
      id: "9-5", t: "Espectro y antenas", d: "Frecuencias, licitaciones y por qué más alta significa menos alcance.", min: 35,
      preg: "¿Por qué los gobiernos «subastan» frecuencias por miles de millones? ¿Qué se está vendiendo exactamente?",
      obj: ["Explicar qué es el espectro radioeléctrico y por qué es un recurso limitado.", "Describir cómo se asigna el espectro a los operadores.", "Relacionar frecuencia, alcance y capacidad."],
      txt: `El **espectro radioeléctrico** es el conjunto de frecuencias de ondas de radio que se pueden usar para comunicar: radio AM y FM, televisión, aviación, GPS, wifi, celulares, satélites… Es un **recurso limitado y compartido**: si dos transmisores usan la misma frecuencia en el mismo lugar, se **interfieren**.

## ¿Quién decide?
- A nivel mundial, la **UIT** (Unión Internacional de Telecomunicaciones) coordina qué bandas se usan para qué, para que los aparatos funcionen en todos los países.
- Cada país tiene un **regulador** que asigna las frecuencias: por ejemplo, el IFT en México (en transición a una nueva agencia), el ENACOM en Argentina, la ANE y la CRC en Colombia o la Secretaría de Estado de Telecomunicaciones en España.
- Algunas bandas son **libres** (sin licencia), como las del wifi y el Bluetooth: cualquiera puede usarlas con potencias bajas. Otras son **con licencia**: solo el operador que la obtuvo puede usarla en esa zona.

## Las licitaciones
Como las bandas para celulares son tan valiosas, los gobiernos las **subastan** o licitan: los operadores pagan por el derecho de usarlas durante muchos años (a menudo 15 a 20). El dinero va al Estado y, a cambio, el operador se compromete a cumplir obligaciones de **cobertura** y calidad. Si el precio es muy alto, los operadores invierten menos en antenas; por eso el diseño de estas subastas es un tema de política pública.

## La regla de oro de la física
| Frecuencias más bajas | Frecuencias más altas |
|---|---|
| Viajan más lejos | Viajan menos |
| Atraviesan mejor paredes y vegetación | Se bloquean con facilidad |
| Menos espacio disponible (menos capacidad) | Mucho espacio disponible (más capacidad) |

Por eso los operadores combinan bandas: las bajas para **cubrir** territorio y llegar dentro de los edificios; las altas para dar **capacidad** donde hay mucha gente.

## Las antenas
- **Torres** altas en el campo y en las orillas de las ciudades.
- **Antenas en azoteas** y en postes.
- **Celdas pequeñas** en postes de luz, fachadas y dentro de edificios, sobre todo para 5G.
- Las antenas modernas usan **muchos elementos** (*MIMO masivo*) y pueden **dirigir** la señal hacia cada celular (*beamforming*) en lugar de irradiar en todas direcciones.

Muchas veces varios operadores **comparten** la misma torre para ahorrar costos y reducir el número de estructuras.`,
      ej: { tit: "Cubrir un pueblo o un estadio", txt: `- **Pueblo de 5 000 habitantes en zona montañosa:** conviene la banda de 700 u 850 MHz: con pocas torres se cubre todo y la señal entra a las casas.
- **Estadio con 60 000 personas:** se necesitan muchísima capacidad y celdas pequeñas en bandas altas (3,5 GHz o milimétricas), repartidas por las tribunas.` },
      vida: "Si en tu casa hay mala señal celular pero en la calle es buena, las paredes están bloqueando frecuencias altas. Las llamadas por wifi o un amplificador autorizado por tu operador pueden ayudar.",
      err: ["Pensar que el espectro es ilimitado.", "Creer que cualquiera puede transmitir en las frecuencias de los celulares: requieren licencia.", "Pensar que una sola banda sirve para todo: se combinan bajas y altas."],
      ejer: [["¿Por qué el espectro es un recurso limitado?", "Porque dos transmisores en la misma frecuencia y lugar se interfieren; hay pocas frecuencias útiles."], ["¿Qué banda usarías para cubrir una zona rural extensa?", "Una banda baja (por ejemplo, 700 u 850 MHz)."], ["¿Qué es el beamforming?", "La capacidad de las antenas modernas de dirigir la señal hacia cada aparato."]],
      quiz: [
        { t: "om", p: "¿Qué organismo coordina el uso del espectro a nivel mundial?", o: ["La UIT", "La FIFA", "La OMS", "ICANN"], c: 0, e: "La Unión Internacional de Telecomunicaciones." },
        { t: "om", p: "¿Qué ventaja tienen las frecuencias bajas?", o: ["Viajan más lejos y atraviesan mejor las paredes", "Tienen muchísima más capacidad", "No necesitan antenas", "Son más rápidas siempre"], c: 0, e: "A cambio, tienen menos capacidad." },
        { t: "vf", p: "Las bandas del wifi son de uso libre, sin licencia, con potencias bajas.", c: true, e: "Por eso cualquiera puede tener un router." },
        { t: "om", p: "¿Qué se compra en una licitación de espectro?", o: ["El derecho a usar ciertas frecuencias durante años", "Antenas", "Celulares", "Cables submarinos"], c: 0, e: "Con obligaciones de cobertura y calidad." },
        { t: "om", p: "¿Qué tecnología permite a una antena dirigir la señal hacia cada celular?", o: ["Beamforming", "NAT", "DNS", "TTL"], c: 0, e: "Junto con MIMO masivo." }
      ],
      res: ["El espectro es un recurso limitado y compartido.", "La UIT coordina; cada país asigna con su regulador.", "Hay bandas libres (wifi) y con licencia (celulares), que se licitan.", "Bajas: alcance; altas: capacidad.", "Las antenas modernas usan MIMO masivo y beamforming."]
    },
    {
      id: "9-6", t: "Datos móviles: planes y consumo", d: "GB por hora de video, música y mapas; roaming y compartir datos.", min: 30,
      preg: "Tu plan tiene 10 GB al mes y se acabó el día 18. ¿Qué fue lo que más consumió?",
      obj: ["Estimar el consumo de datos de las actividades comunes.", "Controlar el consumo con los ajustes del celular.", "Entender el roaming y el compartir datos."],
      txt: `Los planes móviles suelen tener un **límite de datos** al mes (en GB), y lo que más lo agota es, casi siempre, el **video**.

## Cuánto consume cada cosa (aproximado)
| Actividad | Consumo por hora |
|---|---|
| Mensajería de texto | casi nada (unos pocos MB) |
| Navegar y leer | 50–100 MB |
| Música en streaming (normal) | 50–150 MB |
| Mapas con navegación | 5–20 MB |
| Redes sociales con videos cortos | 0,5–1 GB |
| Videollamada | 0,5–1,5 GB |
| Video en calidad estándar (SD) | ≈ 0,7 GB |
| Video en HD (1080p) | ≈ 3 GB |
| Video en 4K | ≈ 7 GB |

Una hora diaria de video HD por datos móviles son **90 GB al mes**. Con la herramienta [H3](#/herramienta/H3) puedes calcular tu caso.

## Cómo controlar el consumo
1. **Revisa qué apps gastan más:** Ajustes → Datos móviles (o Uso de datos).
2. **Video:** en las apps de video y redes sociales activa el **ahorro de datos** o limita la calidad con datos móviles.
3. **Descargas automáticas:** desactiva la descarga automática de fotos y videos en la mensajería cuando uses datos.
4. **Actualizaciones y respaldos:** que se hagan **solo con wifi**.
5. **Modo de ahorro de datos** del sistema.
6. **Descarga** música, mapas y series con wifi para usarlos sin conexión.

## Redes sociales «gratis» y datos ilimitados
Algunos planes incluyen ciertas apps «sin consumir datos». Ojo: a veces solo es el texto y no las fotos o videos, y esta práctica (llamada *zero rating*) se debate porque favorece a algunas empresas sobre otras (lección 26.7).

## Compartir datos (punto de acceso)
Puedes convertir tu celular en un **punto de acceso wifi** para conectar una laptop. Consume del mismo plan, y una laptop suele gastar **mucho más** que un celular (actualizaciones, descargas en segundo plano). Algunos planes limitan esta función.

## Roaming
El **roaming** (itinerancia) es usar tu línea en la **red de otro operador**, normalmente en otro país. Puede tener costos **muy altos** si no tienes un plan que lo incluya. Algunos países y regiones tienen acuerdos para eliminar o reducir estos cargos (como la Unión Europea, y algunos planes que incluyen Estados Unidos y Canadá para usuarios mexicanos). Antes de viajar: revisa tu plan, considera una **SIM o eSIM local** o desactiva los **datos en itinerancia**.`,
      ej: { tit: "¿Dónde se fueron los 10 GB?", txt: `Consumo del mes según los ajustes del celular:
- App de videos cortos: 6,2 GB
- Mensajería (fotos y videos recibidos): 1,8 GB
- Plataforma de video: 1,4 GB
- Todo lo demás: 0,6 GB

**Solución:** en la app de videos cortos, activar el ahorro de datos; en la mensajería, desactivar la descarga automática con datos móviles. El mes siguiente el plan alcanzó hasta el día 30.` },
      herr: "H3",
      vida: "Hoy mismo revisa el consumo de datos por app en tu celular y activa el ahorro de datos en la app que más gasta.",
      err: ["Pensar que lo que más consume son los mensajes de texto: son el video y las redes con video.", "Dejar activadas las descargas automáticas y las actualizaciones con datos móviles.", "Viajar al extranjero con los datos en itinerancia activados sin revisar el costo."],
      ejer: [["¿Cuántos GB consume una hora de video en HD, aproximadamente?", "Unos 3 GB."], ["Menciona tres formas de ahorrar datos.", "Activar el ahorro de datos en apps de video, desactivar descargas automáticas en mensajería, hacer actualizaciones y respaldos solo con wifi, descargar contenido con wifi."], ["¿Qué es el roaming?", "Usar tu línea en la red de otro operador, normalmente en otro país; puede ser muy caro."]],
      quiz: [
        { t: "om", p: "¿Qué actividad consume más datos por hora?", o: ["Mensajes de texto", "Mapas", "Video en HD", "Leer correos"], c: 2, e: "Unos 3 GB por hora." },
        { t: "num", p: "Si ves 2 horas de video en HD al día (3 GB por hora), ¿cuántos GB gastas en 30 días?", r: 180, e: "2 × 3 × 30 = 180 GB." },
        { t: "vf", p: "Compartir datos con una laptop suele consumir más que usar solo el celular.", c: true, e: "Las computadoras descargan actualizaciones y más contenido en segundo plano." },
        { t: "om", p: "¿Qué conviene hacer antes de viajar al extranjero?", o: ["Revisar el plan y los costos de roaming o comprar una SIM local", "Nada", "Activar todas las descargas automáticas", "Quitar el bloqueo del celular"], c: 0, e: "El roaming sin plan puede ser carísimo." },
        { t: "om", p: "¿Dónde ves qué apps gastan más datos?", o: ["En los ajustes de datos móviles del celular", "En la caja del celular", "En el router", "No se puede saber"], c: 0, e: "El sistema lleva la cuenta por app." }
      ],
      res: ["El video es lo que más datos consume (HD ≈ 3 GB/h).", "Revisa el consumo por app en los ajustes.", "Ahorro de datos, sin descargas automáticas y actualizaciones solo con wifi.", "Compartir datos con una laptop gasta mucho.", "Cuidado con el roaming al viajar."]
    },
    {
      id: "9-7", t: "Mitos y salud", d: "Radiación no ionizante: qué dicen la OMS y los estudios.", min: 30,
      preg: "Escuchaste que las antenas 5G «causan enfermedades». ¿Cómo distinguir una preocupación razonable de un mito?",
      obj: ["Distinguir la radiación ionizante de la no ionizante.", "Conocer la posición de los organismos de salud sobre las redes móviles.", "Evaluar afirmaciones sobre tecnología y salud con fuentes confiables."],
      txt: `La palabra **radiación** asusta, pero significa simplemente **energía que viaja**. La luz del sol, el calor de una estufa, la radio FM y los rayos X son radiación. Lo importante es **cuánta energía** tiene cada «paquete» de esa radiación.

## Ionizante y no ionizante
| | No ionizante | Ionizante |
|---|---|---|
| Ejemplos | ondas de radio, wifi, celulares, microondas, luz visible | rayos X, rayos gamma, radiación de materiales radiactivos |
| Energía | no alcanza para romper enlaces químicos ni dañar el ADN | puede dañar el ADN |
| Efecto conocido a alta potencia | calentamiento | daño celular, riesgo de cáncer |

Las ondas del wifi y de los celulares (incluido el 5G) son **no ionizantes**: su frecuencia es miles a millones de veces menor que la de la luz ultravioleta, que es donde empieza a haber riesgo para el ADN. Su único efecto biológico comprobado es un **ligero calentamiento** cuando la potencia es alta, y por eso existen **límites de exposición** internacionales (de la **ICNIRP**) que los aparatos y las antenas deben cumplir con amplio margen.

## Qué dicen los organismos de salud
- La **Organización Mundial de la Salud (OMS)** señala que, a la fecha, **no se ha demostrado** que la exposición a las redes inalámbricas por debajo de los límites internacionales cause efectos adversos en la salud {dato} (OMS, preguntas y respuestas sobre 5G y campos electromagnéticos).
- En 2011, la Agencia Internacional para la Investigación del Cáncer clasificó los campos de radiofrecuencia como «**posiblemente** cancerígenos» (grupo 2B), una categoría que indica evidencia **limitada** y que incluye cosas tan comunes como el extracto de hoja de aloe vera. Revisiones posteriores, como una revisión sistemática encargada por la OMS y publicada en **2024**, **no encontraron** relación entre el uso del celular y el cáncer cerebral.
- La investigación continúa, como con cualquier tecnología.

## Mitos frecuentes
- **«El 5G propagó el coronavirus.»** Falso: los virus no viajan por ondas de radio, y la COVID-19 se extendió en países sin 5G.
- **«Dormir con el celular cerca da cáncer.»** No hay evidencia; lo que sí afecta el sueño es **usar la pantalla** antes de dormir.
- **«Las antenas en los techos son peligrosas para los vecinos.»** La exposición a nivel de calle y dentro de las casas suele estar muy por debajo de los límites; el celular en tu oreja te expone más que una antena lejana… y aun así dentro de los límites.

## Cómo evaluar una afirmación
1. ¿Quién lo dice? ¿Un organismo de salud o un video sin fuentes?
2. ¿Hay estudios revisados por otros científicos?
3. ¿Confunde radiación no ionizante con ionizante?
4. ¿Vende algo (stickers «antirradiación», pulseras)? Esos productos **no sirven** y algunos incluso empeoran la recepción, lo que hace que el celular transmita con **más** potencia.`,
      ej: { tit: "Comparar energías", txt: `La energía de cada «paquete» de radiación depende de su frecuencia:
- Señal 5G de 3,5 GHz: 3,5 × 10⁹ Hz.
- Luz ultravioleta que empieza a dañar el ADN: ≈ 1 × 10¹⁵ Hz.

La luz UV tiene una frecuencia unas **300 000 veces mayor**. Por eso el sol puede quemar tu piel y el 5G no.` },
      vida: "Si alguien te comparte un video alarmante sobre antenas o wifi, revisa la fuente y busca qué dice la OMS. No compartas sin verificar (lección 15.6).",
      err: ["Confundir radiación no ionizante (radio, wifi) con ionizante (rayos X).", "Creer que los productos «antirradiación» protegen.", "Pensar que «posiblemente cancerígeno» (2B) significa que está demostrado que causa cáncer."],
      ejer: [["¿Qué diferencia hay entre radiación ionizante y no ionizante?", "La ionizante tiene energía para dañar el ADN (rayos X, gamma); la no ionizante no (radio, wifi, celulares)."], ["¿Qué dice la OMS sobre las redes inalámbricas por debajo de los límites internacionales?", "Que no se ha demostrado que causen efectos adversos en la salud."], ["¿Por qué un sticker antirradiación puede ser contraproducente?", "Porque si empeora la recepción, el celular transmite con más potencia."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de radiación usan el wifi y los celulares?", o: ["Ionizante", "No ionizante", "Nuclear", "Ultravioleta"], c: 1, e: "Ondas de radio, sin energía para dañar el ADN." },
        { t: "vf", p: "El 5G propagó el coronavirus.", c: false, e: "Los virus no viajan por ondas de radio; es un mito." },
        { t: "om", p: "¿Cuál es el único efecto biológico comprobado de las ondas de radio a alta potencia?", o: ["Calentamiento", "Daño al ADN", "Contagio de virus", "Pérdida de memoria"], c: 0, e: "Por eso existen límites de exposición." },
        { t: "om", p: "¿Qué significa la clasificación 2B («posiblemente cancerígeno»)?", o: ["Que está demostrado que causa cáncer", "Que la evidencia es limitada", "Que es totalmente seguro", "Que está prohibido"], c: 1, e: "Incluye cosas como el extracto de aloe vera." },
        { t: "om", p: "Ante un video alarmante sobre antenas, ¿qué haces?", o: ["Lo comparto de inmediato", "Reviso la fuente y lo que dicen organismos de salud", "Compro un sticker antirradiación", "Apago mi celular para siempre"], c: 1, e: "Verificar antes de compartir." }
      ],
      res: ["Radiación = energía que viaja; lo que importa es cuánta energía.", "Wifi y celulares son radiación no ionizante: no dañan el ADN.", "Existen límites internacionales (ICNIRP) con amplio margen.", "La OMS no ha encontrado efectos adversos por debajo de esos límites.", "Productos «antirradiación» no sirven; verifica antes de compartir."]
    },
    {
      id: "9-8", t: "Bluetooth, NFC y otras redes", d: "Corto alcance, pagos sin contacto y LoRa.", min: 30,
      preg: "Pagas acercando el celular a la terminal, tus audífonos se conectan solos y tu reloj cuenta tus pasos. ¿Todo eso es wifi?",
      obj: ["Describir Bluetooth, NFC y otras redes de corto alcance.", "Comparar sus alcances y usos.", "Reconocer las redes de largo alcance y bajo consumo para el internet de las cosas."],
      txt: `Además del wifi y las redes celulares, tu celular tiene **otras radios** para distintos trabajos.

## Bluetooth
- Creado en 1994; su nombre viene de un rey vikingo, **Harald «Diente Azul»**, que unió tribus de Dinamarca y Noruega (así como Bluetooth une aparatos).
- Usa la banda de **2,4 GHz** con **salto de frecuencia** (recuerda a Hedy Lamarr, lección 8.2).
- Alcance típico: **10 metros** (más en versiones nuevas).
- Usos: audífonos, bocinas, relojes, teclados, autos.
- **Bluetooth de bajo consumo** (BLE): para aparatos con pilas que deben durar meses, como sensores y etiquetas para encontrar objetos.
- Seguridad: desactívalo si no lo usas en lugares públicos, y no aceptes emparejamientos de aparatos desconocidos.

## NFC (comunicación de campo cercano)
- Alcance de **unos 4 centímetros**: hay que acercar los aparatos.
- Usos: **pagos sin contacto** con el celular o la tarjeta, tarjetas de transporte, credenciales de acceso, emparejar audífonos con solo tocarlos.
- La corta distancia es parte de su seguridad; además, los pagos con celular usan **tokens** en lugar del número real de tu tarjeta y requieren desbloquear el celular.

## RFID
Parecido a NFC, para **etiquetas** en productos, casetas de peaje (tags), credenciales y control de inventarios. Muchas etiquetas no tienen batería: las «despierta» la energía de la onda del lector.

## Redes de largo alcance y bajo consumo
Para el **internet de las cosas** (M24) se necesitan redes que lleguen lejos y gasten muy poca batería, aunque envíen pocos datos:
- **LoRa / LoRaWAN:** varios kilómetros, ideal para sensores en el campo (humedad del suelo, nivel de agua), medidores y ciudades inteligentes.
- **NB-IoT** y **LTE-M:** versiones de la red celular para aparatos con muy pocos datos.

| Red | Alcance | Velocidad | Uso típico |
|---|---|---|---|
| NFC | ≈ 4 cm | baja | pagos, transporte |
| Bluetooth | ≈ 10 m | media | audífonos, relojes |
| Wifi | decenas de m | alta | casa, oficina |
| Celular (4G/5G) | km | alta | movilidad |
| LoRaWAN / NB-IoT | km | muy baja | sensores |

## UWB
Algunos celulares nuevos tienen **banda ultraancha** (UWB), que mide distancias con precisión de centímetros: sirve para encontrar objetos o abrir autos al acercarte.`,
      ej: { tit: "Elegir la red para cada caso", txt: `- Sensor de humedad en un cultivo a 3 km de la casa, con pila que debe durar 2 años → **LoRaWAN**.
- Audífonos inalámbricos → **Bluetooth**.
- Pagar el metro con el celular → **NFC**.
- Cámara de seguridad que transmite video al celular → **wifi** (o 4G si no hay wifi).` },
      vida: "Revisa qué radios tienes activadas en tu celular (wifi, Bluetooth, NFC, ubicación). Apaga las que no uses: ahorras batería y reduces la exposición a ataques en lugares públicos.",
      err: ["Pensar que todo lo inalámbrico es wifi.", "Creer que los pagos con NFC se pueden robar fácilmente a distancia: el alcance es de centímetros y usan tokens.", "Aceptar emparejamientos Bluetooth de aparatos que no conoces."],
      ejer: [["¿Cuál es el alcance típico de NFC y para qué se usa?", "Unos 4 cm; pagos sin contacto, transporte y credenciales."], ["¿De dónde viene el nombre Bluetooth?", "Del rey vikingo Harald «Diente Azul», que unió tribus de Dinamarca y Noruega."], ["¿Qué red usarías para un sensor en el campo a varios kilómetros, con batería de larga duración?", "LoRaWAN (o NB-IoT/LTE-M si hay cobertura celular)."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología usan los pagos sin contacto con el celular?", o: ["NFC", "LoRa", "Fibra", "4G"], c: 0, e: "Comunicación de campo cercano, a pocos centímetros." },
        { t: "om", p: "¿Cuál es el alcance típico del Bluetooth?", o: ["4 cm", "10 m", "10 km", "1 000 km"], c: 1, e: "Unos 10 metros." },
        { t: "om", p: "¿Qué red sirve para sensores a varios kilómetros con muy poco consumo?", o: ["LoRaWAN", "NFC", "Bluetooth clásico", "Wifi 7"], c: 0, e: "Largo alcance, bajo consumo, pocos datos." },
        { t: "vf", p: "Algunas etiquetas RFID funcionan sin batería, con la energía de la onda del lector.", c: true, e: "Son etiquetas pasivas." },
        { t: "om", p: "¿Qué buena práctica de seguridad aplica al Bluetooth?", o: ["Aceptar todos los emparejamientos", "Desactivarlo si no se usa y no aceptar aparatos desconocidos", "Dejarlo siempre visible", "Usarlo como contraseña"], c: 1, e: "Reduce el riesgo en lugares públicos." }
      ],
      res: ["Bluetooth: ~10 m, audífonos y relojes; BLE para bajo consumo.", "NFC: ~4 cm, pagos y transporte.", "RFID: etiquetas, a veces sin batería.", "LoRaWAN, NB-IoT y LTE-M: largo alcance y bajo consumo para IoT.", "Apaga las radios que no uses."]
    }
  ]
});
