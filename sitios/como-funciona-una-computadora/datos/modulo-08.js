// M8. La tarjeta gráfica y las pantallas
registrarModulo({
  id: "m8", n: 8, nivel: 2, titulo: "La tarjeta gráfica y las pantallas", quizMin: 25, quizN: 15,
  objetivo: "Explicar qué hace la GPU, cómo se dibuja una imagen, cómo funcionan las pantallas y cómo elegir tarjeta gráfica y monitor.",
  clave: "tarjeta grafica gpu vram graficos integrados dedicada fps videojuego triangulos pantalla resolucion hz ips va oled hdmi displayport cuello de botella",
  actividades: ["Revisar la resolución y la frecuencia de actualización (Hz) de tu pantalla en Configuración → Pantalla → Configuración avanzada.", "Calcular cuántos píxeles por segundo dibuja tu equipo a tu resolución y a 60 fps.", "Pintar una pequeña imagen en el [mezclador de píxeles](#/simulacion/S3) y calcular cuánto ocupa."],
  ejemplos: ["Una pantalla Full HD tiene 1920 × 1080 = 2 073 600 píxeles; a 60 fps la GPU dibuja unos 124 millones de píxeles por segundo.", "Una escena de videojuego puede tener millones de triángulos que la GPU transforma, ilumina y colorea en cada cuadro."],
  sims: ["S3"], calcs: ["C5"], gen: ["pixeles"],
  evaluacion: "Quiz de módulo de 15 preguntas (25 min), con cálculos de píxeles. Se aprueba con el 70 %.",
  extra: [
    { t: "diag", p: "Señala el puerto HDMI.", dia: "puertos", c: "hdmi", cTexto: "el puerto HDMI", e: "Es el trapecio ancho con las esquinas recortadas abajo.", lec: "8-7" },
    { t: "diag", p: "Señala el puerto DisplayPort.", dia: "puertos", c: "dp", cTexto: "el puerto DisplayPort", e: "Tiene una sola esquina recortada.", lec: "8-7" },
    { t: "om", p: "¿Qué tipo de pantalla logra negros perfectos porque cada píxel produce su propia luz?", o: ["OLED", "IPS", "VA", "TN"], c: 0, e: "Un píxel OLED apagado no emite luz.", lec: "8-6" }
  ],
  lecciones: [
    {
      id: "8-1", t: "¿Para qué sirve la tarjeta gráfica?", d: "Dibujar millones de píxeles por segundo.", min: 30,
      preg: "Tu pantalla cambia su imagen 60 veces por segundo o más. ¿Quién calcula el color de cada uno de sus millones de píxeles?",
      obj: ["Explicar la función de la tarjeta gráfica.", "Calcular cuántos píxeles debe dibujar por segundo."],
      txt: `La **[[tarjeta gráfica]]** genera las imágenes que ves en la pantalla. Su corazón es la **[[GPU]]** (unidad de procesamiento gráfico), un chip especializado en hacer **la misma operación sobre muchísimos datos a la vez**.

## Un trabajo gigantesco
Piensa en una pantalla Full HD: 1920 × 1080 = **2 073 600 [[píxel|píxeles]]**. Si la imagen cambia 60 veces por segundo, hay que calcular el color de **más de 124 millones de píxeles cada segundo**. En una pantalla 4K a 120 Hz, ¡casi mil millones!

Para mostrar el escritorio o un documento, el trabajo es sencillo. Pero en un videojuego cada píxel requiere muchos cálculos: qué objeto se ve, de qué color es su textura, cómo le pega la luz, si está en sombra, si hay niebla o reflejos.

## Qué hace la tarjeta gráfica
1. **Recibe órdenes** del procesador: «dibuja estos objetos desde este punto de vista».
2. **Calcula** la imagen: posiciones, colores, luces, efectos.
3. **Guarda** la imagen terminada en su memoria ([[VRAM]]).
4. **Envía** la imagen a la pantalla por HDMI o DisplayPort, al ritmo del monitor.

También **decodifica video** (ver series sin forzar al procesador) y **codifica** (grabar o transmitir partidas).

## Las partes de una tarjeta gráfica dedicada
- La **GPU**, con miles de núcleos pequeños.
- La **VRAM**: memoria propia muy rápida (8, 12, 16 GB o más).
- **Reguladores de voltaje** y conectores de energía extra.
- Un gran **disipador con ventiladores**: puede consumir de 100 a más de 400 W.
- Las **salidas de video** del panel trasero.
- El conector **PCIe x16** que va a la placa.

## ¿Siempre hay tarjeta gráfica?
No siempre como tarjeta separada. Muchos procesadores incluyen **[[gráficos integrados]]**: una GPU pequeña dentro del mismo chip (lección 8.2). Toda computadora necesita alguna GPU para mostrar imagen; la diferencia es si es integrada o dedicada.

?> Una frase útil: el procesador decide **qué** hay que dibujar; la GPU decide **cómo** se ve cada píxel.`,
      form: [["Píxeles = ancho × alto", "Full HD: 1920 × 1080 = 2 073 600 píxeles."], ["Píxeles por segundo = píxeles × fps (o Hz)", "Full HD a 60 fps ≈ 124 millones de píxeles por segundo."]],
      fig: "gpu", figTxt: "La GPU tiene miles de núcleos pequeños que trabajan en paralelo.",
      vida: "Cuando ves un video en línea, la GPU decodifica la imagen comprimida. Por eso una laptop puede reproducir video 4K sin calentarse mucho: lo hace una parte especializada del chip gráfico.",
      ej: { enun: "¿Cuántos píxeles por segundo debe dibujar una GPU en una pantalla 2560 × 1440 a 144 Hz?", pasos: ["Píxeles por imagen: 2560 × 1440 = 3 686 400.", "Imágenes por segundo: 144.", "3 686 400 × 144 = 530 841 600."], res: "Unos 531 millones de píxeles por segundo." },
      act: "Abre el administrador de dispositivos (o «Información del sistema») y busca el nombre de tu tarjeta gráfica o de tus gráficos integrados. ¿Es integrada o dedicada?",
      err: ["Pensar que la tarjeta gráfica solo sirve para juegos.", "Creer que el procesador dibuja cada píxel: lo hace la GPU.", "Olvidar que la tarjeta gráfica necesita energía extra de la fuente."],
      quiz: [
        { t: "om", p: "¿Qué hace la tarjeta gráfica?", o: ["Genera las imágenes que ves en la pantalla", "Guarda los archivos", "Conecta a internet", "Convierte la corriente"], c: 0, e: "Calcula el color de cada píxel." },
        { t: "om", p: "¿Cómo se llama la memoria propia de la tarjeta gráfica?", o: ["VRAM", "ROM", "SSD", "BIOS"], c: 0, e: "Memoria de video." },
        { t: "num", p: "¿Cuántos píxeles tiene una pantalla de 1280 × 720?", r: 921600, tol: 0, e: "1280 × 720 = 921 600." },
        { t: "vf", p: "Toda computadora necesita alguna GPU para mostrar imagen, integrada o dedicada.", c: true, e: "Sin GPU no hay señal de video." },
        { t: "om", p: "¿Qué decide el procesador al dibujar un juego?", o: ["Qué hay que dibujar", "El color exacto de cada píxel", "La frecuencia de la pantalla", "Nada"], c: 0, e: "La GPU calcula cómo se ve cada píxel." }
      ],
      res: ["La tarjeta gráfica genera las imágenes de la pantalla.", "Su chip, la GPU, hace la misma operación sobre muchos datos a la vez.", "Debe calcular cientos de millones de píxeles por segundo.", "Tiene GPU, VRAM, enfriamiento, salidas de video y conector PCIe.", "También decodifica y codifica video."]
    },
    {
      id: "8-2", t: "Gráficos integrados o tarjeta dedicada", d: "Cuándo basta la integrada.", min: 30,
      preg: "¿Necesitas tarjeta gráfica para estudiar, ver series y hacer videollamadas?",
      obj: ["Distinguir gráficos integrados de una tarjeta dedicada.", "Decidir cuándo hace falta una tarjeta dedicada."],
      txt: `Hay dos formas de tener GPU en una computadora.

## Gráficos integrados
Una GPU pequeña dentro del **mismo chip del procesador** (o del [[SoC]] en celulares). No tiene memoria propia: usa una parte de la **RAM** del sistema.

**Ventajas:**
- No cuesta extra ni ocupa espacio.
- Consume muy poca energía: ideal para laptops y batería.
- Genera poco calor y ruido.

**Limitaciones:**
- Menos potencia para juegos exigentes, edición de video pesada y 3D.
- Comparte la RAM y su velocidad con el procesador (por eso le ayuda el **doble canal**, lección 5.6).

## Tarjeta dedicada
Una tarjeta aparte, con su propia GPU y su propia **[[VRAM]]**, conectada a la ranura PCIe (en escritorio) o soldada aparte en la placa (en laptops «para juegos»).

**Ventajas:**
- Mucha más potencia gráfica.
- Memoria propia muy rápida.

**Desventajas:**
- Cuesta más (a menudo es la pieza más cara de una PC de juegos).
- Consume más energía y necesita mejor fuente y enfriamiento.
- Más ruido y calor.

## ¿Cuál necesito?
| Uso | ¿Integrados bastan? |
|---|---|
| Internet, correo, oficina, estudio | Sí |
| Ver video hasta 4K | Sí |
| Videollamadas | Sí |
| Edición de fotos ligera | Sí |
| Juegos sencillos o antiguos | Generalmente sí |
| Juegos modernos exigentes | No: tarjeta dedicada |
| Edición de video profesional, 3D, IA | Conviene una dedicada |

Los gráficos integrados han mejorado muchísimo: los de algunos procesadores actuales (como los Ryzen con «G» o los chips de Apple) mueven bastantes juegos con calidad media.

## Laptops con ambas
Muchas laptops para juegos tienen las dos y **cambian automáticamente**: usan los integrados para tareas simples (ahorrando batería) y la dedicada al abrir un juego. En Windows puedes elegir cuál usa cada programa en Configuración → Pantalla → Gráficos.

?> Si compras un procesador sin gráficos integrados (por ejemplo, Intel terminado en F), **necesitas** una tarjeta dedicada para tener imagen.`,
      fig: "gpu", figTxt: "La GPU integrada es pequeña; la dedicada tiene miles de núcleos y memoria propia.",
      vida: "Para una computadora de estudio, invertir en más RAM y un SSD suele mejorar mucho más la experiencia que una tarjeta gráfica dedicada.",
      ej: { enun: "Una estudiante de arquitectura usará programas de modelado 3D. ¿Integrados o dedicada?", pasos: ["El modelado 3D usa mucho la GPU.", "Los integrados pueden quedarse cortos con modelos grandes.", "Una tarjeta dedicada de gama media acelera la visualización y el renderizado."], res: "Conviene una tarjeta dedicada de gama media." },
      act: "Si usas Windows, ve a Configuración → Pantalla → Gráficos y revisa qué GPU usa tu navegador. Si tienes dos GPU, observa cuál se elige para cada programa.",
      err: ["Comprar una tarjeta dedicada potente para uso de oficina.", "Pensar que los gráficos integrados no sirven para nada.", "Comprar un procesador sin gráficos integrados y sin tarjeta dedicada."],
      quiz: [
        { t: "om", p: "¿Dónde están los gráficos integrados?", o: ["Dentro del chip del procesador", "En una tarjeta aparte", "En el monitor", "En la fuente"], c: 0, e: "Comparten la RAM del sistema." },
        { t: "om", p: "¿Cuál es una ventaja de los gráficos integrados?", o: ["Consumen poca energía", "Son los más potentes", "Tienen mucha VRAM propia", "Necesitan fuente extra"], c: 0, e: "Ideales para laptops." },
        { t: "vf", p: "Para ver video 4K y hacer videollamadas bastan los gráficos integrados.", c: true, e: "Tienen decodificadores de video." },
        { t: "om", p: "¿Qué uso suele requerir una tarjeta dedicada?", o: ["Juegos modernos exigentes", "Escribir un documento", "Revisar el correo", "Escuchar música"], c: 0, e: "Necesitan mucha potencia gráfica." },
        { t: "om", p: "¿Qué memoria usan los gráficos integrados?", o: ["Una parte de la RAM del sistema", "Su propia VRAM", "El SSD", "La caché L1"], c: 0, e: "Por eso les ayuda el doble canal." }
      ],
      res: ["Los gráficos integrados están en el procesador y usan la RAM.", "Una tarjeta dedicada tiene su propia GPU y VRAM.", "Los integrados bastan para oficina, estudio, video y juegos sencillos.", "Los juegos exigentes, el video profesional y el 3D piden una dedicada.", "Sin integrados ni dedicada, no hay imagen."]
    },
    {
      id: "8-3", t: "La GPU por dentro", d: "Miles de núcleos pequeños, VRAM y refrigeración; CPU frente a GPU.", min: 40,
      preg: "Un procesador tiene 8 núcleos y una GPU tiene miles. ¿Por qué la GPU no reemplaza al procesador?",
      obj: ["Comparar el diseño de la CPU y la GPU.", "Explicar el procesamiento en paralelo.", "Describir la VRAM y su importancia."],
      txt: `La CPU y la GPU son procesadores, pero diseñados con filosofías opuestas.

## Un chef frente a mil ayudantes
- La **CPU** es como **un chef experto**: pocos núcleos muy potentes e inteligentes, capaces de seguir recetas complicadas, tomar decisiones, saltar de una tarea a otra y resolver problemas que van paso a paso.
- La **GPU** es como **mil ayudantes de cocina**: miles de núcleos sencillos que solo saben hacer tareas simples, pero **todos a la vez**. Si hay que pelar 10 000 papas, los mil ayudantes terminan muchísimo antes que el chef.

| | CPU | GPU |
|---|---|---|
| Núcleos | 4–24, grandes | Miles, pequeños |
| Fuerte en | Tareas variadas con decisiones | La misma operación sobre muchos datos |
| Ejemplo | Ejecutar el sistema y la lógica de un juego | Calcular el color de millones de píxeles |

Calcular el color de un píxel es casi independiente del píxel vecino: es un trabajo **paralelo** perfecto para la GPU. En cambio, muchas tareas del sistema son secuenciales (cada paso depende del anterior) y ahí la CPU es mejor. Por eso **se complementan**.

## Los núcleos de la GPU
Los fabricantes los agrupan y les dan nombres comerciales (núcleos CUDA en NVIDIA, unidades de cómputo en AMD, núcleos Xe en Intel). Las GPU modernas tienen además **unidades especiales**:
- Para **trazado de rayos**: simular cómo rebota la luz y lograr reflejos y sombras realistas.
- Para **inteligencia artificial**: multiplicar matrices enormes muy rápido (lección 17.5).

## La VRAM
La GPU necesita tener a la mano las **texturas** (las imágenes que «pintan» los objetos), los modelos 3D y la imagen que está dibujando. Por eso tiene su propia memoria, la **[[VRAM]]** (por ejemplo GDDR6 o GDDR6X), con un **ancho de banda enorme**: de 300 a más de 1 000 GB/s, muchas veces más que la RAM del sistema.

¿Cuánta hace falta? Depende de la resolución y la calidad de las texturas:
| Uso | VRAM orientativa |
|---|---|
| Juegos en Full HD | 8 GB |
| Juegos en 1440p o con texturas altas | 12 GB |
| 4K, edición de video, IA | 16 GB o más |

Si la VRAM no alcanza, la GPU tiene que traer datos de la RAM por PCIe, mucho más lenta, y el juego da tirones.

## El calor
Una GPU potente puede consumir más de 300 W, así que las tarjetas llevan disipadores enormes con 2 o 3 ventiladores, y algunas ocupan el espacio de tres ranuras.

?> La misma capacidad de hacer muchas cuentas en paralelo convirtió a las GPU en las máquinas favoritas de la inteligencia artificial.`,
      fig: "gpu", figTxt: "CPU: pocos núcleos grandes. GPU: miles de núcleos pequeños.",
      vida: "En los juegos, si bajas la calidad de las texturas, se reduce la VRAM necesaria. Es lo primero que conviene ajustar si el juego da tirones en una tarjeta con poca memoria.",
      ej: { enun: "Un trabajo consiste en aplicar un filtro a 8 millones de píxeles. Un núcleo de CPU procesa 100 millones de píxeles por segundo; una GPU, con 3 000 núcleos, procesa 2 millones por núcleo por segundo. ¿Quién termina antes?", pasos: ["CPU con un núcleo: 8 000 000 ÷ 100 000 000 = 0,08 s.", "GPU: 3 000 × 2 000 000 = 6 000 millones de píxeles por segundo.", "8 000 000 ÷ 6 000 000 000 ≈ 0,0013 s."], res: "La GPU termina unas 60 veces antes, aunque cada núcleo suyo es mucho más lento." },
      act: "Abre el Administrador de tareas → Rendimiento → GPU mientras ves un video y luego mientras juegas o usas un programa gráfico. Observa el uso de la GPU y de su memoria.",
      err: ["Creer que la GPU podría ejecutar el sistema operativo sola.", "Elegir una tarjeta gráfica solo por la cantidad de VRAM.", "Pensar que más núcleos de GPU de distinta marca se comparan directamente: cada fabricante cuenta distinto."],
      quiz: [
        { t: "om", p: "En la comparación, la GPU es como…", o: ["Mil ayudantes de cocina", "Un chef experto", "La alacena", "El horno"], c: 0, e: "Muchos núcleos sencillos trabajando a la vez." },
        { t: "om", p: "¿Para qué tipo de trabajo es mejor la GPU?", o: ["La misma operación sobre muchos datos a la vez", "Tareas con muchas decisiones secuenciales", "Guardar archivos", "Arrancar el sistema"], c: 0, e: "Procesamiento en paralelo." },
        { t: "vf", p: "La VRAM tiene un ancho de banda mucho mayor que la RAM del sistema.", c: true, e: "De cientos a más de mil GB/s." },
        { t: "om", p: "¿Qué pasa si un juego necesita más VRAM de la que tiene la tarjeta?", o: ["Da tirones porque trae datos de la RAM por PCIe", "Se vuelve más rápido", "La tarjeta crece", "No pasa nada"], c: 0, e: "Baja la calidad de las texturas." },
        { t: "om", p: "¿Qué hacen las unidades de trazado de rayos?", o: ["Simular cómo rebota la luz", "Guardar fotos", "Enfriar la tarjeta", "Conectar el monitor"], c: 0, e: "Para reflejos y sombras realistas." }
      ],
      res: ["La CPU tiene pocos núcleos potentes; la GPU, miles de núcleos sencillos.", "La GPU brilla en trabajo paralelo como calcular píxeles.", "Las GPU modernas tienen unidades para trazado de rayos e IA.", "La VRAM es muy rápida; si no alcanza, el juego da tirones.", "CPU y GPU se complementan."]
    },
    {
      id: "8-4", t: "Cómo se dibuja un videojuego", d: "Vértices, triángulos, texturas, píxeles y fps.", min: 40,
      preg: "Un personaje de videojuego parece redondo y lleno de detalles. ¿De qué está hecho realmente?",
      obj: ["Describir las etapas para dibujar una escena 3D.", "Explicar qué son los fps y qué los afecta.", "Ajustar la calidad gráfica de un juego con criterio."],
      txt: `Un mundo 3D de videojuego se construye y se «fotografía» desde la cámara muchas veces por segundo. Cada imagen es un **cuadro**, y la cantidad de cuadros por segundo son los **[[fps]]**.

## 1. Todo está hecho de triángulos
Los objetos 3D son **mallas de triángulos**. Un personaje puede tener decenas de miles; una escena completa, millones. Cada esquina de un triángulo es un **vértice**, con su posición (x, y, z). ¿Por qué triángulos? Porque tres puntos siempre forman una superficie plana, fácil de calcular.

## 2. Las etapas para dibujar un cuadro
1. **El procesador** decide qué pasa: dónde está cada personaje, la física, la inteligencia de los enemigos, la posición de la cámara. Luego envía a la GPU las órdenes de dibujo.
2. **Vértices:** la GPU transforma cada vértice desde su posición en el mundo a su posición en la pantalla, como si los proyectara sobre una foto.
3. **Rasterización:** decide qué **píxeles** de la pantalla cubre cada triángulo.
4. **Sombreado de píxeles:** para cada píxel calcula su color con la **textura** (la imagen que «pinta» la superficie), las luces, las sombras y los efectos. Es la etapa que más trabajo exige.
5. **Efectos finales:** desenfoque de movimiento, brillo, suavizado de bordes.
6. La imagen terminada se envía a la pantalla, y se empieza el siguiente cuadro.

## Los fps
| fps | Sensación |
|---|---|
| Menos de 30 | Se nota entrecortado |
| 30 | Aceptable en juegos lentos |
| 60 | Fluido: el estándar recomendado |
| 120 o más | Muy fluido; útil en juegos competitivos con monitor de alta frecuencia |

Para que la sensación sea fluida, importa también que los cuadros lleguen **parejos**: unos fps altos con tirones se sienten peor que unos fps algo menores pero constantes.

## Qué afecta a los fps
- **Resolución:** 4K tiene 4 veces más píxeles que Full HD, así que el sombreado cuesta unas 4 veces más.
- **Calidad gráfica:** sombras, reflejos, texturas, distancia de dibujado, trazado de rayos.
- **El procesador:** si no prepara las órdenes a tiempo, la GPU espera (cuello de botella, lección 8.8).

## Trucos modernos
Para ganar fps, las GPU usan **escalado con IA**: dibujan la imagen a menor resolución y luego la amplían de forma inteligente, o incluso generan cuadros intermedios. Así se logra mucha calidad con menos trabajo.

?> En un juego, bajar las sombras y los reflejos suele dar muchos fps con poca pérdida visual; bajar la resolución de las texturas solo ayuda si falta VRAM.`,
      form: [["fps aproximados al cambiar de resolución ≈ fps × (píxeles antes ÷ píxeles después)", "Si todo el trabajo depende de los píxeles, de Full HD a 4K (4 veces más) los fps bajan a la cuarta parte."]],
      fig: "pixeles", figTxt: "Al final, todo se convierte en el color de cada píxel.",
      vida: "Muchos juegos permiten ver un contador de fps. Si juegas a 40 fps y quieres 60, prueba primero bajar sombras, reflejos y efectos de posprocesado antes que la resolución.",
      ej: { enun: "Un juego va a 120 fps en Full HD. Si lo pasas a 4K y la GPU es el límite, ¿a cuántos fps irá aproximadamente?", pasos: ["4K tiene 4 veces más píxeles que Full HD.", "Si todo el trabajo es de píxeles, tardará unas 4 veces más por cuadro.", "120 ÷ 4 = 30 fps."], res: "Alrededor de 30 fps (en la práctica, algo más, porque no todo depende de los píxeles)." },
      act: "Usa la calculadora para comparar cuánto ocupa un cuadro Full HD y uno 4K sin comprimir. Si tienes algún juego, activa su contador de fps y prueba dos calidades gráficas distintas.", calc: "C5",
      err: ["Pensar que los fps dependen solo de la tarjeta gráfica.", "Subir todo al máximo y culpar a la computadora por los tirones.", "Confundir los fps del juego con los Hz del monitor."],
      quiz: [
        { t: "om", p: "¿De qué están hechos los objetos 3D de un videojuego?", o: ["De mallas de triángulos", "De fotos pegadas", "De píxeles sueltos", "De texto"], c: 0, e: "Cada esquina es un vértice." },
        { t: "om", p: "¿Qué significa 60 fps?", o: ["60 imágenes por segundo", "60 píxeles", "60 núcleos", "60 GB"], c: 0, e: "Cuadros por segundo." },
        { t: "om", p: "¿Qué etapa decide qué píxeles cubre cada triángulo?", o: ["La rasterización", "La física", "El sonido", "El guardado"], c: 0, e: "Luego se calcula el color de cada píxel." },
        { t: "vf", p: "Pasar de Full HD a 4K multiplica por cuatro el número de píxeles.", c: true, e: "3840 × 2160 frente a 1920 × 1080." },
        { t: "om", p: "¿Qué pieza calcula la física y la posición de los personajes?", o: ["El procesador", "El monitor", "La fuente", "El teclado"], c: 0, e: "La GPU dibuja; la CPU decide qué pasa." }
      ],
      res: ["Los objetos 3D son mallas de triángulos con vértices.", "El procesador decide qué pasa y la GPU dibuja.", "Las etapas son vértices, rasterización, sombreado y efectos.", "60 fps es el estándar de fluidez.", "Resolución, calidad gráfica y procesador afectan los fps."]
    },
    {
      id: "8-5", t: "Más allá de los juegos", d: "Video, diseño 3D e inteligencia artificial.", min: 30,
      preg: "Si no juegas, ¿una tarjeta gráfica potente te sirve de algo?",
      obj: ["Describir usos de la GPU fuera de los juegos.", "Explicar por qué la IA usa GPU."],
      txt: `La GPU nació para los juegos, pero su capacidad de hacer **miles de cuentas a la vez** la volvió útil para muchas otras tareas.

## Video
- **Decodificar:** ver series y videos en alta resolución sin cansar al procesador. Las GPU tienen circuitos dedicados para formatos como H.264, H.265 y AV1.
- **Codificar:** grabar la pantalla, hacer transmisiones en vivo o exportar videos mucho más rápido que con el procesador.
- **Editar:** los programas de edición usan la GPU para aplicar efectos y corrección de color en tiempo real.

## Diseño y 3D
- **Modelado 3D, arquitectura e ingeniería:** mover modelos complejos con fluidez.
- **Renderizado:** calcular imágenes realistas de una escena (películas animadas, visualizaciones de edificios). Una GPU puede reducir horas de render a minutos.

## Inteligencia artificial
Entrenar y usar modelos de **[[inteligencia artificial]]** consiste, sobre todo, en **multiplicar enormes tablas de números** (matrices). Es exactamente el tipo de trabajo paralelo que hace bien una GPU. Por eso:
- Los grandes modelos de IA se entrenan en centros de datos con **miles de GPU**.
- Las GPU modernas tienen núcleos especiales para IA.
- Algunos programas de tu computadora usan la GPU para quitar el ruido de una foto, transcribir audio o generar imágenes (lección 17.5).

## Ciencia
Simulaciones del clima, de moléculas para medicamentos, de terremotos o de galaxias usan GPU. Muchas supercomputadoras modernas están formadas principalmente por GPU.

## Minería de criptomonedas
Durante algunos años se usaron GPU para «minar» criptomonedas, lo que hizo subir mucho sus precios. Hoy esa práctica ha disminuido con GPU, y gasta mucha energía.

## ¿Te conviene?
| Si haces… | Una buena GPU ayuda |
|---|---|
| Solo oficina y navegación | Poco |
| Edición de video o transmisiones | Mucho |
| Diseño 3D, arquitectura | Mucho |
| Fotografía | Algo, sobre todo con filtros de IA |
| Experimentar con IA en tu equipo | Mucho, y con bastante VRAM |

?> Muchos programas permiten activar o desactivar la «aceleración por hardware»: usar la GPU para trabajar más rápido.`,
      fig: "neuronas", figTxt: "La IA multiplica muchas tablas de números: ideal para la GPU.",
      vida: "Las funciones de tu celular que mejoran las fotos de noche, quitan el fondo de una imagen o traducen texto con la cámara usan la GPU o un chip especializado en IA.",
      ej: { enun: "Un video tarda 40 minutos en exportarse con el procesador y la GPU puede codificarlo 8 veces más rápido. ¿Cuánto tarda con la GPU?", pasos: ["Con el procesador: 40 minutos.", "La GPU es 8 veces más rápida: 40 ÷ 8 = 5 minutos."], res: "Unos 5 minutos (a veces con un poco menos de calidad por el mismo tamaño)." },
      act: "Busca en tu navegador o en algún programa de video la opción «aceleración por hardware» y revisa si está activada.",
      err: ["Pensar que la GPU solo sirve para jugar.", "Creer que cualquier tarjeta sirve para IA: suele requerir bastante VRAM.", "Desactivar la aceleración por hardware sin motivo."],
      quiz: [
        { t: "om", p: "¿Por qué la IA usa GPU?", o: ["Porque consiste en muchas multiplicaciones en paralelo", "Porque las GPU son baratas", "Porque no necesita memoria", "Por el color de la tarjeta"], c: 0, e: "Multiplica matrices enormes." },
        { t: "om", p: "¿Qué hace la GPU al ver un video en línea?", o: ["Lo decodifica", "Lo borra", "Lo imprime", "Lo comprime en ZIP"], c: 0, e: "Tiene circuitos dedicados a video." },
        { t: "vf", p: "Muchas supercomputadoras modernas están formadas principalmente por GPU.", c: true, e: "Para simulaciones e IA." },
        { t: "om", p: "¿Qué es el renderizado?", o: ["Calcular imágenes realistas de una escena 3D", "Formatear un disco", "Instalar un programa", "Cargar la batería"], c: 0, e: "La GPU lo acelera mucho." },
        { t: "om", p: "¿Qué significa activar la aceleración por hardware?", o: ["Usar la GPU para trabajar más rápido", "Subir el volumen", "Apagar la pantalla", "Ahorrar disco"], c: 0, e: "El programa delega trabajo a la GPU." }
      ],
      res: ["La GPU decodifica, codifica y edita video.", "Acelera el diseño 3D y el renderizado.", "Es la máquina principal de la inteligencia artificial.", "Se usa en simulaciones científicas.", "Si no juegas, una buena GPU sirve para video, 3D e IA."]
    },
    {
      id: "8-6", t: "Pantallas", d: "Resolución, Hz, paneles IPS, VA y OLED, brillo y tiempo de respuesta.", min: 40,
      preg: "Dos monitores del mismo tamaño y precio parecido se ven muy distintos. ¿En qué se diferencian?",
      obj: ["Explicar cómo forma la pantalla los colores.", "Interpretar resolución, frecuencia y tipo de panel.", "Elegir un monitor según el uso."],
      txt: `La pantalla es la salida más importante de la computadora. Entender sus cifras ayuda a elegir bien.

## Cómo forma los colores
Cada píxel está hecho de tres **[[subpíxel|subpíxeles]]**: uno rojo, uno verde y uno azul. Encendiéndolos con distinta intensidad se mezclan todos los colores ([[RGB]], lección 2.7). Si miras una pantalla con lupa, los verás.

## Resolución y tamaño
La **[[resolución]]** es el número de píxeles. Lo importante es la **densidad**: los mismos píxeles en una pantalla más grande se ven más «gruesos».
| Tamaño de monitor | Resolución recomendada |
|---|---|
| 22–24 pulgadas | Full HD (1920 × 1080) |
| 27 pulgadas | 1440p (2560 × 1440) |
| 32 pulgadas o más | 4K (3840 × 2160) |

## Frecuencia de actualización (Hz)
Cuántas veces por segundo **se renueva** la imagen: 60 Hz es lo común; 120, 144, 165 o 240 Hz se ven mucho más fluidos al mover el mouse o en juegos rápidos. Para aprovecharla, la GPU debe generar suficientes fps. Las tecnologías **G-Sync** y **FreeSync** sincronizan monitor y tarjeta para evitar cortes en la imagen.

## Tipos de panel
| Panel | Ventajas | Desventajas |
|---|---|---|
| IPS | Buenos colores y ángulos de visión | Negros algo grisáceos |
| VA | Buen contraste, negros profundos | Algo de estela en movimiento rápido |
| TN | Rápido y barato | Colores y ángulos pobres |
| [[OLED]] | Cada píxel da su propia luz: negros perfectos, contraste infinito, muy rápido | Más caro; riesgo de marcas si una imagen fija se muestra por mucho tiempo |

Los paneles IPS, VA y TN son LCD: necesitan una **luz trasera** que pasa a través de filtros. Los OLED no la necesitan.

## Otras cifras
- **Brillo** (nits o cd/m²): 250–350 basta en interiores; más para lugares muy iluminados o HDR.
- **Tiempo de respuesta** (ms): lo que tarda un píxel en cambiar de color; menos evita estelas.
- **HDR:** mayor rango entre lo más oscuro y lo más brillante; solo luce bien con brillo alto.
- **Cobertura de color** (sRGB, DCI-P3): importa para fotografía y diseño.

## Cuida tus ojos
Ajusta el brillo al ambiente, usa el **modo nocturno** por la tarde, coloca la pantalla a un brazo de distancia con el borde superior a la altura de los ojos, y aplica la regla **20-20-20**: cada 20 minutos, mira algo a 6 metros durante 20 segundos.

?> En Windows, revisa en Configuración → Pantalla → Configuración avanzada que tu monitor esté a su frecuencia máxima: muchos monitores de 144 Hz trabajan a 60 Hz por omisión.`,
      fig: "subpixeles", figTxt: "Cada píxel tiene tres subpíxeles: rojo, verde y azul.",
      vida: "Si compraste un monitor de 144 Hz y no notas la diferencia, revisa la configuración de pantalla y el cable: a menudo queda en 60 Hz hasta que lo cambias.",
      ej: { enun: "¿Qué monitor conviene para editar fotos en un escritorio de 27 pulgadas: Full HD TN o 1440p IPS?", pasos: ["A 27 pulgadas, Full HD se ve poco nítido; 1440p es lo recomendado.", "Para fotos importan los colores y los ángulos: IPS es mejor que TN.", "Conviene revisar que cubra bien el espacio sRGB."], res: "Un monitor 1440p IPS." },
      act: "Revisa la resolución y la frecuencia de tu pantalla. Después mira tu pantalla con la cámara de tu celular en modo macro o con una lupa para ver los subpíxeles.",
      err: ["Elegir un monitor de 27 pulgadas en Full HD para trabajar con texto.", "Comprar un monitor de alta frecuencia y dejarlo a 60 Hz.", "Mostrar una imagen fija durante horas en un OLED sin protector de pantalla."],
      quiz: [
        { t: "om", p: "¿Qué indican los Hz de un monitor?", o: ["Cuántas veces por segundo se renueva la imagen", "Su tamaño", "Su brillo", "Su peso"], c: 0, e: "60 Hz = 60 veces por segundo." },
        { t: "om", p: "¿Qué panel logra negros perfectos?", o: ["OLED", "TN", "IPS", "VA"], c: 0, e: "Cada píxel produce su propia luz." },
        { t: "om", p: "¿Qué resolución se recomienda para un monitor de 27 pulgadas?", o: ["2560 × 1440", "800 × 600", "1280 × 720", "640 × 480"], c: 0, e: "Para buena nitidez." },
        { t: "vf", p: "Cada píxel de una pantalla está formado por subpíxeles rojo, verde y azul.", c: true, e: "Mezclan luz para formar los colores." },
        { t: "om", p: "¿Qué es la regla 20-20-20?", o: ["Cada 20 minutos, mirar a 6 metros durante 20 segundos", "Tener 20 programas abiertos", "Usar 20 % de brillo", "Comprar 20 pulgadas"], c: 0, e: "Ayuda a descansar la vista." }
      ],
      res: ["Cada píxel tiene subpíxeles rojo, verde y azul.", "La resolución debe ir de acuerdo con el tamaño.", "Más Hz significa imagen más fluida, si la GPU da los fps.", "IPS, VA, TN y OLED tienen ventajas distintas.", "Ajusta el brillo y descansa la vista."]
    },
    {
      id: "8-7", t: "Conectar pantallas", d: "HDMI, DisplayPort y USB-C; dos o más monitores.", min: 30,
      preg: "Tu monitor tiene HDMI y DisplayPort, y tu laptop solo USB-C. ¿Cómo los conectas?",
      obj: ["Distinguir HDMI, DisplayPort y USB-C para video.", "Conectar dos o más monitores.", "Elegir el cable correcto para la resolución y los Hz."],
      txt: `## Los conectores de video
| Conector | Dónde se usa | Notas |
|---|---|---|
| [[HDMI]] | Televisores, monitores, consolas | Lleva imagen y sonido. HDMI 2.0 permite 4K a 60 Hz; HDMI 2.1, 4K a 120 Hz o más |
| [[DisplayPort]] | Monitores de computadora | Muy usado en monitores de alta frecuencia; permite varios monitores en cadena |
| USB-C (con modo DisplayPort o Thunderbolt) | Laptops, tablets | Un solo cable puede llevar video, datos y carga |
| VGA y DVI | Equipos antiguos | VGA es analógico y no lleva sonido |

## ¿Qué cable usar?
- Para **juegos a 144 Hz o más**, usa **DisplayPort** o **HDMI 2.1**: un HDMI antiguo puede limitar a 60 Hz.
- Para el **televisor**, HDMI.
- Para laptops modernas, **USB-C** directo al monitor (si ambos lo admiten) o un adaptador de USB-C a HDMI o DisplayPort.

?> No todo puerto USB-C saca video. Busca el símbolo de DisplayPort (una D) o el rayo de Thunderbolt junto al puerto, o revisa la ficha de tu laptop.

## Varios monitores
Trabajar con dos pantallas aumenta mucho la comodidad: el documento en una y la información en otra.
1. Conecta cada monitor a una salida de la **misma tarjeta gráfica** (o de la laptop).
2. En Windows, presiona **Windows + P** para elegir: duplicar, extender o solo una pantalla.
3. En Configuración → Pantalla, **arrastra** los rectángulos de los monitores para que coincidan con su posición real y elige cuál es la principal.

Si tienes tarjeta gráfica, no mezcles una salida de la placa y una de la tarjeta: muchas veces la placa queda desactivada.

## Estaciones de acoplamiento
Una **base o «dock»** USB-C o Thunderbolt permite conectar a la laptop, con un solo cable, varios monitores, teclado, mouse, red y carga.

## Proyectores y televisores
Para presentar en un proyector o un televisor: conecta HDMI y usa **duplicar** para que todos vean lo mismo, o **extender** si quieres ver tus notas en la laptop. Si la imagen se ve cortada, ajusta la resolución o la opción de «sobrebarrido» del televisor.`,
      fig: "puertos", figTxt: "Conectores de video: HDMI, DisplayPort y USB-C.",
      vida: "En una presentación escolar, la combinación Windows + P te salva: eliges «Duplicar» para que el proyector muestre lo mismo que tu laptop.",
      ej: { enun: "Tienes una PC con tarjeta gráfica (3 DisplayPort y 1 HDMI) y quieres usar un monitor de 165 Hz y un televisor. ¿Cómo conectas?", pasos: ["Monitor de 165 Hz: por DisplayPort a la tarjeta gráfica.", "Televisor: por HDMI a la tarjeta gráfica.", "Windows + P → Extender.", "Ajusta la frecuencia del monitor a 165 Hz en la configuración avanzada."], res: "Ambos a la tarjeta gráfica: monitor por DisplayPort, televisor por HDMI." },
      act: "Si tienes una segunda pantalla o un televisor, conéctalo y prueba las opciones de Windows + P (o las de tu sistema). Revisa qué puertos de video tiene tu equipo.",
      err: ["Conectar un monitor de alta frecuencia con un HDMI antiguo.", "Suponer que cualquier USB-C saca video.", "Conectar un monitor a la placa y otro a la tarjeta gráfica."],
      quiz: [
        { t: "om", p: "¿Qué conector lleva imagen y sonido y se usa en televisores?", o: ["HDMI", "VGA", "RJ45", "SATA"], c: 0, e: "HDMI es el estándar de los televisores." },
        { t: "om", p: "¿Qué atajo de Windows elige entre duplicar y extender pantallas?", o: ["Windows + P", "Ctrl + C", "Alt + F4", "Windows + L"], c: 0, e: "P de proyectar." },
        { t: "vf", p: "Todos los puertos USB-C sacan video.", c: false, e: "Busca el símbolo de DisplayPort o Thunderbolt." },
        { t: "om", p: "¿Qué cable conviene para un monitor de 144 Hz?", o: ["DisplayPort o HDMI 2.1", "VGA", "Un HDMI muy antiguo", "Un cable USB 2.0"], c: 0, e: "Los antiguos pueden limitar a 60 Hz." },
        { t: "om", p: "¿Qué hace una estación de acoplamiento (dock)?", o: ["Conecta varios aparatos a la laptop con un solo cable", "Enfría la laptop", "Carga el celular inalámbricamente", "Guarda respaldos"], c: 0, e: "Monitores, red, teclado y carga." }
      ],
      res: ["HDMI, DisplayPort y USB-C son los conectores de video actuales.", "Para alta frecuencia, usa DisplayPort o HDMI 2.1.", "No todo USB-C saca video.", "Para varios monitores, conéctalos a la misma GPU y usa Windows + P.", "Un dock conecta todo a la laptop con un cable."]
    },
    {
      id: "8-8", t: "Cómo elegir una tarjeta gráfica", d: "Según el uso y la fuente; el «cuello de botella» explicado sin mitos.", min: 35,
      preg: "¿Conviene comprar la tarjeta gráfica más cara que puedas?",
      obj: ["Elegir una tarjeta gráfica según resolución y uso.", "Revisar compatibilidad física y eléctrica.", "Explicar qué es un cuello de botella."],
      txt: `La tarjeta gráfica suele ser la pieza más cara de una PC de juegos. Elegirla bien evita gastar de más… o de menos.

## 1. Define tu objetivo
La pregunta clave: **¿a qué resolución y cuántos fps quieres jugar?**
| Objetivo | Gama orientativa |
|---|---|
| Full HD a 60 fps, calidad media-alta | Gama de entrada o media |
| Full HD a 144 fps o 1440p a 60–100 fps | Gama media o media-alta |
| 4K o trazado de rayos alto | Gama alta |

Consulta **pruebas de rendimiento** en reseñas independientes con los juegos que te interesan, a tu resolución.

## 2. VRAM suficiente
8 GB para Full HD, 12 GB para 1440p, 16 GB o más para 4K, edición pesada o IA (lección 8.3).

## 3. Compatibilidad física y eléctrica
- **Largo** de la tarjeta frente al espacio del gabinete, y **grosor** (ranuras que ocupa).
- **Conectores de energía** que pide (8 pines, 16 pines) y que la fuente los tenga.
- **Potencia de la fuente** recomendada por el fabricante (usa la [calculadora C3](#/calculadora/C3)).
- Una ranura PCIe x16 libre.

## 4. El cuello de botella, sin mitos
Un **[[cuello de botella]]** es la pieza más lenta, la que limita a las demás, como el cuello estrecho de una botella que limita cuánta agua sale.
- Si la **GPU** está al 100 % y el procesador va sobrado, el límite es la GPU: es lo normal y deseable en juegos.
- Si el **procesador** está al 100 % (o un núcleo) y la GPU va al 50 %, el procesador no prepara los cuadros a tiempo: la GPU espera.

Siempre hay alguna pieza que limita; no es un defecto. Lo que conviene evitar es un **desequilibrio grande**: una tarjeta de gama alta con un procesador muy antiguo, o al revés. A resoluciones altas (1440p, 4K) el trabajo recae más en la GPU; en Full HD con muchos fps, el procesador pesa más.

## 5. Otras consideraciones
- **Consumo y ruido:** una tarjeta más eficiente calienta menos el cuarto y la factura.
- **Funciones:** escalado con IA, codificadores de video, controladores estables.
- **Nueva o usada:** las usadas pueden ser buena compra, pero pide pruebas y revisa la garantía.

## Recomendación general
Para una PC de juegos, una regla común es dedicar a la tarjeta gráfica entre **un tercio y dos quintos** del presupuesto de la torre ([calculadora C7](#/calculadora/C7)), y elegir un procesador de gama media reciente.

?> Antes de culpar a la tarjeta gráfica por pocos fps, revisa que el monitor esté conectado a ella, que tenga sus cables de energía y que sus controladores estén actualizados.`,
      fig: "compat", figTxt: "La tarjeta gráfica debe caber en el gabinete y la fuente debe alimentarla.",
      vida: "En el Administrador de tareas puedes ver el uso de la CPU y la GPU mientras juegas: así descubres cuál es el cuello de botella de tu equipo.",
      ej: { enun: "En un juego, la GPU va al 55 % y un núcleo del procesador al 100 %, con 70 fps. ¿Qué pasa y qué harías?", pasos: ["La GPU está esperando: el límite es el procesador (un núcleo saturado).", "Subir la resolución o la calidad gráfica casi no bajará los fps: la GPU tiene margen.", "Para más fps habría que un procesador más rápido o reducir opciones que cargan al procesador (como la distancia de dibujado o la cantidad de personajes)."], res: "Cuello de botella del procesador: aprovecha el margen de la GPU subiendo calidad gráfica." },
      act: "Con la calculadora de la fuente, calcula qué potencia necesitaría tu PC con una tarjeta de 200 W y con una de 320 W.", calc: "C3",
      err: ["Comprar la tarjeta más cara sin pensar en la resolución de tu monitor.", "Olvidar la fuente de poder y los conectores.", "Obsesionarse con el cuello de botella: siempre hay una pieza que limita."],
      quiz: [
        { t: "om", p: "¿Cuál es la pregunta clave para elegir una tarjeta gráfica?", o: ["A qué resolución y cuántos fps quieres jugar", "De qué color es", "Cuántas luces tiene", "Qué tan pesada es"], c: 0, e: "Define la gama necesaria." },
        { t: "om", p: "¿Qué es un cuello de botella?", o: ["La pieza más lenta, que limita a las demás", "Un tipo de cable", "Una botella de pasta térmica", "Un virus"], c: 0, e: "Siempre hay alguna." },
        { t: "vf", p: "Que la GPU esté al 100 % mientras juegas es normal.", c: true, e: "Significa que se aprovecha toda." },
        { t: "om", p: "¿Qué debes revisar de la fuente al comprar una tarjeta gráfica?", o: ["Potencia y conectores de energía", "El color", "El número de USB", "La marca del mouse"], c: 0, e: "Usa la calculadora C3." },
        { t: "om", p: "A resoluciones altas como 4K, el trabajo recae más en…", o: ["La GPU", "El teclado", "La pila CMOS", "El disco duro"], c: 0, e: "Hay muchos más píxeles que calcular." }
      ],
      res: ["Elige la tarjeta según tu resolución y los fps que buscas.", "Asegura VRAM suficiente para tu uso.", "Revisa largo, conectores de energía y potencia de la fuente.", "Un cuello de botella es la pieza que limita; siempre hay una.", "Evita desequilibrios grandes entre procesador y tarjeta gráfica."]
    }
  ]
});
