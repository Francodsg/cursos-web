// M8. Tu red en casa: módem, router y wifi
registrarModulo({
  id: "m8", n: 8, nivel: 3, titulo: "Tu red en casa: módem, router y wifi", quizMin: 30, quizN: 20,
  objetivo: "Distinguir módem, router y punto de acceso; explicar el wifi; mejorar la cobertura; calcular el ancho de banda necesario y proteger el router.",
  clave: "modem router punto de acceso wifi 2,4 5 6 ghz canales cobertura repetidor malla mesh ethernet wpa3 contraseña router",
  actividades: ["**Mapa de cobertura wifi de tu casa:** dibuja el plano, marca el router y haz una prueba de velocidad (o mira las barras de señal) en cada cuarto. Anota bajada y ping. ¿Dónde es peor y qué hay en medio (paredes, espejos, cocina)?", "**Lista de revisión del router** (solo mirar, sin cambiar nada sin permiso de quien lo administra): ¿la red usa WPA2 o WPA3? ¿Hay red de invitados? ¿La contraseña de administración sigue siendo la de fábrica? Usa la lección [8.9](#/leccion/8-9).", "Calcula con la herramienta [H6](#/herramienta/H6) cuántos Mbps necesita tu casa en el peor momento del día."],
  sims: ["S12", "S8"], herr: ["H6"], gen: ["mbpsMBs"],
  evaluacion: "Quiz de módulo de 20 preguntas (30 min). Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué banda de wifi llega más lejos y atraviesa mejor las paredes?", o: ["2,4 GHz", "5 GHz", "6 GHz", "Todas igual"], c: 0, e: "Las frecuencias más bajas se atenúan menos.", lec: "8-3" },
    { t: "om", p: "¿Cuál es el mejor lugar para el router?", o: ["Dentro de un mueble cerrado", "En un lugar central, alto y despejado", "Junto al microondas", "En el piso detrás de la tele"], c: 1, e: "Central, elevado y sin obstáculos metálicos.", lec: "8-5" },
    { t: "om", p: "¿Qué cifrado de wifi es el más seguro hoy?", o: ["WEP", "WPA", "WPA2", "WPA3"], c: 3, e: "WPA3 (2018); WPA2 sigue siendo aceptable con una buena contraseña; WEP está roto.", lec: "8-9" },
    { t: "vf", p: "Un repetidor wifi mal ubicado puede empeorar la velocidad.", c: true, e: "Si recibe poca señal, retransmite una señal pobre y además ocupa tiempo de aire.", lec: "8-6" },
    { t: "rel", p: "Relaciona cada generación de wifi con su estándar.", pares: [["Wifi 4", "802.11n"], ["Wifi 5", "802.11ac"], ["Wifi 6", "802.11ax"], ["Wifi 7", "802.11be"]], e: "La Wi-Fi Alliance les puso números para hacerlo más fácil.", lec: "8-4" }
  ],
  lecciones: [
    {
      id: "8-1", e: true, t: "Módem, router y punto de acceso", d: "Qué hace cada uno y el aparato «todo en uno» del proveedor.", min: 35,
      preg: "La «cajita» con lucecitas que instaló tu proveedor, ¿es un módem, un router o un wifi? ¿O todo a la vez?",
      obj: ["Distinguir módem, router, switch y punto de acceso.", "Identificar las funciones del aparato «todo en uno».", "Leer las luces y los puertos de un router doméstico."],
      txt: `En casa solemos llamar «el módem» o «el wifi» a una sola cajita, pero por dentro suele haber **cuatro aparatos en uno**:

!!dia casa

| Aparato | Qué hace | Analogía |
|---|---|---|
| **Módem** (u **ONT** en fibra) | Convierte la señal de la línea del proveedor (luz, cable coaxial, cobre) en datos digitales y viceversa | el traductor en la puerta |
| **Router** | Une tu red local con internet: da IP privadas (DHCP), hace NAT, tiene cortafuegos y decide a dónde va cada paquete | la recepción del edificio |
| **Switch** | Reparte la conexión por cable entre varios aparatos (los puertos LAN) | la regleta de enchufes |
| **Punto de acceso wifi** | Crea la red inalámbrica: convierte datos en ondas de radio | la antena de radio de la casa |

## Las luces
Aunque cambian según el modelo, casi todos muestran:
- **Encendido** (*power*).
- **Línea** (DSL, PON, *online* o *internet*): si está apagada o en rojo, no hay conexión con el proveedor.
- **Wifi** (2,4 GHz y 5 GHz).
- **LAN**: una por cada puerto con cable conectado.
- **LOS** (en fibra): si está en **rojo**, se perdió la señal óptica: la fibra está dañada o desconectada. Llama al proveedor.

## Los puertos
- **WAN** o **Internet**: hacia el proveedor (si el módem es aparte).
- **LAN** (normalmente amarillos): para conectar computadoras, consolas o televisores por cable.
- **Fibra**: un conector pequeño verde o azul donde entra la fibra (¡no lo desconectes ni mires dentro: hay láser!).

## Cuando están separados
En algunas instalaciones el proveedor deja solo el módem/ONT y tú pones **tu propio router**, o pone su aparato en «modo puente» para que tu router haga todo. Eso permite elegir un router mejor o un sistema en malla (lección 8.6).

## El primer remedio: reiniciar
Muchos problemas se arreglan **reiniciando** el aparato: desconéctalo, espera 30 segundos y vuelve a conectarlo. Tarda unos minutos en recuperar todas las luces. Si después de eso la luz de línea sigue apagada o en rojo, el problema está en la línea del proveedor.`,
      ej: { tit: "Diagnóstico por las luces", txt: `| Lo que ves | Lo que significa | Qué hacer |
|---|---|---|
| Luz de internet apagada, wifi encendido | Tu red local funciona, pero no hay conexión con el proveedor | Reiniciar; si sigue, llamar al proveedor |
| LOS en rojo (fibra) | No llega luz por la fibra | Revisar que la fibra no esté doblada o desconectada; llamar |
| Todo verde, pero un aparato no navega | El problema está en ese aparato o en su conexión wifi | Olvidar la red y volver a conectar |` },
      sim: "S8",
      vida: "Pega una etiqueta en el router con el nombre de la red y el teléfono del proveedor (no la contraseña de administración). Te ahorrará tiempo la próxima vez que falle.",
      err: ["Llamar «módem» a todo: el router y el wifi son funciones distintas.", "Mirar dentro del conector de fibra: el láser puede dañar la vista.", "Pensar que si el wifi aparece, hay internet: el wifi es tu red local; la salida a internet puede estar caída."],
      ejer: [["¿Qué hace el módem y qué hace el router?", "El módem convierte la señal de la línea en datos; el router une tu red con internet (DHCP, NAT, cortafuegos, enrutamiento)."], ["La luz de internet está apagada pero el wifi funciona. ¿Dónde está el problema?", "En la conexión con el proveedor (línea), no en tu red local."], ["¿Para qué sirven los puertos LAN?", "Para conectar aparatos por cable a la red local."]],
      quiz: [
        { t: "om", p: "¿Qué aparato convierte la señal de la fibra en datos para tu red?", o: ["La ONT (módem de fibra)", "El switch", "La impresora", "El DNS"], c: 0, e: "La ONT es el módem de la fibra." },
        { t: "om", p: "¿Qué función del router da IP privadas a los aparatos?", o: ["DHCP", "WAN", "LOS", "HTTP"], c: 0, e: "El servidor DHCP del router." },
        { t: "vf", p: "Si tu celular está conectado al wifi, seguro tienes internet.", c: false, e: "Puedes estar conectado a tu red local aunque la salida a internet esté caída." },
        { t: "om", p: "En un router de fibra, la luz LOS en rojo indica que…", o: ["no llega señal óptica por la fibra", "el wifi es muy rápido", "hay muchos aparatos", "se actualizó el sistema"], c: 0, e: "Pérdida de señal (Loss of Signal)." },
        { t: "om", p: "¿Qué hacen los puertos LAN?", o: ["Conectar aparatos de la casa por cable", "Conectar con el proveedor", "Cargar celulares", "Encender el wifi"], c: 0, e: "El switch interno reparte la red por cable." }
      ],
      res: ["La cajita de casa suele ser módem/ONT + router + switch + punto de acceso.", "El módem traduce la señal; el router une tu red con internet.", "Las luces indican línea, wifi, LAN y pérdida de señal.", "Nunca mires dentro del conector de fibra.", "Reiniciar resuelve muchos problemas; si no, revisa la línea."]
    },
    {
      id: "8-2", e: true, t: "Qué es el wifi", d: "Ondas de radio, nombre de la red, canales; Hedy Lamarr y el espectro ensanchado.", min: 35,
      preg: "El wifi atraviesa paredes y llega a tu celular sin cables. ¿Qué es exactamente lo que viaja por el aire?",
      obj: ["Explicar el wifi como una red de radio local.", "Definir SSID, canal y tiempo de aire.", "Reconocer el origen histórico de las técnicas de espectro ensanchado."],
      txt: `El **wifi** es una tecnología de **red local inalámbrica** que usa **ondas de radio** para conectar aparatos con un **punto de acceso** (normalmente dentro del router). Sigue los estándares **IEEE 802.11** (lección 5.9); el nombre «Wi-Fi» es una marca creada en 1999 por la Wi-Fi Alliance, que certifica que los aparatos sean compatibles.

## Ondas de radio
Las ondas de radio son **ondas electromagnéticas**, como la luz, pero con mucha menor frecuencia: invisibles y capaces de atravesar materiales como madera, tablaroca o vidrio (aunque se debilitan). El wifi usa las bandas de **2,4 GHz**, **5 GHz** y **6 GHz**: es decir, ondas que oscilan miles de millones de veces por segundo. Los bits se codifican cambiando la forma de la onda (lección 3.7).

Son **no ionizantes** y de muy baja potencia (menos de 1 watt en un router doméstico): no tienen energía para dañar células como los rayos X (lección 9.7).

## Conceptos básicos
- **SSID:** el **nombre de la red** que ves en tu celular («Casa_Lopez», «INFINITUM1234»).
- **Canal:** una «franja» de frecuencias dentro de la banda. Si tu red y la del vecino usan el mismo canal, compiten.
- **Tiempo de aire:** el wifi es un medio **compartido**: en un mismo canal, solo un aparato puede transmitir a la vez. Los aparatos se turnan muy rápido. Por eso un aparato lento o lejano puede frenar a todos.
- **Intensidad de señal** (RSSI): se mide en dBm; −40 es excelente, −67 es buena para video, −80 es muy débil.

## Un invento de una actriz
En 1942, la actriz **Hedy Lamarr** y el compositor **George Antheil** patentaron un sistema de **salto de frecuencia** para que los torpedos guiados por radio no pudieran ser interferidos: emisor y receptor cambiaban de frecuencia al mismo tiempo siguiendo una secuencia secreta. La idea —repartir la señal por un **espectro ensanchado**— inspiró técnicas usadas después en Bluetooth, GPS y las primeras versiones del wifi. Lamarr fue reconocida por ello décadas más tarde.

## El wifi no es internet
El wifi solo conecta tus aparatos **con el router**. Que tengas «cinco rayitas» de wifi no garantiza que haya internet: eso depende de la conexión del router con el proveedor (lección 8.1).`,
      ej: { tit: "Por qué un aparato viejo frena a todos", txt: `En un mismo canal hay un celular moderno cerca del router (que transmite a 600 Mbps) y una tableta vieja en el cuarto del fondo (a 20 Mbps). Para enviar 1 MB:
- El celular ocupa el aire ≈ 13 ms.
- La tableta ocupa el aire ≈ 400 ms.

Mientras la tableta transmite, **nadie más** puede hacerlo en ese canal. Las versiones modernas de wifi (wifi 6 y 7) reducen este problema repartiendo el canal entre varios aparatos a la vez.` },
      vida: "En los ajustes de wifi de tu celular, mantén presionada tu red para ver detalles: frecuencia (2,4 o 5 GHz), velocidad de enlace e intensidad de señal.",
      err: ["Confundir «tener wifi» con «tener internet».", "Pensar que el wifi es dañino por ser «radiación»: es radiación no ionizante de muy baja potencia.", "Creer que el wifi es más rápido que el cable: en general el cable es más estable y rápido."],
      ejer: [["¿Qué es el SSID?", "El nombre de la red wifi."], ["¿Por qué el wifi es un medio compartido?", "Porque en un mismo canal solo un aparato transmite a la vez y todos se turnan el tiempo de aire."], ["¿Qué patentaron Hedy Lamarr y George Antheil?", "Un sistema de salto de frecuencia (espectro ensanchado) para evitar interferencias en torpedos guiados por radio."]],
      quiz: [
        { t: "om", p: "¿Qué usa el wifi para transmitir datos?", o: ["Ondas de radio", "Ondas de sonido", "Luz visible", "Electricidad por el aire"], c: 0, e: "Ondas electromagnéticas en 2,4, 5 y 6 GHz." },
        { t: "om", p: "¿Qué es el SSID?", o: ["La contraseña", "El nombre de la red", "La velocidad", "El canal"], c: 1, e: "Es el nombre que ves en la lista de redes." },
        { t: "vf", p: "En un mismo canal de wifi, varios aparatos pueden transmitir exactamente al mismo tiempo sin coordinarse.", c: false, e: "Se turnan el tiempo de aire (las versiones nuevas reparten mejor el canal, pero coordinadamente)." },
        { t: "om", p: "¿Quién co-inventó el salto de frecuencia en 1942?", o: ["Hedy Lamarr", "Ada Lovelace", "Marie Curie", "Grace Hopper"], c: 0, e: "Junto con el compositor George Antheil." },
        { t: "om", p: "¿Qué intensidad de señal wifi es mejor?", o: ["−40 dBm", "−67 dBm", "−80 dBm", "−95 dBm"], c: 0, e: "Cuanto más cerca de cero, más fuerte." }
      ],
      res: ["El wifi es una red local inalámbrica por ondas de radio (IEEE 802.11).", "Usa las bandas de 2,4, 5 y 6 GHz, con canales.", "Es un medio compartido: los aparatos se turnan el tiempo de aire.", "Hedy Lamarr co-inventó el salto de frecuencia.", "Tener wifi no garantiza tener internet."]
    },
    {
      id: "8-3", t: "Bandas de 2,4, 5 y 6 GHz", d: "Alcance contra velocidad; cuál elegir.", min: 35,
      preg: "Tu router muestra dos redes: «Casa» y «Casa_5G». ¿Cuál deberías usar en la sala y cuál en el patio?",
      obj: ["Comparar las bandas de 2,4, 5 y 6 GHz.", "Explicar la relación entre frecuencia, alcance y velocidad.", "Elegir la banda adecuada según la situación."],
      txt: `El wifi puede usar tres bandas de frecuencia. Una regla física guía todo: **a mayor frecuencia, más velocidad posible pero menos alcance**, porque las ondas de alta frecuencia se debilitan más con la distancia y al atravesar paredes.

## 2,4 GHz
- ✓ **Mayor alcance**, atraviesa mejor paredes y pisos.
- ✗ **Más lenta** y **más congestionada**: solo tiene **3 canales que no se estorban** (1, 6 y 11), y la comparten el Bluetooth, los microondas, los teléfonos inalámbricos y todas las redes de los vecinos.
- Ideal para: aparatos lejos del router, aparatos de la casa inteligente (focos, enchufes), que no necesitan mucha velocidad.

## 5 GHz
- ✓ **Mucho más rápida** y con **muchos más canales** (menos interferencia).
- ✗ **Menos alcance**: le cuesta atravesar varias paredes.
- Ideal para: video, videollamadas y juegos en el mismo cuarto o en cuartos cercanos.

## 6 GHz (wifi 6E y wifi 7)
- ✓ Muchísimos canales limpios, velocidades muy altas y poca interferencia (solo la usan aparatos nuevos).
- ✗ Todavía **menos alcance** y requiere router y aparatos compatibles. Su uso depende de que el regulador de cada país la haya autorizado para wifi.

| | 2,4 GHz | 5 GHz | 6 GHz |
|---|---|---|---|
| Alcance | ★★★ | ★★ | ★ |
| Velocidad | ★ | ★★ | ★★★ |
| Interferencias | muchas | pocas | muy pocas |
| Compatibilidad | todos | casi todos | solo nuevos |

## «5G» en el nombre de la red ≠ 5G celular
Si tu red se llama «Casa_5G», el «5G» significa **5 GHz**, no la quinta generación de telefonía móvil (M9). Es una confusión muy común.

## Una sola red con «banda dirigida»
Muchos routers permiten usar **un solo nombre** para todas las bandas y deciden solos cuál conviene a cada aparato (*band steering*). Funciona bien en la mayoría de los casos; si un aparato da problemas, puedes separar las redes.`,
      ej: { tit: "¿Qué banda en cada lugar?", txt: `| Lugar y uso | Banda recomendada |
|---|---|
| Tele en la sala, a 4 m del router, viendo series en 4K | 5 GHz |
| Laptop en el cuarto del fondo, tras 3 paredes | 2,4 GHz (o mejorar la cobertura, lección 8.6) |
| Foco inteligente en el patio | 2,4 GHz |
| Consola nueva en el mismo cuarto que un router wifi 6E | 6 GHz o cable |` },
      sim: "S12",
      vida: "Si tu celular se desconecta al ir a la cocina o al patio, prueba conectarlo a la red de 2,4 GHz. Si en la sala va lento, cámbialo a 5 GHz.",
      err: ["Creer que «5G» en el nombre del wifi es la red celular 5G.", "Pensar que 5 GHz siempre es mejor: lejos del router, 2,4 GHz puede dar mejor resultado.", "Poner los aparatos inteligentes en 5 GHz: muchos solo funcionan en 2,4 GHz."],
      ejer: [["¿Qué banda tiene más alcance y cuál más velocidad?", "Más alcance: 2,4 GHz. Más velocidad: 6 GHz (y 5 GHz)."], ["¿Cuántos canales sin superposición tiene la banda de 2,4 GHz?", "Tres: 1, 6 y 11."], ["¿Qué significa «Casa_5G» en el nombre de una red wifi?", "Que es la red de la banda de 5 GHz del router, no la red celular 5G."]],
      quiz: [
        { t: "om", p: "¿Qué banda de wifi atraviesa mejor las paredes?", o: ["2,4 GHz", "5 GHz", "6 GHz", "Todas igual"], c: 0, e: "A menor frecuencia, mejor penetración." },
        { t: "om", p: "¿Qué banda está más congestionada?", o: ["2,4 GHz", "5 GHz", "6 GHz", "Ninguna"], c: 0, e: "Pocos canales y muchos aparatos (Bluetooth, microondas, vecinos)." },
        { t: "vf", p: "La red wifi llamada «Casa_5G» usa la tecnología celular 5G.", c: false, e: "5G en ese nombre significa 5 GHz." },
        { t: "om", p: "Para ver video 4K en la misma habitación del router, ¿qué banda conviene?", o: ["2,4 GHz", "5 GHz (o 6 GHz)", "Ninguna", "Bluetooth"], c: 1, e: "Más velocidad a corta distancia." },
        { t: "om", p: "¿Qué banda suelen necesitar los focos y enchufes inteligentes?", o: ["2,4 GHz", "6 GHz", "60 GHz", "5 GHz solamente"], c: 0, e: "Por alcance y compatibilidad." }
      ],
      res: ["A mayor frecuencia: más velocidad y menos alcance.", "2,4 GHz: llega lejos pero está congestionada (3 canales).", "5 GHz: rápida, con más canales y menos alcance.", "6 GHz: muy rápida y limpia, solo aparatos nuevos.", "«5G» en el nombre del wifi significa 5 GHz."]
    },
    {
      id: "8-4", t: "Generaciones de wifi", d: "Wifi 4, 5, 6, 6E y 7: qué cambia en la práctica.", min: 30,
      preg: "Compraste un celular con «wifi 6», pero tu router es de hace diez años. ¿Notarás la diferencia?",
      obj: ["Identificar las generaciones de wifi y sus estándares.", "Explicar las mejoras principales de cada una.", "Entender que la velocidad real depende del aparato más antiguo del enlace."],
      txt: `Desde 1997 ha habido varias versiones del estándar IEEE 802.11. En 2018 la Wi-Fi Alliance empezó a ponerles **números** para que fuera más fácil reconocerlas:

| Nombre | Estándar | Año aprox. | Bandas | Novedad principal |
|---|---|---|---|---|
| (antiguos) | 802.11b / g | 1999–2003 | 2,4 GHz | el wifi se populariza |
| **Wifi 4** | 802.11n | 2009 | 2,4 y 5 | varias antenas (MIMO) |
| **Wifi 5** | 802.11ac | 2013 | 5 | canales más anchos, mucho más rápido |
| **Wifi 6** | 802.11ax | 2019 | 2,4 y 5 | eficiente con **muchos aparatos** a la vez |
| **Wifi 6E** | 802.11ax | 2020–2021 | + 6 GHz | canales limpios en 6 GHz |
| **Wifi 7** | 802.11be | 2024 | 2,4, 5 y 6 | usa varias bandas a la vez, canales enormes |

## Las ideas clave
- **MIMO** (múltiples antenas): el router envía varias «corrientes» de datos a la vez por distintas antenas.
- **Canales más anchos:** como una carretera con más carriles (20, 40, 80, 160 y hasta 320 MHz en wifi 7).
- **OFDMA** (wifi 6): divide un canal en pedacitos para atender a **varios aparatos al mismo tiempo**, en lugar de uno por uno. Es la gran mejora para casas con muchos aparatos.
- **Varias bandas a la vez** (wifi 7): un aparato puede usar 5 y 6 GHz simultáneamente.

## Velocidad teórica contra real
Las cajas presumen cifras enormes («hasta 5 400 Mbps»), pero son la **suma** de todas las bandas en condiciones ideales. Un celular real cerca de un router wifi 6 puede lograr unos cientos de Mbps; a varias paredes, mucho menos.

## Todos deben hablar la misma versión
Las versiones son **compatibles hacia atrás**: un celular wifi 6 se conecta a un router wifi 4, pero lo hará **con las capacidades del wifi 4**. Para aprovechar una generación, **router y aparato** deben soportarla.

## ¿Necesito cambiar de router?
- Si tu router es wifi 4 o anterior y tienes muchos aparatos o un plan de más de 100 Mbps, probablemente sí ganarás mucho.
- Si tienes wifi 5 y pocos aparatos, quizá ganes más **moviendo** el router o agregando un punto de acceso que cambiándolo.
- Además, los routers viejos dejan de recibir **actualizaciones de seguridad** (lección 8.9).`,
      ej: { tit: "Un cuello de botella", txt: `Contrataste 500 Mbps. Tu router es wifi 4 (802.11n en 2,4 GHz), y en la práctica entrega unos **70 Mbps** a tu laptop. Tu plan da para mucho más, pero el wifi viejo es el **cuello de botella**. Por cable, la misma laptop recibe 470 Mbps. Cambiar a un router wifi 6 en 5 GHz te daría unos 300–400 Mbps en el mismo cuarto.` },
      vida: "Busca en la etiqueta o en el manual de tu router el estándar (802.11n, ac, ax o be). Así sabrás qué generación es y si es momento de pedir a tu proveedor uno nuevo.",
      err: ["Creer la cifra máxima de la caja como si fuera la velocidad real.", "Pensar que un celular nuevo hará más rápido un router viejo.", "Cambiar de router sin revisar primero su ubicación y la cobertura."],
      ejer: [["¿Qué estándar es el wifi 6?", "IEEE 802.11ax."], ["¿Qué mejora trajo OFDMA en wifi 6?", "Atender a varios aparatos al mismo tiempo dividiendo el canal, en lugar de uno por uno."], ["Tienes un router wifi 5 y un celular wifi 7. ¿Con qué capacidades se conectarán?", "Con las del wifi 5: la versión más antigua del enlace manda."]],
      quiz: [
        { t: "om", p: "¿Qué número tiene el estándar 802.11ac?", o: ["Wifi 4", "Wifi 5", "Wifi 6", "Wifi 7"], c: 1, e: "802.11ac es wifi 5." },
        { t: "om", p: "¿Qué generación agregó la banda de 6 GHz?", o: ["Wifi 4", "Wifi 5", "Wifi 6E", "Wifi 3"], c: 2, e: "Wifi 6E (y luego wifi 7)." },
        { t: "vf", p: "Un celular wifi 6 conectado a un router wifi 4 funciona con las capacidades del wifi 4.", c: true, e: "El enlace usa lo que ambos soportan." },
        { t: "om", p: "¿Para qué sirve sobre todo el wifi 6?", o: ["Para casas con muchos aparatos conectados a la vez", "Para usar menos electricidad en la tele", "Para tener más canales de TV", "Para reemplazar la fibra"], c: 0, e: "OFDMA y otras mejoras de eficiencia." },
        { t: "om", p: "La caja de un router dice «hasta 5 400 Mbps». ¿Qué significa?", o: ["La velocidad que tendrás siempre", "La suma teórica de todas las bandas en condiciones ideales", "La velocidad del proveedor", "El número de aparatos"], c: 1, e: "En la práctica cada aparato recibe bastante menos." }
      ],
      res: ["Wifi 4 = 802.11n, wifi 5 = ac, wifi 6/6E = ax, wifi 7 = be.", "Mejoras: varias antenas, canales anchos, OFDMA, varias bandas.", "Las cifras de la caja son teóricas y sumadas.", "El enlace usa la versión más antigua de los dos extremos.", "Un router viejo puede ser el cuello de botella."]
    },
    {
      id: "8-5", e: true, t: "Cobertura e interferencias", d: "Paredes, espejos, microondas; dónde poner el router.", min: 35,
      preg: "El router está junto a la ventana del frente, dentro de un mueble, detrás de la tele. ¿Qué tan buena idea es?",
      obj: ["Identificar los materiales y aparatos que debilitan el wifi.", "Elegir una buena ubicación para el router.", "Diagnosticar zonas muertas de cobertura."],
      txt: `La mayoría de las quejas de «internet lento» en casa no son culpa del proveedor, sino de la **cobertura del wifi**. Las ondas se debilitan con la **distancia** y con cada **obstáculo**.

## Qué tanto estorba cada cosa
| Obstáculo | Efecto en la señal |
|---|---|
| Aire, puertas de madera, tablaroca | poco |
| Vidrio normal | poco a medio |
| Ladrillo y bloque | medio a alto |
| **Concreto armado**, losas | alto (sobre todo entre pisos) |
| **Metal**: refrigeradores, muebles metálicos, espejos con respaldo metálico | muy alto: refleja las ondas |
| **Agua**: peceras, tinacos, ¡personas! | alto (el agua absorbe 2,4 y 5 GHz) |

## Interferencias
- **Microondas:** funcionan a unos 2,45 GHz; mientras calientan, pueden afectar el wifi de 2,4 GHz cercano.
- **Redes de los vecinos** en el mismo canal (sobre todo en edificios).
- Teléfonos inalámbricos antiguos, monitores de bebé, algunas cámaras.

## Dónde poner el router
1. **En el centro** de la casa, no en una esquina ni junto a la ventana del frente (ahí le das wifi a la calle).
2. **En alto** (un librero, una repisa): las antenas irradian hacia los lados y un poco hacia abajo.
3. **Despejado:** fuera de muebles cerrados, lejos del refrigerador, del microondas y de espejos grandes.
4. Si tiene **antenas externas**, ponlas en distintos ángulos (una vertical y otra inclinada).

## Diagnosticar
- Recorre la casa con el celular mirando la intensidad de señal o haciendo pruebas de velocidad (actividad del módulo).
- Las **zonas muertas** suelen estar detrás de varias paredes, en otro piso o al otro lado de la cocina o el baño.
- Algunas apps de análisis de wifi muestran los canales ocupados por los vecinos; el router suele elegir canal solo, pero a veces conviene fijar uno menos ocupado.

?> Antes de pagar más megas o comprar aparatos, prueba mover el router: a menudo es la mejora gratuita más grande.`,
      ej: { tit: "Mover el router un metro y medio", txt: `Una familia tenía el router en el piso, detrás del refrigerador (allí llegaba el cable del proveedor). En la recámara medían 8 Mbps. Con un cable Ethernet de 10 m más largo, subieron el router a un librero en el pasillo central: en la recámara ahora miden **85 Mbps**. Costo: un cable.` },
      sim: "S12",
      vida: "Haz el mapa de cobertura de tu casa (actividad del módulo) y, con permiso de quien administra el router, prueba una ubicación más central y alta.",
      err: ["Esconder el router en un mueble o detrás de la tele.", "Ponerlo junto a la ventana del frente o en una esquina.", "Culpar al proveedor sin revisar la cobertura del wifi."],
      ejer: [["Nombra tres obstáculos que debilitan mucho el wifi.", "Concreto armado, metal (refrigerador, muebles metálicos, espejos) y agua (peceras, tinacos)."], ["¿Por qué el microondas puede afectar el wifi?", "Porque funciona en una frecuencia muy cercana a 2,4 GHz."], ["Da tres reglas para ubicar el router.", "En el centro de la casa, en alto y despejado (lejos de metal, agua y microondas)."]],
      quiz: [
        { t: "om", p: "¿Cuál es el mejor lugar para el router?", o: ["En el piso, en una esquina", "Dentro de un mueble cerrado", "En el centro de la casa, alto y despejado", "Junto al refrigerador"], c: 2, e: "Así reparte la señal por igual." },
        { t: "om", p: "¿Qué material debilita más el wifi?", o: ["Madera", "Tablaroca", "Metal", "Cortinas"], c: 2, e: "El metal refleja las ondas." },
        { t: "vf", p: "El agua (incluido el cuerpo humano) absorbe parte de la señal wifi.", c: true, e: "Por eso una pecera o mucha gente reunida afectan la señal." },
        { t: "om", p: "¿Qué aparato de cocina puede interferir con el wifi de 2,4 GHz?", o: ["El microondas", "La licuadora", "El refrigerador apagado", "La estufa de gas"], c: 0, e: "Funciona cerca de 2,45 GHz." },
        { t: "om", p: "En la recámara del fondo el internet va lento, pero junto al router va bien. ¿Qué haces primero?", o: ["Contratar más megas", "Revisar la ubicación del router y la cobertura", "Cambiar de proveedor", "Comprar otro celular"], c: 1, e: "El problema es la cobertura, no el plan." }
      ],
      res: ["La distancia y los obstáculos debilitan el wifi.", "Metal, concreto y agua son los peores obstáculos.", "Microondas y redes vecinas causan interferencia.", "Router: centro, alto, despejado.", "Mover el router suele ser la mejora gratis más grande."]
    },
    {
      id: "8-6", t: "Repetidores y redes malla", d: "Cuándo sirven y cuándo empeoran las cosas.", min: 30,
      preg: "Compraste un repetidor, lo pusiste en el cuarto sin señal… y sigue sin funcionar. ¿Qué pasó?",
      obj: ["Explicar cómo funciona un repetidor wifi y sus límites.", "Comparar repetidores, sistemas en malla y puntos de acceso cableados.", "Elegir la solución adecuada para ampliar la cobertura."],
      txt: `Cuando una casa es grande o tiene muros gruesos, un solo router no basta. Hay tres soluciones principales:

## 1. Repetidor (extensor de rango)
Un aparato que **recibe** la señal del router y la **vuelve a emitir** más lejos.
- ✓ Barato y fácil de instalar.
- ✗ Si se pone donde la señal **ya es mala**, retransmite una señal mala.
- ✗ Muchos repetidores sencillos usan la **misma radio** para recibir y para retransmitir: cada dato viaja **dos veces** por el aire, y la velocidad puede caer **a la mitad**.
- ✗ A veces crean una red con **otro nombre** y hay que cambiar de red a mano.

**Regla de oro:** colócalo **a medio camino**, donde todavía haya **buena señal** del router (al menos la mitad de las barras), no en la zona muerta.

## 2. Sistema en malla (mesh)
Varios **nodos** del mismo fabricante que se reparten por la casa y forman **una sola red** con un solo nombre.
- ✓ Los aparatos pasan de un nodo a otro sin cortarse mientras caminas.
- ✓ Muchos tienen una **radio dedicada** para comunicarse entre nodos (*backhaul*), así no pierden tanta velocidad.
- ✓ Se administran fácil desde una app.
- ✗ Más caros.

## 3. Puntos de acceso con cable
Un **cable Ethernet** lleva la conexión desde el router a otro punto de la casa, donde un **punto de acceso** (o un nodo de malla) crea wifi.
- ✓ **La mejor opción:** sin pérdida de velocidad ni latencia extra.
- ✗ Requiere pasar un cable (por tubería, por el techo o pegado al zócalo).
- Alternativa cuando no se puede cablear: adaptadores **por la red eléctrica** (PLC), que usan los cables de la luz de la casa para transmitir datos. Funcionan bien en algunas casas y mal en otras.

| | Costo | Velocidad | Facilidad |
|---|---|---|---|
| Repetidor | $ | se puede reducir a la mitad | fácil, pero ubicarlo bien es clave |
| Malla | $$$ | buena | muy fácil |
| Punto de acceso con cable | $$ | excelente | hay que pasar un cable |

## Antes de comprar
Primero mueve el router (lección 8.5). Muchas casas no necesitan nada más.`,
      ej: { tit: "Una casa de dos pisos", txt: `Router en la planta baja; en el piso de arriba la señal es muy débil por la losa de concreto.
- **Repetidor en la recámara de arriba:** recibe poca señal → 10 Mbps. ✗
- **Repetidor en la escalera,** donde aún llega buena señal → 60 Mbps arriba. ✓
- **Nodo de malla en el pasillo de arriba** con radio dedicada → 120 Mbps. ✓
- **Cable por el ducto hasta un punto de acceso arriba** → 300 Mbps. ✓✓` },
      sim: "S12",
      vida: "Si ya tienes un repetidor, revisa dónde está: si lo pusiste en la zona sin señal, muévelo hacia el router hasta un lugar con buena señal.",
      err: ["Poner el repetidor donde no hay señal.", "Encadenar varios repetidores: cada salto reduce más la velocidad.", "Comprar un sistema en malla sin antes intentar reubicar el router."],
      ejer: [["¿Dónde debe ir un repetidor?", "A medio camino, en un lugar donde todavía llegue buena señal del router."], ["¿Por qué un repetidor sencillo puede reducir la velocidad a la mitad?", "Porque usa la misma radio para recibir y retransmitir, y cada dato viaja dos veces por el aire."], ["¿Cuál es la forma más eficaz de llevar wifi a otro piso?", "Un cable Ethernet hasta un punto de acceso o nodo de malla en ese piso."]],
      quiz: [
        { t: "om", p: "¿Dónde conviene colocar un repetidor wifi?", o: ["En la zona sin señal", "A medio camino, donde aún hay buena señal del router", "Pegado al router", "Afuera de la casa"], c: 1, e: "Si recibe mala señal, retransmite mala señal." },
        { t: "om", p: "¿Qué ventaja tiene un sistema en malla?", o: ["Forma una sola red y tus aparatos pasan de un nodo a otro sin cortarse", "Es gratis", "No necesita electricidad", "Duplica tus megas contratados"], c: 0, e: "Además suele tener radio dedicada entre nodos." },
        { t: "vf", p: "Llevar un cable Ethernet hasta un punto de acceso es la forma de ampliar cobertura con menos pérdida de velocidad.", c: true, e: "El cable no comparte el aire." },
        { t: "om", p: "¿Qué usan los adaptadores PLC para transmitir datos?", o: ["Los cables eléctricos de la casa", "Las tuberías de agua", "El aire", "La fibra del proveedor"], c: 0, e: "Su resultado depende de la instalación eléctrica." },
        { t: "om", p: "¿Qué deberías intentar antes de comprar repetidores?", o: ["Reubicar el router", "Cambiar de celular", "Apagar el wifi", "Llamar a un vecino"], c: 0, e: "Es gratis y muchas veces suficiente." }
      ],
      res: ["Repetidor: barato, pero debe ir donde aún hay buena señal.", "Los repetidores sencillos pueden reducir la velocidad a la mitad.", "Malla: una sola red, cambio de nodo automático, más cara.", "Cable + punto de acceso: la mejor opción.", "Primero intenta reubicar el router."]
    },
    {
      id: "8-7", t: "Cable Ethernet o wifi", d: "Estabilidad, latencia y categorías de cable.", min: 30,
      preg: "Tu consola y tu tele están a dos metros del router. ¿Vale la pena conectarlas con cable si «el wifi funciona»?",
      obj: ["Comparar el cable Ethernet con el wifi.", "Reconocer las categorías de cable y sus velocidades.", "Decidir qué aparatos conviene conectar por cable."],
      txt: `El **cable Ethernet** (el que termina en un conector **RJ45**, parecido al del teléfono pero más ancho) sigue siendo la forma más confiable de conectar un aparato a la red.

## Ventajas del cable
1. **Velocidad completa:** recibe toda la velocidad del puerto (1 Gbps o más), sin pérdidas por distancia o paredes.
2. **Latencia baja y estable:** sin el retraso ni el jitter del aire (ideal para juegos y videollamadas, lección 3.6).
3. **No comparte el aire:** cada aparato que pasas a cable **libera tiempo de aire** para los que siguen en wifi.
4. **Más difícil de interceptar** que una señal de radio.

## Ventajas del wifi
1. **Movilidad:** celulares, tabletas y laptops se mueven.
2. **Sin instalación:** no hay que pasar cables.
3. Muchos aparatos **no tienen puerto** Ethernet.

## Categorías de cable
| Categoría | Velocidad máxima | Comentario |
|---|---|---|
| Cat 5 | 100 Mbps | antiguo; evítalo |
| **Cat 5e** | 1 Gbps | suficiente para la mayoría de las casas |
| **Cat 6** | 1 Gbps (10 Gbps en tramos cortos) | buena opción |
| Cat 6A | 10 Gbps hasta 100 m | para redes rápidas |
| Cat 7 / 8 | más, para centros de datos | rara vez necesarios en casa |

La categoría suele venir impresa a lo largo del cable. Un cable Ethernet funciona bien hasta **100 metros**.

## ¿Qué conectar por cable?
- ✓ Televisor que ve series en 4K, consola de videojuegos, computadora de escritorio, computadora de trabajo para videollamadas, NAS o servidor casero, puntos de acceso adicionales.
- ✗ Celulares, tabletas, relojes: wifi.

## Revisar la velocidad del puerto
En la configuración de red de tu computadora, el puerto debe decir **1 Gbps** (o «1000 Mbps»). Si dice **100 Mbps**, el cable está dañado, es muy viejo o un conector está mal: con un plan de más de 100 Mbps, estarías limitado sin saberlo.`,
      ej: { tit: "Liberar el aire", txt: `En una casa, la tele (series en 4K), la consola y la computadora de escritorio estaban por wifi junto con 8 celulares. En la noche, las videollamadas se cortaban. Al pasar **esos tres aparatos a cable** (los tres estaban cerca del router), el wifi quedó solo para los celulares y las videollamadas se estabilizaron. Costo: tres cables Cat 6 de 2 m.` },
      vida: "Si tienes un aparato fijo cerca del router (tele, consola, computadora), conéctalo por cable: mejorarás ese aparato y también el wifi de todos los demás.",
      err: ["Pensar que el wifi moderno siempre iguala al cable.", "Usar un cable viejo Cat 5 con un plan de más de 100 Mbps.", "Creer que conectar por cable un aparato no ayuda a los demás: libera tiempo de aire."],
      ejer: [["Da tres ventajas del cable Ethernet.", "Velocidad completa, latencia baja y estable, y libera tiempo de aire del wifi (además es más difícil de interceptar)."], ["¿Qué categoría mínima recomendarías para 1 Gbps?", "Cat 5e (mejor Cat 6)."], ["La tarjeta de red dice «100 Mbps» con un plan de 500 Mbps. ¿Qué revisas?", "El cable (categoría, daños) y sus conectores; debería mostrar 1 Gbps."]],
      quiz: [
        { t: "om", p: "¿Qué ventaja tiene el cable sobre el wifi en los juegos en línea?", o: ["Latencia baja y estable", "Más colores", "Menos consumo de datos", "Más canales"], c: 0, e: "Sin el retraso ni las variaciones del aire." },
        { t: "om", p: "¿Qué categoría de cable alcanza 1 Gbps y es suficiente para la mayoría de las casas?", o: ["Cat 3", "Cat 5", "Cat 5e", "Cat 1"], c: 2, e: "Cat 5e o Cat 6." },
        { t: "vf", p: "Conectar la tele por cable puede mejorar el wifi de los demás aparatos.", c: true, e: "Libera tiempo de aire." },
        { t: "om", p: "¿Hasta qué distancia funciona bien un cable Ethernet?", o: ["5 m", "100 m", "10 km", "1 000 km"], c: 1, e: "Unos 100 metros." },
        { t: "om", p: "¿Qué conector usa el cable Ethernet?", o: ["USB", "RJ45", "HDMI", "Coaxial"], c: 1, e: "RJ45." }
      ],
      res: ["El cable da velocidad completa y latencia estable.", "El wifi da movilidad sin instalación.", "Cat 5e o Cat 6 bastan para 1 Gbps; hasta 100 m.", "Conecta por cable los aparatos fijos cercanos: ayuda a todos.", "Si el puerto marca 100 Mbps, revisa el cable."]
    },
    {
      id: "8-8", e: true, t: "Ancho de banda en casa: cuánto necesitas", d: "Personas por usos simultáneos; compartir la conexión.", min: 35,
      preg: "¿Para qué contratar 500 megas si en tu casa viven dos personas? ¿O 20 megas alcanzan?",
      obj: ["Estimar el ancho de banda que requiere cada actividad.", "Calcular la necesidad de una casa sumando usos simultáneos.", "Elegir un plan considerando bajada, subida y crecimiento."],
      txt: `El plan correcto no depende de cuántas personas viven en la casa, sino de **qué hacen al mismo tiempo** en el momento de más uso del día (normalmente en la noche).

## Cuánto usa cada actividad (aproximado)
| Actividad | Bajada | Subida |
|---|---|---|
| Navegar, correo, redes sociales | 1–3 Mbps | baja |
| Música en streaming | 0,3–0,5 Mbps | — |
| Video en HD (1080p) | 5 Mbps | — |
| Video en 4K | 15–25 Mbps | — |
| Videollamada en HD | 2–4 Mbps | **2–4 Mbps** |
| Juego en línea | 1–3 Mbps (importa la latencia) | 1 Mbps |
| Transmitir en vivo (en HD) | — | **5–8 Mbps** |
| Respaldo a la nube | lo que haya | **lo que haya** |

Los juegos son una excepción: no necesitan mucho ancho de banda pero sí **poca latencia** (lección 3.6). Lo que sí ocupa mucho son sus **descargas y actualizaciones** (decenas de GB).

## El método
1. Piensa en el **peor momento** del día.
2. Lista qué ocurre **a la vez**: por ejemplo, dos series en HD, una videollamada y tres celulares navegando.
3. **Suma:** 2 × 5 + 4 + 3 × 2 = **20 Mbps** de bajada.
4. Agrega un **margen del 25 %** o más para descargas inesperadas, actualizaciones y crecimiento: **25 Mbps**.
5. Revisa la **subida**: la videollamada necesita 4 Mbps de subida; si alguien transmite en vivo o respalda fotos, más.

La herramienta [H6](#/herramienta/H6) hace este cálculo.

## Más megas, ¿para qué?
- **Descargas** grandes (juegos, actualizaciones) terminan antes.
- Más **margen** cuando todos usan la red a la vez.
- Pero **no** arreglan un wifi con mala cobertura ni bajan el ping.

## No olvides
- El plan rara vez es el cuello de botella si tienes 100 Mbps o más: suele serlo el **wifi**.
- Para trabajar desde casa, busca **subida** suficiente (planes simétricos de fibra).
- Revisa si el plan tiene **límite de datos** (común en internet satelital y móvil).`,
      ej: { tit: "Calcular para una familia", txt: `Noche típica: una serie en 4K en la sala (25), una serie en HD en una recámara (5), una videollamada de trabajo (4) y cuatro celulares navegando (4 × 2 = 8).
- Suma: 25 + 5 + 4 + 8 = **42 Mbps**.
- Con margen del 25 %: **52,5 Mbps** → un plan de **100 Mbps** les da holgura.
- Subida: la videollamada necesita 4 Mbps; si respaldan fotos en la noche, conviene un plan con al menos 20 Mbps de subida.` },
      herr: "H6",
      vida: "Calcula el plan de tu casa con la herramienta de abajo y compáralo con lo que pagas. Quizá estás pagando de más… o te falta subida.",
      err: ["Elegir el plan por número de personas y no por usos simultáneos.", "Ignorar la velocidad de subida.", "Pensar que más megas arreglan el wifi lento o el ping alto."],
      ejer: [["¿Cuántos Mbps suman tres videos en HD a 5 Mbps cada uno?", "15 Mbps."], ["¿Qué actividad necesita más subida: ver series o transmitir en vivo?", "Transmitir en vivo."], ["Una casa necesita 40 Mbps en su peor momento. Con 25 % de margen, ¿cuánto contrataría?", "40 × 1,25 = 50 Mbps (o el plan disponible inmediato superior)."]],
      quiz: [
        { t: "num", p: "Dos videos 4K (25 Mbps cada uno) y una videollamada (4 Mbps) al mismo tiempo. ¿Cuántos Mbps de bajada suman?", r: 54, e: "25 + 25 + 4 = 54 Mbps." },
        { t: "om", p: "¿Qué determina el plan que necesita una casa?", o: ["El número de habitaciones", "Lo que se usa al mismo tiempo en el peor momento", "La marca del router", "El número de focos"], c: 1, e: "Se suman los usos simultáneos." },
        { t: "om", p: "¿Qué actividad necesita poca velocidad pero muy poca latencia?", o: ["Juegos en línea", "Descargar un juego", "Ver video 4K", "Respaldar fotos"], c: 0, e: "Los juegos envían pocos datos pero necesitan respuesta rápida." },
        { t: "vf", p: "Para videollamadas, la velocidad de subida es tan importante como la de bajada.", c: true, e: "Tu cámara y micrófono envían datos." },
        { t: "om", p: "¿Por qué se agrega un margen del 25 %?", o: ["Por descargas inesperadas, actualizaciones y crecimiento", "Porque el proveedor lo exige", "Para pagar más impuestos", "No se agrega"], c: 0, e: "Así hay holgura cuando todo coincide." }
      ],
      res: ["El plan depende de los usos simultáneos en el peor momento.", "HD ≈ 5 Mbps, 4K ≈ 25 Mbps, videollamada ≈ 4 Mbps de subida y bajada.", "Suma y agrega un margen del 25 %.", "Revisa la subida para videollamadas, transmisiones y respaldos.", "Más megas no arreglan el wifi ni el ping."]
    },
    {
      id: "8-9", e: true, t: "Configura y protege tu router", d: "Contraseña de administración, WPA2/WPA3, red de invitados, firmware y DHCP.", min: 40,
      preg: "La contraseña para entrar a la configuración de tu router, ¿sigue siendo la que venía en la etiqueta? ¿Quién más podría conocerla?",
      obj: ["Acceder de forma segura a la configuración del router.", "Aplicar las medidas básicas de seguridad del wifi.", "Configurar una red de invitados y revisar los aparatos conectados."],
      txt: `El router es la **puerta de entrada** a tu casa digital: si alguien lo controla, puede ver a qué sitios vas, redirigirte a páginas falsas (cambiando el DNS, lección 6.7) o usar tu conexión para delitos. Protegerlo toma 15 minutos.

!> Haz estos cambios **solo si administras el router** o con permiso de quien lo hace. Anota los cambios y guarda las contraseñas nuevas en un lugar seguro.

## Entrar a la configuración
1. Conéctate a la red de la casa.
2. Abre el navegador y escribe la **dirección del router** (la «puerta de enlace»: suele ser \`192.168.0.1\` o \`192.168.1.1\`; viene en la etiqueta).
3. Entra con el usuario y la contraseña de **administración** (distintos a la contraseña del wifi). Algunos routers se administran desde una app del fabricante o del proveedor.

## Las medidas básicas
1. **Cambia la contraseña de administración** de fábrica. Las contraseñas de fábrica de muchos modelos están publicadas en internet.
2. **Cifrado WPA3** (o **WPA2-AES** si tus aparatos no soportan WPA3). **Nunca** uses WEP ni una red abierta: WEP se rompe en minutos.
3. **Contraseña del wifi** larga: una frase de varias palabras (lección 22.2). Si la compartiste con muchas personas, cámbiala de vez en cuando.
4. **Desactiva WPS** (el botón o PIN para conectarse sin contraseña): su versión con PIN tiene fallas conocidas.
5. **Actualiza el firmware** (el programa interno del router) o activa las actualizaciones automáticas. Si el fabricante ya no publica actualizaciones, es momento de pedir o comprar otro router.
6. **Desactiva la administración remota** (desde internet) si no la necesitas.
7. **Red de invitados:** crea una red aparte para las visitas y para los aparatos de la casa inteligente (focos, cámaras, tele). Así, si uno de esos aparatos se ve comprometido, no tiene acceso a tus computadoras (lección 24.7).

## Revisa quién está conectado
En la configuración (o en la app), busca la lista de **aparatos conectados** (clientes DHCP). Si ves algo que no reconoces, cambia la contraseña del wifi: todos tendrán que volver a conectarse con la nueva.

## El nombre de la red
Cambia el SSID de fábrica (que suele delatar la marca o el proveedor) por uno neutral. **No** pongas tu nombre, dirección o número de departamento. Ocultar el SSID no da seguridad real: los aparatos lo siguen anunciando.

## DHCP y reservas
En la sección de DHCP puedes ver el rango de IP privadas que reparte el router y **reservar** una IP fija para un aparato (una impresora o un NAS) para que siempre tenga la misma.`,
      ej: { tit: "Lista de revisión en 10 minutos", txt: `1. ☐ Contraseña de administración cambiada.
2. ☐ WPA3 o WPA2-AES activado.
3. ☐ Contraseña del wifi: frase larga.
4. ☐ WPS desactivado.
5. ☐ Firmware actualizado (o actualización automática).
6. ☐ Administración remota desactivada.
7. ☐ Red de invitados para visitas y aparatos inteligentes.
8. ☐ Lista de aparatos conectados revisada.

Esta lista también forma parte de tu [plan de seguridad](#/plan-seguridad).` },
      sim: "S8",
      vida: "Revisa la etiqueta de tu router: si la contraseña de administración que aparece ahí todavía funciona, cualquiera que tenga acceso a tu red podría cambiar la configuración. Cámbiala (con permiso).",
      err: ["Dejar la contraseña de administración de fábrica.", "Usar WEP o una red abierta.", "Pensar que ocultar el nombre de la red la hace segura."],
      ejer: [["¿Qué diferencia hay entre la contraseña del wifi y la de administración?", "La del wifi sirve para conectarse a la red; la de administración, para cambiar la configuración del router."], ["¿Para qué sirve una red de invitados?", "Para separar a las visitas y a los aparatos inteligentes de tus computadoras y celulares."], ["¿Qué cifrado de wifi debes evitar?", "WEP (y las redes abiertas)."]],
      quiz: [
        { t: "om", p: "¿Qué es lo primero que deberías cambiar en un router nuevo?", o: ["El color de las luces", "La contraseña de administración de fábrica", "El nombre del proveedor", "Nada"], c: 1, e: "Las contraseñas de fábrica de muchos modelos son públicas.", crit: true },
        { t: "om", p: "¿Qué cifrado de wifi es inseguro y no debe usarse?", o: ["WPA3", "WPA2-AES", "WEP", "Todos son iguales"], c: 2, e: "WEP se rompe en minutos." },
        { t: "vf", p: "Ocultar el nombre de la red wifi (SSID) la hace segura.", c: false, e: "Los aparatos siguen anunciando el nombre; la seguridad la da el cifrado y la contraseña." },
        { t: "om", p: "¿Para qué conviene la red de invitados?", o: ["Para visitas y aparatos inteligentes, separados de tus computadoras", "Para tener más megas", "Para ver más canales", "Para que el router no se caliente"], c: 0, e: "Aísla aparatos menos confiables." },
        { t: "om", p: "Ves un aparato desconocido conectado a tu wifi. ¿Qué haces?", o: ["Nada", "Cambiar la contraseña del wifi", "Desconectar el router para siempre", "Publicarlo en redes"], c: 1, e: "Todos los aparatos tendrán que reconectarse con la nueva contraseña." }
      ],
      res: ["El router es la puerta de entrada: protégelo.", "Cambia la contraseña de administración y usa WPA3 o WPA2-AES.", "Desactiva WPS y la administración remota; actualiza el firmware.", "Usa una red de invitados para visitas y aparatos inteligentes.", "Revisa los aparatos conectados; ocultar el SSID no protege."]
    }
  ]
});
