// M7. Aprendizaje profundo: visión, voz y secuencias
registrarModulo({
  id: "m7", n: 7, nivel: 2, titulo: "Aprendizaje profundo: visión, voz y secuencias", quizMin: 25, quizN: 15,
  objetivo: "Explicar cómo una red «ve» imágenes, reconoce voz y procesa secuencias, y qué hardware lo hace posible.",
  clave: "aprendizaje profundo vision convolucional cnn deteccion segmentacion voz espectrograma recurrente rnn lstm transferencia gpu tpu chips",
  labs: ["L13", "L14"], calcs: [],
  actividades: ["Dibuja una casa en el [laboratorio de convolución](#/lab/L13) y compara los filtros de bordes verticales y horizontales.", "Prueba el [reconocedor de dígitos](#/lab/L14) con 10 dígitos escritos a mano y anota cuántos acierta."],
  evaluacion: "Quiz de 15 preguntas (25 min). Se aprueba con el 70 %. Al aprobar todos los quizzes de M4 a M7 obtienes el certificado del Nivel 2.",
  extra: [
    { t: "emp", p: "Relaciona cada tarea de visión con su salida.", pares: [["Clasificación", "Una etiqueta para toda la imagen"], ["Detección", "Cajas alrededor de cada objeto"], ["Segmentación", "Una etiqueta por cada píxel"]], e: "De menos a más detalle.", lec: "7-4" },
    { t: "om", p: "¿Qué tipo de red domina hoy tanto en lenguaje como, cada vez más, en visión?", o: ["Transformer", "Perceptrón de una capa", "Árbol de decisión", "k-medias"], c: 0, e: "Los transformers también se usan para imágenes (Vision Transformer).", lec: "7-6" }
  ],
  lecciones: [
    {
      id: "7-1", t: "Qué hace «profunda» a una red", d: "Muchas capas y características jerárquicas.", min: 30, k: "profundo deep learning capas jerarquia",
      preg: "¿Por qué el «aprendizaje profundo» se llama así? ¿Es más «profundo» en el sentido de más sabio?",
      obj: ["Definir aprendizaje profundo.", "Explicar las características jerárquicas.", "Compararlo con el aprendizaje automático clásico."],
      txt: `**Aprendizaje profundo** (deep learning) = aprendizaje con redes neuronales de **muchas capas**. «Profundo» se refiere al número de capas, no a la sabiduría.

## Jerarquía de características
Cada capa construye sobre la anterior:
| Imágenes | Voz | Texto |
|---|---|---|
| Bordes | Frecuencias | Letras o tokens |
| Texturas y esquinas | Fonemas | Palabras |
| Partes (ojos, ruedas) | Sílabas | Frases |
| Objetos completos | Palabras | Significado |

## La gran diferencia con el método clásico
- **Clásico**: una persona diseña las características («cuenta los bordes», «mide el tono de voz») y el modelo solo aprende a combinarlas. Diseñar buenas características era el trabajo más difícil.
- **Profundo**: la red **aprende las características sola** a partir de los datos crudos (píxeles, audio, texto).

## ¿Cuántas capas?
AlexNet (2012) tenía 8 capas. ResNet (2015) llegó a 152 gracias a las **conexiones residuales**, que dejan pasar la señal «saltando» capas y evitan que el aprendizaje se atore. Los grandes modelos de lenguaje actuales apilan decenas o más de cien bloques de transformer.

## Lo que necesita
Muchos datos, mucho cómputo (GPU) y técnicas de entrenamiento cuidadosas. A cambio, logra resultados que antes parecían imposibles en visión, voz y lenguaje.`,
      clave: "Aprendizaje **profundo** = redes con **muchas capas** que **aprenden sus propias características** en jerarquía (bordes → partes → objetos), en vez de que una persona las diseñe.",
      ej: `**Reconocer un gato, clásico frente a profundo.**
1. Clásico: un experto programa detectores de «orejas puntiagudas», «bigotes» y «textura de pelo»; un modelo combina esas medidas. Falla con un gato de espaldas.
2. Profundo: se le dan 100 000 fotos etiquetadas; la red aprende sola qué bordes, texturas y formas importan, incluidos los de un gato de espaldas.
3. Resultado: el profundo generaliza mejor, pero necesita muchos más datos y cómputo.`,
      real: "Las conexiones residuales de ResNet (Microsoft Research, 2015) están entre las ideas más influyentes del aprendizaje profundo: los transformers de los chatbots también las usan.",
      aba: "Una app que reconoce billetes falsos con la cámara del celular usa aprendizaje profundo: nadie le programó cada detalle de seguridad del billete; los aprendió de miles de fotos.",
      mitos: ["«Profundo significa que entiende profundamente.» Solo significa muchas capas.", "«El aprendizaje profundo reemplazó todo lo demás.» Con datos en tabla, los métodos clásicos siguen siendo excelentes."],
      act: ["Elige una tarea (reconocer frutas maduras, entender una orden de voz) y describe qué detectaría cada nivel de una red profunda, de lo simple a lo complejo.", "Frutas: colores y bordes → manchas y brillo → forma de la fruta → «plátano maduro». La idea clave es que nadie programa esos niveles: emergen del entrenamiento."],
      quiz: [
        { t: "om", p: "«Profundo» en aprendizaje profundo se refiere a…", o: ["Muchas capas", "Mucha sabiduría", "Mucho texto", "Mucho tiempo"], c: 0, e: "Es el número de capas." },
        { t: "om", p: "La gran ventaja del aprendizaje profundo es que…", o: ["Aprende sus propias características", "No necesita datos", "Es siempre explicable", "Funciona sin electricidad"], c: 0, e: "Ya no hay que diseñarlas a mano." },
        { t: "vf", p: "Las conexiones residuales ayudan a entrenar redes muy profundas.", c: true, e: "Dejan pasar la señal saltando capas." },
        { t: "om", p: "En una red de visión, el orden típico de lo que detectan las capas es…", o: ["Objetos → partes → bordes", "Bordes → partes → objetos", "Al azar", "Solo colores"], c: 1, e: "De lo simple a lo complejo." },
        { t: "om", p: "¿Cuántas capas tenía AlexNet?", o: ["8", "152", "1", "1 000"], c: 0, e: "ResNet llegó a 152." }
      ],
      res: ["Aprendizaje profundo = redes de muchas capas.", "Las capas forman una jerarquía de características.", "La red aprende sus características sola.", "Las conexiones residuales permiten mucha profundidad.", "Necesita muchos datos y cómputo."]
    },
    {
      id: "7-2", t: "Cómo ve una computadora", d: "Píxeles, bordes y texturas.", min: 35, e: true, k: "vision por computadora pixeles bordes reconocimiento",
      preg: "Para ti es obvio que una foto muestra a tu perro. ¿Por qué para una computadora fue tan difícil durante décadas?",
      obj: ["Explicar por qué la visión por computadora es difícil.", "Describir el reto de la variación (luz, ángulo, tamaño).", "Conocer las principales aplicaciones de visión."],
      txt: `Para la computadora una foto es una tabla de millones de números (lección 3.2). El reto es pasar de esos números a «es un perro».

## Por qué es difícil
El mismo perro produce números totalmente distintos si cambia:
- La **iluminación** (de día, de noche, con flash).
- El **ángulo** y la **pose** (de frente, de lado, acostado).
- El **tamaño** y la **posición** en la imagen.
- Lo que lo **tapa** parcialmente (una mesa, otra persona).
- El **fondo**.

Escribir reglas para todo eso es imposible. Por eso la visión avanzó tan poco con reglas y tanto con aprendizaje profundo.

## Las pistas que usa una red
1. **Bordes**: cambios bruscos de brillo entre píxeles vecinos.
2. **Texturas**: patrones que se repiten (pelo, madera, tela).
3. **Formas y partes**: combinaciones de bordes.
4. **Contexto**: un objeto redondo naranja en una canasta de fruta probablemente es una naranja.

## Aplicaciones
- Desbloqueo facial y organización de fotos.
- Lectura de textos en imágenes (OCR): facturas, placas, documentos.
- Control de calidad en fábricas.
- Medicina: apoyo en radiografías, retina y piel.
- Agricultura: detectar plagas o fruta madura.
- Autos y robots (módulo 15).

## Un límite importante
Las redes de visión pueden fijarse en detalles que no esperamos (la nieve en la foto del lobo) y fallar con imágenes muy distintas a las de su entrenamiento: otra cámara, otra región, otro tono de piel.`,
      clave: "Una foto son millones de números que cambian con la luz, el ángulo y el fondo. Por eso **la visión no se resolvió con reglas**, sino con redes que aprenden bordes, texturas y formas de muchos ejemplos.",
      ej: `**Detectar un borde con números.** Fila de 6 píxeles: 20, 22, 21, 200, 205, 203.
1. Restar cada píxel a su vecino: 2, −1, 179, 5, −2.
2. El salto de 179 marca un **borde** entre el 3.er y el 4.º píxel (de oscuro a claro).
3. Un filtro de convolución (lección 7.3) hace esta resta en toda la imagen, en horizontal y vertical.`,
      real: "Un estudio de 2018 (Gender Shades, de Joy Buolamwini y Timnit Gebru) encontró que sistemas comerciales de análisis facial se equivocaban mucho más con mujeres de piel oscura que con hombres de piel clara, por datos de entrenamiento poco representativos.",
      aba: "Las apps que leen facturas de proveedores funcionan mejor con fotos bien iluminadas, derechas y sin sombras. Doña Mary aprendió a tomar la foto sobre una mesa con luz de día.",
      mitos: ["«La computadora ve como nosotros.» Analiza números y patrones estadísticos.", "«Si reconoce bien en una prueba, reconoce bien en todas partes.» Depende de qué tan parecidas sean las imágenes nuevas."],
      act: ["Toma 5 fotos del mismo objeto cambiando luz, ángulo, distancia y fondo. Pruébalas en una app de reconocimiento de objetos o en el buscador por imagen de tu celular.", "Verás que algunas condiciones (contraluz, objeto muy pequeño o tapado) confunden al sistema. Eso muestra lo difícil de la variación."],
      quiz: [
        { t: "om", p: "¿Por qué fue difícil la visión por computadora con reglas?", o: ["Porque los números de una foto cambian mucho con la luz, el ángulo y el fondo", "Porque no había cámaras", "Porque las fotos no tienen números", "No fue difícil"], c: 0, e: "La variación es enorme." },
        { t: "om", p: "Un borde en una imagen es…", o: ["Un cambio brusco de brillo entre píxeles vecinos", "El marco de la foto", "Un color", "Un archivo"], c: 0, e: "Se detecta restando píxeles vecinos." },
        { t: "om", p: "Leer el texto de una factura fotografiada es…", o: ["OCR (reconocimiento de caracteres)", "Síntesis de voz", "Agrupamiento", "Refuerzo"], c: 0, e: "Reconocimiento óptico de caracteres." },
        { t: "vf", p: "Un sistema de visión puede fallar más con grupos poco representados en sus datos.", c: true, e: "Como mostró el estudio Gender Shades." },
        { t: "om", p: "El contexto ayuda a una red de visión porque…", o: ["Los objetos suelen aparecer en ciertos lugares", "Borra el fondo", "Cambia los colores", "No ayuda"], c: 0, e: "Una naranja en una canasta de fruta." }
      ],
      res: ["Una foto son millones de números.", "La variación (luz, ángulo, fondo) hace imposible usar reglas.", "Las redes aprenden bordes, texturas, formas y contexto.", "Hay aplicaciones en celulares, fábricas, medicina y campo.", "Los datos poco representativos causan errores desiguales."]
    },
    {
      id: "7-3", t: "Redes convolucionales", d: "Filtros que recorren la imagen.", min: 45, e: true, lab: "L13", k: "convolucional cnn filtro kernel pooling",
      preg: "¿Cómo puede una red buscar el mismo patrón (un ojo, una rueda) en cualquier lugar de la foto?",
      obj: ["Explicar qué hace un filtro de convolución.", "Calcular una convolución pequeña a mano.", "Describir la estructura de una red convolucional."],
      txt: `Una **red convolucional** (CNN) usa **filtros** pequeños (por ejemplo de 3 × 3 números) que **recorren** toda la imagen. En cada posición, el filtro multiplica sus números por los píxeles que tiene debajo y suma todo. El resultado es una nueva imagen que resalta donde aparece el patrón del filtro: un **mapa de características**.

## Ventajas sobre una red densa
- **Pesos compartidos**: el mismo filtro (9 pesos) se usa en toda la imagen. Una capa densa sobre una foto de 1 000 × 1 000 necesitaría millones de pesos por neurona.
- **Detecta en cualquier lugar**: si aprende a detectar un ojo, lo encuentra arriba, abajo o al centro.
- **Respeta la vecindad**: los píxeles cercanos se analizan juntos.

## Estructura típica
1. **Convolución** con muchos filtros (cada uno detecta un patrón).
2. **ReLU**.
3. **Reducción** (*pooling*): se queda con el valor máximo de cada zona de 2 × 2, para hacer la imagen más pequeña y tolerar pequeños desplazamientos.
4. Repetir varias veces: los filtros de capas profundas detectan patrones cada vez más complejos.
5. Al final, capas densas que clasifican.

## Los filtros se aprenden
Nadie escribe los números de los filtros: se aprenden con retropropagación. Las primeras capas terminan pareciéndose a detectores de bordes, algo que también ocurre en la corteza visual de los mamíferos según estudios clásicos de Hubel y Wiesel.

## Hoy
Las CNN dominaron la visión de 2012 a ~2020. Desde entonces los **transformers de visión** compiten y a menudo las superan con muchos datos, aunque las CNN siguen muy usadas, sobre todo en dispositivos pequeños.`,
      clave: "Una **red convolucional** pasa **filtros pequeños** por toda la imagen para detectar patrones en cualquier lugar, con **pocos pesos compartidos**. Los filtros se aprenden solos.",
      ej: `**Convolución a mano.** Zona de 3 × 3 píxeles (0 = negro, 1 = blanco) y filtro de bordes verticales:
| Zona | | | Filtro | | |
|---|---|---|---|---|---|
| 0 | 0 | 1 | −1 | 0 | 1 |
| 0 | 0 | 1 | −2 | 0 | 2 |
| 0 | 0 | 1 | −1 | 0 | 1 |
1. Multiplica celda por celda: columna izquierda 0, centro 0, derecha 1·1 + 1·2 + 1·1 = 4.
2. Suma = **4**: valor alto → hay un borde vertical (de oscuro a claro).
3. Sobre una zona toda negra el resultado sería 0: no hay borde.`,
      dentro: "En el laboratorio de abajo dibuja algo (o pulsa «Dibujar una casa») y cambia de filtro: los bordes verticales resaltan las paredes; los horizontales, el piso y el techo.",
      real: "LeNet-5 (Yann LeCun, 1998) fue una de las primeras CNN exitosas: leía dígitos escritos a mano en cheques. Su estructura de convolución, reducción y capas densas sigue siendo la base de muchas redes.",
      aba: "Una app que cuenta cuántas latas hay en un anaquel a partir de una foto usa capas convolucionales que detectan bordes de latas, luego tapas y etiquetas, y al final latas completas.",
      mitos: ["«Los filtros los diseña un ingeniero.» Se aprenden durante el entrenamiento.", "«Las CNN ya no se usan.» Siguen siendo muy comunes, sobre todo en celulares y cámaras."],
      act: ["Calcula la convolución del ejemplo con el filtro de bordes horizontales (−1 −2 −1 / 0 0 0 / 1 2 1) sobre la misma zona.", "Fila de arriba: −1·0 − 2·0 − 1·1 = −1; fila de abajo: 0 + 0 + 1·1 = 1. Suma = 0: no hay borde horizontal, solo vertical."],
      quiz: [
        { t: "om", p: "En una red convolucional, un filtro…", o: ["Recorre la imagen buscando un patrón", "Borra la imagen", "Cambia el formato", "Es una etiqueta"], c: 0, e: "Multiplica y suma en cada posición." },
        { t: "om", p: "Una ventaja de compartir pesos es…", o: ["Muchos menos parámetros y detectar el patrón en cualquier lugar", "Más colores", "Fotos más grandes", "Ninguna"], c: 0, e: "El mismo filtro sirve en toda la imagen." },
        { t: "om", p: "El pooling (reducción) sirve para…", o: ["Hacer la imagen más pequeña y tolerar desplazamientos", "Agregar ruido", "Colorear", "Etiquetar"], c: 0, e: "Toma el máximo de cada zona." },
        { t: "vf", p: "Los números de los filtros se aprenden con retropropagación.", c: true, e: "No se escriben a mano." },
        { t: "om", p: "¿Qué CNN leía dígitos en cheques a finales de los noventa?", o: ["LeNet-5", "GPT-2", "AlphaGo", "ELIZA"], c: 0, e: "De Yann LeCun." }
      ],
      res: ["Las CNN usan filtros pequeños que recorren la imagen.", "Comparten pesos y detectan patrones en cualquier lugar.", "Estructura: convolución, ReLU, reducción, repetir, capas densas.", "Los filtros se aprenden solos.", "Hoy compiten con transformers de visión."]
    },
    {
      id: "7-4", t: "Clasificar, detectar y segmentar", d: "Del «es un gato» al «aquí está cada gato».", min: 40, lab: "L14", k: "clasificacion deteccion segmentacion yolo cajas",
      preg: "No es lo mismo saber que en la foto hay perros que saber dónde está cada uno. ¿Qué cambia?",
      obj: ["Distinguir clasificación, detección y segmentación.", "Reconocer aplicaciones de cada una.", "Probar un clasificador de dígitos."],
      txt: `## Tres niveles de detalle
| Tarea | Pregunta | Salida |
|---|---|---|
| **Clasificación** | ¿Qué hay en la imagen? | Una etiqueta: «perro» |
| **Detección** | ¿Qué objetos hay y dónde? | Cajas con etiqueta: «perro aquí, gato allá» |
| **Segmentación** | ¿A qué objeto pertenece cada píxel? | Un mapa coloreado píxel por píxel |

## Detección
Los detectores modernos (como la familia **YOLO**, *You Only Look Once*, desde 2015) analizan la imagen una vez y proponen cajas con su probabilidad. Son tan rápidos que funcionan en video en tiempo real, incluso en celulares.

## Segmentación
Se usa cuando importa la forma exacta: separar el fondo en videollamadas, medir un tumor en una tomografía, saber qué parte de la calle es transitable. En 2023, Meta presentó **Segment Anything**, un modelo que segmenta casi cualquier objeto con solo un clic.

## Otras tareas de visión
- **Estimación de pose**: ubicar las articulaciones de una persona.
- **Reconocimiento facial**: identificar a una persona (con fuertes implicaciones de privacidad).
- **Seguimiento**: seguir un objeto a lo largo de un video.

## Medir la calidad
En detección se mide cuánto se traslapan las cajas predichas con las reales (*IoU*, intersección sobre unión) y la precisión promedio.`,
      clave: "**Clasificar** dice qué hay; **detectar** dice qué y dónde (cajas); **segmentar** asigna cada píxel a un objeto. Más detalle = más utilidad y más costo.",
      ej: `**Elegir la tarea para un problema del abarrotes.**
1. «¿Hay fruta podrida en esta caja?» → **clasificación** (sí/no).
2. «¿Cuántas latas quedan en el anaquel?» → **detección** (contar cajas).
3. «¿Qué porcentaje del anaquel está vacío?» → **segmentación** (medir áreas).`,
      dentro: "El laboratorio de abajo es un clasificador simple: dibuja un dígito y verás la probabilidad para cada número. No detecta ni segmenta: solo responde «qué dígito es».",
      real: "Las cajas de autoservicio de algunas cadenas detectan con cámaras qué productos se colocan en la báscula (como fruta suelta) y sugieren el producto al cliente.",
      aba: "Con un detector en el celular, Doña Mary podría tomar una foto del anaquel de refrescos y obtener el conteo por marca. Hoy existen apps de inventario con esa función, aunque conviene verificar los conteos.",
      mitos: ["«Si clasifica bien, también sabe dónde está el objeto.» Clasificar y localizar son tareas distintas.", "«La segmentación es solo un recorte bonito.» Es clave en medicina y conducción autónoma."],
      act: ["Dibuja en el laboratorio los 10 dígitos con tu letra. Anota cuáles reconoce y cuáles confunde.", "Suele confundir pares parecidos (1 y 7, 3 y 8, 5 y 6) y letras muy inclinadas. Es un clasificador lineal entrenado con tipografías, no con letra a mano: muestra cómo los datos de entrenamiento limitan al modelo."],
      quiz: [
        { t: "om", p: "Dibujar cajas alrededor de cada auto en una foto es…", o: ["Clasificación", "Detección", "Segmentación", "Regresión"], c: 1, e: "Ubica cada objeto con una caja." },
        { t: "om", p: "Separar el fondo de una persona en una videollamada usa…", o: ["Segmentación", "Clasificación", "Naive Bayes", "k-medias"], c: 0, e: "Asigna cada píxel a persona o fondo." },
        { t: "om", p: "YOLO es una familia de modelos de…", o: ["Detección de objetos", "Lenguaje", "Voz", "Recomendación"], c: 0, e: "You Only Look Once." },
        { t: "vf", p: "La clasificación indica dónde está el objeto en la imagen.", c: false, e: "Solo indica qué hay." },
        { t: "om", p: "Contar latas en un anaquel requiere sobre todo…", o: ["Detección", "Traducción", "Síntesis de voz", "Clasificación de toda la imagen"], c: 0, e: "Hay que ubicar cada lata." }
      ],
      res: ["Clasificación: qué hay.", "Detección: qué hay y dónde (cajas).", "Segmentación: a qué objeto pertenece cada píxel.", "Hay modelos rápidos para video en tiempo real.", "Elige la tarea según la decisión que necesitas tomar."]
    },
    {
      id: "7-5", t: "Reconocimiento de voz", d: "Del sonido al espectrograma y al texto.", min: 35, k: "voz audio espectrograma transcripcion whisper dictado",
      preg: "Le dictas un mensaje al celular y lo escribe casi perfecto. ¿Qué pasos ocurren?",
      obj: ["Describir los pasos del reconocimiento de voz.", "Explicar qué es un espectrograma.", "Reconocer los límites con acentos y ruido."],
      txt: `## Del aire al texto
1. **Captura**: el micrófono convierte la vibración del aire en números (miles de muestras por segundo).
2. **Espectrograma**: el audio se corta en ventanas de unos 25 milisegundos y se calcula qué frecuencias suenan en cada una. El resultado es una «imagen» del sonido: tiempo en un eje, frecuencia en otro, intensidad como brillo.
3. **Modelo acústico**: una red (convolucional, recurrente o transformer) reconoce sonidos del habla.
4. **Modelo de lenguaje**: decide qué palabras tienen sentido. «Ola k ase» y «hola, ¿qué hace?» suenan igual; el contexto decide.
5. **Texto**: con puntuación y mayúsculas.

Los sistemas modernos de **extremo a extremo** hacen los pasos 3 a 5 en una sola red entrenada con cientos de miles de horas de audio transcrito.

## Síntesis de voz (al revés)
El texto se convierte en voz con redes que generan el audio. Hoy suenan muy naturales y pueden **clonar** voces con pocos segundos de muestra (lección 11.5).

## Retos
- **Ruido**: música, tráfico, varias personas hablando.
- **Acentos y variantes**: modelos entrenados con poco español de cierta región se equivocan más.
- **Palabras raras**: nombres propios, marcas, términos locales.
- **Privacidad**: los asistentes que «escuchan» siempre plantean dudas sobre qué se graba y quién lo oye.`,
      clave: "El reconocimiento de voz convierte el audio en un **espectrograma** y una red lo transforma en texto usando el **contexto** para elegir palabras. Falla más con ruido, acentos poco representados y nombres raros.",
      ej: `**Por qué importa el contexto.** El sistema oye algo como «baca».
1. Acústicamente puede ser «vaca» o «baca» (portaequipajes).
2. Si la frase es «la ___ da leche», el modelo de lenguaje elige **vaca**.
3. Si es «subimos la maleta a la ___ del coche», elige **baca**.
4. El sonido es el mismo: decide la probabilidad del texto completo.`,
      real: "Whisper (OpenAI, 2022) se entrenó con unas 680 000 horas de audio de internet en muchos idiomas y se publicó con pesos abiertos. Mostró gran robustez a ruido y acentos, aunque con más errores en idiomas y variantes con menos datos.",
      aba: "Doña Mary recibe audios de clientes con pedidos. Una función de transcripción le permite leerlos rápido, pero revisa los nombres de productos («Maseca», «Zuko») que el sistema a veces confunde.",
      mitos: ["«El reconocimiento de voz entiende lo que dices.» Transcribe; entender es otra tarea.", "«Funciona igual de bien con todos los acentos.» Depende de los datos de entrenamiento."],
      act: ["Dicta el mismo mensaje al celular en un lugar silencioso, con música y hablando rápido. Compara los errores.", "Con ruido y velocidad aumentan los errores, sobre todo en nombres y números. Para pedidos importantes, conviene que el cliente confirme por escrito."],
      quiz: [
        { t: "om", p: "Un espectrograma muestra…", o: ["Qué frecuencias suenan en cada momento", "El precio del audio", "Una foto del micrófono", "El texto final"], c: 0, e: "Es una «imagen» del sonido." },
        { t: "om", p: "El modelo de lenguaje en el reconocimiento de voz sirve para…", o: ["Elegir las palabras que tienen sentido en contexto", "Grabar el audio", "Subir el volumen", "Nada"], c: 0, e: "Resuelve ambigüedades." },
        { t: "vf", p: "El ruido de fondo puede aumentar los errores de transcripción.", c: true, e: "Es uno de los principales retos." },
        { t: "om", p: "Whisper se entrenó con aproximadamente…", o: ["680 000 horas de audio", "10 horas", "1 canción", "Ningún audio"], c: 0, e: "Audio multilingüe de internet." },
        { t: "om", p: "La síntesis de voz hace…", o: ["Texto → voz", "Voz → texto", "Imagen → texto", "Voz → imagen"], c: 0, e: "Es el proceso inverso." }
      ],
      res: ["Audio → números → espectrograma → red → texto.", "El contexto del lenguaje elige entre palabras que suenan igual.", "Los modelos de extremo a extremo hacen todo en una red.", "La síntesis convierte texto en voz y puede clonar voces.", "Ruido, acentos y nombres raros causan errores."]
    },
    {
      id: "7-6", t: "Secuencias y redes recurrentes", d: "Memoria de corto plazo y sus límites.", min: 40, k: "secuencias recurrente rnn lstm memoria series de tiempo",
      preg: "Para entender una frase necesitas recordar las palabras anteriores. ¿Cómo «recuerda» una red?",
      obj: ["Explicar qué es una secuencia y por qué requiere memoria.", "Describir las redes recurrentes y LSTM.", "Entender por qué fueron reemplazadas por transformers."],
      txt: `Una **secuencia** es una serie de datos en orden: palabras en una frase, notas en una canción, ventas día a día, pasos de un sensor. El significado depende del **orden** y del **contexto previo**.

## Redes recurrentes (RNN)
Procesan la secuencia **un elemento a la vez** y mantienen un **estado oculto** (una memoria) que se actualiza en cada paso:

> memoria nueva = f(memoria anterior, elemento actual)

Así, al leer «el gato que perseguía al ratón **estaba**…», la memoria lleva información de «gato».

## El problema: olvidan
Con secuencias largas, la información del principio se diluye (el gradiente se desvanece al retropropagar por muchos pasos). En 1997 **Hochreiter y Schmidhuber** propusieron las **LSTM** (memoria de corto y largo plazo), con «compuertas» que deciden qué recordar, qué olvidar y qué sacar. Las LSTM dominaron la traducción y la voz alrededor de 2014–2017.

## Por qué las reemplazaron los transformers
1. **Lentitud**: procesar uno por uno no aprovecha el paralelismo de las GPU.
2. **Memoria limitada**: aun con LSTM, relacionar palabras muy lejanas es difícil.

El transformer (módulo 9) mira **todas las posiciones a la vez** con atención, y se entrena mucho más rápido.

## Series de tiempo
Para pronosticar ventas o demanda eléctrica se usan desde métodos estadísticos clásicos (promedios móviles, modelos ARIMA) hasta redes y transformers. Con pocos datos, los métodos simples suelen ser difíciles de superar.`,
      clave: "Las **secuencias** necesitan memoria del contexto. Las **redes recurrentes** (y las **LSTM**) leen paso a paso con una memoria interna, pero son lentas y olvidan; los **transformers** las reemplazaron.",
      ej: `**Memoria paso a paso.** Una RNN muy simple suma la memoria anterior × 0,5 más la venta del día: m = 0,5·m + venta.
1. Día 1: venta 10 → m = 0 + 10 = 10.
2. Día 2: venta 20 → m = 5 + 20 = 25.
3. Día 3: venta 10 → m = 12,5 + 10 = 22,5.
4. El día 1 pesa cada vez menos (× 0,5 en cada paso): a los 10 días casi se olvidó. Eso es el «olvido» de las RNN.`,
      real: "En 2016 Google cambió su traductor a un sistema neuronal basado en LSTM (GNMT), con mejoras notables de calidad. Al año siguiente, sus propios investigadores publicaron el transformer, que lo superó.",
      aba: "Las ventas de Doña Mary son una serie de tiempo. Para pronosticarlas, un promedio móvil de 7 días (calculadora C6) captura el patrón semanal sin necesidad de redes recurrentes.",
      mitos: ["«Las redes recurrentes ya no sirven para nada.» Se usan en algunos dispositivos y tareas, y hay nuevas variantes eficientes.", "«Para series de tiempo siempre conviene una red profunda.» Los métodos simples suelen competir muy bien."],
      act: ["Con la fórmula m = 0,5·m + venta, calcula la memoria para ventas 10, 10, 10, 50, 10. ¿Cuánto pesa el pico del día 4 en el día 5?", "m: 10; 15; 17,5; 58,75; 39,4. El pico sigue pesando un día después, pero se irá diluyendo. Esa memoria decreciente es como un promedio ponderado."],
      quiz: [
        { t: "om", p: "Una red recurrente procesa una frase…", o: ["Una palabra a la vez con memoria", "Toda de golpe", "Al revés siempre", "Sin orden"], c: 0, e: "Actualiza su estado oculto paso a paso." },
        { t: "om", p: "Las LSTM se crearon para…", o: ["Recordar mejor en secuencias largas", "Generar imágenes", "Agrupar clientes", "Ahorrar memoria RAM"], c: 0, e: "Usan compuertas de memoria." },
        { t: "om", p: "Una razón por la que los transformers reemplazaron a las RNN es…", o: ["Procesan todas las posiciones a la vez y se entrenan más rápido", "Usan menos datos", "No necesitan GPU", "Son más pequeños siempre"], c: 0, e: "Aprovechan el paralelismo." },
        { t: "vf", p: "Las ventas diarias de una tienda son una serie de tiempo.", c: true, e: "Datos ordenados en el tiempo." },
        { t: "om", p: "¿Quiénes propusieron las LSTM en 1997?", o: ["Hochreiter y Schmidhuber", "Turing y Shannon", "Minsky y Papert", "Rumelhart y Hinton"], c: 0, e: "Sepp Hochreiter y Jürgen Schmidhuber." }
      ],
      res: ["Las secuencias dependen del orden y del contexto.", "Las RNN leen paso a paso con memoria.", "Las LSTM mejoraron la memoria con compuertas.", "Los transformers las reemplazaron por velocidad y alcance.", "En series de tiempo, los métodos simples siguen siendo competitivos."]
    },
    {
      id: "7-7", t: "Transferencia de aprendizaje", d: "Reutilizar un modelo ya entrenado.", min: 35, k: "transferencia aprendizaje preentrenado ajuste fino reutilizar",
      preg: "Si ya sabes manejar un auto, ¿empiezas de cero al aprender a manejar una camioneta?",
      obj: ["Explicar la transferencia de aprendizaje.", "Describir el ajuste fino de un modelo preentrenado.", "Reconocer su importancia para proyectos pequeños."],
      txt: `Entrenar una red grande desde cero exige millones de ejemplos y mucho cómputo. La **transferencia de aprendizaje** aprovecha un modelo ya entrenado en una tarea grande y lo **adapta** a una tarea nueva con pocos datos.

## Por qué funciona
Las primeras capas de una red de visión aprenden bordes, texturas y formas que sirven para casi cualquier imagen. Solo las últimas capas son específicas («perro», «gato»).

## Cómo se hace
1. Tomar un modelo **preentrenado** (por ejemplo, en ImageNet).
2. Quitar o cambiar la última capa por una nueva con tus clases («fruta madura», «fruta verde», «fruta podrida»).
3. **Congelar** las primeras capas (no se modifican) y entrenar solo las últimas con tus pocos ejemplos.
4. Opcional: **ajuste fino** de todo el modelo con una tasa de aprendizaje pequeña.

Con unos cientos de fotos se pueden lograr buenos resultados, cuando desde cero harían falta muchas miles.

## La idea que cambió todo
Los modelos de lenguaje actuales son la máxima expresión de esto: un **modelo fundacional** se preentrena una vez con enormes cantidades de texto y después se adapta a mil usos: conversar, programar, resumir, clasificar. Muchas veces ni siquiera hace falta reentrenar: basta con buenas instrucciones (módulo 12) o con darle documentos (módulo 13).`,
      clave: "La **transferencia de aprendizaje** reutiliza lo que un modelo ya aprendió y solo **ajusta** las últimas capas con pocos datos. Es la base de los **modelos fundacionales**.",
      ej: `**Clasificar fruta del abarrotes con pocas fotos.**
1. Modelo preentrenado que ya reconoce 1 000 objetos.
2. Doña Mary toma 100 fotos de plátanos: 40 verdes, 40 maduros, 20 pasados.
3. Se reemplaza la última capa por una de 3 clases y se entrena solo esa capa.
4. Resultado: un clasificador útil en minutos, sin necesitar un centro de datos.`,
      real: "Hay herramientas sin código, como Teachable Machine de Google, que permiten entrenar en el navegador un clasificador de imágenes o sonidos con unos pocos ejemplos usando transferencia de aprendizaje.",
      aba: "Gracias a la transferencia, un negocio pequeño puede tener modelos adaptados a sus productos sin datos masivos. Y gracias a los modelos fundacionales, muchas tareas no requieren entrenar nada.",
      mitos: ["«Cada problema necesita un modelo entrenado desde cero.» Casi siempre se parte de uno preentrenado.", "«Con transferencia no hacen falta datos propios.» Hacen falta pocos, pero de buena calidad y representativos."],
      act: ["Piensa en 3 clasificadores útiles para un negocio (frutas, billetes, productos dañados). Para cada uno, ¿cuántas fotos por clase podrías juntar en una semana?", "Con transferencia, 30 a 100 fotos variadas por clase suelen bastar para un prototipo. Lo importante es la variedad: distintos ángulos, luces y fondos."],
      quiz: [
        { t: "om", p: "La transferencia de aprendizaje consiste en…", o: ["Reutilizar un modelo ya entrenado y adaptarlo", "Copiar datos de otra empresa", "Borrar las capas", "Entrenar siempre desde cero"], c: 0, e: "Se aprovecha lo aprendido." },
        { t: "om", p: "Al usar transferencia, normalmente se cambia…", o: ["La última capa por una con las nuevas clases", "Todas las capas", "Los datos de ImageNet", "Nada"], c: 0, e: "Las primeras capas son generales." },
        { t: "vf", p: "Con transferencia se pueden lograr buenos resultados con pocos cientos de ejemplos.", c: true, e: "Porque se reutiliza lo aprendido." },
        { t: "om", p: "Un modelo fundacional es…", o: ["Un modelo preentrenado a gran escala que se adapta a muchas tareas", "Un modelo de una fundación", "Un árbol de decisión", "Un tipo de GPU"], c: 0, e: "Base para muchos usos." },
        { t: "om", p: "«Congelar» capas significa…", o: ["No modificar sus pesos durante el nuevo entrenamiento", "Guardarlas en el refrigerador", "Borrarlas", "Duplicarlas"], c: 0, e: "Se entrena solo lo nuevo." }
      ],
      res: ["La transferencia adapta modelos ya entrenados.", "Las primeras capas aprenden patrones generales.", "Se cambia y entrena la última capa; opcionalmente se ajusta todo.", "Permite buenos modelos con pocos datos.", "Los modelos fundacionales llevan esta idea al máximo."]
    },
    {
      id: "7-8", t: "El hardware de la IA", d: "CPU, GPU, chips especializados y centros de datos.", min: 35, e: true, k: "hardware gpu tpu cpu chips centro de datos nvidia memoria",
      preg: "¿Por qué las empresas de chips se volvieron de las más valiosas del mundo gracias a la IA?",
      obj: ["Comparar CPU, GPU y chips especializados.", "Explicar por qué la memoria importa tanto.", "Describir qué es un centro de datos de IA."],
      txt: `## CPU frente a GPU
| | CPU (procesador) | GPU (tarjeta gráfica) |
|---|---|---|
| Núcleos | Pocos (4 a 64) y muy potentes | Miles, más simples |
| Bueno para | Tareas variadas, en secuencia | La misma operación sobre muchos datos a la vez |
| En IA | Coordinar, preparar datos | Multiplicar matrices: entrenar e inferir |

Entrenar y usar redes es, sobre todo, multiplicar matrices enormes: el trabajo ideal para una GPU.

## Chips especializados
- **TPU** (Google, desde 2016): diseñados específicamente para redes neuronales.
- Otros fabricantes y grandes empresas tecnológicas diseñan sus propios aceleradores para entrenamiento e inferencia.
- **NPU** en celulares y computadoras: chips pequeños para ejecutar modelos localmente con poco consumo.

## La memoria: el cuello de botella
Un modelo debe caber en la memoria del chip. Un modelo de 70 mil millones de parámetros en 16 bits ocupa unos 140 GB: no cabe en una sola GPU de consumo. Por eso se reparte entre varias o se **cuantiza** (se reducen los bits por número; calculadora [C3](#/calc/C3)). Además, mover datos entre memoria y procesador consume tiempo y energía.

## Centros de datos
Los modelos grandes se entrenan en centros de datos con decenas de miles de aceleradores conectados por redes ultrarrápidas. Consumen electricidad como una ciudad pequeña y necesitan sistemas de enfriamiento (aire o agua). La disponibilidad de chips y de energía se volvió un tema económico y geopolítico (lección 10.4).

## La cadena de suministro
Unas pocas empresas dominan pasos críticos: el diseño de GPU, la fabricación de chips avanzados (concentrada en Taiwán) y las máquinas de litografía (una empresa en los Países Bajos). Por eso hay controles de exportación y tensiones entre países.`,
      clave: "La IA moderna corre en **GPU y chips especializados** porque hace millones de multiplicaciones en paralelo. La **memoria** limita qué modelo cabe dónde, y los **centros de datos** consumen enormes cantidades de energía.",
      ej: `**¿Cabe el modelo en mi computadora?** Un modelo de 8 mil millones de parámetros:
1. En 16 bits (2 bytes por parámetro): 8 × 2 = 16 GB.
2. Cuantizado a 4 bits (0,5 bytes): 8 × 0,5 = 4 GB.
3. Una laptop con 16 GB de memoria podría ejecutar la versión de 4 bits (con algo de espacio extra para el resto).
4. Un modelo de 400 mil millones necesitaría ~200 GB aun en 4 bits: solo en servidores.`,
      real: "Durante 2023–2025 NVIDIA se convirtió en una de las empresas más valiosas del mundo por la demanda de sus GPU para centros de datos de IA, y la escasez de chips llegó a limitar qué empresas podían entrenar modelos grandes.",
      aba: "Doña Mary no necesita comprar hardware: usa la IA «en la nube» desde su celular. Pero gracias a las NPU, algunas funciones (como transcribir o mejorar fotos) ya corren en el propio teléfono, sin enviar datos.",
      mitos: ["«La IA corre en el aire.» Corre en centros de datos físicos con mucho consumo eléctrico.", "«Cualquier computadora puede correr cualquier modelo.» La memoria limita mucho."],
      act: ["Usa la calculadora C3 para estimar la memoria de un modelo de 3, 8 y 70 mil millones de parámetros en 16 y 4 bits.", "3 mil millones en 4 bits ≈ 1,5 GB (cabe en un celular potente); 70 mil millones en 16 bits ≈ 140 GB (necesita varias GPU de servidor)."],
      quiz: [
        { t: "om", p: "La GPU es útil para la IA porque…", o: ["Hace muchas operaciones iguales en paralelo", "Tiene pantalla", "Es más barata que todo", "Tiene pocos núcleos"], c: 0, e: "Ideal para multiplicar matrices." },
        { t: "om", p: "Un modelo de 10 mil millones de parámetros en 16 bits ocupa aproximadamente…", o: ["20 GB", "10 MB", "2 GB", "200 GB"], c: 0, e: "10 × 2 bytes = 20 GB." },
        { t: "om", p: "Cuantizar un modelo significa…", o: ["Usar menos bits por parámetro para que ocupe menos", "Hacerlo más grande", "Borrar capas", "Entrenarlo de nuevo"], c: 0, e: "Reduce memoria con algo de pérdida de calidad." },
        { t: "vf", p: "Las TPU son chips diseñados por Google para redes neuronales.", c: true, e: "Desde 2016." },
        { t: "om", p: "Una NPU en un celular sirve para…", o: ["Ejecutar modelos localmente con poco consumo", "Hacer llamadas", "Cargar la batería", "Tomar fotos más grandes"], c: 0, e: "Procesador neuronal." }
      ],
      res: ["La GPU hace miles de operaciones en paralelo.", "Hay chips especializados: TPU, aceleradores propios, NPU.", "La memoria limita qué modelos caben; la cuantización ayuda.", "Los centros de datos de IA consumen mucha energía.", "La cadena de chips es concentrada y geopolítica."]
    }
  ]
});
