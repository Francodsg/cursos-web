// M7. El internet es físico: fibra, cables submarinos y proveedores
registrarModulo({
  id: "m7", n: 7, nivel: 2, titulo: "El internet es físico: fibra, cables submarinos y proveedores", quizMin: 30, quizN: 20,
  objetivo: "Describir la infraestructura física del internet: fibra óptica, cables submarinos, proveedores, puntos de intercambio, última milla y CDN.",
  clave: "fibra optica cables submarinos isp proveedor tier ixp ultima milla ftth adsl cable cdn",
  actividades: ["**Experimento casero 🟢 (con un adulto):** en un cuarto oscuro, haz un agujero en una botella de plástico transparente con agua y apunta una linterna desde el otro lado: verás que la luz «sigue» el chorro de agua al caer. Es la reflexión total interna, el mismo principio de la fibra óptica. Seca bien todo y no uses aparatos conectados a la corriente cerca del agua.", "**Traza el camino** probable de tus datos hasta un servidor en otro continente: tu casa → proveedor → ciudad de salida → cable submarino → país de destino. Calcula la latencia mínima con la herramienta [H5](#/herramienta/H5).", "En el [mapa de cables](#/simulacion/S11), corta dos rutas y observa qué regiones quedan más expuestas."],
  sims: ["S10", "S11"], herr: ["H5"], gen: ["latencia"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min), con preguntas numéricas de latencia por distancia. Al terminar el módulo, presenta el examen del Nivel 2. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué fenómeno mantiene la luz dentro de una fibra óptica?", o: ["Reflexión total interna", "Magnetismo", "Gravedad", "Electricidad estática"], c: 0, e: "La luz rebota en el límite entre el núcleo y el revestimiento.", lec: "7-2" },
    { t: "om", p: "¿Cuál es la causa más común de daños a los cables submarinos?", o: ["Tiburones", "Anclas y redes de pesca", "Rayos", "Hackers"], c: 1, e: "La mayoría de las fallas las causan actividades humanas accidentales, sobre todo pesca y anclas.", lec: "7-4" },
    { t: "om", p: "En la conexión de fibra al hogar, ¿qué aparato convierte la luz en señales para el router?", o: ["La ONT", "El DNS", "El servidor raíz", "La antena 5G"], c: 0, e: "La ONT (terminal de red óptica) es el «módem» de la fibra.", lec: "7-7" },
    { t: "vf", p: "Una CDN guarda copias del contenido cerca de los usuarios para que cargue más rápido.", c: true, e: "Reduce la distancia y la carga de los servidores de origen.", lec: "7-8" },
    { t: "om", p: "¿Qué es el peering?", o: ["Un acuerdo para intercambiar tráfico entre redes, a menudo sin cobrarse", "Un virus", "Una marca de fibra", "Un tipo de antena"], c: 0, e: "En el peering dos redes se pasan el tráfico de sus propios clientes.", lec: "7-5" }
  ],
  lecciones: [
    {
      id: "7-1", e: true, t: "El internet es físico", d: "La nube está en la tierra (y bajo el mar): un recorrido de tu celular al servidor.", min: 30,
      preg: "Tu celular no tiene ningún cable conectado. Entonces, ¿el internet viaja por el aire todo el camino?",
      obj: ["Reconocer las piezas físicas del internet.", "Estimar qué parte del recorrido es inalámbrica y cuál por cable.", "Calcular la latencia mínima que impone la distancia."],
      txt: `Hablamos de «la nube» y de «conexión inalámbrica», y es fácil imaginar que internet flota en el aire. Pero es **profundamente físico**: millones de kilómetros de **cables**, edificios con **routers**, **centros de datos** que consumen tanta electricidad como ciudades, barcos que tienden cables en el fondo del mar.

## El recorrido de un mensaje
Cuando envías un mensaje desde tu celular a alguien en otro continente:
1. **Por el aire (unos metros):** del celular al router wifi o a la antena celular.
2. **Por cable (kilómetros):** del router a la red del proveedor por fibra, cable coaxial o cobre; de la antena celular a la red del operador, casi siempre por fibra.
3. **Por fibra (cientos o miles de kilómetros):** entre ciudades, por cables enterrados junto a carreteras, vías de tren o ductos.
4. **Bajo el mar (miles de kilómetros):** cruzando océanos por cables submarinos.
5. **De nuevo en tierra:** hasta un centro de datos y, al final, por aire hasta el otro celular.

De todo ese recorrido, **la parte inalámbrica es mínima**: unos cuantos metros al principio y al final. Lo demás es **fibra óptica**.

## La física pone límites
La luz en el vacío viaja a unos 300 000 km/s; dentro del vidrio de una fibra, a unos **200 000 km/s**. Parece instantáneo, pero no lo es:
- 1 000 km → **5 ms** de ida.
- Ciudad de México–Madrid (≈ 9 000 km en línea recta) → al menos **45 ms** de ida, **90 ms** ida y vuelta.
- Al otro lado del mundo (≈ 20 000 km) → al menos **100 ms** de ida.

Y los cables no van en línea recta: siguen costas, carreteras y rutas submarinas. Por eso el ping real siempre es mayor que el mínimo físico. **Ningún avance tecnológico puede hacer que la luz vaya más rápido**: la única forma de bajar la latencia es acercar los servidores a los usuarios (lección 7.8).

## Lo que no se ve
- **Repetidores y amplificadores** que refuerzan la señal cada decenas de kilómetros.
- **Salas de equipos** de los proveedores en cada ciudad.
- **Puntos de intercambio** donde se conectan las redes (lección 7.6).
- **Energía y enfriamiento** para todo lo anterior.

> La nube está en la tierra. Y una buena parte, bajo el mar.`,
      ej: { tit: "Latencia mínima Buenos Aires–Miami", txt: `Distancia en línea recta: ≈ 7 100 km. Supongamos que el cable recorre ≈ 8 500 km.
- Ida: 8 500 ÷ 200 000 = 0,0425 s = **42,5 ms**.
- Ida y vuelta: **85 ms** como mínimo, sin contar routers ni colas.

Un ping real de 120–150 ms entre esas ciudades es completamente normal. Calcúlalo con la herramienta de abajo.` },
      herr: "H5",
      vida: "Cuando juegues en línea, elige el servidor de tu región: un servidor en otro continente te dará al menos 100 ms de ping por pura física.",
      err: ["Pensar que el internet viaja por el aire o por satélites la mayor parte del camino.", "Creer que más tecnología eliminará la latencia de la distancia: la velocidad de la luz es un límite.", "Pensar que «la nube» no tiene ubicación física."],
      ejer: [["¿Qué parte del recorrido de un mensaje intercontinental es inalámbrica?", "Solo los primeros y últimos metros (wifi o antena celular); el resto es por cable, sobre todo fibra."], ["¿Cuánto tarda como mínimo la luz en la fibra en recorrer 4 000 km?", "4 000 ÷ 200 000 = 0,02 s = 20 ms."], ["¿Cómo se puede reducir la latencia si la luz no puede ir más rápido?", "Acercando los servidores a los usuarios (CDN, centros de datos regionales) y usando rutas más directas."]],
      quiz: [
        { t: "om", p: "¿Por dónde viaja la mayor parte del internet?", o: ["Por el aire", "Por fibra óptica", "Por satélites", "Por la red eléctrica"], c: 1, e: "Lo inalámbrico es solo el primer y el último tramo." },
        { t: "num", p: "Si la luz en la fibra viaja a 200 000 km/s, ¿cuántos milisegundos tarda en recorrer 6 000 km?", r: 30, e: "6 000 ÷ 200 000 = 0,03 s = 30 ms." },
        { t: "vf", p: "Con mejores routers se podría lograr una latencia de 1 ms entre México y España.", c: false, e: "La distancia impone un mínimo de unos 45 ms de ida por la velocidad de la luz." },
        { t: "om", p: "¿Por qué el ping real es mayor que el mínimo físico?", o: ["Porque los cables no van en línea recta y hay routers y colas", "Porque la luz se cansa", "Porque el wifi es más rápido que la fibra", "Porque así lo decide el proveedor"], c: 0, e: "Rutas más largas, procesamiento y esperas suman tiempo." },
        { t: "om", p: "¿Cuál es la forma más eficaz de reducir la latencia hacia un servicio?", o: ["Contratar más megas", "Acercar los servidores a los usuarios", "Usar una pantalla más grande", "Apagar el wifi"], c: 1, e: "Por eso existen las CDN y los centros de datos regionales." }
      ],
      res: ["El internet es físico: cables, routers, centros de datos.", "Solo el primer y el último tramo suelen ser inalámbricos.", "La luz en la fibra viaja a ~200 000 km/s: 5 ms cada 1 000 km.", "La distancia impone una latencia mínima que nada elimina.", "Para bajar la latencia hay que acercar los servidores."]
    },
    {
      id: "7-2", e: true, t: "La fibra óptica", d: "Luz por un hilo de vidrio; reflexión total interna; Charles Kao.", min: 40,
      preg: "¿Cómo puede un hilo de vidrio más delgado que un cabello llevar más información que miles de cables de cobre?",
      obj: ["Explicar cómo la luz viaja por una fibra.", "Describir las partes de una fibra y sus tipos.", "Comparar la fibra con el cobre."],
      txt: `Una **fibra óptica** es un hilo de **vidrio** (o plástico) extremadamente puro y delgado que guía la **luz** de un extremo a otro, aunque dé vueltas.

## Las partes
!!dia fibra
- **Núcleo:** el centro por donde viaja la luz. En las fibras de larga distancia mide unas **9 micras** (un cabello mide unas 70).
- **Revestimiento:** otra capa de vidrio con distinto **índice de refracción**, que hace de «espejo».
- **Recubrimientos protectores** de plástico, y luego el cable con muchas fibras, refuerzos y cubierta.

## Reflexión total interna
Cuando la luz pasa de un material a otro, se desvía (refracción). Pero si llega al límite con un **ángulo muy inclinado**, en lugar de salir **rebota por completo** hacia adentro. A eso se le llama **reflexión total interna**. Dentro de la fibra, la luz rebota así miles de veces sin escaparse, aun si la fibra se curva suavemente. Experiméntalo en la simulación de abajo.

## Charles Kao, el padre de la fibra
En **1966**, el ingeniero **Charles Kao** demostró que el problema de las fibras de su época no era la idea, sino las **impurezas** del vidrio: con vidrio suficientemente puro, la luz podría viajar kilómetros. En 1970 se fabricó la primera fibra con pocas pérdidas, y Kao recibió el **Premio Nobel de Física en 2009**.

Hoy la luz en una buena fibra pierde solo la mitad de su potencia después de unos **15 km**, y puede viajar **decenas de kilómetros** sin amplificarse.

## Monomodo y multimodo
| | Monomodo | Multimodo |
|---|---|---|
| Núcleo | ≈ 9 micras | 50 o 62,5 micras |
| Distancia | decenas o cientos de km | cientos de metros |
| Uso | proveedores, ciudades, cables submarinos, fibra al hogar | dentro de edificios y centros de datos |

## Muchos colores a la vez
Una sola fibra puede llevar **decenas de «colores» de luz** (longitudes de onda) al mismo tiempo, cada uno con su propia señal: es la **multiplexación por longitud de onda**. Así, un solo par de fibras puede llevar **decenas de terabits por segundo**: millones de videollamadas a la vez.

## Fibra contra cobre
- ✓ Muchísimo más ancho de banda y alcance.
- ✓ Sin interferencias eléctricas; no la afectan los rayos.
- ✓ Más difícil de intervenir sin que se note.
- ✗ Instalarla y empalmarla requiere equipo especial; no tolera dobleces bruscos.`,
      dentro: `En las comunicaciones de larga distancia se usa luz infrarroja de **1 550 nm**, donde el vidrio pierde menos (≈ 0,2 dB/km). Cada 60–100 km se usan **amplificadores de fibra dopada con erbio** (EDFA), que refuerzan todas las longitudes de onda a la vez sin convertir la luz en electricidad. La luz se modula con técnicas «coherentes» que codifican bits en la amplitud y la fase, como la QAM de la radio.`,
      ej: { tit: "Cuánto cabe en una fibra", txt: `Supón 80 colores de luz, cada uno a 400 Gbps:
- 80 × 400 Gbps = **32 000 Gbps = 32 Tbps** por fibra.
- Una videollamada en HD usa unos 4 Mbps: 32 000 000 Mbps ÷ 4 = **8 millones** de videollamadas.

Y un cable submarino moderno lleva varias docenas de fibras.` },
      sim: "S10",
      vida: "Si en tu casa hay «fibra óptica», fíjate en el cable delgado que llega a un aparato (la ONT): no lo dobles bruscamente ni lo pises; una fibra quebrada deja sin servicio.",
      err: ["Pensar que por la fibra viaja electricidad.", "Creer que la luz «se escapa» por las curvas: con curvas suaves, la reflexión total interna la mantiene dentro.", "Pensar que la fibra solo sirve entre ciudades: hoy llega a millones de casas."],
      ejer: [["¿Qué es la reflexión total interna?", "Cuando la luz llega muy inclinada al límite entre dos materiales y rebota por completo hacia adentro en lugar de salir."], ["¿Qué descubrió Charles Kao?", "Que las pérdidas de la fibra venían de las impurezas del vidrio, y que con vidrio muy puro la luz podría viajar kilómetros."], ["¿Qué tipo de fibra se usa en cables submarinos?", "Monomodo."]],
      quiz: [
        { t: "om", p: "¿Qué viaja por una fibra óptica?", o: ["Electricidad", "Luz", "Agua", "Sonido"], c: 1, e: "Pulsos de luz, normalmente infrarroja." },
        { t: "om", p: "¿Qué parte de la fibra hace de «espejo»?", o: ["El núcleo", "El revestimiento", "El conector", "La cubierta exterior"], c: 1, e: "Su distinto índice de refracción provoca la reflexión total interna." },
        { t: "om", p: "¿Quién recibió el Premio Nobel por sus aportes a la fibra óptica?", o: ["Charles Kao", "Vint Cerf", "Tim Berners-Lee", "Paul Baran"], c: 0, e: "Charles Kao, Nobel de Física 2009." },
        { t: "vf", p: "Una misma fibra puede llevar varias señales a la vez usando distintos colores de luz.", c: true, e: "Es la multiplexación por longitud de onda." },
        { t: "om", p: "¿Qué ventaja tiene la fibra sobre el cobre?", o: ["No le afectan las interferencias eléctricas y tiene mucho más ancho de banda", "Es más fácil de empalmar en casa", "Puede doblarse en ángulo recto", "Funciona sin luz"], c: 0, e: "Además llega mucho más lejos sin amplificar." }
      ],
      res: ["La fibra guía luz por un núcleo de vidrio con un revestimiento que hace de espejo.", "Funciona por reflexión total interna.", "Charles Kao mostró que el vidrio puro permite largas distancias (Nobel 2009).", "Monomodo para largas distancias; multimodo dentro de edificios.", "Con muchos colores de luz, una fibra lleva decenas de terabits por segundo."]
    },
    {
      id: "7-3", e: true, t: "Cables submarinos", d: "Cuántos hay, qué llevan y cómo son por dentro.", min: 40,
      preg: "¿Cuánto del internet que cruza de un continente a otro crees que va por satélite? ¿La mitad? ¿Un cuarto?",
      obj: ["Dimensionar la red mundial de cables submarinos.", "Describir cómo es un cable por dentro.", "Explicar por qué los cables superan a los satélites entre continentes."],
      txt: `Cerca del **99 % del tráfico intercontinental** de datos viaja por **cables submarinos de fibra óptica** {dato} (TeleGeography, 2025). Los satélites llevan una parte muy pequeña, útil sobre todo donde no llegan los cables.

## Cuántos hay
Hay alrededor de **600 sistemas de cables** activos o en construcción, con más de **1,4 millones de kilómetros** en total: suficiente para dar más de 30 vueltas a la Tierra {dato} (TeleGeography, 2025). Algunos son cortos (entre dos islas cercanas) y otros cruzan océanos completos.

## Cómo es por dentro
!!dia cableSubmarino
Sorprende lo **delgado** que es: en aguas profundas, un cable mide unos **2 a 5 cm** de diámetro, como una manguera de jardín.
- En el centro van los **pares de fibras** (de unos pocos hasta 24 pares en los más nuevos), protegidos en un tubo con gel.
- Alrededor, un conductor de **cobre** que lleva **electricidad** (miles de voltios) para alimentar los **repetidores** que amplifican la luz cada 50–100 km.
- Capas de **acero** y plástico. Cerca de la costa, donde hay barcos y anclas, el cable lleva **blindaje** extra y se **entierra** bajo el lecho marino.

En el fondo del océano, a miles de metros, el cable simplemente **descansa sobre el lecho**: ahí hay pocos peligros.

## Estaciones de aterrizaje
Donde el cable llega a tierra hay una **estación de aterrizaje**: un edificio discreto cerca de la playa con equipos que convierten y distribuyen la señal hacia las redes terrestres.

## Algunos cables de la región
- **MAREA** (2017): entre Virginia (EE. UU.) y **Bilbao** (España), de Microsoft y Meta.
- **EllaLink** (2021): une directamente **Brasil y Portugal**.
- **Curie** (2019): de Google, entre Los Ángeles y **Chile**.
- **Firmina** (2023): de Google, entre EE. UU. y **Argentina, Brasil y Uruguay**.

Durante décadas los cables eran de consorcios de empresas de telecomunicaciones; hoy las grandes empresas de tecnología construyen o financian muchos de los nuevos.

## ¿Por qué no satélites?
| | Cable submarino | Satélite geoestacionario |
|---|---|---|
| Capacidad | cientos de Tbps | unos cientos de Gbps por satélite |
| Latencia | baja (luz por fibra) | alta (≈ 500–600 ms ida y vuelta) |
| Vida útil | ≈ 25 años | ≈ 15 años |

Las constelaciones en órbita baja (M26) reducen la latencia, pero su capacidad total sigue muy por debajo de la de los cables.`,
      ej: { tit: "De Bilbao a Virginia", txt: `El cable MAREA mide unos **6 600 km** y tiene una capacidad de diseño de unos **200 Tbps** {dato} (Microsoft, 2017–2019).
- Latencia mínima de ida: 6 600 ÷ 200 000 = 0,033 s = **33 ms**.
- Con 200 Tbps cabrían ≈ 50 millones de videollamadas HD a la vez.

Todo eso en un cable del grosor de una manguera, a 5 000 m de profundidad en la parte más honda del Atlántico.` },
      sim: "S11",
      vida: "La próxima vez que veas una serie producida en otro continente, piensa que sus datos probablemente cruzaron el océano por un cable en el fondo del mar (aunque luego los sirva una copia cercana).",
      err: ["Creer que el internet entre continentes va por satélite.", "Imaginar los cables submarinos como tubos gigantes: en aguas profundas miden pocos centímetros.", "Pensar que los cables flotan: descansan en el fondo o se entierran cerca de la costa."],
      ejer: [["¿Qué porcentaje aproximado del tráfico intercontinental va por cables submarinos?", "Alrededor del 99 %."], ["¿Para qué lleva cobre un cable submarino de fibra?", "Para llevar electricidad a los repetidores que amplifican la luz."], ["Da dos razones por las que los cables superan a los satélites geoestacionarios.", "Mucha más capacidad y mucho menos latencia (también duran más)."]],
      quiz: [
        { t: "om", p: "¿Por dónde viaja la gran mayoría del tráfico entre continentes?", o: ["Satélites", "Cables submarinos de fibra", "Ondas de radio de alta potencia", "Globos"], c: 1, e: "Alrededor del 99 %." },
        { t: "om", p: "¿Qué grosor tiene un cable submarino en aguas profundas?", o: ["Unos 2 a 5 cm", "Un metro", "Diez metros", "Un milímetro"], c: 0, e: "Como una manguera de jardín." },
        { t: "vf", p: "Los cables submarinos necesitan electricidad para alimentar sus repetidores.", c: true, e: "Por eso llevan un conductor de cobre." },
        { t: "om", p: "¿Qué une el cable MAREA?", o: ["Virginia (EE. UU.) y Bilbao (España)", "Chile y Japón", "México y Brasil", "Cuba y Florida"], c: 0, e: "Fue construido por Microsoft y Meta (2017)." },
        { t: "om", p: "¿Dónde se entierran los cables submarinos?", o: ["En el fondo de la fosa más profunda", "Cerca de la costa, donde hay más riesgo de anclas y pesca", "No se entierran nunca", "Dentro de las playas turísticas"], c: 1, e: "En aguas profundas descansan sobre el lecho; cerca de la costa se protegen y entierran." }
      ],
      res: ["~99 % del tráfico intercontinental va por cables submarinos.", "Hay ~600 sistemas y más de 1,4 millones de km.", "En aguas profundas miden 2–5 cm; llevan fibras, cobre para energía y blindaje.", "Las estaciones de aterrizaje conectan el cable con las redes terrestres.", "Superan a los satélites en capacidad y latencia."]
    },
    {
      id: "7-4", t: "Cómo se tiende y repara un cable submarino", d: "Barcos cableros, estaciones de aterrizaje y cortes por anclas y sismos.", min: 35,
      preg: "Si un cable en el fondo del Atlántico se rompe a 4 000 metros de profundidad, ¿cómo crees que lo encuentran y lo arreglan?",
      obj: ["Describir el proceso de tendido de un cable submarino.", "Identificar las causas de las fallas.", "Explicar cómo se repara un cable."],
      txt: `## Antes de tender: el estudio de la ruta
Antes de fabricar un cable, se estudia el fondo del mar durante meses con **sonar**: se buscan zonas planas y se evitan volcanes submarinos, fallas, cañones, zonas de pesca intensa y otros cables. La ruta se negocia con cada país por cuyas aguas pasará.

## El tendido
Un **barco cablero** carga miles de kilómetros de cable enrollado en enormes tanques. Navega lentamente (unos **100 a 200 km por día**) mientras el cable se desenrolla por la popa y baja al fondo:
- En **aguas profundas**, el cable simplemente se deposita en el lecho.
- Cerca de la **costa**, un **arado submarino** remolcado abre una zanja y lo entierra a 1–2 m.
- En la playa, el cable se lleva por un ducto hasta la **estación de aterrizaje**.

Un cable transoceánico puede tardar **meses** en tenderse y años en planearse.

## Por qué fallan
Cada año hay entre **150 y 200 fallas** de cables submarinos en el mundo {dato} (Comité Internacional de Protección de Cables, ICPC). Las causas principales:
1. **Pesca de arrastre y anclas** de barcos: la gran mayoría.
2. **Fenómenos naturales:** sismos, deslizamientos submarinos y volcanes. En 2006, un sismo cerca de Taiwán cortó varios cables y afectó la conexión de buena parte de Asia durante semanas. En 2022, la erupción del volcán de **Tonga** cortó el único cable del país, que quedó casi incomunicado durante semanas.
3. **Desgaste** y fallas de equipos.
4. Muy raramente, **sabotaje**, un tema que preocupa cada vez más a los gobiernos.

Los tiburones, contra lo que dice la leyenda, causan una parte mínima de los daños.

## La reparación
1. Los operadores **localizan** la falla midiendo cómo vuelve la luz o la electricidad desde cada extremo.
2. Un **barco de reparación** (hay pocas decenas en el mundo, estacionados en puntos estratégicos) navega hasta el lugar.
3. Con un **garfio** o un robot submarino suben el cable a la superficie; si está muy profundo, primero lo cortan y suben cada extremo por separado.
4. En el barco, técnicos **empalman** la fibra con un trozo nuevo de cable, prueban la señal y lo vuelven a bajar.

Una reparación puede tardar de **días a semanas**, según el clima, la profundidad y los permisos.

## ¿Y mientras tanto?
Gracias a que hay **varios cables** por ruta, el tráfico se desvía por los demás (lección 7.9). Los países con un solo cable son los más vulnerables.`,
      ej: { tit: "Mar Rojo, 2024", txt: `A principios de 2024 se dañaron **tres cables** en el mar Rojo, una ruta clave entre Europa, Asia y África. La causa más probable fue el **ancla** arrastrada de un barco que había sido atacado y quedó a la deriva. Parte del tráfico entre Asia y Europa tuvo que desviarse por otras rutas, y las reparaciones tardaron meses por la situación de seguridad en la zona.` },
      sim: "S11",
      vida: "Cuando escuches que «se cayó el internet» en una isla o un país pequeño durante días, es probable que se haya cortado un cable submarino y que no haya suficientes rutas alternativas.",
      err: ["Creer que los tiburones son la principal amenaza de los cables.", "Pensar que un cable roto se cambia completo: se repara el tramo dañado.", "Pensar que una falla deja sin internet a todo un continente: normalmente el tráfico se desvía."],
      ejer: [["¿Cuál es la principal causa de fallas en los cables submarinos?", "La pesca de arrastre y las anclas de los barcos."], ["¿Qué hace un arado submarino?", "Abre una zanja en el lecho marino cerca de la costa para enterrar y proteger el cable."], ["¿Qué pasó en Tonga en 2022?", "La erupción de un volcán submarino cortó su único cable y el país quedó casi incomunicado durante semanas."]],
      quiz: [
        { t: "om", p: "¿Qué tipo de barco tiende los cables submarinos?", o: ["Un barco cablero", "Un submarino nuclear", "Un crucero", "Un barco pesquero"], c: 0, e: "Lleva el cable en tanques y lo desenrolla por la popa." },
        { t: "om", p: "Aproximadamente, ¿cuántas fallas de cables submarinos hay al año en el mundo?", o: ["2", "20", "150 a 200", "20 000"], c: 2, e: "Según el ICPC, entre 150 y 200." },
        { t: "vf", p: "Los tiburones son la principal causa de daños a los cables submarinos.", c: false, e: "La principal causa son las anclas y la pesca." },
        { t: "om", p: "¿Qué pasa con el tráfico mientras se repara un cable?", o: ["Se pierde para siempre", "Se desvía por otros cables si existen", "Se envía por correo postal", "Se guarda en el barco"], c: 1, e: "La redundancia permite seguir funcionando." },
        { t: "om", p: "¿Qué hacen antes de tender un cable?", o: ["Estudiar el fondo del mar con sonar para elegir la ruta", "Pedir permiso a los peces", "Nada", "Llenar el océano de boyas"], c: 0, e: "Se evitan volcanes, fallas, cañones y zonas de pesca." }
      ],
      res: ["Antes del tendido se estudia el fondo con sonar durante meses.", "Barcos cableros lo depositan; cerca de la costa se entierra.", "Hay 150–200 fallas al año, sobre todo por anclas y pesca.", "Sismos y volcanes también los cortan (Taiwán 2006, Tonga 2022).", "Se reparan con barcos especiales en días o semanas."]
    },
    {
      id: "7-5", e: true, t: "Proveedores de internet (ISP)", d: "Niveles 1, 2 y 3; tránsito y peering.", min: 35,
      preg: "Tu proveedor de internet te conecta a «todo el internet». Pero ¿quién conecta a tu proveedor?",
      obj: ["Explicar qué es un proveedor de internet (ISP).", "Distinguir proveedores de nivel 1, 2 y 3.", "Explicar los acuerdos de tránsito y de peering."],
      txt: `Un **proveedor de servicios de internet** (**ISP**) es la empresa (u organización) que te conecta a internet: puede ser una compañía telefónica, una de cable, un operador móvil, una cooperativa o una red comunitaria.

Pero tu proveedor, por sí solo, no llega a todo el mundo. Necesita **conectarse con otras redes**, y lo hace de dos formas.

## Tránsito: pagar para llegar a todo
En un acuerdo de **tránsito**, una red **paga** a otra más grande para que lleve su tráfico **a cualquier parte** de internet. Es como un pequeño transportista que contrata a una gran empresa de envíos para llegar a todos los países.

## Peering: intercambiar entre iguales
En el **peering** («intercambio entre pares»), dos redes acuerdan **pasarse directamente el tráfico de sus propios clientes**, normalmente **sin cobrarse**, porque a ambas les conviene: su tráfico llega más rápido y más barato. Por ejemplo, un proveedor de internet y una plataforma de video hacen peering para que los videos lleguen directo a los clientes del proveedor.

## Los niveles
Se suele hablar de tres niveles (en inglés, *tiers*):
| Nivel | Qué es | Cómo llega a todo internet |
|---|---|---|
| **Nivel 1** | Grandes redes internacionales (alrededor de una docena en el mundo) | Solo con peering entre ellas: no pagan tránsito a nadie |
| **Nivel 2** | Redes nacionales o regionales | Hacen peering con algunas y pagan tránsito para el resto |
| **Nivel 3** | Proveedores locales que dan servicio a casas y empresas | Pagan tránsito a redes de nivel 2 o 1 |

En la práctica la frontera entre niveles es borrosa, y las grandes plataformas de contenido (video, nube, redes sociales) tienen hoy redes tan grandes como las de nivel 1.

## Qué hace tu proveedor por ti
1. Construye y mantiene la **última milla** hasta tu casa (lección 7.7).
2. Te da una **dirección IP pública** (o compartida con CGNAT).
3. Te ofrece **resolutores DNS**.
4. Conecta su red con otras por **tránsito** y **peering**.
5. Da atención técnica (y responde ante el regulador de telecomunicaciones de tu país).

## Competencia
En los lugares donde varios proveedores compiten, suele haber mejores precios y velocidades. Donde hay uno solo, el servicio tiende a ser más caro o lento: es otra cara de la brecha digital (lección 1.7).`,
      ej: { tit: "El camino comercial de un video", txt: `- Tú pagas a tu proveedor local (nivel 3).
- Tu proveedor paga **tránsito** a un proveedor nacional (nivel 2) para llegar a todo internet…
- …pero además tiene **peering** gratuito con la plataforma de video en un punto de intercambio de su ciudad.
- Resultado: los videos de esa plataforma llegan **directo** (rápido y sin costo de tránsito), y el resto del tráfico va por el proveedor nacional.` },
      vida: "Si una app en particular va lenta solo con tu proveedor y no con otros, puede deberse a cómo se conecta tu proveedor con la red de esa app (tránsito saturado o falta de peering).",
      err: ["Pensar que tu proveedor «es dueño» de todo el camino hasta el servidor.", "Creer que las redes siempre se cobran por pasarse tráfico: en el peering a menudo no.", "Pensar que los proveedores de nivel 1 son los que llegan a las casas: normalmente son los de nivel 3."],
      ejer: [["¿Qué diferencia hay entre tránsito y peering?", "En el tránsito una red paga a otra para llegar a todo internet; en el peering dos redes se pasan el tráfico de sus propios clientes, normalmente sin cobrarse."], ["¿Qué caracteriza a un proveedor de nivel 1?", "Llega a todo internet solo con acuerdos de peering, sin pagar tránsito."], ["Nombra tres cosas que hace tu proveedor por ti.", "Te da la última milla, una IP pública y resolutores DNS, y conecta su red con las demás."]],
      quiz: [
        { t: "om", p: "¿Qué es un ISP?", o: ["Un proveedor de servicios de internet", "Un tipo de virus", "Un protocolo de correo", "Un navegador"], c: 0, e: "La empresa u organización que te conecta." },
        { t: "om", p: "En un acuerdo de tránsito…", o: ["una red paga a otra para llegar a todo internet", "dos redes intercambian gratis", "no se pasa tráfico", "solo se envía correo"], c: 0, e: "Es el servicio de «llévame a todas partes»." },
        { t: "om", p: "¿Qué redes llegan a todo internet sin pagar tránsito?", o: ["Las de nivel 1", "Las de nivel 3", "Las redes de las casas", "Ninguna"], c: 0, e: "Se conectan entre ellas con peering." },
        { t: "vf", p: "En el peering, dos redes suelen intercambiar el tráfico de sus clientes sin cobrarse.", c: true, e: "Porque a ambas les conviene." },
        { t: "om", p: "¿Qué tipo de proveedor suele dar servicio directamente a tu casa?", o: ["Nivel 1", "Nivel 3 (local)", "Un servidor raíz", "Una CDN"], c: 1, e: "Los proveedores locales llevan la última milla." }
      ],
      res: ["El ISP te conecta a internet y lleva la última milla.", "Para llegar a todo, las redes usan tránsito (pagado) y peering (intercambio).", "Nivel 1: solo peering; nivel 2: mixto; nivel 3: proveedores locales.", "Las grandes plataformas tienen redes enormes y mucho peering.", "La competencia entre proveedores mejora precios y calidad."]
    },
    {
      id: "7-6", t: "Puntos de intercambio (IXP)", d: "Dónde se conectan las redes; IXP de la región.", min: 30,
      preg: "Si tú y tu vecino tienen proveedores distintos y se envían un mensaje, ¿por qué ese mensaje podría ir hasta otro país y volver?",
      obj: ["Definir qué es un punto de intercambio de internet.", "Explicar el problema del «efecto boomerang».", "Conocer algunos IXP de Latinoamérica y España."],
      txt: `Un **punto de intercambio de internet** (**IXP**, por sus siglas en inglés) es un lugar —normalmente una sala dentro de un centro de datos— donde **muchas redes conectan sus routers** a un mismo equipo para intercambiar tráfico directamente, casi siempre con **peering**.

## El problema que resuelven
Imagina una ciudad con dos proveedores, A y B, que **no** están conectados entre sí. Cada uno paga tránsito a una red internacional cuyo punto de conexión está en otro país. Cuando un cliente de A envía algo a un cliente de B (¡en la misma calle!), los datos:
1. salen de la ciudad por A,
2. viajan al punto de conexión en otro país,
3. pasan a la red de tránsito de B,
4. y regresan a la ciudad por B.

A esto se le llama **efecto boomerang** (o *trombón*): más latencia, más costo y dependencia de enlaces internacionales. Durante años fue muy común en Latinoamérica: mucho tráfico local pasaba por Miami.

## La solución
En un **IXP local**, A y B (y muchas otras redes: universidades, gobiernos, plataformas de contenido, CDN) conectan sus routers en el mismo lugar. El tráfico local se queda **local**: menos latencia, menos costo y más resistencia si fallan los enlaces internacionales.

## Cómo es por dentro
Un IXP no es más que **switches de alta capacidad** en una o varias salas. Cada red lleva su router y lo conecta con fibra. Los acuerdos de peering se hacen entre las redes, a veces de forma automática a través de un **servidor de rutas**. Muchos IXP son **asociaciones sin fines de lucro** o neutrales.

## Algunos IXP de la región
- **IX.br** (Brasil): una red de IXP en varias ciudades; el de **São Paulo** está entre los más grandes del mundo por tráfico {dato} (IX.br, 2025).
- **CABASE** (Argentina): red de puntos de intercambio en muchas provincias.
- **PIT Chile**, **NAP Colombia**, **NAP Perú** y otros.
- **Espanix** y **DE-CIX Madrid** (España).
- México ha tenido históricamente pocos IXP para el tamaño de su mercado, aunque ha ido creando más.

## ¿Por qué importa?
Los países y ciudades con IXP activos tienen internet **más rápido y barato** para el tráfico local y dependen menos de enlaces extranjeros. Por eso organizaciones como LACNIC e Internet Society promueven crear IXP en la región.`,
      ej: { tit: "Antes y después de un IXP", txt: `Un mensaje entre dos clientes de proveedores distintos en la misma ciudad:
| | Sin IXP local | Con IXP local |
|---|---|---|
| Camino | ciudad → otro país → ciudad | ciudad → IXP → ciudad |
| Distancia | ≈ 6 000 km | ≈ 20 km |
| Latencia | ≈ 80–120 ms | ≈ 2–5 ms |
| Costo | tránsito internacional | casi nulo |` },
      vida: "Si tu país o ciudad tiene un IXP, el tráfico de muchos servicios locales (bancos, gobierno, universidades) no necesita salir al extranjero.",
      err: ["Pensar que todo el tráfico local se queda siempre en el país: sin IXP puede salir al extranjero y volver.", "Creer que un IXP es una empresa que te vende internet: es un punto de encuentro entre redes.", "Confundir IXP con ISP."],
      ejer: [["¿Qué es el efecto boomerang?", "Cuando el tráfico entre dos redes de la misma ciudad sale al extranjero y regresa porque no hay conexión local entre ellas."], ["¿Qué hay físicamente en un IXP?", "Switches de alta capacidad a los que las redes conectan sus routers con fibra."], ["Menciona un IXP de la región.", "IX.br (São Paulo), CABASE (Argentina), Espanix (Madrid), PIT Chile, NAP Colombia…"]],
      quiz: [
        { t: "om", p: "¿Qué es un IXP?", o: ["Un lugar donde muchas redes se conectan para intercambiar tráfico", "Un proveedor que da internet a casas", "Un tipo de virus", "Un satélite"], c: 0, e: "Punto de intercambio de internet." },
        { t: "om", p: "¿Qué problema resuelve un IXP local?", o: ["El efecto boomerang: tráfico local que sale al extranjero y vuelve", "Que el wifi no llega a la cocina", "Que los correos lleguen con spam", "Que las contraseñas sean débiles"], c: 0, e: "Mantiene el tráfico local dentro del país o la ciudad." },
        { t: "vf", p: "El IXP de São Paulo está entre los más grandes del mundo por tráfico.", c: true, e: "Es parte de IX.br." },
        { t: "om", p: "¿Qué tipo de acuerdo se usa mayormente en un IXP?", o: ["Peering", "Tránsito internacional obligatorio", "Ninguno", "Contratos de telefonía"], c: 0, e: "Las redes intercambian tráfico directamente." },
        { t: "om", p: "¿Qué efecto tiene un IXP local en la latencia del tráfico local?", o: ["La reduce mucho", "La aumenta", "No cambia nada", "La duplica"], c: 0, e: "Pasa de decenas o cientos de ms a unos pocos." }
      ],
      res: ["Un IXP es un punto donde muchas redes intercambian tráfico.", "Evita el efecto boomerang del tráfico local.", "Por dentro son switches de alta capacidad en centros de datos.", "IX.br, CABASE, Espanix y otros son IXP de la región.", "Los IXP abaratan y aceleran el internet local."]
    },
    {
      id: "7-7", t: "La última milla", d: "ADSL, cable coaxial, fibra al hogar (FTTH) y radioenlaces.", min: 35,
      preg: "Tu vecino tiene «fibra» y tú tienes «cable». Pagan parecido, pero él tiene la misma velocidad de subida que de bajada y tú no. ¿Por qué?",
      obj: ["Definir la última milla.", "Comparar ADSL, cable coaxial, fibra al hogar e inalámbrico fijo.", "Elegir la tecnología adecuada según la necesidad y la disponibilidad."],
      txt: `La **última milla** es el tramo final entre la red del proveedor y **tu casa**. Es el más caro de construir (hay que llegar a cada vivienda) y muchas veces el que **limita** la velocidad.

## ADSL: por la línea telefónica de cobre
Usa el **par de cobre** del teléfono fijo, enviando datos en frecuencias más altas que la voz.
- Velocidades típicas: hasta unos **10–20 Mbps** de bajada, y mucho menos de subida (es **asimétrico**: la A de ADSL).
- La velocidad **baja con la distancia** a la central: a 4 km puede ser la mitad o menos.
- Se está reemplazando por fibra en casi todos los países.

## Cable coaxial (HFC)
Usa la red de **televisión por cable**: fibra hasta el barrio y **cable coaxial** hasta tu casa, con un **cablemódem** (estándar DOCSIS).
- Puede dar cientos de Mbps e incluso más de 1 Gbps de bajada.
- La subida suele ser bastante menor.
- El tramo coaxial del barrio se **comparte** entre los vecinos: en horas pico puede bajar.

## Fibra al hogar (FTTH)
La **fibra óptica llega hasta tu casa**. En tu hogar, un aparato llamado **ONT** (terminal de red óptica) convierte la luz en señales para el router (a menudo vienen juntos).
- La tecnología más común (**GPON**) da 2,5 Gbps de bajada que se reparten entre hasta 32 o 64 casas; las más nuevas (**XGS-PON**) dan 10 Gbps.
- Permite planes **simétricos** (igual subida que bajada) de cientos de Mbps o más.
- Latencia baja y estable, y la distancia casi no importa.
- Es la tecnología que más crece en Latinoamérica y España {dato} (reportes de reguladores, 2024–2025).

## Inalámbrico fijo y satélite
- **Radioenlaces** o **internet inalámbrico fijo**: una antena en el techo apunta a una torre del proveedor; común en zonas rurales donde no llega cable.
- **Internet fijo por 4G o 5G**: un router con SIM.
- **Satélite**: donde no hay otra opción (M26).

| Tecnología | Bajada típica | Subida | Latencia | Comentario |
|---|---|---|---|---|
| ADSL | 2–20 Mbps | baja | media | depende de la distancia |
| Cable (HFC) | 100–1 000 Mbps | menor | baja | compartido en el barrio |
| Fibra (FTTH) | 100–2 000 Mbps | igual o similar | muy baja | la mejor opción |
| Inalámbrico fijo | 10–100 Mbps | media | media | rural |
| Satélite | 20–300 Mbps | baja | alta o media | sin infraestructura |`,
      ej: { tit: "Elegir para una familia que trabaja desde casa", txt: `Necesitan dos videollamadas a la vez (≈ 4 Mbps de **subida** cada una), respaldar fotos a la nube y ver series.
- Con ADSL de 10/1 Mbps: la **subida** de 1 Mbps no alcanza ni para una videollamada.
- Con cable de 200/20 Mbps: suficiente.
- Con fibra simétrica de 200/200 Mbps: sobrada, y los respaldos suben 10 veces más rápido.

**Conclusión:** la velocidad de **subida** decide; si hay fibra disponible, es la mejor opción.` },
      vida: "Revisa qué tecnología llega a tu casa: si tienes un aparato que dice «ONT» o «GPON», tienes fibra; si dice «cablemódem» o «DOCSIS», cable; si el cable sale de la línea telefónica, probablemente ADSL o VDSL.",
      err: ["Comparar planes solo por la bajada e ignorar la subida.", "Pensar que «fibra» en el anuncio siempre significa fibra hasta tu casa: a veces es fibra hasta el barrio y cobre o coaxial el resto.", "Creer que el ADSL da la misma velocidad en todas las casas: depende de la distancia a la central."],
      ejer: [["¿Qué es la última milla?", "El tramo final entre la red del proveedor y la casa del cliente."], ["¿Por qué la velocidad del ADSL depende de la distancia?", "Porque la señal en el cobre se debilita con la distancia a la central."], ["¿Qué aparato convierte la luz de la fibra en señal para el router?", "La ONT (terminal de red óptica)."]],
      quiz: [
        { t: "om", p: "¿Qué tecnología de última milla ofrece normalmente planes simétricos y la menor latencia?", o: ["ADSL", "Fibra al hogar (FTTH)", "Satélite geoestacionario", "Módem telefónico"], c: 1, e: "La fibra hasta la casa." },
        { t: "om", p: "¿Por qué el internet por cable coaxial puede bajar en horas pico?", o: ["Porque el tramo del barrio se comparte entre vecinos", "Porque el cable se calienta", "Porque el DNS falla", "Porque se acaban las IP"], c: 0, e: "Es un medio compartido." },
        { t: "vf", p: "En ADSL, cuanto más lejos estás de la central, menor es la velocidad.", c: true, e: "El cobre atenúa la señal con la distancia." },
        { t: "om", p: "¿Qué significa la A de ADSL?", o: ["Asimétrico: más bajada que subida", "Automático", "Avanzado", "Aéreo"], c: 0, e: "Línea de abonado digital asimétrica." },
        { t: "om", p: "Para alguien que hace muchas videollamadas y respalda archivos, ¿qué dato del plan es clave además de la bajada?", o: ["La subida", "El color del router", "El número de canales de TV", "La marca del cable"], c: 0, e: "Videollamadas y respaldos dependen de la subida." }
      ],
      res: ["La última milla es el tramo hasta tu casa.", "ADSL: cobre telefónico, asimétrico y limitado por la distancia.", "Cable (HFC): rápido en bajada, compartido en el barrio.", "Fibra (FTTH): la mejor; simétrica, rápida y con baja latencia.", "En zonas rurales: inalámbrico fijo, 4G/5G o satélite."]
    },
    {
      id: "7-8", t: "CDN: el contenido cerca de ti", d: "Copias en servidores locales; por qué los videos populares cargan rápido.", min: 35,
      preg: "Una plataforma de video tiene sus servidores principales en otro continente, pero el video empieza al instante y en alta calidad. ¿Cómo lo logra?",
      obj: ["Explicar qué es una red de distribución de contenido (CDN).", "Describir cómo decide una CDN desde dónde atenderte.", "Identificar los beneficios de las CDN para usuarios y empresas."],
      txt: `Una **CDN** (red de distribución de contenido) es un conjunto de **servidores repartidos por el mundo** que guardan **copias** del contenido de un sitio (videos, imágenes, archivos, páginas) para entregarlo **desde el lugar más cercano** a cada usuario.

## La idea: no viajar tan lejos
Sin CDN, cada persona que ve un video popular lo pediría al **servidor de origen**, quizá a 10 000 km: mucha latencia, mucho tráfico por los cables submarinos y un servidor saturado. Con CDN:
1. La primera persona de tu ciudad que pide el video hace que el **servidor de la CDN** cercano lo traiga del origen y **lo guarde** (caché).
2. Los siguientes miles de personas lo reciben **desde ese servidor cercano**, a pocos kilómetros.

## ¿Dónde están esos servidores?
- En **centros de datos** de muchas ciudades del mundo.
- En los **puntos de intercambio** (IXP).
- ¡Incluso **dentro de la red de tu proveedor**! Las grandes plataformas de video ofrecen a los proveedores servidores de caché gratis para instalar en sus salas, porque así ambos ahorran tráfico. Por eso tu serie favorita puede estar guardada a unos pocos kilómetros de tu casa.

## ¿Cómo sabe la CDN cuál servidor te queda más cerca?
Dos técnicas comunes:
- **Por DNS:** cuando preguntas por \`video.ejemplo.com\`, el DNS de la CDN te responde con la IP del servidor más conveniente para tu ubicación.
- **Anycast:** la misma IP se anuncia desde muchos lugares, y el enrutamiento de internet te lleva al más cercano (como los servidores raíz, lección 6.4).

## Beneficios
| Para el usuario | Para la empresa |
|---|---|
| Menos latencia: carga más rápido | Menos carga en sus servidores de origen |
| Video de mejor calidad, sin cortes | Menos costo de tránsito internacional |
| El servicio sigue aunque falle un servidor | Protección ante ataques de denegación de servicio (DDoS) |

## Algunas CDN conocidas
Akamai (pionera, 1998), Cloudflare, Fastly y las redes propias de las grandes plataformas de video, búsqueda y nube. Una gran parte del tráfico de internet se entrega hoy desde CDN {dato} (estimaciones de la industria, 2024–2025).

## El lado frágil
Como muchísimos sitios usan las mismas pocas CDN, una falla en una de ellas puede dejar sin servicio a miles de sitios a la vez. En junio de 2021, un error en una CDN dejó fuera de línea durante casi una hora a sitios de noticias, gobiernos y tiendas en todo el mundo.`,
      ej: { tit: "Mil personas ven el mismo video", txt: `Un video de 1 GB lo ven 1 000 personas en Lima.
- **Sin CDN:** 1 000 × 1 GB = **1 000 GB** cruzan el océano desde el origen.
- **Con CDN en Lima:** 1 GB cruza una sola vez; los otros **999 GB** se entregan localmente.

Menos latencia para todos y 99,9 % menos tráfico internacional.` },
      vida: "Si un sitio grande muestra una página de error con el nombre de una CDN, la falla está en esa red de distribución, no en tu conexión ni en el sitio de origen.",
      err: ["Pensar que todo lo que ves en internet viene del servidor principal de la empresa.", "Creer que la CDN solo sirve para video: también entrega imágenes, programas, páginas y actualizaciones.", "Pensar que una CDN elimina por completo la dependencia del origen: el contenido nuevo o personalizado sigue viniendo del origen."],
      ejer: [["¿Qué es una CDN?", "Una red de servidores repartidos por el mundo que guardan copias del contenido para entregarlo desde el lugar más cercano al usuario."], ["Da dos beneficios de una CDN para el usuario.", "Menos latencia y mejor calidad de video (y mayor disponibilidad)."], ["¿Por qué un proveedor de internet acepta servidores de caché de una plataforma de video?", "Porque reduce su tráfico de tránsito internacional y mejora el servicio a sus clientes."]],
      quiz: [
        { t: "om", p: "¿Qué hace una CDN?", o: ["Guarda copias del contenido cerca de los usuarios", "Fabrica cables", "Da direcciones IP a las casas", "Envía correos"], c: 0, e: "Entrega desde el servidor más cercano." },
        { t: "om", p: "¿Qué técnica usa la misma IP en muchos lugares para llevarte al servidor más cercano?", o: ["Anycast", "NAT", "DHCP", "FTP"], c: 0, e: "Anycast, como en los servidores raíz." },
        { t: "vf", p: "Algunas plataformas de video instalan servidores de caché dentro de la red de los proveedores de internet.", c: true, e: "Así el contenido queda muy cerca de los usuarios." },
        { t: "om", p: "¿Qué riesgo tiene que muchos sitios dependan de la misma CDN?", o: ["Una falla de la CDN afecta a miles de sitios a la vez", "Los sitios se vuelven más lentos siempre", "Los sitios pierden su dominio", "Ninguno"], c: 0, e: "Como ocurrió en junio de 2021." },
        { t: "num", p: "Un video de 2 GB lo ven 500 personas de una ciudad con un servidor de CDN local. ¿Cuántos GB cruzan desde el origen (si solo se trae una vez)?", r: 2, tol: 0, e: "Solo la primera copia: 2 GB." }
      ],
      res: ["Una CDN guarda copias del contenido en servidores cercanos a los usuarios.", "Está en centros de datos, IXP y dentro de los proveedores.", "Te dirige al servidor cercano con DNS o anycast.", "Reduce latencia, costos y protege contra ataques.", "Su falla puede afectar a muchos sitios a la vez."]
    },
    {
      id: "7-9", t: "Cuando se corta un cable", d: "Redundancia, rutas alternativas y casos reales de cortes.", min: 30,
      preg: "Si mañana se cortara el cable que une tu país con el resto del mundo, ¿te quedarías sin internet?",
      obj: ["Explicar el concepto de redundancia en la infraestructura del internet.", "Analizar casos reales de cortes y sus efectos.", "Evaluar la vulnerabilidad de un país según sus rutas."],
      txt: `La infraestructura física del internet **falla todo el tiempo**: cables cortados por excavadoras, anclas, sismos, incendios en centros de datos o cortes de energía. Que casi nunca lo notes se debe a una idea central del diseño: la **redundancia**.

## Redundancia: más de un camino
- **Varios cables** en las rutas importantes (por ejemplo, decenas de cables cruzan el Atlántico).
- **Rutas distintas** (por el norte y por el sur, por mar y por tierra).
- **Varias estaciones de aterrizaje** en un mismo país.
- **Enlaces de respaldo** en las redes de los proveedores (anillos de fibra: si se corta un lado, el tráfico va por el otro).
- **Contenido local** (CDN e IXP) que no necesita salir del país.

Cuando un enlace falla, **BGP** y los protocolos internos recalculan rutas (lección 5.8) y el tráfico se desvía. El efecto suele ser **más latencia** o algo de lentitud, no un apagón.

## Casos reales
- **2006, Taiwán:** un sismo cortó varios cables; la conexión de partes de Asia se degradó durante semanas mientras se reparaban.
- **2008, Mediterráneo:** cortes de cables cerca de Egipto afectaron la conexión de Medio Oriente y la India.
- **2022, Tonga:** la erupción de un volcán cortó su **único** cable internacional; el país quedó casi incomunicado durante semanas y dependió de enlaces por satélite muy limitados.
- **2024, África occidental:** un deslizamiento submarino cortó varios cables a la vez y afectó la conexión de una decena de países.
- **2024, mar Rojo:** el daño a tres cables obligó a desviar tráfico entre Asia y Europa.

## ¿Quién es más vulnerable?
Los países o islas con **pocos cables**, con todos los cables llegando a **una sola playa**, o que dependen de un solo país vecino para salir al mundo. Por eso muchos gobiernos impulsan **nuevas rutas** y **IXP locales**.

## Más allá de los cables
También importan la **energía** (centros de datos con generadores, lección 11.3) y la **diversidad de proveedores**: si un país depende de una sola empresa o una sola ruta, una falla puede afectar a todos.

> El internet no es indestructible, pero su diseño con muchos caminos lo hace sorprendentemente resistente.`,
      ej: { tit: "Medir la vulnerabilidad", txt: `| País (ejemplo hipotético) | Cables internacionales | Playas de aterrizaje | IXP local | Riesgo |
|---|---|---|---|---|
| A | 1 | 1 | no | **muy alto** |
| B | 3 | 1 | sí | medio (todo llega al mismo punto) |
| C | 8 | 4 | sí | bajo |

Prueba en la simulación de abajo: corta las rutas de una región hasta dejarla aislada.` },
      sim: "S11",
      vida: "Si notas que ciertos sitios extranjeros van lentos durante días pero los locales funcionan bien, puede ser un cable internacional dañado mientras el tráfico se desvía.",
      err: ["Pensar que un solo corte deja sin internet a un continente.", "Creer que la redundancia es gratis: cada cable y ruta extra cuesta mucho dinero.", "Pensar que solo los cables submarinos son puntos débiles: también la energía y la falta de diversidad de proveedores."],
      ejer: [["¿Qué es la redundancia en redes?", "Tener más de un camino o equipo para que, si uno falla, otro tome su lugar."], ["¿Por qué Tonga quedó casi incomunicado en 2022?", "Porque dependía de un solo cable internacional y la erupción lo cortó."], ["Menciona dos medidas para que un país sea menos vulnerable.", "Más cables y rutas distintas, varias playas de aterrizaje, IXP locales y contenido en CDN locales."]],
      quiz: [
        { t: "om", p: "¿Qué permite que un corte de cable normalmente no deje a un país sin internet?", o: ["La redundancia: hay otros caminos", "Que los cables no se cortan", "El wifi", "Los antivirus"], c: 0, e: "El tráfico se desvía por otras rutas." },
        { t: "om", p: "¿Qué país quedó casi incomunicado en 2022 por la erupción de un volcán que cortó su único cable?", o: ["Tonga", "Chile", "España", "Japón"], c: 0, e: "Tonga dependía de un solo cable." },
        { t: "vf", p: "Cuando el tráfico se desvía por otra ruta tras un corte, puede aumentar la latencia.", c: true, e: "Las rutas alternativas suelen ser más largas o estar más cargadas." },
        { t: "om", p: "¿Qué protocolo recalcula las rutas entre redes cuando falla un enlace internacional?", o: ["BGP", "SMTP", "HTML", "DHCP"], c: 0, e: "BGP intercambia rutas entre sistemas autónomos." },
        { t: "om", p: "¿Cuál de estos países sería más vulnerable?", o: ["Uno con 8 cables y 4 playas de aterrizaje", "Uno con 1 cable y 1 playa de aterrizaje", "Uno con IXP y muchos cables", "Uno con varias rutas por mar y tierra"], c: 1, e: "Un solo cable es un punto único de falla." }
      ],
      res: ["La infraestructura falla seguido; la redundancia evita apagones.", "Hay varios cables, rutas, playas y anillos de fibra.", "Cuando algo falla, BGP desvía el tráfico (más latencia).", "Casos: Taiwán 2006, Tonga 2022, África occidental y mar Rojo 2024.", "Los países con un solo cable o una sola ruta son los más vulnerables."]
    }
  ]
});
