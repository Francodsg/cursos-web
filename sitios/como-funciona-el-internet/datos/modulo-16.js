// M16. Streaming, videollamadas y juegos en línea
registrarModulo({
  id: "m16", n: 16, nivel: 5, titulo: "Streaming, videollamadas y juegos en línea", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo llega un video o una canción a tu pantalla, por qué cambia la calidad y cuántos datos consume.",
  clave: "streaming video musica codec compresion bufer calidad adaptativa cdn en vivo videollamada webrtc juegos en linea nube lag datos",
  actividades: ["**Observa la calidad adaptativa (opcional):** en una plataforma de video, activa las «estadísticas para nerds» o la información de reproducción (si existe) y mira la resolución y el búfer con wifi y luego con datos móviles.", "**Calcula** cuántos GB consumirías al mes viendo tus series favoritas con la herramienta [H3](#/herramienta/H3) y cuánto tardaría en descargarse un episodio con [H2](#/herramienta/H2).", "En la simulación [S20](#/simulacion/S20), baja el ancho de banda a mitad de un video y observa el búfer."],
  sims: ["S20"], herr: ["H2", "H3"], gen: ["datosVideo", "mbpsMBs"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con cálculos de consumo de datos. Al terminar, presenta el examen del Nivel 5. Se aprueba con el 70 %.",
  extra: [
    { t: "om", p: "¿Qué hace el reproductor cuando tu ancho de banda baja de repente?", o: ["Baja la calidad del video para no detenerse", "Se apaga", "Sube la calidad", "Borra el video"], c: 0, e: "Es el streaming adaptativo.", lec: "16-3" },
    { t: "om", p: "¿Qué protocolo usan muchas videollamadas en el navegador?", o: ["WebRTC", "SMTP", "FTP", "POP3"], c: 0, e: "Permite audio y video en tiempo real con baja latencia.", lec: "16-6" },
    { t: "vf", p: "En los juegos en la nube, el juego se ejecuta en un servidor y tu aparato recibe un video.", c: true, e: "Por eso dependen tanto de la latencia.", lec: "16-7" },
    { t: "om", p: "¿Qué es un códec?", o: ["Un método para comprimir y descomprimir audio o video", "Un cable", "Un tipo de pantalla", "Una contraseña"], c: 0, e: "Codificador-decodificador.", lec: "16-2" }
  ],
  lecciones: [
    {
      id: "16-1", e: true, t: "Descargar contra transmitir", d: "Pedacitos que se reproducen mientras llegan.", min: 30,
      preg: "Una película de 4 GB empieza a verse en dos segundos, aunque tu internet tardaría minutos en bajarla completa. ¿Cómo es posible?",
      obj: ["Distinguir descarga de transmisión (streaming).", "Explicar la división del contenido en segmentos.", "Reconocer las ventajas y limitaciones del streaming."],
      txt: `Hay dos formas de recibir un video o una canción por internet:

## Descargar
Recibes el **archivo completo** y lo guardas en tu aparato. Solo cuando termina de bajar (o casi) puedes reproducirlo.
- ✓ Lo puedes ver **sin conexión** y las veces que quieras.
- ✗ Esperas a que baje todo y ocupa espacio.

## Transmitir (streaming)
El contenido se divide en **segmentos** de unos **2 a 10 segundos**. Tu reproductor pide el primero, lo empieza a mostrar mientras llega el segundo, y así sucesivamente. Nunca tienes el archivo completo: los segmentos ya vistos se descartan.
- ✓ Empiezas a ver **en segundos**.
- ✓ No ocupa espacio permanente.
- ✓ La calidad se puede **ajustar** a tu conexión segmento a segmento (lección 16.3).
- ✗ Necesitas conexión **todo el tiempo**.

## Cómo funciona por dentro
1. Al pulsar «reproducir», la app descarga un pequeño archivo **índice** (*manifiesto*) que dice: «este video tiene 600 segmentos, disponibles en 6 calidades, en estas direcciones».
2. El reproductor pide los primeros segmentos a la **CDN** más cercana (lección 7.8), por **HTTPS** como cualquier página web.
3. Los guarda en un **búfer** (una pequeña reserva de algunos segundos) y empieza a mostrar.
4. Mientras ves, sigue pidiendo segmentos, siempre unos segundos por delante.

Las técnicas más comunes se llaman **HLS** (creada por Apple en 2009) y **MPEG-DASH**. Ambas usan HTTP normal, lo que permite aprovechar las CDN y las cachés de toda la web.

## Descargas dentro de las apps de streaming
Muchas apps permiten «descargar para ver sin conexión»: en realidad guardan los segmentos **cifrados** y solo los reproduce la app, por tiempo limitado y según la licencia.

> El streaming cambió el internet: hoy el **video** es, con mucho, lo que más datos mueve en las redes.`,
      ej: { tit: "Cuántos segmentos tiene una película", txt: `Una película de 2 horas con segmentos de 4 segundos:
- 2 h = 7 200 s.
- 7 200 ÷ 4 = **1 800 segmentos**.
- Si hay 6 calidades, la CDN guarda 1 800 × 6 = **10 800** archivos para esa sola película (más el audio y los subtítulos).` },
      sim: "S20",
      vida: "Antes de un viaje largo sin internet, usa la opción de descargar episodios o música para verlos sin conexión: así no dependes del streaming.",
      err: ["Pensar que en streaming descargas el archivo completo.", "Creer que el streaming no consume datos si ya empezó: sigue descargando segmentos todo el tiempo.", "Pensar que las «descargas» de las apps de streaming son archivos que puedes copiar libremente."],
      ejer: [["¿Qué diferencia hay entre descargar y transmitir?", "Al descargar recibes el archivo completo antes de usarlo; en streaming recibes segmentos que se reproducen mientras llegan."], ["¿Qué es el manifiesto de un video?", "Un archivo índice que indica cuántos segmentos hay, en qué calidades y dónde pedirlos."], ["¿Cuántos segmentos de 6 segundos tiene un episodio de 30 minutos?", "1 800 s ÷ 6 = 300 segmentos."]],
      quiz: [
        { t: "om", p: "¿En qué se divide un video para transmitirlo?", o: ["En segmentos de unos segundos", "En letras", "En colores", "No se divide"], c: 0, e: "De 2 a 10 segundos cada uno." },
        { t: "om", p: "¿Qué ventaja tiene el streaming sobre la descarga?", o: ["Empiezas a ver en segundos", "Funciona sin internet", "No consume datos", "Puedes copiarlo libremente"], c: 0, e: "No esperas a tener todo el archivo." },
        { t: "vf", p: "HLS y MPEG-DASH usan HTTP normal para enviar los segmentos.", c: true, e: "Así aprovechan las CDN y cachés." },
        { t: "om", p: "¿Para qué sirve el búfer?", o: ["Para tener algunos segundos de reserva y no detenerse", "Para subir la calidad siempre", "Para cifrar el video", "Para guardar contraseñas"], c: 0, e: "Absorbe las variaciones de la red." },
        { t: "num", p: "Un video de 20 minutos se divide en segmentos de 4 segundos. ¿Cuántos segmentos son?", r: 300, tol: 0, e: "1 200 s ÷ 4 = 300." }
      ],
      res: ["Descargar: archivo completo antes de usarlo; streaming: segmentos mientras llegan.", "El manifiesto indica segmentos, calidades y direcciones.", "Los segmentos llegan desde una CDN por HTTPS (HLS, DASH).", "El búfer guarda unos segundos de reserva.", "El video es lo que más datos mueve en internet."]
    },
    {
      id: "16-2", e: true, t: "Códecs y compresión de video", d: "Cuadros clave, H.264, H.265, AV1; resolución contra tasa de bits.", min: 40,
      preg: "Un minuto de video Full HD sin comprimir ocuparía más de 10 GB. En una plataforma ocupa unos 50 MB. ¿Qué magia es esa?",
      obj: ["Explicar qué es un códec de video.", "Describir los cuadros clave y la compresión entre cuadros.", "Distinguir resolución de tasa de bits."],
      txt: `Un **códec** (codificador-decodificador) es un método para **comprimir** video o audio al enviarlo y **descomprimirlo** al reproducirlo. Sin códecs, el streaming sería imposible (lección 3.4).

## Por qué el video se comprime tanto
Un video son 24, 30 o 60 **cuadros** (imágenes) por segundo. Pero de un cuadro al siguiente **casi nada cambia**. Los códecs aprovechan eso:
1. **Compresión dentro del cuadro:** cada imagen se comprime como un JPG (quitando detalles que el ojo casi no nota).
2. **Compresión entre cuadros:** en lugar de guardar cada imagen completa, se guarda:
   - Un **cuadro clave** (completo) cada cierto tiempo, por ejemplo cada 2 segundos.
   - Entre cuadros clave, solo las **diferencias**: «este bloque se movió 3 píxeles a la derecha», «esta zona se aclaró un poco».

Por eso una escena **quieta** (alguien hablando frente a una pared) se comprime muchísimo, y una con **mucho movimiento** (lluvia, confeti, deportes) necesita más bits o se ve con cuadritos.

## Los códecs más usados
| Códec | Año aproximado | Comentario |
|---|---|---|
| **H.264 (AVC)** | 2003 | el más compatible; funciona en casi cualquier aparato |
| **H.265 (HEVC)** | 2013 | ≈ la mitad de bits que H.264 para la misma calidad |
| **VP9** | 2013 | de Google, libre de regalías |
| **AV1** | 2018 | abierto y libre de regalías, muy eficiente; usado por grandes plataformas |

Comprimir mejor exige **más cálculo**: por eso muchos aparatos tienen **chips especiales** para decodificar estos códecs sin gastar mucha batería.

## Resolución contra tasa de bits
- **Resolución:** cuántos píxeles tiene la imagen (720p, 1080p, 4K = 3840 × 2160).
- **Tasa de bits** (*bitrate*): cuántos bits por segundo usa el video (por ejemplo, 5 Mbps).

Un video 4K con una tasa de bits **muy baja** puede verse **peor** que uno 1080p con una tasa adecuada: tiene más píxeles, pero cada uno con menos detalle. La calidad real depende de **ambas**.

| Calidad | Resolución | Tasa de bits típica |
|---|---|---|
| SD | 480p | 1–2 Mbps |
| HD | 720p | 2,5–4 Mbps |
| Full HD | 1080p | 4–8 Mbps |
| 4K | 2160p | 15–25 Mbps |`,
      ej: { tit: "Un minuto de Full HD", txt: `**Sin comprimir:** 1920 × 1080 píxeles × 3 bytes × 30 cuadros × 60 s ≈ **11,2 GB**.
**Con H.264 a 6 Mbps:** 6 Mb/s × 60 s = 360 Mb = **45 MB**.
**Con AV1 a 3 Mbps (calidad parecida):** ≈ **22 MB**.
Reducción: unas **250 a 500 veces**.` },
      sim: "S20",
      vida: "Si una videollamada se ve con cuadritos cuando alguien se mueve mucho, es la compresión entre cuadros luchando con poca tasa de bits.",
      err: ["Pensar que la resolución sola define la calidad: también importa la tasa de bits.", "Creer que el video guarda cada cuadro completo.", "Pensar que todos los aparatos reproducen todos los códecs con la misma eficiencia."],
      ejer: [["¿Qué es un cuadro clave?", "Un cuadro guardado completo; entre cuadros clave solo se guardan las diferencias."], ["¿Por qué una escena de lluvia se comprime peor que una persona hablando?", "Porque cambia mucho de un cuadro a otro y hay más diferencias que guardar."], ["¿Cuántos MB ocupa un minuto de video a 4 Mbps?", "4 × 60 = 240 Mb = 30 MB."]],
      quiz: [
        { t: "om", p: "¿Qué aprovecha la compresión entre cuadros?", o: ["Que de un cuadro al siguiente casi nada cambia", "Que los videos son en blanco y negro", "Que el audio pesa más", "Nada"], c: 0, e: "Solo guarda las diferencias." },
        { t: "om", p: "¿Qué códec es abierto, libre de regalías y muy eficiente?", o: ["AV1", "MP3", "ZIP", "JPG"], c: 0, e: "Lo usan grandes plataformas." },
        { t: "vf", p: "Un video 4K con una tasa de bits muy baja puede verse peor que uno 1080p con buena tasa.", c: true, e: "La calidad depende de resolución y tasa de bits." },
        { t: "num", p: "¿Cuántos MB ocupa un minuto de video a 8 Mbps?", r: 60, e: "8 × 60 = 480 Mb ÷ 8 = 60 MB." },
        { t: "om", p: "¿Qué tasa de bits típica usa el video 4K?", o: ["15–25 Mbps", "0,1 Mbps", "500 Mbps", "1 kbps"], c: 0, e: "Por eso necesita buena conexión." }
      ],
      res: ["Un códec comprime y descomprime audio o video.", "Cuadros clave + solo las diferencias entre cuadros.", "H.264 es el más compatible; H.265 y AV1, más eficientes.", "La calidad depende de la resolución y de la tasa de bits.", "Escenas con mucho movimiento necesitan más bits."]
    },
    {
      id: "16-3", e: true, t: "Streaming adaptativo y búfer", d: "La calidad baja para no detenerse.", min: 35,
      preg: "A veces tu serie se ve borrosa unos segundos y luego se aclara sola. ¿Qué está pasando?",
      obj: ["Explicar el streaming adaptativo.", "Describir el papel del búfer.", "Interpretar por qué un video se pausa para «cargar»."],
      txt: `Tu conexión **no es constante**: cambia si alguien más en casa empieza a descargar algo, si te alejas del router o si la antena celular se satura. Para que el video **no se detenga**, los reproductores usan **streaming adaptativo**.

## La escalera de calidades
Cada video se prepara en **varias versiones** (la «escalera de tasas de bits»), por ejemplo:
| Versión | Tasa de bits |
|---|---|
| 240p | 0,3 Mbps |
| 480p | 1 Mbps |
| 720p | 3 Mbps |
| 1080p | 6 Mbps |
| 4K | 18 Mbps |

Todas están divididas en los **mismos segmentos** (lección 16.1), así que el reproductor puede **cambiar de versión en cualquier segmento**.

## Cómo decide el reproductor
Para cada segmento, mira:
1. **Cuánto tardó** en bajar el segmento anterior (estima tu ancho de banda).
2. **Cuántos segundos hay en el búfer.**
3. El **tamaño de tu pantalla** (no tiene sentido 4K en un celular pequeño) y tus ajustes de ahorro de datos.

Si el ancho de banda baja o el búfer se vacía, pide el siguiente segmento en **menor calidad**. Si sobra, **sube**. Por eso ves el video borroso unos segundos y luego nítido.

## El búfer
Es la **reserva** de video ya descargado que aún no se ha mostrado (normalmente de 10 a 60 segundos).
- Mientras el búfer tenga contenido, aunque la conexión falle un momento, el video **sigue**.
- Si el búfer se **vacía** antes de que llegue el siguiente segmento, el video se **detiene** y ves el círculo de «cargando»: eso es un **evento de rebúfer**, lo que las plataformas más intentan evitar.

## Inicio rápido
Al empezar, el reproductor suele pedir los primeros segmentos en **calidad baja** para arrancar rápido, y sube en cuanto el búfer se llena. Por eso los primeros segundos a veces se ven peor.

## En vivo
En transmisiones en vivo el búfer es más pequeño (para no ir muy atrasado respecto a lo que pasa), así que los cortes de conexión se notan más (lección 16.6).

> El streaming adaptativo prefiere **verse peor un momento** antes que **detenerse**. Pruébalo en la simulación.`,
      ej: { tit: "Una caída de velocidad", txt: `Ves un video en 1080p (6 Mbps) con 30 s de búfer. Alguien empieza a descargar un juego y tu ancho de banda baja a 2 Mbps.
- Si el reproductor siguiera en 1080p: cada segundo de video tarda 3 s en bajar → el búfer se vaciaría en unos 15 s → pausa.
- Con streaming adaptativo: baja a 480p (1 Mbps) → el búfer se mantiene y no hay pausa. Al terminar la descarga, vuelve a 1080p.` },
      sim: "S20",
      vida: "Si tu video se pausa seguido, revisa si alguien está descargando algo o si estás lejos del router; también puedes fijar una calidad menor manualmente.",
      err: ["Pensar que el video borroso al inicio es un error: es el arranque rápido.", "Creer que el reproductor siempre usa la máxima calidad.", "Culpar a la plataforma de las pausas cuando el problema es el wifi o una descarga en casa."],
      ejer: [["¿Qué es la escalera de tasas de bits?", "Las distintas versiones de calidad en que se prepara un video, divididas en los mismos segmentos."], ["¿Qué pasa cuando el búfer se vacía?", "El video se detiene (rebúfer) hasta que llega el siguiente segmento."], ["¿Por qué los primeros segundos a veces se ven peor?", "Porque el reproductor empieza en calidad baja para arrancar rápido y sube cuando se llena el búfer."]],
      quiz: [
        { t: "om", p: "¿Qué hace el streaming adaptativo?", o: ["Cambia la calidad según tu conexión para no detenerse", "Usa siempre 4K", "Descarga todo antes", "Desactiva el audio"], c: 0, e: "Prefiere verse peor un momento que pausarse." },
        { t: "om", p: "¿Qué es un rebúfer?", o: ["Una pausa porque el búfer se vació", "Un tipo de cable", "Subir la calidad", "Un anuncio"], c: 0, e: "Es lo que más intentan evitar las plataformas." },
        { t: "vf", p: "El reproductor puede cambiar de calidad en cualquier segmento.", c: true, e: "Todas las versiones tienen los mismos segmentos." },
        { t: "om", p: "¿Qué mira el reproductor para elegir la calidad?", o: ["La velocidad de descarga reciente, el búfer y la pantalla", "La hora", "Tu nombre", "El color del video"], c: 0, e: "Combina varias señales." },
        { t: "om", p: "¿Por qué en las transmisiones en vivo los cortes se notan más?", o: ["Porque el búfer es más pequeño", "Porque no usan internet", "Porque son en 8K siempre", "No se notan más"], c: 0, e: "Para no ir muy atrasados respecto al evento." }
      ],
      res: ["Cada video tiene varias calidades divididas en los mismos segmentos.", "El reproductor elige la calidad de cada segmento según tu conexión y el búfer.", "El búfer es la reserva de unos segundos; si se vacía, hay pausa.", "Se empieza en calidad baja para arrancar rápido.", "En vivo, el búfer es pequeño y los cortes se notan más."]
    },
    {
      id: "16-4", e: true, t: "CDN y cachés del streaming", d: "Servidores de video dentro de tu propio proveedor.", min: 35,
      preg: "Millones de personas ven el mismo estreno el mismo día. ¿Cómo no se colapsan los servidores ni los cables submarinos?",
      obj: ["Explicar el papel de las CDN en el streaming.", "Describir las cachés dentro de los proveedores de internet.", "Analizar cómo se preparan las plataformas para picos de audiencia."],
      txt: `El streaming funciona a escala mundial gracias a las **CDN** (lección 7.8): copias del contenido en servidores **cerca de ti**.

## Cachés dentro de tu proveedor
Las grandes plataformas de video van más allá: ofrecen a los proveedores de internet **servidores de caché gratuitos** para instalar **dentro de su red**. Por ejemplo, el programa **Open Connect** de Netflix o la caché global de Google para YouTube.
- Esos servidores se llenan **por las noches** (cuando la red tiene poco uso) con los títulos que probablemente se verán al día siguiente en esa zona.
- Cuando pides un episodio, lo más probable es que venga de un servidor **a pocos kilómetros**, dentro de tu propio proveedor.

Ventajas para todos:
| Para ti | Para tu proveedor | Para la plataforma |
|---|---|---|
| inicio rápido, mejor calidad, menos pausas | menos tráfico internacional (más barato) | menos costo y mejor experiencia |

## ¿Qué se guarda en la caché?
No todo: los títulos **populares** y los estrenos. Algo muy raro (un documental antiguo poco visto) puede venir de un servidor más lejano, por eso a veces tarda un poco más en empezar.

## Los estrenos y los grandes eventos
Para un estreno esperado:
- Se **precargan** los episodios en las cachés de todo el mundo **antes** de la hora de lanzamiento.
- Se preparan todas las calidades y formatos.

Los **eventos en vivo** (una final de futbol, un concierto) son más difíciles: no se pueden precargar, millones se conectan **al mismo segundo** y el contenido se genera en tiempo real. Las plataformas reparten la transmisión por varias CDN a la vez, y aun así ha habido eventos con fallas por demanda récord.

## El costo del video
El video representa la **mayor parte** del tráfico de los usuarios en internet {dato} (informes de tráfico de la industria, 2024). Sin las cachés locales, los enlaces internacionales y los cables submarinos necesitarían muchísima más capacidad.`,
      ej: { tit: "Un estreno en una ciudad", txt: `En una ciudad, 200 000 personas ven el estreno de una serie (episodio de 1,5 GB en HD) la primera noche.
- **Sin caché local:** 200 000 × 1,5 GB = **300 000 GB** cruzarían desde otro país.
- **Con caché en el proveedor:** el episodio cruza una vez (precargado de madrugada) y los 300 000 GB se entregan **localmente**.` },
      sim: "S20",
      vida: "Si una serie popular carga al instante pero un video poco conocido tarda más en empezar, estás viendo la diferencia entre algo guardado en la caché cercana y algo que viene de lejos.",
      err: ["Pensar que cada video viene del servidor principal de la plataforma.", "Creer que la caché guarda todo el catálogo: guarda lo más popular.", "Pensar que los eventos en vivo son igual de fáciles que una serie: no se pueden precargar."],
      ejer: [["¿Qué ganan los proveedores al instalar cachés de plataformas de video?", "Menos tráfico internacional (más barato) y mejor servicio para sus clientes."], ["¿Cuándo se llenan normalmente las cachés?", "Por las noches, cuando la red tiene poco uso."], ["¿Por qué un evento en vivo es más difícil que un estreno?", "Porque no se puede precargar y millones se conectan al mismo tiempo mientras se genera en tiempo real."]],
      quiz: [
        { t: "om", p: "¿Dónde instalan algunas plataformas de video servidores de caché?", o: ["Dentro de la red de los proveedores de internet", "En tu casa", "En los satélites", "En el router de tus vecinos"], c: 0, e: "Por ejemplo, Open Connect de Netflix." },
        { t: "vf", p: "Las cachés de video guardan todo el catálogo de una plataforma.", c: false, e: "Guardan lo más popular y probable." },
        { t: "om", p: "¿Cuándo se precargan los episodios de un estreno?", o: ["Antes de la hora de lanzamiento", "Después de que todos lo vieron", "Nunca", "Solo en 4K"], c: 0, e: "Para que estén cerca cuando empiece la demanda." },
        { t: "om", p: "¿Qué contenido es más difícil de distribuir?", o: ["Un evento en vivo con millones de espectadores", "Una serie popular", "Una película antigua", "Una canción"], c: 0, e: "No se puede precargar." },
        { t: "om", p: "¿Qué representa la mayor parte del tráfico de los usuarios en internet?", o: ["El video", "El correo", "Los mensajes de texto", "Los mapas"], c: 0, e: "Por eso las cachés son tan importantes." }
      ],
      res: ["El streaming se apoya en CDN cercanas a los usuarios.", "Las plataformas ponen cachés dentro de los proveedores.", "Las cachés se llenan de noche con lo más popular.", "Los estrenos se precargan; los eventos en vivo son el mayor reto.", "El video es la mayor parte del tráfico."]
    },
    {
      id: "16-5", t: "Música en streaming", d: "Calidad, compresión, descargas sin conexión y recomendaciones.", min: 30,
      preg: "¿Cuántos datos gastas escuchando música una hora? ¿Y cómo «sabe» la app qué canción te va a gustar?",
      obj: ["Describir cómo funciona el streaming de música.", "Comparar calidades y consumo de datos.", "Explicar a grandes rasgos cómo recomiendan música las plataformas."],
      txt: `El streaming de música funciona igual que el de video (segmentos, CDN, búfer), pero con **archivos mucho más ligeros**.

## Calidades y consumo
| Calidad | Tasa de bits típica | Consumo por hora |
|---|---|---|
| Baja (ahorro de datos) | 24–96 kbps | 10–45 MB |
| Normal | 96–160 kbps | 45–70 MB |
| Alta | 256–320 kbps | 115–145 MB |
| Sin pérdida (calidad CD o mayor) | ≈ 1 400 kbps o más | 600 MB a más de 1 GB |

Por eso escuchar música casi no gasta datos comparado con el video (lección 9.6). Las plataformas usan códecs con pérdida como **AAC**, **Ogg Vorbis** u **Opus** (lección 3.4), y algunas ofrecen calidad **sin pérdida** (como FLAC o ALAC) para quien tiene buenos audífonos y conexión.

## ¿Se nota la diferencia?
Para la mayoría de las personas, en audífonos comunes y en la calle, la diferencia entre calidad alta y sin pérdida es **difícil de notar**. Con equipo de buena calidad en un lugar silencioso, algunas personas sí la notan.

## Descargas sin conexión
Las apps permiten descargar canciones y listas para escuchar **sin conexión**. Se guardan **cifradas** y solo funcionan dentro de la app mientras tu suscripción esté activa.

## Cómo recomiendan
Las plataformas combinan varias técnicas:
1. **Filtrado colaborativo:** «las personas que escuchan lo mismo que tú también escuchan esto».
2. **Análisis del audio:** el sistema analiza el ritmo, el tempo, los instrumentos y la «energía» de cada canción.
3. **Análisis de texto:** lo que se escribe en internet sobre artistas y géneros.
4. **Tu comportamiento:** qué saltas a los pocos segundos, qué repites, qué agregas a tus listas, a qué hora escuchas.

Con eso arman listas personalizadas cada semana. Igual que el feed (lección 15.3), puede crear una **burbuja**: si solo escuchas lo recomendado, descubres menos música distinta.

## ¿Y los artistas?
Las plataformas pagan a los artistas y disqueras según las **reproducciones**. Para la mayoría de los artistas, cada reproducción deja una fracción de centavo, un tema de debate en la industria musical.`,
      ej: { tit: "Música en un plan de 5 GB", txt: `Escuchas 2 horas diarias con datos móviles:
- **Calidad normal (≈ 60 MB/h):** 2 × 60 × 30 = 3 600 MB ≈ **3,6 GB/mes**: casi todo tu plan.
- **Ahorro de datos (≈ 25 MB/h):** 1,5 GB/mes.
- **Descargando con wifi** tus listas favoritas: casi 0 GB de datos móviles.` },
      herr: "H3",
      vida: "En los ajustes de tu app de música, configura la calidad «normal» o «ahorro» para datos móviles y descarga tus listas con wifi.",
      err: ["Pensar que la música en streaming gasta tanto como el video.", "Creer que las canciones descargadas en la app son archivos MP3 que puedes copiar.", "Pensar que las recomendaciones son al azar."],
      ejer: [["¿Cuántos MB por hora consume la música en calidad alta (320 kbps)?", "320 kbps × 3 600 s = 1 152 000 kb ≈ 144 MB."], ["¿Qué es el filtrado colaborativo?", "Recomendar lo que escuchan las personas con gustos parecidos a los tuyos."], ["¿Cómo ahorrar datos al escuchar música?", "Usar calidad normal o de ahorro con datos y descargar las listas con wifi."]],
      quiz: [
        { t: "om", p: "¿Cuánto consume aproximadamente una hora de música en calidad normal?", o: ["Unos 45–70 MB", "Unos 3 GB", "Unos 10 GB", "Nada"], c: 0, e: "Mucho menos que el video." },
        { t: "om", p: "¿Qué técnica recomienda lo que escuchan personas con gustos parecidos?", o: ["Filtrado colaborativo", "Compresión", "DNS", "NAT"], c: 0, e: "Es una base de los sistemas de recomendación." },
        { t: "vf", p: "Las canciones descargadas en una app de streaming se guardan cifradas y solo funcionan dentro de la app.", c: true, e: "Mientras la suscripción esté activa." },
        { t: "num", p: "Si escuchas 3 horas diarias a 50 MB por hora, ¿cuántos MB gastas en 30 días?", r: 4500, tol: 0, e: "3 × 50 × 30 = 4 500 MB (4,5 GB)." },
        { t: "om", p: "¿Qué códec sin pérdida usan algunas plataformas?", o: ["FLAC", "JPG", "MP4", "ZIP"], c: 0, e: "También ALAC." }
      ],
      res: ["La música en streaming usa segmentos, CDN y búfer, con archivos ligeros.", "Calidad normal ≈ 45–70 MB/h; sin pérdida, mucho más.", "Las descargas sin conexión van cifradas dentro de la app.", "Recomiendan con filtrado colaborativo, análisis de audio y tu comportamiento.", "Ajusta la calidad para datos móviles y descarga con wifi."]
    },
    {
      id: "16-6", t: "En vivo y videollamadas", d: "Baja latencia, UDP y WebRTC; por qué se congela la imagen.", min: 35,
      preg: "En una transmisión en vivo ves el gol 20 segundos después que tu vecino que lo ve por la tele. En una videollamada, en cambio, hablas casi al instante. ¿Por qué la diferencia?",
      obj: ["Distinguir el streaming en vivo de las comunicaciones en tiempo real.", "Explicar por qué las videollamadas usan UDP y WebRTC.", "Diagnosticar problemas comunes en videollamadas."],
      txt: `## Transmisión en vivo
En una **transmisión en vivo** (un partido, un concierto, un creador de contenido):
1. La cámara envía el video a un **servidor de ingesta**.
2. Se **codifica** en varias calidades y se divide en segmentos.
3. Se distribuye por **CDN** a millones de espectadores, con streaming adaptativo.

Cada paso agrega retraso: un streaming en vivo normal puede ir **de 10 a 30 segundos** atrasado respecto a la realidad. Existen técnicas de **baja latencia** que lo reducen a unos pocos segundos, a cambio de menos búfer y más riesgo de cortes.

## Videollamadas: tiempo real de verdad
En una conversación, un retraso de 2 segundos sería insoportable: necesitas **menos de unos 150–300 ms** de extremo a extremo. Por eso las videollamadas funcionan distinto:
- Usan **UDP** (lección 5.4): si un paquete se pierde, no se espera; se sigue con lo nuevo.
- Usan un búfer **muy pequeño** (de decenas de milisegundos).
- Ajustan la calidad **constantemente** según la red.
- Muchas usan **WebRTC**, un estándar que permite audio, video y datos en tiempo real **directamente en el navegador**, sin instalar programas.

## ¿Directo o por un servidor?
- En llamadas de **dos personas**, el audio y video pueden viajar **directo** entre ellas (como P2P, lección 1.5) cuando la red lo permite; un servidor solo ayuda a conectarlas a través del NAT.
- En **llamadas grupales**, cada persona envía su video a un **servidor** que lo reenvía a los demás (enviarlo a 10 personas a la vez saturaría tu subida).

## Por qué se congela o se pixela
| Síntoma | Causa probable |
|---|---|
| La imagen se pixela cuando alguien se mueve | poca tasa de bits (compresión forzada) |
| La voz llega entrecortada o robótica | pérdida de paquetes o mucho jitter (lección 3.6) |
| Hablan al mismo tiempo sin querer | latencia alta |
| Tu imagen se congela para los demás | tu **subida** no alcanza o tu wifi está saturado |

## Consejos para una buena videollamada
1. Si puedes, conéctate **por cable** o cerca del router.
2. Pide a otros en casa que **pausen descargas** y videos en 4K.
3. Apaga tu cámara si la conexión es mala: el audio es lo más importante.
4. Revisa tu **velocidad de subida** (lección 8.8).`,
      ej: { tit: "Retrasos comparados", txt: `| Tipo | Retraso típico |
|---|---|
| Televisión por aire o cable | 2–8 s |
| Streaming en vivo normal | 10–30 s |
| Streaming en vivo de baja latencia | 2–5 s |
| Videollamada | 0,1–0,3 s |
Por eso en un partido, tu vecino con la tele grita «¡gol!» antes que tú.` },
      vida: "En tu próxima videollamada importante, conéctate cerca del router (o por cable) y pide que nadie descargue juegos en ese momento.",
      err: ["Pensar que una videollamada y una transmisión en vivo funcionan igual.", "Creer que más megas de bajada arreglan una imagen que se congela para los demás: suele ser la subida.", "Mantener la cámara encendida con una conexión muy mala en lugar de priorizar el audio."],
      ejer: [["¿Por qué una transmisión en vivo va atrasada varios segundos?", "Por la ingesta, la codificación en varias calidades, la segmentación, la distribución por CDN y el búfer."], ["¿Qué es WebRTC?", "Un estándar para audio, video y datos en tiempo real directamente en el navegador."], ["Tu imagen se congela para los demás pero tú los ves bien. ¿Qué revisas?", "Tu velocidad de subida y la calidad de tu wifi."]],
      quiz: [
        { t: "om", p: "¿Cuánto retraso tiene normalmente un streaming en vivo?", o: ["10 a 30 segundos", "0 segundos", "Una hora", "Un día"], c: 0, e: "Con técnicas de baja latencia, unos segundos." },
        { t: "om", p: "¿Qué protocolo de transporte prefieren las videollamadas?", o: ["UDP", "SMTP", "FTP", "POP3"], c: 0, e: "No esperan paquetes perdidos." },
        { t: "vf", p: "En una videollamada grupal, normalmente un servidor reenvía el video de cada persona a los demás.", c: true, e: "Así no saturas tu subida." },
        { t: "om", p: "La voz se escucha robótica y entrecortada. ¿Qué es lo más probable?", o: ["Pérdida de paquetes o jitter", "Que el micrófono es nuevo", "Que hay demasiada luz", "Que la pantalla es pequeña"], c: 0, e: "Problema de la red en tiempo real." },
        { t: "om", p: "Con conexión mala en una videollamada, ¿qué conviene priorizar?", o: ["El audio, apagando la cámara", "El video en 4K", "Compartir pantalla", "Abrir más pestañas"], c: 0, e: "El audio necesita muchos menos datos." }
      ],
      res: ["El streaming en vivo pasa por ingesta, codificación, segmentos y CDN: va 10–30 s atrasado.", "Las videollamadas necesitan menos de ~300 ms: usan UDP, búfer mínimo y WebRTC.", "En llamadas de dos, el audio puede ir directo; en grupales, por un servidor.", "Pixelado: poca tasa de bits; voz robótica: pérdida o jitter; congelado: subida.", "Usa cable, pausa descargas y prioriza el audio."]
    },
    {
      id: "16-7", t: "Juegos en línea y en la nube", d: "Ping, servidores de juego y lag.", min: 30,
      preg: "Disparas primero en un juego en línea, pero el juego dice que te dieron a ti. ¿Quién tiene la razón y dónde se decide?",
      obj: ["Describir cómo se comunican los juegos en línea.", "Explicar el lag y las técnicas para compensarlo.", "Distinguir los juegos en línea de los juegos en la nube."],
      txt: `## Juegos en línea
En un juego multijugador, tu consola o computadora **ejecuta el juego** (gráficos, sonido) y se comunica con un **servidor de juego** que lleva el **estado oficial** de la partida: dónde está cada jugador, quién disparó, quién ganó.
- Tu aparato envía tus **acciones** (me moví, salté, disparé) muchas veces por segundo.
- El servidor calcula lo que pasó y envía el **estado actualizado** a todos.
- Se usan paquetes pequeños y frecuentes, casi siempre por **UDP** (lección 5.4).

Curiosamente, los juegos en línea usan **poco ancho de banda** (unos cuantos kbps a 1–3 Mbps), pero son **muy sensibles a la latencia** (lección 3.6).

## El lag
El **lag** es el retraso entre tu acción y lo que ves que ocurre en la partida. Sus causas: ping alto (servidor lejano), wifi saturado, pérdida de paquetes o un servidor sobrecargado.

## Cómo esconden el lag
- **Predicción:** tu juego muestra tu movimiento **al instante**, sin esperar al servidor, y lo corrige si el servidor dice otra cosa (los famosos «teletransportes»).
- **Interpolación:** suaviza el movimiento de los demás jugadores entre una actualización y otra.
- **Compensación de lag:** cuando disparas, el servidor «retrocede el tiempo» según tu ping para ver si acertaste desde tu punto de vista. Por eso a veces te dan «detrás de una pared»: desde la pantalla del otro jugador, aún no te habías cubierto.

## Juegos en la nube
En los **juegos en la nube** (*cloud gaming*), el juego **se ejecuta completo en un servidor** con una tarjeta gráfica potente, y a tu aparato llega **un video** de la partida; tu control solo envía los botones que presionas.
- ✓ Puedes jugar juegos exigentes en un celular o una tele sencilla, sin consola cara ni descargas.
- ✗ Necesitas **mucha estabilidad**: ancho de banda de 15 a 45 Mbps o más para buena calidad y una latencia **muy baja** (idealmente menos de 40 ms). Cualquier retraso se siente en el control.
- ✗ Consume muchos datos: es video de alta calidad continuo.

## Descargas y actualizaciones
Lo que sí consume muchísimo en los juegos son las **descargas**: un juego moderno puede ocupar de 50 a más de 150 GB, y las actualizaciones, decenas de GB. Programa las descargas de noche o cuando nadie use la red.`,
      ej: { tit: "Jugar en línea contra jugar en la nube", txt: `| | Juego en línea | Juego en la nube |
|---|---|---|
| Dónde corre el juego | en tu consola | en un servidor |
| Qué viaja por la red | acciones y estado (pocos datos) | video de la partida (muchos datos) |
| Ancho de banda | 1–3 Mbps | 15–45 Mbps |
| Lo más crítico | latencia | latencia y ancho de banda estable |
| Datos por hora | decenas de MB | varios GB |` },
      vida: "Si juegas en línea, elige servidores de tu región y, si puedes, conecta la consola por cable: bajarás el ping más que con cualquier plan de más megas.",
      err: ["Pensar que los juegos en línea necesitan muchísimos megas: necesitan poca latencia.", "Creer que el lag siempre es culpa del proveedor: el wifi saturado es una causa común.", "Pensar que los juegos en la nube funcionan bien con cualquier conexión."],
      ejer: [["¿Qué lleva el servidor de juego?", "El estado oficial de la partida: posiciones, acciones y resultados."], ["¿Qué es la compensación de lag?", "Que el servidor «retrocede el tiempo» según el ping de cada jugador para decidir si un disparo acertó desde su punto de vista."], ["¿Qué diferencia hay entre jugar en línea y en la nube?", "En línea, el juego corre en tu aparato y solo viajan acciones; en la nube, corre en un servidor y te llega un video."]],
      quiz: [
        { t: "om", p: "¿Qué es lo más importante de la conexión para jugar en línea?", o: ["Baja latencia", "Muchísimos megas", "Una pantalla grande", "Un router rojo"], c: 0, e: "Los juegos usan pocos datos pero necesitan respuesta rápida." },
        { t: "om", p: "En un juego en la nube, ¿qué llega a tu aparato?", o: ["Un video de la partida", "El juego completo instalado", "Solo texto", "Nada"], c: 0, e: "El juego corre en el servidor." },
        { t: "vf", p: "Un juego en la nube consume muchos más datos por hora que un juego en línea normal.", c: true, e: "Es video de alta calidad continuo." },
        { t: "om", p: "¿Qué técnica hace que veas tu movimiento al instante aunque haya lag?", o: ["Predicción", "Compresión", "DNS", "Cifrado"], c: 0, e: "Y luego se corrige con el servidor." },
        { t: "om", p: "¿Qué consume más datos en el mundo de los videojuegos?", o: ["Descargas y actualizaciones de juegos", "Las partidas en línea normales", "El chat de texto", "Los menús"], c: 0, e: "Decenas o cientos de GB." }
      ],
      res: ["En un juego en línea, el servidor lleva el estado oficial; tu aparato envía acciones por UDP.", "Usan poco ancho de banda pero necesitan baja latencia.", "Predicción, interpolación y compensación de lag disimulan el retraso.", "En los juegos en la nube, el juego corre en un servidor y te llega video.", "Las descargas de juegos son lo que más datos consume."]
    },
    {
      id: "16-8", t: "Cuántos datos consume", d: "SD, HD y 4K por hora; cómo ahorrar datos.", min: 30,
      preg: "Tu plan móvil tiene 20 GB. ¿Cuántas horas de video podrías ver? ¿Depende de algo más que de la calidad?",
      obj: ["Calcular el consumo de datos del video según su calidad.", "Comparar el consumo de distintos servicios de entretenimiento.", "Aplicar estrategias para ahorrar datos sin dejar de disfrutar."],
      txt: `El consumo de datos del streaming depende sobre todo de la **tasa de bits** (lección 16.2). Para estimarlo:

> **GB por hora ≈ tasa de bits (Mbps) × 3 600 ÷ 8 ÷ 1 000 = Mbps × 0,45**

## Consumo aproximado por hora
| Contenido | Tasa de bits típica | Datos por hora |
|---|---|---|
| Video en ahorro de datos (celular) | 0,5–1 Mbps | 0,25–0,5 GB |
| Video SD (480p) | 1,5 Mbps | ≈ 0,7 GB |
| Video HD (1080p) | 5–7 Mbps | ≈ 3 GB |
| Video 4K | 15–25 Mbps | ≈ 7–11 GB |
| Videos cortos en redes | variable | 0,5–1 GB |
| Videollamada | 1–3 Mbps | 0,5–1,4 GB |
| Juego en la nube (1080p) | 15–25 Mbps | ≈ 7–11 GB |
| Música (calidad normal) | 0,16 Mbps | ≈ 0,07 GB |

Los valores reales cambian según la plataforma, el códec (AV1 gasta menos que H.264) y el contenido (las escenas de acción usan más bits).

## Con 20 GB al mes
- En HD (3 GB/h): ≈ **6,7 horas** al mes.
- En SD (0,7 GB/h): ≈ **28 horas**.
- En modo de ahorro (0,3 GB/h): ≈ **66 horas**.

## Ahorrar datos sin dejar de ver
1. **Wifi para el video** siempre que puedas.
2. Activa el **ahorro de datos** en las apps de video y redes cuando uses datos móviles.
3. En una pantalla de celular, **720p o incluso 480p** se ven bien; 4K no aporta en una pantalla pequeña.
4. **Descarga** episodios con wifi para verlos después.
5. Desactiva la **reproducción automática** de videos en redes sociales con datos móviles.
6. Revisa el consumo por app al final del mes (lección 9.6).

## En casa también importa
Aunque el internet fijo no suele tener límite de datos, el video en 4K usa una buena parte del **ancho de banda** compartido (lección 8.8). Si alguien ve 4K y otro tiene una videollamada con poca subida disponible, pueden estorbarse.`,
      ej: { tit: "Una maratón de serie", txt: `Una temporada de 10 episodios de 50 minutos:
- Total: 500 min ≈ 8,3 h.
- En HD (≈ 3 GB/h): ≈ **25 GB**.
- En 4K (≈ 7 GB/h): ≈ **58 GB**.
- En SD (≈ 0,7 GB/h): ≈ **5,8 GB**.
Con datos móviles de 20 GB, solo cabría en SD. Con wifi, no hay problema.` },
      herr: ["H3", "H2"],
      vida: "Calcula con la herramienta H3 cuántos datos móviles gastas en video al mes y ajusta la calidad en las apps.",
      err: ["Ver video en 4K con datos móviles en un celular.", "Olvidar que la reproducción automática de videos en redes consume datos.", "Pensar que la música gasta tanto como el video."],
      ejer: [["¿Cuántos GB por hora consume un video a 4 Mbps?", "4 × 0,45 = 1,8 GB por hora."], ["Con 10 GB al mes y video SD (0,7 GB/h), ¿cuántas horas puedes ver?", "10 ÷ 0,7 ≈ 14,3 horas."], ["Menciona tres formas de ahorrar datos con el video.", "Usar wifi, activar el ahorro de datos, bajar la calidad en el celular, descargar con wifi y desactivar la reproducción automática."]],
      quiz: [
        { t: "num", p: "¿Cuántos GB consumes viendo 4 horas de video HD a unos 3 GB por hora?", r: 12, e: "4 × 3 = 12 GB." },
        { t: "om", p: "¿Qué consume menos datos por hora?", o: ["Música en calidad normal", "Video HD", "Video 4K", "Juego en la nube"], c: 0, e: "≈ 0,07 GB por hora." },
        { t: "vf", p: "En la pantalla pequeña de un celular, el video en 4K mejora mucho la experiencia frente a 720p.", c: false, e: "Casi no se nota y consume muchísimo más." },
        { t: "om", p: "¿Qué ajuste reduce el consumo de las redes sociales con datos móviles?", o: ["Desactivar la reproducción automática de videos", "Subir el brillo", "Activar el Bluetooth", "Cambiar el fondo de pantalla"], c: 0, e: "Los videos solo se cargan si los abres." },
        { t: "num", p: "Un video usa 6 Mbps. ¿Cuántos GB consume en una hora? (Mbps × 0,45)", r: 2.7, e: "6 × 0,45 = 2,7 GB." }
      ],
      res: ["GB por hora ≈ Mbps × 0,45.", "SD ≈ 0,7 GB/h, HD ≈ 3 GB/h, 4K ≈ 7–11 GB/h; música ≈ 0,07 GB/h.", "Con datos limitados, el video en SD o ahorro rinde mucho más.", "Usa wifi, ahorro de datos, descargas y sin reproducción automática.", "En casa, el 4K también ocupa ancho de banda compartido."]
    }
  ]
});
