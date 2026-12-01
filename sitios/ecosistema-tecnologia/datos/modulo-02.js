registrarModulo({
  id: 2, nivel: 1, quizMin: 25,
  titulo: "Para qué sirve una GPU",
  desc: "Las GPU nacieron para los videojuegos, pero hoy entrenan inteligencias artificiales, renderizan películas, codifican video, minaron criptomonedas y ayudan a la ciencia. En este módulo recorremos cada uso y por qué la GPU es buena en él.",
  objetivos: ["Explicar por qué la GPU es útil en seis áreas distintas.", "Diferenciar entrenamiento e inferencia en IA.", "Relacionar cada uso con lo que más le exige a la tarjeta (núcleos, memoria, codificador).", "Analizar el impacto que tuvo la minería de criptomonedas en el mercado."],
  actividad: { min: 45, titulo: "¿Qué GPU necesita cada persona?",
    texto: "Lee los ocho casos y decide, para cada persona, si le basta una GPU integrada o necesita una dedicada, y qué característica de la tarjeta le importa más (potencia de cálculo, cantidad de VRAM, codificador de video o eficiencia). Justifica en dos líneas.",
    pasos: ["Ana: estudiante que usa Word, navega y ve videos.", "Beto: juega en línea a juegos competitivos y quiere 240 FPS en 1080p.", "Carla: hace animación 3D en Blender y renderiza escenas pesadas.", "Diego: transmite en vivo sus partidas en Twitch y YouTube.", "Elena: quiere ejecutar en su PC un modelo de lenguaje de 13 mil millones de parámetros.", "Fernando: arquitecto que usa programas CAD y visualización en tiempo real.", "Gaby: investigadora que simula proteínas en el clúster de su universidad.", "Hugo: quiere jugar en una laptop delgada con batería que dure."],
    solucion: "Ana: integrada (eficiencia). Beto: dedicada de gama media o alta (potencia y baja latencia; también CPU rápida). Carla: dedicada con mucha VRAM y núcleos RT (render con OptiX). Diego: dedicada con buen codificador (NVENC con AV1). Elena: dedicada con mucha VRAM, 16–24 GB o más según el formato (cálculo en la herramienta 14). Fernando: dedicada profesional o GeForce con drivers Studio (VRAM y drivers certificados). Gaby: GPU de centro de datos en clúster (cálculo de doble precisión, memoria HBM). Hugo: laptop con GPU dedicada de bajo consumo o integrada potente (eficiencia)." },
  lecciones: [
["2.1", "Videojuegos: del 2D al 3D en tiempo real", 45, true, `
? ¿Por qué un juego de 2025 necesita una tarjeta miles de veces más potente que uno de 1995, si ambos se ven en la misma pantalla?
> Describir cómo evolucionaron los gráficos de los videojuegos del 2D al 3D.
> Explicar qué significa «renderizar en tiempo real».
> Identificar qué partes de un juego calcula la GPU.
## Del sprite al polígono
Los primeros videojuegos eran **2D**: los personajes eran pequeñas imágenes llamadas *sprites* que se movían sobre un fondo. El hardware solo tenía que copiar bloques de píxeles a la pantalla. A mediados de los noventa llegaron los juegos **3D**, donde el mundo se construye con **polígonos**, casi siempre triángulos. Un personaje es una «malla» de miles de triángulos; un escenario moderno, de millones.
Dibujar en 3D implica muchos cálculos para cada fotograma:
- **Transformar** la posición de cada vértice según la cámara (matemáticas de matrices).
- **Rasterizar**: decidir qué píxeles cubre cada triángulo.
- **Sombrear**: calcular el color de cada píxel considerando texturas, luces, sombras y materiales.
- **Postprocesar**: añadir efectos como desenfoque de movimiento, brillo o corrección de color.
Cada una de esas operaciones se repite para millones de vértices y píxeles, de forma independiente: exactamente el tipo de trabajo paralelo para el que existe la GPU.
## Tiempo real: la gran diferencia con el cine
Una película animada puede tardar horas en calcular un solo fotograma en una granja de servidores. Un videojuego tiene que hacerlo **en tiempo real**: en 16 milisegundos para 60 FPS, mientras el jugador cambia lo que ocurre. Esa exigencia es la que ha impulsado durante 30 años la evolución de las GPU: más núcleos, más memoria, unidades especiales para texturas, luego **shaders programables** (2001), después **trazado de rayos en tiempo real** (2018) y finalmente **inteligencia artificial** para reconstruir imágenes (DLSS, 2019).
## ¿Qué hace la GPU y qué hace la CPU en un juego?
La **CPU** se encarga de la lógica: leer el control, mover a los personajes, calcular la inteligencia de los enemigos, la física básica, el sonido y preparar la lista de cosas que hay que dibujar (las «llamadas de dibujo»). La **GPU** se encarga de convertir esa lista en píxeles. Si el juego tiene muchísimos objetos y personajes, la CPU puede ser el cuello de botella; si está en 4K con trazado de rayos, casi seguro lo será la GPU.
## Por qué cada año piden más
Los juegos actuales usan texturas de muy alta resolución (que llenan la VRAM), modelos con millones de polígonos, iluminación global que imita cómo rebota la luz y pantallas de 4K y 144 Hz. Motores como **Unreal Engine 5** incorporaron tecnologías como Nanite (geometría con detalle casi ilimitado) y Lumen (iluminación global en tiempo real). Todo eso multiplica el trabajo de la GPU. A la vez, el mercado de videojuegos es enorme: según la consultora Newzoo, generó alrededor de 187 mil millones de dólares en 2024, más que el cine y la música grabada juntos.
## El jugador como cliente de NVIDIA
Durante la mayor parte de su historia, los videojuegos fueron el negocio principal de NVIDIA: la marca **GeForce** nació en 1999 para jugadores. Hoy el segmento Gaming es mucho más pequeño que el de centros de datos, pero sigue siendo importante: en el año fiscal 2025 aportó unos 11.400 millones de dólares (lección 23.2). Además, muchas tecnologías que hoy se usan en IA nacieron para videojuegos.
! Renderizado en tiempo real | Calcular cada imagen de una escena 3D lo bastante rápido como para mostrarla mientras el usuario interactúa (normalmente entre 30 y 240 fotogramas por segundo). Es la exigencia que dio origen a la GPU.
@ Los diseñadores de la «RTX Ejemplo» revisan los juegos más exigentes del año y las encuestas de hardware de los jugadores: quieren que la tarjeta mueva bien juegos con Unreal Engine 5 en 1440p, porque esa es la resolución que más crece entre sus clientes.
# El mercado de los videojuegos | La consultora Newzoo estimó que el mercado mundial de videojuegos generó cerca de 187.700 millones de dólares en 2024, con los juegos para celulares como la mayor parte (unos 92.000 millones), seguidos por consolas y PC. | Newzoo, informe anual del mercado global de juegos, 2024.
% GPU usadas por los jugadores de Steam | 2025 | Encuesta de hardware y software de Steam (Valve), promedios de 2025; las cifras varían cada mes
| Fabricante | Participación aproximada entre usuarios de Steam |
| NVIDIA | alrededor de 75 % |
| AMD | alrededor de 16 % |
| Intel | alrededor de 8 % |
~ «La GPU calcula todo el juego.» La CPU hace la lógica, la física básica y el sonido; la GPU, la imagen.
~ «Los juegos 2D no usan la GPU.» También la usan, aunque con mucha menos carga.
~ «Más polígonos siempre se ve mejor.» La iluminación, las texturas y la dirección artística importan tanto o más.
* Elige un juego que conozcas y escribe tres cosas que calcula la CPU y tres que calcula la GPU en cada fotograma. | Ejemplo con un juego de fútbol: CPU: leer el control, decidir los movimientos de los rivales, calcular el balón (física sencilla). GPU: dibujar los modelos de los jugadores, aplicar las texturas del césped y las camisetas, calcular luces y sombras del estadio.
Q: En un juego 3D, ¿de qué figuras se forman casi siempre los objetos? | Círculos | *Triángulos | Cubos de colores | Líneas | Los objetos 3D son mallas de triángulos.
Q: ¿Qué parte del trabajo de un juego suele hacer la CPU? | Rasterizar triángulos | Calcular el color de cada píxel | *La lógica del juego, los enemigos y preparar las llamadas de dibujo | Aplicar texturas | La CPU dirige; la GPU dibuja.
VF: El renderizado de una película animada se hace en tiempo real, igual que un videojuego. | F | Una película puede tardar horas por fotograma; un juego debe tardar milisegundos.
O: Ordena las etapas básicas para dibujar un objeto 3D. | Transformar los vértices según la cámara ; Rasterizar los triángulos ; Sombrear cada píxel ; Postprocesar la imagen | Primero geometría, luego píxeles y al final efectos.
Q: ¿Qué marca de NVIDIA nació en 1999 para los jugadores? | Quadro | Tesla | *GeForce | Jetson | GeForce es la marca para juegos.
= Los juegos pasaron de sprites 2D a mundos 3D hechos de triángulos.
= Cada fotograma exige transformar, rasterizar, sombrear y postprocesar.
= El tiempo real (milisegundos por imagen) impulsó la evolución de las GPU.
= La CPU hace la lógica; la GPU convierte la escena en píxeles.
= Los videojuegos fueron el primer gran negocio de NVIDIA (GeForce).
& sprite, polígono, rasterización, shader, renderizado, Unreal Engine, GeForce
`],
["2.2", "Inteligencia artificial: entrenar e inferir", 50, true, `
? Cuando le haces una pregunta a un chatbot, ¿la respuesta se calcula en tu celular o en otro lugar?
> Explicar con un ejemplo qué es una red neuronal y por qué usa tanta matemática repetitiva.
> Diferenciar entrenamiento e inferencia.
> Explicar por qué las GPU se volvieron la herramienta principal de la IA.
## Aprender con ejemplos
La **inteligencia artificial** moderna se basa sobre todo en **redes neuronales**: programas que aprenden a partir de muchos ejemplos en lugar de seguir reglas escritas a mano. Si quieres que una red reconozca gatos, no le explicas qué es un gato: le muestras millones de fotos con y sin gatos, y ella ajusta poco a poco sus **parámetros** (números internos, también llamados «pesos») hasta acertar.
Por dentro, una red neuronal hace principalmente una operación: **multiplicar matrices** (tablas de números) y sumar resultados, millones o billones de veces. Cada multiplicación es independiente de muchas otras: trabajo paralelo perfecto para una GPU. Por eso, desde 2012, las GPU pasaron de los videojuegos a ser el motor de la IA.
## Entrenamiento: construir el modelo
**Entrenar** es el proceso de ajustar los parámetros. Se le muestran ejemplos al modelo, se mide cuánto se equivoca y se corrigen los pesos un poquito en la dirección que reduce el error (un método llamado retropropagación). Esto se repite con billones de datos. Los modelos de lenguaje grandes, como los que usan los chatbots, tienen desde miles de millones hasta billones de parámetros y se entrenan en **clústeres de decenas de miles de GPU** conectadas entre sí, durante semanas o meses. Un entrenamiento así puede costar decenas o cientos de millones de dólares en hardware y electricidad.
## Inferencia: usar el modelo
**Inferir** es usar el modelo ya entrenado para responder: clasificar una foto, traducir una frase o escribir una respuesta. Una sola inferencia cuesta muchísimo menos que entrenar, pero se hace **miles de millones de veces al día**. Cuando escribes a un chatbot, tu pregunta viaja a un centro de datos donde una o varias GPU generan la respuesta palabra por palabra (en realidad, «token» por token). Por eso la demanda de GPU no termina cuando se entrena un modelo: crece a medida que más gente lo usa.
Algunas inferencias pequeñas sí se hacen en tu dispositivo: el reconocimiento de rostros de tu celular o el desenfoque del fondo en una videollamada usan la GPU o la unidad de IA (NPU) del propio chip.
## ¿Por qué NVIDIA y no otro?
Varias empresas hacen chips capaces de multiplicar matrices. La ventaja de NVIDIA fue llegar primero con un ecosistema completo: **CUDA** (2006), la plataforma para programar sus GPU; bibliotecas como **cuDNN** (2014) para redes neuronales; y después unidades especiales llamadas **Tensor Cores** (2017), dedicadas a multiplicar matrices. Los investigadores ya trabajaban con GPU de NVIDIA, así que las herramientas de IA (como PyTorch y TensorFlow) se optimizaron primero para ellas. Esa ventaja de software es una de las razones de su dominio actual (lección 25.2).
## Del laboratorio a la economía
En noviembre de 2022 se lanzó ChatGPT y en pocos meses millones de personas lo usaban. Las grandes empresas tecnológicas empezaron a construir centros de datos enormes llenos de GPU. Como consecuencia, los ingresos de NVIDIA por centros de datos pasaron de unos 15.000 millones de dólares en el año fiscal 2023 a unos 115.000 millones en el año fiscal 2025. Pocas veces en la historia una empresa de ese tamaño había crecido tan rápido.
[[segmentos]]
! Entrenamiento e inferencia | Entrenar es ajustar los parámetros de un modelo de IA con enormes cantidades de datos (muy costoso, se hace pocas veces). Inferir es usar el modelo ya entrenado para dar respuestas (barato por consulta, pero se repite miles de millones de veces).
@ Además de la versión para jugadores, la empresa planea que el chip de la «RTX Ejemplo» tenga Tensor Cores: así los estudiantes y pequeñas empresas podrán ejecutar modelos de IA en su PC y probar DLSS en los juegos.
# El salto de los ingresos por centros de datos | Los ingresos del segmento Data Center de NVIDIA fueron de 15.010 millones de dólares en el año fiscal 2023 (terminado en enero de 2023), 47.525 millones en el año fiscal 2024 y 115.186 millones en el año fiscal 2025, impulsados por la demanda de GPU para IA generativa. | NVIDIA, informes anuales 10-K de los años fiscales 2024 y 2025.
% Algunos modelos de IA y su tamaño | 2025 | Publicaciones de cada empresa (las cifras de modelos cerrados no siempre se publican)
| Modelo | Año | Parámetros |
| AlexNet | 2012 | 60 millones |
| GPT-3 (OpenAI) | 2020 | 175.000 millones |
| Llama 3.1 405B (Meta) | 2024 | 405.000 millones |
| Modelos de frontera cerrados | 2024–2026 | no publicados; se estiman en cientos de miles de millones o más |
~ «La IA piensa como un cerebro humano.» Las redes neuronales se inspiraron vagamente en neuronas, pero funcionan con matemáticas muy distintas.
~ «Una vez entrenado el modelo ya no se necesitan GPU.» La inferencia a gran escala necesita muchísimas GPU.
~ «Solo NVIDIA puede hacer chips para IA.» AMD, Google, Amazon y otros también los hacen; NVIDIA domina sobre todo por su software y su escala.
* Clasifica como entrenamiento (E) o inferencia (I): a) Meta ajusta los pesos de un nuevo modelo con billones de palabras; b) tu celular desbloquea la pantalla con tu cara; c) un traductor convierte una frase al inglés; d) una empresa enseña a un modelo a reconocer piezas defectuosas con 50.000 fotos; e) un chatbot te contesta. | a) E; b) I; c) I; d) E; e) I.
Q: ¿Qué operación matemática domina el trabajo de una red neuronal? | Raíces cuadradas | *Multiplicar matrices | Dividir entre cero | Ordenar listas | Las redes neuronales multiplican y suman matrices enormes.
Q: ¿Qué es la inferencia? | Ajustar los pesos de un modelo | *Usar un modelo ya entrenado para dar respuestas | Fabricar el chip | Instalar los drivers | Inferir es usar el modelo.
VF: Entrenar un modelo de lenguaje grande puede requerir decenas de miles de GPU durante semanas. | V | Los modelos de frontera se entrenan en clústeres enormes.
Q: ¿Qué plataforma de software lanzada por NVIDIA en 2006 facilitó usar sus GPU para cálculos generales? | DirectX | *CUDA | Vulkan | Android | CUDA permitió programar las GPU para cualquier cálculo paralelo.
N: Si los ingresos de Data Center de NVIDIA pasaron de 15 a 115 mil millones de dólares, ¿cuántas veces se multiplicaron? (redondea a un decimal) | 7,7 | 3 | veces | 115 ÷ 15 ≈ 7,67 veces en dos años.
= Las redes neuronales aprenden de ejemplos ajustando sus parámetros.
= Su trabajo principal es multiplicar matrices: ideal para GPU.
= Entrenar es caro y se hace pocas veces; inferir es barato pero se repite muchísimo.
= CUDA, cuDNN y los Tensor Cores dieron ventaja a NVIDIA.
= Desde 2022, la IA generativa multiplicó los ingresos de NVIDIA por centros de datos.
& inteligencia artificial, red neuronal, parámetro, entrenamiento, inferencia, token, CUDA, Tensor Core, NPU
`],
["2.3", "Diseño gráfico, 3D y animación (render, Blender)", 40, false, `
? ¿Cómo se calcula la imagen de una película animada, en la que cada fotograma parece una foto real?
> Explicar qué es el renderizado fuera de línea y en qué se diferencia del de un juego.
> Describir cómo aceleran las GPU el trabajo de diseño, 3D y arquitectura.
> Reconocer programas y tecnologías del sector (Blender, OptiX, renderizado por trazado de rayos).
## Render: la imagen final
En diseño 3D, arquitectura y cine, **renderizar** es calcular la imagen final a partir de una escena: modelos, materiales, luces y cámara. A diferencia de los videojuegos, aquí no importa tanto la velocidad como el **realismo**. Por eso se usa casi siempre **trazado de rayos** completo (*path tracing*): por cada píxel se lanzan cientos o miles de rayos de luz que rebotan por la escena hasta encontrar fuentes de luz. El resultado se parece mucho a una fotografía, pero el cálculo es enorme.
Durante décadas este trabajo lo hacían las CPU, en «granjas de render» con cientos de computadoras. Desde la década de 2010, programas como **Blender**, **V-Ray**, **Octane** o **Redshift** aprovechan la GPU, y el tiempo de render bajó de horas a minutos en muchos casos.
## ¿Por qué la GPU ayuda tanto?
Cada rayo de luz es un cálculo independiente: trabajo paralelo. Además, desde 2018 las GPU RTX de NVIDIA tienen **RT Cores**, unidades especializadas en calcular rápidamente si un rayo choca con un triángulo (lección 8.2). NVIDIA ofrece una biblioteca llamada **OptiX** que los programas usan para aprovechar esos núcleos, y un «quitarruido» con IA (*denoiser*) que limpia una imagen hecha con pocos rayos, ahorrando mucho tiempo.
Blender, un programa de código abierto y gratuito mantenido por la Blender Foundation, puede renderizar con su motor Cycles usando CUDA u OptiX en GPU de NVIDIA, HIP en GPU de AMD, oneAPI en Intel y Metal en Mac.
## La vista previa en tiempo real
Además del render final, los diseñadores trabajan con una **vista previa** que se mueve en tiempo real mientras modelan. Aquí la GPU funciona como en un videojuego. En arquitectura, programas como Twinmotion, Enscape o Lumion permiten recorrer un edificio que todavía no existe, con iluminación casi realista. En la industria automotriz, los diseñadores revisan prototipos virtuales antes de fabricar uno real.
## La importancia de la VRAM en el trabajo profesional
Una escena profesional puede tener millones de polígonos y texturas de gigabytes. Si la escena no cabe en la VRAM, el programa se vuelve muy lento o directamente falla. Por eso los profesionales valoran tanto la **cantidad de memoria**: las tarjetas profesionales de NVIDIA (antes llamadas **Quadro**, hoy **RTX PRO**) llegan a 48 o 96 GB, mucho más que la mayoría de las GeForce (lección 16.4). También ofrecen controladores certificados para programas como Autodesk, Siemens o Dassault, y soporte técnico.
## Películas y efectos visuales
Los estudios de animación y efectos visuales siguen usando grandes granjas de render, cada vez más con GPU. Para producciones de cine el realismo es tal que un fotograma puede tardar horas aun con hardware potente. NVIDIA, AMD e Intel compiten por estos clientes, y empresas de software como Pixar (RenderMan), Autodesk (Arnold) y Chaos (V-Ray) añadieron soporte para GPU a sus motores.
! Path tracing (trazado de trayectorias) | Técnica de render que simula el recorrido de muchos rayos de luz que rebotan por la escena para lograr imágenes fotorrealistas. Es muy costosa; las GPU con RT Cores la aceleran mucho.
@ La «RTX Ejemplo» tendrá RT Cores y 16 GB de VRAM: suficiente para estudiantes de animación y arquitectos que trabajan con escenas medianas. Para escenas gigantes, la empresa venderá su versión profesional con más memoria.
# Blender Open Data | La Blender Foundation publica «Blender Open Data», una base de datos abierta de pruebas de rendimiento donde los usuarios miden el tiempo de render de escenas estándar. Las GPU modernas con OptiX aparecen decenas de veces más rápidas que las CPU de escritorio en esas pruebas. | Blender Foundation, opendata.blender.org (consultado en 2025).
% Qué le importa a cada tipo de usuario 3D | 2025 | Recomendaciones públicas de fabricantes de software (Blender, Autodesk, Chaos)
| Usuario | Lo más importante |
| Estudiante de animación | Núcleos RT y al menos 12 GB de VRAM |
| Arquitecto con vista previa en tiempo real | Potencia gráfica y drivers estables |
| Estudio con escenas enormes | Mucha VRAM (48 GB o más) y varias GPU |
| Diseñador gráfico 2D | Una GPU modesta suele bastar |
~ «El diseño gráfico 2D necesita una tarjeta carísima.» Photoshop o Illustrator usan la GPU para algunas funciones, pero una tarjeta modesta suele bastar.
~ «Render en GPU siempre es mejor que en CPU.» Si la escena no cabe en la VRAM o usa funciones no soportadas, la CPU puede ser necesaria.
~ «Las tarjetas profesionales son solo GeForce con otro nombre.» Usan chips parecidos, pero con más memoria, drivers certificados y soporte.
* Imagina que debes renderizar una animación de 10 segundos a 24 FPS y cada fotograma tarda 3 minutos en tu GPU. ¿Cuánto tarda en total? ¿Y si tu CPU tarda 45 minutos por fotograma? | 10 × 24 = 240 fotogramas. En GPU: 240 × 3 = 720 minutos = 12 horas. En CPU: 240 × 45 = 10.800 minutos = 180 horas (7,5 días).
Q: ¿Qué técnica de render simula muchos rayos de luz rebotando para lograr imágenes fotorrealistas? | Rasterización simple | *Path tracing | Compresión de video | Antialiasing | El path tracing traza muchas trayectorias de luz.
Q: ¿Qué biblioteca de NVIDIA usan programas como Blender para aprovechar los RT Cores? | DirectX | *OptiX | NVENC | Reflex | OptiX es el motor de trazado de rayos de NVIDIA.
VF: En trabajo profesional 3D, la cantidad de VRAM es muy importante porque la escena debe caber en la memoria. | V | Si no cabe, el render se vuelve lento o falla.
N: Una animación tiene 240 fotogramas y cada uno tarda 3 minutos. ¿Cuántas horas tarda el render completo? | 12 | 1 | horas | 240 × 3 = 720 minutos = 12 horas.
Q: ¿Cómo se llamaban antes las tarjetas profesionales de NVIDIA que hoy se llaman RTX PRO? | Titan | Tesla | *Quadro | Jetson | Quadro fue la marca profesional durante más de 20 años.
= Renderizar es calcular la imagen final de una escena 3D.
= El render profesional busca realismo con path tracing y tarda mucho más que un juego.
= Las GPU aceleran el render gracias al paralelismo y a los RT Cores (OptiX).
= La VRAM es clave en el trabajo profesional.
= Las tarjetas profesionales (RTX PRO, antes Quadro) ofrecen más memoria y drivers certificados.
& renderizado, path tracing, Blender, OptiX, RT Core, denoiser, Quadro, RTX PRO
`],
["2.4", "Edición y codificación de video, streaming (NVENC)", 40, false, `
? ¿Por qué un video de 1 minuto en 4K pesa varios gigas en tu cámara pero unos cuantos megas en tu celular cuando lo mandas por mensaje?
> Explicar qué es codificar (comprimir) video y por qué es necesario.
> Describir qué hace un codificador de hardware como NVENC.
> Relacionar la GPU con la edición de video y las transmisiones en vivo.
## Video sin comprimir: un río de datos
Un video es una serie de imágenes. Un minuto de video 4K a 60 FPS, sin comprimir, son 3.600 imágenes de 8,3 millones de píxeles con 3 bytes cada uno: unos 90 GB. Nadie podría guardar ni transmitir eso. Por eso los videos se **codifican** (comprimen) con un **códec**: un método que elimina la información repetida o poco visible. Por ejemplo, si el fondo no cambia entre una imagen y la siguiente, solo se guardan las diferencias.
Los códecs más usados son **H.264** (AVC), **H.265** (HEVC) y el más nuevo **AV1**, que logra la misma calidad con menos datos y no cobra regalías. Comprimir bien exige muchísimos cálculos: comparar bloques de píxeles entre fotogramas, buscar movimientos y transformar los datos.
## El codificador de hardware
Las CPU pueden codificar video, pero gastan mucha energía y tiempo. Por eso las GPU incluyen **unidades dedicadas** solo para eso. En NVIDIA se llaman **NVENC** (codificador) y **NVDEC** (decodificador), y existen desde la arquitectura Kepler (2012). AMD tiene su equivalente (AMF/VCN) e Intel también (Quick Sync). Son circuitos fijos dentro del chip que no usan los núcleos de cálculo: así, puedes jugar y transmitir al mismo tiempo casi sin perder rendimiento.
Las GeForce RTX 40 y 50 incluyen codificadores **AV1**, y los modelos más altos traen dos o tres codificadores para trabajar más rápido.
## Streaming en vivo
Los creadores que transmiten partidas en plataformas como Twitch o YouTube usan programas como **OBS Studio**. El juego se dibuja en la GPU, NVENC lo comprime en tiempo real y el video se envía por internet. Antes de NVENC, muchos *streamers* usaban una segunda computadora solo para codificar. NVIDIA también ofrece **NVIDIA Broadcast**, que usa IA para quitar el ruido del micrófono o el fondo de la cámara (lección 22.5).
## Edición de video
En programas como **DaVinci Resolve**, **Adobe Premiere Pro** o **CapCut**, la GPU acelera:
- la reproducción fluida de video 4K u 8K en la línea de tiempo (usando el decodificador),
- los efectos, la corrección de color y las transiciones (usando los núcleos de cálculo),
- la exportación final (usando el codificador),
- funciones de IA como recortar a una persona del fondo o mejorar el audio.
Para editar, además de la GPU importan la cantidad de RAM, la velocidad del almacenamiento y, en proyectos pesados, la VRAM.
## Video en la nube
Las plataformas de video y las videollamadas también usan GPU en sus centros de datos para transcodificar (convertir un video a varias calidades) y aplicar IA. Y servicios de juego en la nube, como GeForce NOW, ejecutan el juego en una GPU remota y te envían el video comprimido con NVENC (lección 2.7).
! Códec y NVENC | Un códec es un método para comprimir y descomprimir video (H.264, HEVC, AV1). NVENC es el circuito dentro de las GPU de NVIDIA dedicado a codificar video sin usar los núcleos de cálculo.
@ El chip de la «RTX Ejemplo» llevará un bloque NVENC con soporte AV1. En el plano del chip ocupa poco espacio, pero será un argumento de venta para los creadores de contenido.
# AV1, el códec abierto | AV1 fue desarrollado por la Alliance for Open Media, fundada en 2015 por empresas como Google, Microsoft, Amazon, Netflix, Mozilla, Cisco e Intel (NVIDIA, AMD y Apple se unieron después). Se publicó en 2018 y está libre de regalías. YouTube y Netflix lo usan para parte de sus videos. | Alliance for Open Media, aomedia.org; anuncios de Netflix y YouTube.
% Codificadores de video en GPU de consumo | 2025 | Especificaciones de NVIDIA, AMD e Intel
| Familia | Codificador | ¿Codifica AV1? |
| GeForce RTX 30 | NVENC (7.ª generación) | No (solo decodifica) |
| GeForce RTX 40 | NVENC (8.ª generación) | Sí |
| GeForce RTX 50 | NVENC (9.ª generación) | Sí |
| Radeon RX 7000 | VCN 4 | Sí |
| Intel Arc | Quick Sync | Sí |
~ «Para transmitir necesitas dos computadoras.» Con un codificador de hardware, una sola basta en la mayoría de los casos.
~ «AV1 se ve peor porque comprime más.» A la misma cantidad de datos, AV1 suele verse mejor que H.264.
~ «Editar video solo depende de la GPU.» También importan la CPU, la RAM y la velocidad del disco.
* Calcula cuánto pesa 1 minuto de video 1080p a 30 FPS sin comprimir (3 bytes por píxel). Luego compáralo con un archivo comprimido típico de 1080p para internet (unos 60 MB por minuto a 8 Mbps). ¿Cuántas veces más pequeño es? | 1.920 × 1.080 × 3 = 6.220.800 bytes por imagen. × 30 × 60 = 11.197.440.000 bytes ≈ 11,2 GB. 11.200 MB ÷ 60 MB ≈ 187 veces más pequeño.
Q: ¿Qué hace un códec de video? | Aumenta la resolución | *Comprime y descomprime el video | Enfría la tarjeta | Conecta la tarjeta al monitor | Un códec reduce enormemente el tamaño del video.
Q: ¿Cómo se llama el codificador de video de las GPU de NVIDIA? | CUDA | *NVENC | DLSS | PhysX | NVENC es el codificador por hardware.
VF: NVENC usa los mismos núcleos CUDA que se emplean para dibujar el juego. | F | Es un circuito fijo separado: por eso casi no afecta al rendimiento del juego.
Q: ¿Cuál de estos códecs es abierto y libre de regalías? | H.264 | HEVC | *AV1 | MP3 | AV1 fue creado por la Alliance for Open Media.
N: Un minuto de video 4K a 60 FPS sin comprimir (3 bytes por píxel, 8,3 millones de píxeles) pesa aproximadamente cuántos GB | 90 | 5 | GB | 8,3 millones × 3 × 60 × 60 ≈ 89.640 millones de bytes ≈ 90 GB.
= El video sin comprimir es enorme; los códecs lo reducen cientos de veces.
= H.264, HEVC y AV1 son los códecs más usados; AV1 es abierto.
= NVENC y NVDEC son circuitos dedicados que codifican y decodifican sin usar los núcleos.
= Gracias a ellos se puede jugar y transmitir en la misma PC.
= En edición, la GPU acelera reproducción, efectos, exportación e IA.
& códec, NVENC, AV1, H.264, HEVC, streaming, transcodificar
`],
["2.5", "Minería de criptomonedas: el auge, el paso de Ethereum a prueba de participación (2022) y sus efectos", 45, false, `
? ¿Por qué en 2021 era casi imposible comprar una tarjeta gráfica a su precio normal?
> Explicar de forma sencilla qué es la minería por «prueba de trabajo» y por qué usaba GPU.
> Describir los dos grandes auges de minería y el cambio de Ethereum en 2022.
> Analizar los efectos de la minería en los precios, el inventario y la reputación de NVIDIA.
## Minar: resolver un acertijo de fuerza bruta
Muchas criptomonedas funcionan con una cadena de bloques (*blockchain*): un registro público de transacciones. En el sistema de **prueba de trabajo** (*proof of work*), las computadoras de la red compiten para agregar el siguiente bloque. Para ganar hay que encontrar un número que, combinado con los datos del bloque y pasado por una función matemática (un *hash*), dé un resultado con ciertas características. No hay atajo: hay que probar millones de números por segundo. Quien lo encuentra recibe una recompensa en criptomonedas. A eso se le llama **minar**.
Probar números es un trabajo repetitivo e independiente: perfecto para el paralelismo de una GPU.
## Bitcoin se fue a los ASIC; Ethereum siguió con GPU
Al principio, el Bitcoin (2009) se minaba con CPU y luego con GPU. Hacia 2013 aparecieron los **ASIC**: chips diseñados solo para minar Bitcoin, mucho más eficientes. Las GPU dejaron de ser rentables para Bitcoin. Pero **Ethereum** (lanzado en 2015) usaba un algoritmo diseñado para requerir mucha memoria, lo que dificultaba los ASIC y mantuvo a las GPU como herramienta principal de minería durante años.
## Dos auges y una caída
- **2017–2018:** el precio de las criptomonedas subió muchísimo; los mineros compraron tarjetas en masa y los precios en tienda se dispararon. Cuando las criptomonedas se desplomaron en 2018, NVIDIA y las marcas socias se quedaron con inventarios altos. En 2022, la Comisión de Bolsa y Valores de EE. UU. (SEC) multó a NVIDIA con 5,5 millones de dólares por no informar con claridad a los inversionistas, en 2018, cuánto de sus ventas de Gaming venía de la minería.
- **2020–2022:** se juntaron la pandemia (más gente jugando en casa), la escasez mundial de chips y un nuevo auge de las criptomonedas. Las RTX 30 se revendían al doble de su precio. NVIDIA lanzó versiones **LHR** (*Lite Hash Rate*) que reducían el rendimiento para minar, y tarjetas **CMP** específicas para mineros.
## La «Fusión» de Ethereum
El **15 de septiembre de 2022**, Ethereum cambió a **prueba de participación** (*proof of stake*): en lugar de competir con cálculos, los validadores bloquean criptomonedas como garantía. A este cambio se le llamó *The Merge* («la fusión»). De un día para otro, millones de GPU dejaron de tener uso en minería. Muchas aparecieron en el mercado de segunda mano, los precios de las tarjetas bajaron y NVIDIA tuvo que ajustar inventarios a finales de 2022. La Fundación Ethereum estimó que el cambio redujo el consumo de energía de la red en más de un 99 %.
## Lecciones para el ecosistema
- La demanda de GPU puede venir de usos inesperados y desaparecer de golpe.
- Los auges de demanda provocan escasez, reventa y enojo de los clientes habituales (los gamers).
- Las empresas deben informar con transparencia de dónde vienen sus ventas.
- Una tarjeta usada para minar no necesariamente está dañada, pero conviene revisarla (lección 17.3).
! Prueba de trabajo y prueba de participación | En la prueba de trabajo los mineros compiten haciendo cálculos (consume mucha energía y GPU o ASIC). En la prueba de participación los validadores bloquean criptomonedas como garantía (no necesita minería). Ethereum pasó de la primera a la segunda el 15 de septiembre de 2022.
@ El plan de ventas de la «RTX Ejemplo» toma en cuenta la historia: la empresa no quiere depender de un auge de minería. Por eso decide estimar la demanda de jugadores y creadores y vigilar la reventa.
# La multa de la SEC | En mayo de 2022 la SEC anunció que NVIDIA pagaría 5,5 millones de dólares para resolver cargos por no revelar adecuadamente, en sus informes de 2018, que la minería de criptomonedas había impulsado una parte importante del crecimiento de sus ventas de Gaming. NVIDIA aceptó sin admitir ni negar los hechos. | Comunicado de la SEC, 6 de mayo de 2022.
% Hitos de la minería con GPU | 2025 | Comunicados de NVIDIA, Fundación Ethereum y SEC
| Año | Hecho |
| 2009 | Nace Bitcoin; se mina con CPU y luego GPU |
| 2013 | Primeros ASIC de Bitcoin |
| 2015 | Nace Ethereum, minado con GPU |
| 2017–2018 | Primer gran auge y caída |
| 2021 | Tarjetas LHR y CMP de NVIDIA |
| 15 sep. 2022 | Ethereum pasa a prueba de participación |
~ «Todas las criptomonedas se minan con GPU.» Bitcoin se mina con ASIC y muchas monedas ya no se minan.
~ «Una tarjeta usada para minar siempre está arruinada.» Puede estar bien; depende de cómo se usó y se cuidó.
~ «La minería no tuvo efecto en los gamers.» Provocó escasez y precios altos en 2017–2018 y 2020–2022.
^ ¿La minería fue buena o mala para la industria de GPU? | A favor: generó ventas enormes y financió investigación. ; En contra: causó escasez, precios altos para los jugadores, inventarios difíciles y una multa por falta de transparencia. ; Postura intermedia: fue un ingreso volátil que enseñó a las empresas a no depender de una sola fuente de demanda.
* Escribe un párrafo explicando a un amigo por qué en 2021 las tarjetas gráficas eran tan caras y por qué bajaron a finales de 2022. Usa al menos tres causas. | Causas de 2021: auge de las criptomonedas (minería de Ethereum con GPU), pandemia (más demanda de juegos y trabajo en casa), escasez mundial de chips y logística complicada, reventa con bots. Bajada de 2022: la Fusión de Ethereum terminó la minería con GPU, aparecieron muchas tarjetas usadas, la escasez de chips se alivió y bajó la demanda de PC.
Q: ¿Por qué las GPU servían para minar con prueba de trabajo? | Porque guardan muchas fotos | *Porque probar millones de números independientes es trabajo paralelo | Porque tienen salida HDMI | Porque consumen poca energía | Minar era repetir cálculos independientes, ideal para GPU.
Q: ¿Qué pasó el 15 de septiembre de 2022? | Se lanzó Bitcoin | *Ethereum pasó a prueba de participación | NVIDIA compró Arm | Se lanzó la RTX 4090 | Fue «la Fusión» de Ethereum.
VF: Bitcoin se mina hoy principalmente con chips ASIC, no con GPU. | V | Desde 2013 los ASIC dominan la minería de Bitcoin.
Q: ¿Qué eran las tarjetas LHR de NVIDIA? | Tarjetas para laptops | *Tarjetas con rendimiento reducido para minar | Tarjetas para centros de datos | Tarjetas sin ventiladores | LHR (Lite Hash Rate) limitaba la minería de Ethereum.
Q: ¿Por qué multó la SEC a NVIDIA en 2022? | Por contaminar | *Por no informar con claridad cuánto vendía a mineros en 2018 | Por copiar un diseño | Por vender en China | La SEC señaló la falta de transparencia sobre la minería.
= La prueba de trabajo consiste en probar números sin parar: trabajo paralelo.
= Bitcoin se pasó a los ASIC; Ethereum se minó con GPU hasta 2022.
= Hubo auges en 2017–2018 y 2020–2022, con escasez y reventa.
= La Fusión de Ethereum (15 de septiembre de 2022) terminó la minería con GPU.
= La SEC multó a NVIDIA por no informar bien el peso de la minería en sus ventas.
& criptomoneda, minería, prueba de trabajo, prueba de participación, ASIC, hash, LHR
`],
["2.6", "Computación científica: clima, medicina, física, supercomputadoras", 45, true, `
? ¿Qué tienen en común predecir un huracán, diseñar un medicamento y simular una explosión estelar?
> Explicar por qué la ciencia usa supercomputadoras con GPU.
> Dar ejemplos concretos de descubrimientos acelerados por GPU.
> Interpretar la lista TOP500 de supercomputadoras.
## La ciencia también es cálculo masivo
Muchas preguntas científicas se responden con **simulaciones**: se divide el problema en millones de pedacitos (celdas de aire, átomos, estrellas) y se calcula cómo cambian paso a paso según las leyes de la física. Cada pedacito se calcula de forma parecida e independiente en cada paso: otra vez, trabajo paralelo. Por eso las supercomputadoras modernas combinan miles de CPU con decenas de miles de GPU.
Ejemplos de uso:
- **Clima y tiempo:** modelos que dividen la atmósfera en celdas para predecir lluvias, huracanes y el cambio climático. NVIDIA impulsa una iniciativa llamada **Earth-2** para simular el clima con IA.
- **Medicina y biología:** simulación de proteínas (dinámica molecular con programas como GROMACS o AMBER), búsqueda de fármacos y análisis de genomas.
- **Física:** simulaciones de fusión nuclear, de materiales y de galaxias.
- **Ingeniería:** dinámica de fluidos para diseñar aviones, autos o turbinas.
## La precisión importa
En videojuegos se usan números de precisión simple (FP32) o incluso menor. En ciencia muchas simulaciones necesitan **doble precisión (FP64)**: números con muchos decimales para que los errores no se acumulen tras millones de pasos. Las GPU para centros de datos, como la H100 o la AMD Instinct MI300, tienen mucho más rendimiento FP64 que las GeForce. Al mismo tiempo, la ciencia empezó a usar **IA** (que trabaja con precisión baja) para acelerar o sustituir partes de las simulaciones (lección 8.4).
## El caso AlphaFold
Durante 50 años, predecir la forma tridimensional de una proteína a partir de su secuencia fue uno de los grandes problemas de la biología. En 2020, **AlphaFold 2**, de DeepMind (Google), lo resolvió con precisión cercana a la experimental en muchos casos, usando aprendizaje profundo. En 2024 Demis Hassabis y John Jumper recibieron el **Premio Nobel de Química** por este trabajo, junto con David Baker por el diseño computacional de proteínas. Fue una muestra de cómo la computación masiva y la IA aceleran la ciencia. (AlphaFold se entrenó con TPU de Google, otro tipo de chip acelerador.)
## La lista TOP500
Dos veces al año, la lista **TOP500** ordena las 500 supercomputadoras más rápidas del mundo según una prueba de cálculo (LINPACK). En las últimas listas, la mayoría de la potencia total viene de sistemas con aceleradores (GPU). La primera supercomputadora en superar oficialmente el **exaflop** (un trillón de operaciones de doble precisión por segundo, 10¹⁸) fue **Frontier**, en el Laboratorio Nacional Oak Ridge de EE. UU., en mayo de 2022, con GPU de **AMD**. En noviembre de 2024 la superó **El Capitan**, también con AMD. En Europa, **JUPITER** (Alemania), con superchips Grace Hopper de NVIDIA, se convirtió en 2025 en el primer sistema europeo de esa clase. Es un ejemplo de que en supercomputación científica **AMD compite muy de cerca con NVIDIA**.
## De los laboratorios a los centros de datos de IA
Los clústeres de IA de las grandes empresas ya son mucho más grandes que muchas supercomputadoras científicas, aunque se miden con otras precisiones. Las técnicas que nacieron en la supercomputación —conectar miles de procesadores con redes muy rápidas, enfriar con líquido, repartir el trabajo— son hoy la base de las «fábricas de IA» (lección 26.1).
! Supercomputadora y FP64 | Una supercomputadora es un sistema de miles de procesadores conectados para resolver problemas científicos enormes. FP64 (doble precisión) es el formato numérico de alta exactitud que necesitan muchas simulaciones; las GPU de centros de datos lo calculan mucho más rápido que las GeForce.
@ El mismo diseño general de la «RTX Ejemplo» no sirve para un laboratorio: no tiene suficiente rendimiento FP64 ni memoria HBM. Para eso la empresa vende chips de centro de datos, que veremos en la lección 16.5.
# Frontier, el primer exaflop | En la lista TOP500 de mayo de 2022, Frontier (Oak Ridge, EE. UU.), construido por HPE con procesadores y GPU de AMD, alcanzó 1,1 exaflops en la prueba LINPACK y fue el primer sistema oficialmente exaescala. En noviembre de 2024, El Capitan (Lawrence Livermore, EE. UU.), también con AMD, lo superó con 1,74 exaflops. | TOP500.org, listas de junio de 2022 y noviembre de 2024.
% Algunas supercomputadoras líderes | 2025 | TOP500.org (las posiciones cambian cada seis meses)
| Sistema | País | Aceleradores |
| El Capitan | EE. UU. | AMD Instinct MI300A |
| Frontier | EE. UU. | AMD Instinct MI250X |
| Aurora | EE. UU. | Intel Data Center GPU Max |
| JUPITER | Alemania | NVIDIA Grace Hopper |
~ «Las supercomputadoras solo sirven para el ejército.» Se usan sobre todo para clima, medicina, energía, materiales y astronomía.
~ «Una GeForce sirve igual para cualquier simulación.» Para cálculos de doble precisión las GPU de centro de datos son mucho más rápidas.
~ «NVIDIA domina todas las supercomputadoras.» Las dos más rápidas de las listas recientes usan GPU de AMD.
* Explica con tus palabras por qué simular el clima es un problema paralelo. Usa la idea de dividir la atmósfera en celdas. | La atmósfera se divide en millones de celdas (cubos de aire). En cada paso de tiempo, cada celda calcula su temperatura, presión y viento según sus vecinas; todas pueden calcularse a la vez. Luego se avanza al siguiente paso y se repite. Miles de núcleos pueden procesar celdas distintas en paralelo.
Q: ¿Qué formato numérico de alta exactitud necesitan muchas simulaciones científicas? | FP4 | INT8 | *FP64 | FP8 | FP64 es la doble precisión.
Q: ¿Qué supercomputadora fue la primera en superar oficialmente el exaflop, en 2022? | JUPITER | Aurora | *Frontier | El Capitan | Frontier, con GPU de AMD, en Oak Ridge.
VF: En 2024 el Premio Nobel de Química reconoció el trabajo de AlphaFold para predecir la estructura de las proteínas. | V | Lo recibieron Hassabis y Jumper, junto con David Baker.
Q: ¿Qué ordena la lista TOP500? | Las 500 empresas más grandes | *Las 500 supercomputadoras más rápidas | Los 500 juegos más vendidos | Los 500 chips más baratos | Se publica dos veces al año.
Q: ¿Qué empresa fabricó las GPU de Frontier y El Capitan? | NVIDIA | Intel | *AMD | Samsung | Ambas usan aceleradores AMD Instinct.
= Las simulaciones científicas dividen problemas en millones de partes que se calculan en paralelo.
= Muchas necesitan doble precisión (FP64), fuerte en GPU de centros de datos.
= AlphaFold y el Nobel de Química 2024 muestran el impacto de la computación con IA.
= La lista TOP500 ordena las supercomputadoras; Frontier y El Capitan usan AMD.
= Las técnicas de supercomputación son la base de los centros de datos de IA.
& supercomputadora, FP64, exaflop, TOP500, AlphaFold, simulación, Earth-2
`],
["2.7", "Otros usos: autos, robots, realidad virtual, nube", 35, false, `
? ¿Qué necesita «ver» y «pensar» un auto que maneja solo, y dónde hace esos cálculos?
> Describir usos de la GPU en autos, robots, realidad virtual y la nube.
> Explicar qué es el juego en la nube y su relación con la latencia.
> Reconocer los productos de NVIDIA para estos mercados.
## Autos: computadoras sobre ruedas
Un auto con asistencia avanzada o conducción autónoma tiene cámaras, radares y a veces láseres (lidar). Debe procesar todos esos datos en milisegundos para reconocer peatones, carriles y otros autos, y decidir qué hacer. Ese trabajo es una mezcla de **inferencia de IA** y procesamiento de imágenes: ideal para chips con GPU. NVIDIA vende la plataforma **DRIVE** (chips Orin y Thor más software) a fabricantes como Mercedes-Benz, Volvo, Jaguar Land Rover, BYD o Xiaomi, y también se entrena la IA de los autos en centros de datos con GPU. Tesla diseña sus propios chips para el auto, pero compró muchísimas GPU de NVIDIA para entrenar (lección 32.6).
## Robots
Los robots industriales y los nuevos robots humanoides necesitan percepción (ver), planeación (decidir) y control (moverse). NVIDIA ofrece los módulos **Jetson** (computadoras pequeñas con GPU para robots y drones), el software **Isaac** y simulaciones en **Omniverse**, donde los robots aprenden en mundos virtuales antes de probar en el real (lección 26.2).
## Realidad virtual y aumentada
Un visor de realidad virtual debe dibujar **dos imágenes** (una por ojo), normalmente a 90 FPS o más, y con muy poca latencia: si la imagen tarda en seguir el movimiento de la cabeza, la persona se marea. Es de los trabajos más exigentes para una GPU. Visores como los Meta Quest usan un chip de celular (Qualcomm) para funcionar solos, y pueden conectarse a una PC con GPU potente para juegos más pesados. El Apple Vision Pro usa chips de Apple.
## La nube: GPU que no ves
Cada vez más trabajo se hace en **GPU remotas**, en centros de datos de empresas como Amazon (AWS), Microsoft (Azure), Google Cloud u Oracle, que las **rentan por hora**. Una empresa pequeña puede entrenar un modelo sin comprar hardware. Además existe el **juego en la nube**: el juego corre en un servidor con GPU y tú solo recibes el video comprimido. El servicio **GeForce NOW** de NVIDIA (lanzado formalmente en 2020) funciona así. La clave es la **latencia** (el tiempo que tarda tu acción en verse en pantalla): depende de la distancia al centro de datos y de tu internet.
## Gemelos digitales e industria
Las fábricas y ciudades empiezan a usar **gemelos digitales**: copias virtuales detalladas de una planta o una red eléctrica, donde se prueban cambios antes de hacerlos en la realidad. Estas simulaciones, con gráficos realistas y física, también corren en GPU. Empresas como BMW, Foxconn o Siemens han presentado proyectos de este tipo con Omniverse.
! Latencia | Tiempo que pasa entre una acción (mover el control, girar la cabeza) y su resultado visible. En realidad virtual, juego en la nube y autos autónomos, una latencia baja es tan importante como la potencia.
@ La empresa de la «RTX Ejemplo» piensa también en la nube: el mismo chip EX104, en versión para servidores, podría usarse en un servicio de juegos en la nube en Latinoamérica, con centros de datos en México y Brasil para reducir la latencia.
# GeForce NOW | NVIDIA lanzó GeForce NOW de forma general en febrero de 2020. El usuario juega títulos que ya compró en tiendas como Steam desde una computadora modesta, un celular o una televisión; el juego se ejecuta en servidores con GPU RTX y la imagen llega comprimida por internet. | Comunicados de NVIDIA, febrero de 2020 y años siguientes.
% Plataformas de NVIDIA fuera de los videojuegos | 2025 | Sitio web de NVIDIA y su informe anual
| Mercado | Plataforma |
| Autos | DRIVE (chips Orin y Thor) |
| Robots y drones | Jetson e Isaac |
| Simulación y gemelos digitales | Omniverse |
| Juego en la nube | GeForce NOW |
| IA en centros de datos | DGX, HGX y NVIDIA AI Enterprise |
~ «Los autos autónomos solo necesitan buenas cámaras.» También necesitan chips potentes y mucho entrenamiento en centros de datos.
~ «En la nube no hay GPU; todo es software.» La nube son centros de datos llenos de hardware, incluidas GPU.
~ «El juego en la nube funciona igual con cualquier internet.» Necesita conexión estable y baja latencia.
* Si tu ping (ida y vuelta) a un servidor de juego en la nube es de 30 ms, y la compresión y descompresión del video suman 15 ms, y el juego tarda 16 ms en dibujar cada fotograma, ¿cuál es la latencia aproximada total? ¿Es aceptable para un juego de disparos? | 30 + 15 + 16 = 61 ms aproximadamente. Es aceptable para muchos juegos, pero un jugador competitivo de disparos lo notará; en una PC local la latencia total suele estar entre 20 y 50 ms.
Q: ¿Cómo se llama la plataforma de NVIDIA para autos? | Jetson | *DRIVE | GeForce NOW | Quadro | DRIVE incluye chips Orin y Thor y software.
Q: ¿Por qué la realidad virtual es tan exigente para la GPU? | Porque usa colores especiales | *Porque dibuja dos imágenes con alta frecuencia y muy baja latencia | Porque no tiene drivers | Porque usa FP64 | Una imagen por ojo, 90 FPS o más y poca latencia.
VF: En el juego en la nube, el juego se ejecuta en un servidor remoto y el usuario recibe el video comprimido. | V | Así funciona GeForce NOW.
Q: ¿Qué son los módulos Jetson? | Tarjetas para juegos | *Pequeñas computadoras con GPU para robots y drones | Servidores de nube | Monitores | Jetson se usa en robótica e IA en el borde.
Q: ¿Qué es un gemelo digital? | Un clon de una persona | *Una copia virtual detallada de algo real para simular cambios | Una segunda tarjeta gráfica | Un tipo de códec | Fábricas y ciudades los usan para probar antes de cambiar.
= Los autos autónomos usan chips con GPU para inferir en tiempo real y GPU en la nube para entrenar.
= Los robots usan Jetson, Isaac y simulación en Omniverse.
= La realidad virtual exige dos imágenes, alta frecuencia y baja latencia.
= La nube renta GPU por hora y permite jugar a distancia (GeForce NOW).
= La latencia es clave en todos estos usos.
& latencia, DRIVE, Jetson, Omniverse, gemelo digital, GeForce NOW, nube, realidad virtual
`]
  ],
  extra: ``
});
