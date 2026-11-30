// M9. El transformer por dentro
registrarModulo({
  id: "m9", n: 9, nivel: 3, titulo: "El transformer por dentro", quizMin: 30, quizN: 20,
  objetivo: "Describir la atención y el bloque transformer, y cómo se genera texto token por token.",
  clave: "transformer atencion consultas claves valores multicabeza posicion bloque residual normalizacion generacion escala leyes interpretabilidad",
  labs: ["L18", "L19"], calcs: ["C3"],
  actividades: ["Compara en [L18](#/lab/L18) a qué palabra atiende «cansado» y a cuál atiende «ancha».", "Genera una frase eligiendo tú cada token en [L19](#/lab/L19) y otra con «Elegir el más probable».", "Calcula con [C3](#/calc/C3) la memoria de un modelo de 8 mil millones de parámetros."],
  extra: [
    { t: "ord", p: "Ordena el camino de un token dentro de un transformer.", o: ["Embedding del token más información de posición", "Atención: mirar a los demás tokens", "Red de avance (capa densa) en cada posición", "Repetir en muchos bloques", "Capa final y softmax: probabilidades del siguiente token"], e: "Embedding → (atención + red) × N bloques → salida.", lec: "9-6" },
    { t: "om", p: "En la atención, ¿qué se compara para decidir cuánto mira un token a otro?", o: ["La consulta de uno con la clave del otro", "Sus colores", "Su número de letras", "El orden alfabético"], c: 0, e: "Producto punto entre consulta y clave.", lec: "9-3" }
  ],
  lecciones: [
    {
      id: "9-1", t: "El problema que resolvió", d: "Redes recurrentes lentas y olvidadizas.", min: 35, k: "transformer problema recurrente secuencia paralelo",
      preg: "¿Qué tenían de malo las redes que leían palabra por palabra?",
      obj: ["Recordar los límites de las redes recurrentes.", "Explicar las dos ideas centrales del transformer.", "Ubicar el transformer en la historia."],
      txt: `Hasta 2017, la mejor forma de procesar texto eran las **redes recurrentes** (lección 7.6). Tenían dos problemas:

1. **Lentitud**: leían una palabra después de otra. No se podía aprovechar que una GPU hace miles de operaciones a la vez.
2. **Memoria corta**: relacionar una palabra con otra muy lejana era difícil; la información se diluía en el camino.

## La solución del transformer
El artículo «Attention Is All You Need» (2017) propuso eliminar la recurrencia y usar solo **atención**:
- **Todas las palabras se procesan a la vez** (en paralelo).
- **Cada palabra puede mirar directamente a cualquier otra**, sin importar la distancia, y decidir cuánto le importa.

## Por qué fue tan importante
- Entrenar se volvió mucho más rápido en GPU: se pudo usar **mucho más texto** y **modelos mucho más grandes**.
- La misma arquitectura sirvió para traducción, chatbots, código, imágenes, audio, proteínas…
- Casi todos los modelos de lenguaje actuales (GPT, Claude, Gemini, Llama y otros) son transformers o variantes.

## Dos familias
| Tipo | Qué hace | Ejemplos |
|---|---|---|
| **Codificador** | Lee todo el texto y lo representa (ve adelante y atrás) | BERT: clasificar, buscar |
| **Decodificador** | Genera texto token por token (solo ve hacia atrás) | GPT y la mayoría de los chatbots |

El artículo original tenía ambas partes (para traducir). Los chatbots usan casi siempre solo el **decodificador**.`,
      clave: "El **transformer** (2017) quitó la lectura palabra por palabra: procesa **todo a la vez** y deja que **cada token mire a cualquier otro** con atención. Eso permitió entrenar modelos enormes.",
      ej: `**Comparar tiempos (idealizado).** Una frase de 1 000 tokens:
1. Red recurrente: 1 000 pasos uno tras otro; cada paso espera al anterior.
2. Transformer: todas las posiciones se calculan juntas en cada capa; con 32 capas son 32 pasos «grandes» en paralelo.
3. En una GPU, el transformer aprovecha miles de núcleos a la vez. Por eso pudo entrenarse con billones de tokens.`,
      real: "El transformer original se diseñó para traducción inglés-alemán e inglés-francés y superó a los mejores sistemas con una fracción del costo de entrenamiento reportado para ellos.",
      aba: "Cuando Doña Mary pega una lista de 200 productos y pregunta «¿cuál es el más caro de los lácteos?», el modelo puede relacionar «lácteos» con productos que están muy abajo en la lista gracias a la atención.",
      mitos: ["«Transformer» tiene que ver con los robots de las películas o con transformadores eléctricos.» Es el nombre de una arquitectura de red.", "«Los chatbots leen palabra por palabra como nosotros.» Procesan todo el contexto a la vez en cada capa."],
      act: ["Explica a alguien, en 4 líneas, las dos ventajas del transformer sobre las redes recurrentes usando una analogía (por ejemplo, una fila de personas pasando un mensaje frente a una reunión donde todos se escuchan).", "En la fila (recurrente) el mensaje se deforma y tarda; en la reunión (transformer) cada uno escucha directamente a quien le interesa y todos hablan a la vez."],
      quiz: [
        { t: "om", p: "Un problema de las redes recurrentes era…", o: ["Procesar palabra por palabra (lentas) y olvidar lo lejano", "Ser demasiado rápidas", "No usar números", "Tener pocas capas"], c: 0, e: "Por eso llegó el transformer." },
        { t: "om", p: "El transformer se basa principalmente en…", o: ["Atención", "Convoluciones", "Reglas escritas", "Árboles"], c: 0, e: "«Attention Is All You Need»." },
        { t: "vf", p: "La mayoría de los chatbots actuales usan la parte decodificadora del transformer.", c: true, e: "Generan token por token." },
        { t: "om", p: "BERT es un modelo de tipo…", o: ["Codificador", "Decodificador", "Convolucional", "Recurrente"], c: 0, e: "Lee el texto en ambas direcciones." },
        { t: "om", p: "¿Para qué tarea se diseñó el transformer original?", o: ["Traducción", "Reconocer caras", "Jugar go", "Manejar autos"], c: 0, e: "Inglés-alemán e inglés-francés." }
      ],
      res: ["Las recurrentes eran lentas y olvidaban lo lejano.", "El transformer procesa todo en paralelo.", "Cada token puede mirar a cualquier otro con atención.", "Permitió modelos y datos enormes.", "Hay codificadores (BERT) y decodificadores (GPT y chatbots)."]
    },
    {
      id: "9-2", t: "La atención: idea intuitiva", d: "¿A qué palabras «mira» cada palabra?", min: 45, e: true, lab: "L18", k: "atencion self-attention autoatencion pesos contexto",
      preg: "En «El gato no cruzó la calle porque estaba cansado», ¿a qué se refiere «cansado»? ¿Y si dijera «porque era muy ancha»?",
      obj: ["Explicar la atención con un ejemplo.", "Interpretar un mapa de atención.", "Entender cómo la atención crea embeddings que dependen del contexto."],
      txt: `La **atención** (o autoatención) permite que cada token **recoja información** de los demás tokens del texto, dándole más peso a los que más le importan.

## La idea en tres pasos
Para cada token:
1. **Puntuar** qué tanto le importa cada uno de los otros tokens.
2. Convertir esas puntuaciones en **pesos** que suman 1 (con softmax).
3. Hacer un **promedio ponderado** de la información de todos los tokens con esos pesos.

El resultado es una nueva representación del token **enriquecida con su contexto**.

## El ejemplo del gato
- En «…porque estaba **cansado**», «cansado» pone mucha atención en «gato» (los animales se cansan; las calles no).
- En «…porque era muy **ancha**», «ancha» atiende a «calle».

Así el modelo resuelve a qué se refiere cada palabra. Ese mismo mecanismo distingue «banco» de dinero y «banco» de peces: el embedding de «banco» absorbe información de sus vecinas y cambia según la frase.

## En un chatbot (decodificador)
Cada token solo puede mirar **hacia atrás** (a los tokens anteriores), porque al generar todavía no existen los siguientes. A esto se le llama atención **causal** o enmascarada.

## Es costosa
Si hay n tokens, cada uno mira a todos: n × n comparaciones. Con 100 000 tokens son 10 000 millones de comparaciones por capa. Por eso los contextos largos son caros y hay mucha investigación para hacer la atención más eficiente.`,
      clave: "Con **atención**, cada token **pondera** a los demás tokens y mezcla su información. Así sabe a qué se refiere «cansado» o qué tipo de «banco» es. En chatbots, solo mira hacia atrás.",
      ej: `**Promedio ponderado.** El token «cansado» tiene estos pesos de atención: gato 0,6; calle 0,1; cruzó 0,2; otros 0,1.
1. Información de «gato» = vector G; de «calle» = C; de «cruzó» = X; resto = R.
2. Nueva representación de «cansado» = 0,6·G + 0,1·C + 0,2·X + 0,1·R.
3. El 60 % viene de «gato»: el modelo «sabe» que quien está cansado es el gato.`,
      dentro: "Abajo está el mapa de atención (laboratorio L18). Toca «cansado» y luego cambia la frase a «…muy ancha» y toca «ancha». Prueba también la cabeza de «posición cercana».",
      real: "Herramientas de visualización como BertViz (2019) mostraron que distintas cabezas de atención de modelos reales se especializan: unas siguen la sintaxis, otras resuelven referencias como «él» o «ella», otras miran la palabra anterior.",
      aba: "Si un cliente escribe «Quiero dos de las grandes y una de las chicas, la de fresa», la atención permite relacionar «fresa» con «chicas» y no con «grandes».",
      mitos: ["«La atención del modelo es como la atención humana consciente.» Es un cálculo de pesos.", "«El modelo lee de izquierda a derecha una vez.» En cada capa, cada token mira a todos los anteriores a la vez."],
      act: ["En el laboratorio L18, para la frase del gato cansado, anota los tres tokens que más atención reciben de «cansado». Repite con «ancha».", "En el primer caso domina «gato»; en el segundo, «calle». En un modelo real los pesos los aprende el entrenamiento; aquí se definieron a mano para mostrar la idea."],
      quiz: [
        { t: "om", p: "La atención permite que cada token…", o: ["Mezcle información de otros tokens según su importancia", "Se borre", "Cambie de idioma", "Cuente letras"], c: 0, e: "Promedio ponderado del contexto." },
        { t: "om", p: "Los pesos de atención de un token suman…", o: ["1", "0", "100 millones", "Depende del color"], c: 0, e: "Salen de un softmax." },
        { t: "vf", p: "En un chatbot, cada token puede mirar a los tokens que vienen después.", c: false, e: "La atención es causal: solo hacia atrás." },
        { t: "om", p: "En «el gato no cruzó la calle porque estaba cansado», «cansado» atiende sobre todo a…", o: ["gato", "calle", "no", "la"], c: 0, e: "El gato es quien se cansa." },
        { t: "om", p: "¿Por qué los contextos muy largos son caros?", o: ["Cada token se compara con todos: n × n", "Porque hay más colores", "No son caros", "Por el teclado"], c: 0, e: "Crece con el cuadrado del largo." }
      ],
      res: ["La atención mezcla información de otros tokens con pesos.", "Los pesos se obtienen con softmax y suman 1.", "Resuelve referencias y ambigüedades.", "En chatbots la atención es causal (solo hacia atrás).", "Su costo crece con el cuadrado del largo del texto."]
    },
    {
      id: "9-3", t: "Consultas, claves y valores", d: "Ejemplo numérico de 3 palabras.", min: 50, e: true, k: "consulta clave valor query key value producto punto softmax",
      preg: "¿Cómo decide un token, con números, cuánto mirar a otro?",
      obj: ["Explicar los vectores de consulta, clave y valor.", "Calcular una atención pequeña a mano.", "Entender la división entre √d."],
      txt: `Cada token genera tres vectores, multiplicando su embedding por tres matrices **aprendidas**:

| Vector | Pregunta que representa | Analogía en una biblioteca |
|---|---|---|
| **Consulta** (query, q) | «¿Qué estoy buscando?» | Tu pregunta al bibliotecario |
| **Clave** (key, k) | «¿De qué trato yo?» | La etiqueta del lomo de cada libro |
| **Valor** (value, v) | «Esta es mi información» | El contenido del libro |

## La fórmula
Para un token con consulta q:
1. **Puntuación** con cada token j: producto punto q · kⱼ.
2. Dividir entre **√d** (d = número de dimensiones), para que los números no crezcan demasiado y el softmax no se vuelva extremo.
3. **Softmax** de las puntuaciones → pesos.
4. **Salida** = Σ peso_j × vⱼ.

En notación compacta, para todos los tokens a la vez:

> Atención(Q, K, V) = softmax(Q·Kᵀ / √d) · V

## Por qué separar clave y valor
La clave sirve para **ser encontrado**; el valor, para **lo que aportas** una vez encontrado. Separarlas da flexibilidad: un token puede ser muy relevante por un rasgo y aportar otra información.

## Todo se aprende
Las matrices que producen q, k y v son parámetros: el entrenamiento las ajusta para que la atención resulte útil para predecir el siguiente token.`,
      clave: "Cada token tiene **consulta** (qué busca), **clave** (de qué trata) y **valor** (qué aporta). Atención = **softmax(q·k / √d)** para pesar los **valores**. Las matrices de q, k y v se aprenden.",
      ej: `**Atención de «cansado» con 3 tokens** (d = 2, vectores inventados):
- Consulta de «cansado»: q = (2, 0).
- Claves: gato (3, 0), calle (0, 3), estaba (1, 1).
- Valores: gato (1, 0), calle (0, 1), estaba (0,5; 0,5).
1. Puntuaciones q·k: gato 6; calle 0; estaba 2.
2. Entre √2 ≈ 1,41: 4,24; 0; 1,41.
3. Softmax: e^4,24 ≈ 69,4; e^0 = 1; e^1,41 ≈ 4,1 → suma 74,5 → pesos ≈ 0,93; 0,01; 0,06.
4. Salida = 0,93·(1, 0) + 0,01·(0, 1) + 0,06·(0,5; 0,5) ≈ (0,96; 0,04). Casi toda la información viene de «gato».`,
      real: "En un modelo grande típico, cada capa tiene decenas de cabezas de atención y los vectores q, k y v tienen 64 o 128 dimensiones por cabeza. El cálculo es el mismo del ejemplo, repetido millones de veces.",
      aba: "En la búsqueda del RAG (módulo 13) ocurre algo parecido: tu pregunta es como una consulta y cada fragmento del manual del abarrotes tiene una «clave» (su embedding); se recuperan los que mejor coinciden.",
      mitos: ["«Las consultas, claves y valores las define un programador.» Se calculan con matrices aprendidas.", "«Dividir entre √d es un detalle sin importancia.» Sin eso, el softmax se vuelve extremo y el entrenamiento empeora."],
      act: ["Repite el ejemplo con la consulta de «ancha» q = (0, 2). ¿Qué token recibe más peso?", "Puntuaciones: gato 0; calle 6; estaba 2. Tras √2 y softmax: ≈ 0,01; 0,93; 0,06. Ahora casi todo el peso va a «calle»."],
      quiz: [
        { t: "om", p: "En la atención, la consulta representa…", o: ["Lo que el token está buscando", "La información que aporta", "Su posición", "Su número de token"], c: 0, e: "La clave es de qué trata; el valor, qué aporta." },
        { t: "om", p: "La puntuación entre dos tokens se calcula con…", o: ["El producto punto de consulta y clave", "La suma de sus letras", "Su distancia en la frase", "Al azar"], c: 0, e: "Luego se divide entre √d." },
        { t: "om", p: "q = (1, 2) y k = (3, 1): el producto punto es…", o: ["5", "4", "7", "3"], c: 0, e: "1·3 + 2·1 = 5." },
        { t: "vf", p: "La salida de la atención es un promedio ponderado de los valores.", c: true, e: "Con los pesos del softmax." },
        { t: "om", p: "¿Por qué se divide entre √d?", o: ["Para que las puntuaciones no crezcan demasiado", "Para ahorrar memoria", "Por estética", "Para cambiar de idioma"], c: 0, e: "Evita un softmax extremo." }
      ],
      res: ["Cada token tiene consulta, clave y valor.", "Puntuación = q·k / √d.", "Softmax convierte puntuaciones en pesos.", "Salida = suma ponderada de valores.", "Las matrices de q, k y v se aprenden."]
    },
    {
      id: "9-4", t: "Atención multicabeza", d: "Varias miradas a la vez.", min: 40, k: "multicabeza cabezas atencion especializacion",
      preg: "Al leer una frase prestas atención a varias cosas a la vez: quién hace qué, cuándo, con qué tono. ¿Puede un modelo hacer lo mismo?",
      obj: ["Explicar qué es la atención multicabeza.", "Dar ejemplos de especialización de cabezas.", "Entender cómo se combinan."],
      txt: `Una sola atención solo puede representar **un tipo de relación** a la vez. La **atención multicabeza** ejecuta **varias atenciones en paralelo**, cada una con sus propias matrices de consulta, clave y valor.

## Cómo funciona
1. El embedding de cada token se proyecta en, por ejemplo, 16 versiones más pequeñas (una por cabeza).
2. Cada cabeza calcula su propia atención.
3. Los resultados de todas se **juntan** y se mezclan con otra matriz.

## Especialización
Sin que nadie lo programe, las cabezas tienden a especializarse. En modelos reales se han observado cabezas que:
- Miran la **palabra anterior** (posición).
- Conectan verbos con sus **sujetos**.
- Resuelven **pronombres** («él», «ella», «eso»).
- Copian patrones: si «Doña Mary» apareció antes, ayudan a predecir «Mary» después de «Doña» (las llamadas **cabezas de inducción**, estudiadas por Anthropic en 2022).

## Cuántas
Los modelos grandes tienen decenas de cabezas por capa y decenas de capas: miles de cabezas en total. Muchas hacen cosas que todavía no entendemos bien.`,
      clave: "La **atención multicabeza** corre varias atenciones a la vez; cada **cabeza** puede especializarse en un tipo de relación (posición, sujeto-verbo, pronombres, copiar patrones). Luego se combinan.",
      ej: `**Dos cabezas en la misma frase:** «Doña Mary dijo que ella abriría el domingo».
1. Cabeza A (posición): «abriría» mira sobre todo a «ella» (la palabra anterior).
2. Cabeza B (referencias): «ella» mira sobre todo a «Mary».
3. Juntando ambas, el modelo sabe que quien abrirá es Mary y que «abriría» va con «ella».`,
      real: "Investigaciones de interpretabilidad han identificado cabezas con funciones concretas, como las cabezas de inducción, que parecen ser clave para que los modelos aprendan de ejemplos dentro del propio mensaje (aprendizaje en contexto).",
      aba: "Cuando Doña Mary da ejemplos en su instrucción («Responde como en este ejemplo: …»), las cabezas que copian patrones ayudan a que el modelo imite el formato.",
      mitos: ["«Cada cabeza tiene un trabajo asignado por los ingenieros.» Se especializan solas durante el entrenamiento.", "«Ya entendemos lo que hace cada cabeza.» Solo de algunas."],
      act: ["En el laboratorio L18, cambia entre «Cabeza 1: significado» y «Cabeza 2: posición cercana» con la palabra «cansado». Describe la diferencia.", "La cabeza 1 mira a «gato» por significado; la cabeza 2 mira a «estaba» y vecinas por cercanía. Un modelo real combina decenas de miradas así."],
      quiz: [
        { t: "om", p: "La atención multicabeza…", o: ["Ejecuta varias atenciones en paralelo", "Usa varias computadoras", "Tiene varias salidas de texto", "Repite la misma atención"], c: 0, e: "Cada cabeza con sus matrices." },
        { t: "vf", p: "Las cabezas de atención se especializan solas durante el entrenamiento.", c: true, e: "Nadie les asigna la tarea." },
        { t: "om", p: "Las «cabezas de inducción» ayudan a…", o: ["Copiar patrones que aparecieron antes en el texto", "Medir la temperatura", "Dibujar", "Traducir audio"], c: 0, e: "Clave para aprender de ejemplos en el mensaje." },
        { t: "om", p: "Después de calcular todas las cabezas…", o: ["Sus resultados se juntan y mezclan", "Se elige una al azar", "Se borran", "Se promedian con el tiempo"], c: 0, e: "Se concatenan y proyectan." },
        { t: "om", p: "Una ventaja de usar varias cabezas es…", o: ["Captar distintos tipos de relaciones a la vez", "Usar menos memoria siempre", "No necesitar entrenamiento", "Evitar los tokens"], c: 0, e: "Varias miradas simultáneas." }
      ],
      res: ["La atención multicabeza corre varias atenciones en paralelo.", "Cada cabeza tiene sus matrices de q, k y v.", "Las cabezas se especializan solas.", "Hay cabezas de posición, referencias y copia (inducción).", "Los resultados se combinan en cada capa."]
    },
    {
      id: "9-5", t: "Saber el orden: posiciones", d: "Codificación posicional.", min: 35, k: "posicion codificacion posicional orden rope",
      preg: "«El perro mordió al cartero» y «El cartero mordió al perro» tienen las mismas palabras. ¿Cómo sabe el modelo cuál es cuál?",
      obj: ["Explicar por qué la atención necesita información de posición.", "Describir las formas de codificar la posición."],
      txt: `La atención, por sí sola, **no sabe el orden**: compara tokens entre sí sin importar dónde están. Para la atención pura, «el perro mordió al cartero» y «el cartero mordió al perro» serían iguales. Por eso hay que **agregar información de posición**.

## Formas de hacerlo
1. **Codificación sinusoidal** (artículo original, 2017): a cada posición se le suma un patrón de ondas (senos y cosenos de distintas frecuencias). Cada posición queda con una «huella» única.
2. **Posiciones aprendidas**: un vector aprendido para la posición 1, otro para la 2…
3. **Posiciones rotatorias (RoPE, 2021)**: «giran» los vectores de consulta y clave según su posición, de modo que la atención depende de la **distancia** entre tokens. Es de las más usadas en modelos actuales y ayuda a extender el contexto.

## Por qué importa en la práctica
- Distingue quién hizo qué.
- Permite seguir listas, pasos y números en orden.
- Los métodos de posición influyen en qué tan bien funciona un modelo con textos más largos que los vistos en su entrenamiento.`,
      clave: "La atención no ve el orden por sí sola. Se **agrega información de posición** (sinusoidal, aprendida o rotatoria) para que el modelo distinga «el perro mordió al cartero» de lo contrario.",
      ej: `**Sumar posición a mano** (vectores de 2 números inventados):
1. Embedding de «perro» = (1, 0); de «cartero» = (0, 1).
2. Posición 1 = (0,1; 0,0); posición 4 = (0,4; 0,3).
3. «El perro (pos 2)…» y «…al perro (pos 5)» reciben vectores distintos aunque sea la misma palabra.
4. Así la atención puede aprender que el sustantivo antes del verbo suele ser quien hace la acción.`,
      real: "La técnica RoPE (Su y colegas, 2021) fue adoptada por familias de modelos abiertos como Llama, y variantes suyas se usan para ampliar ventanas de contexto después del entrenamiento.",
      aba: "Si Doña Mary pide «ordena estos 10 pasos para abrir la tienda», el modelo depende de la información de posición para saber cuál paso escribió primero.",
      mitos: ["«El modelo lee de izquierda a derecha y por eso sabe el orden.» La atención procesa todo a la vez; el orden lo aporta la codificación de posición.", "«El orden no importa en el lenguaje.» Cambia por completo el significado."],
      act: ["Escribe 3 pares de frases con las mismas palabras y distinto significado por el orden («No, quiero pan» / «Quiero, no pan»).", "Sirven para entender que sin información de posición un modelo no podría distinguirlas. Pruébalas con un chatbot: debería interpretarlas distinto."],
      quiz: [
        { t: "om", p: "¿Por qué el transformer necesita codificación de posición?", o: ["Porque la atención sola no sabe el orden", "Para ahorrar memoria", "Para traducir", "No la necesita"], c: 0, e: "Compara tokens sin importar dónde están." },
        { t: "om", p: "El transformer original codificaba la posición con…", o: ["Ondas senoidales y cosenoidales", "Colores", "Números romanos", "Nada"], c: 0, e: "Codificación sinusoidal." },
        { t: "om", p: "RoPE hace que la atención dependa de…", o: ["La distancia entre tokens", "El color de las palabras", "El idioma", "La hora"], c: 0, e: "Gira consultas y claves por posición." },
        { t: "vf", p: "«El perro mordió al cartero» y «el cartero mordió al perro» deben representarse distinto.", c: true, e: "Por eso existe la información de posición." },
        { t: "om", p: "Una ventaja de algunos métodos de posición es…", o: ["Ayudar a manejar textos más largos", "Eliminar la atención", "Reducir el vocabulario", "No usar GPU"], c: 0, e: "Influyen en la longitud de contexto." }
      ],
      res: ["La atención no distingue el orden por sí sola.", "Se agrega información de posición a los tokens.", "Métodos: sinusoidal, aprendida y rotatoria (RoPE).", "RoPE hace que importe la distancia entre tokens.", "La posición afecta el manejo de textos largos."]
    },
    {
      id: "9-6", t: "El bloque completo", d: "Atención, red, normalización, conexiones residuales y capas apiladas.", min: 45, e: true, k: "bloque transformer capa densa residual normalizacion capas apiladas",
      preg: "Si la atención mezcla información entre tokens, ¿dónde «piensa» el modelo sobre cada token?",
      obj: ["Describir las piezas de un bloque transformer.", "Explicar las conexiones residuales y la normalización.", "Seguir el camino completo de entrada a salida."],
      txt: `Un modelo de lenguaje es una **pila de bloques iguales** (decenas o más de cien). Cada bloque tiene dos partes principales:

## 1. Atención multicabeza
Los tokens **intercambian información** entre sí (lecciones 9.2 a 9.4).

## 2. Red de avance (MLP)
Cada token pasa **por separado** por una pequeña red densa de dos capas (con una activación como GELU o SwiGLU). Aquí se procesa la información que el token recogió. Investigaciones sugieren que gran parte del **conocimiento factual** («París es la capital de Francia») se almacena en los pesos de estas redes.

## Piezas de apoyo
- **Conexión residual**: la entrada del bloque se **suma** a su salida. Así cada bloque solo agrega «correcciones», la información fluye sin perderse y el entrenamiento profundo es estable.
- **Normalización**: ajusta la escala de los números antes de cada parte para que no se disparen.

## El camino completo
1. Texto → tokens → **embeddings** + posición.
2. Bloque 1: atención → red de avance (con residuales y normalización).
3. Bloque 2, 3… N: lo mismo, cada uno refinando la representación.
4. **Capa final**: convierte el vector del último token en una puntuación por cada token del vocabulario.
5. **Softmax** → probabilidades del siguiente token.

## ¿Dónde están los parámetros?
En las matrices de atención (q, k, v y salida), en las redes de avance (suelen ser la mayor parte) y en la tabla de embeddings.`,
      clave: "Un transformer apila bloques de **atención** (los tokens comparten información) y **red de avance** (cada token se procesa), con **conexiones residuales** y **normalización**. Al final, un softmax da las probabilidades del siguiente token.",
      ej: `**Contar parámetros aproximados de un bloque.** Dimensión del modelo d = 4 096; red de avance de tamaño 4·d.
1. Atención: 4 matrices de d × d ≈ 4 × 16,8 millones ≈ 67 millones.
2. Red de avance: 2 matrices de d × 4d ≈ 2 × 67 millones ≈ 134 millones.
3. Bloque ≈ 200 millones de parámetros.
4. Con 32 bloques ≈ 6 400 millones, más embeddings: un modelo de unos 7 mil millones de parámetros.`,
      real: "Muchos modelos abiertos de ~7 mil millones de parámetros tienen una estructura muy parecida al ejemplo: unos 32 bloques y dimensión 4 096. Los modelos más grandes aumentan la dimensión y el número de bloques.",
      aba: "Cuando Doña Mary pregunta «¿cuántos refrescos pido?», su pregunta atraviesa decenas de bloques; en cada uno, los tokens comparten información y se refinan antes de elegir la primera palabra de la respuesta.",
      mitos: ["«La atención lo hace todo.» Las redes de avance contienen la mayoría de los parámetros y mucho conocimiento.", "«Cada bloque hace algo totalmente distinto.» Todos tienen la misma estructura con pesos diferentes."],
      act: ["Dibuja un diagrama del camino de un token: embedding → bloque (atención + red, con flechas de suma residual) × N → softmax. Pon un ejemplo de frase.", "Lo importante es mostrar que la atención conecta tokens entre sí y que la red de avance trabaja token por token, y que las flechas residuales «saltan» cada parte."],
      quiz: [
        { t: "om", p: "Las dos partes principales de un bloque transformer son…", o: ["Atención y red de avance", "Convolución y pooling", "Reglas y árboles", "Entrada y salida"], c: 0, e: "Con residuales y normalización." },
        { t: "om", p: "La conexión residual consiste en…", o: ["Sumar la entrada del bloque a su salida", "Borrar la entrada", "Duplicar el modelo", "Cambiar de idioma"], c: 0, e: "Estabiliza el entrenamiento profundo." },
        { t: "vf", p: "En la red de avance cada token se procesa por separado.", c: true, e: "La mezcla entre tokens ocurre en la atención." },
        { t: "om", p: "¿Qué parte suele tener la mayoría de los parámetros?", o: ["Las redes de avance", "La normalización", "La posición", "El softmax"], c: 0, e: "Son matrices grandes." },
        { t: "om", p: "Al final del modelo, el softmax produce…", o: ["Probabilidades para cada token del vocabulario", "Una imagen", "El embedding de entrada", "La pérdida"], c: 0, e: "De ahí se elige el siguiente token." }
      ],
      res: ["Un modelo es una pila de bloques iguales.", "Atención: los tokens comparten información.", "Red de avance: cada token se procesa y se guarda conocimiento.", "Residuales y normalización mantienen estable el entrenamiento.", "Al final, softmax sobre el vocabulario."]
    },
    {
      id: "9-7", t: "Generar texto token por token", d: "El bucle de generación.", min: 40, e: true, lab: "L19", k: "generacion bucle token caché velocidad tokens por segundo",
      preg: "¿Por qué las respuestas de un chatbot aparecen poco a poco, como si alguien escribiera?",
      obj: ["Describir el bucle de generación completo.", "Explicar por qué la respuesta aparece en fragmentos.", "Conocer trucos para acelerar la generación."],
      txt: `## El bucle
1. Tu mensaje (más instrucciones y conversación) se tokeniza.
2. El modelo procesa todo y produce probabilidades para el **siguiente** token.
3. Se elige uno (lección 8.7).
4. Se agrega al texto y se repite desde el paso 2.
5. Se detiene cuando elige un **token especial de fin** o se alcanza un límite.

## Por qué aparece poco a poco
Las aplicaciones muestran cada token apenas se genera (*streaming*). Un modelo puede generar desde unas decenas hasta cientos de tokens por segundo según su tamaño y el hardware.

## Dos fases con costos distintos
- **Lectura del mensaje** (*prefill*): todos los tokens de entrada se procesan **en paralelo**: es relativamente rápido por token.
- **Generación** (*decode*): un token a la vez, cada uno esperando al anterior: es la parte lenta.
Por eso muchas API cobran más por token de **salida** que de entrada.

## Trucos para acelerar
- **Caché de claves y valores (KV cache)**: guarda las claves y valores ya calculados para no recalcular todo el texto en cada token.
- **Decodificación especulativa**: un modelo pequeño propone varios tokens y el grande los verifica de una vez.
- **Cuantización** y chips especializados.

## Consecuencia importante
El modelo **no planea toda la respuesta antes de escribirla** de forma explícita: se compromete token a token. Por eso a veces empieza bien y termina mal, y por eso pedirle que «piense paso a paso» antes de responder (lección 12.4) o usar modelos de razonamiento ayuda.`,
      clave: "El modelo genera **un token a la vez**: predice, elige, agrega y repite hasta un token de fin. Leer el mensaje es rápido (en paralelo); **generar es lo lento**, por eso el texto aparece poco a poco.",
      ej: `**Estimar el tiempo de respuesta.** Modelo que genera 50 tokens por segundo:
1. Respuesta de 300 palabras ≈ 450 tokens.
2. Tiempo de generación ≈ 450 / 50 = 9 segundos.
3. Leer un mensaje de 2 000 tokens en paralelo puede tomar menos de 1 segundo.
4. Por eso las respuestas largas tardan más aunque la pregunta sea corta.`,
      dentro: "En el laboratorio de abajo eres tú quien elige cada token entre los más probables. Prueba también «Elegir el más probable» varias veces: verás cómo un modelo voraz puede caer en repeticiones.",
      real: "Las empresas que ofrecen modelos por API publican velocidades de generación y muchas ofrecen modelos «pequeños» o «rápidos» para tareas donde la velocidad importa más que la máxima calidad.",
      aba: "Si Doña Mary usa un asistente para contestar WhatsApp, conviene pedir respuestas cortas: salen más rápido, cuestan menos y los clientes las leen mejor.",
      mitos: ["«La respuesta ya estaba escrita y solo se muestra despacio.» Se va generando token por token.", "«El modelo planea toda la respuesta y luego la escribe.» Se compromete paso a paso."],
      act: ["En el laboratorio L19 genera una frase eligiendo siempre la opción menos probable de las mostradas y otra eligiendo siempre la más probable. Compara.", "La más probable da frases típicas pero repetitivas; la menos probable da frases raras. Los modelos reales usan muestreo para equilibrar."],
      quiz: [
        { t: "om", p: "Un chatbot genera la respuesta…", o: ["Un token a la vez", "Toda de golpe", "Letra por letra al revés", "Copiándola de internet"], c: 0, e: "Bucle de generación." },
        { t: "om", p: "La generación se detiene cuando…", o: ["Se elige un token especial de fin o se llega a un límite", "Se acaba la batería", "El usuario parpadea", "Nunca se detiene"], c: 0, e: "Hay un token de fin." },
        { t: "vf", p: "Procesar el mensaje de entrada es más lento por token que generar la salida.", c: false, e: "La entrada se procesa en paralelo; la salida, token a token." },
        { t: "om", p: "La caché de claves y valores sirve para…", o: ["No recalcular lo ya procesado en cada token nuevo", "Guardar contraseñas", "Borrar la conversación", "Cambiar la temperatura"], c: 0, e: "Acelera la generación." },
        { t: "om", p: "A 40 tokens por segundo, una respuesta de 400 tokens tarda unos…", o: ["10 segundos", "1 segundo", "100 segundos", "0,1 segundos"], c: 0, e: "400 / 40 = 10." }
      ],
      res: ["Bucle: predecir, elegir, agregar, repetir.", "Termina con un token de fin o un límite.", "Leer la entrada es paralelo; generar es secuencial y más lento.", "Caché KV y decodificación especulativa aceleran.", "El modelo se compromete token a token."]
    },
    {
      id: "9-8", t: "Escalar", d: "Parámetros, datos, cómputo y leyes de escala.", min: 40, k: "escala leyes de escala parametros datos computo chinchilla emergente",
      preg: "¿Por qué las empresas gastan miles de millones en modelos cada vez más grandes?",
      obj: ["Explicar las leyes de escala.", "Relacionar parámetros, datos y cómputo.", "Reconocer los límites y debates sobre escalar."],
      txt: `## Las leyes de escala
En 2020, investigadores de OpenAI (Kaplan y colegas) mostraron que la pérdida de un modelo de lenguaje baja de forma **predecible** al aumentar tres cosas:
1. **Parámetros** (tamaño del modelo).
2. **Datos** (tokens de entrenamiento).
3. **Cómputo** (operaciones totales de entrenamiento).

Las curvas siguen leyes de potencia: duplicar el cómputo mejora el resultado en una cantidad bastante previsible. Eso dio confianza para invertir en modelos más grandes.

## Chinchilla (2022)
DeepMind encontró que muchos modelos estaban **sub-entrenados**: eran muy grandes para la cantidad de datos que vieron. Con el mismo cómputo, conviene un modelo más pequeño entrenado con **más datos**. Una regla aproximada resultante: unos **20 tokens de entrenamiento por parámetro**. Su modelo Chinchilla (70 mil millones de parámetros, 1,4 billones de tokens) superó a modelos más grandes.

Hoy muchos modelos se entrenan con muchos más tokens por parámetro que esa regla, porque un modelo pequeño bien entrenado es más barato de **usar**.

## Capacidades «emergentes»
Algunas habilidades parecen aparecer de golpe al crecer el modelo (por ejemplo, ciertas sumas o razonamientos). Investigaciones posteriores (2023) sugirieron que muchas de esas «saltos» dependen de cómo se mide: con métricas graduales, la mejora es más continua. El debate sigue.

## ¿Se acaba la escala?
- **Datos**: el texto humano de calidad en internet es finito; se exploran datos sintéticos y otras fuentes.
- **Energía y costo**: los centros de datos más grandes requieren cientos de megawatts.
- **Nuevas formas de escalar**: dar más cómputo **al responder** (modelos que «piensan» más tiempo, lección 10.9).`,
      clave: "Más **parámetros, datos y cómputo** bajan la pérdida de forma **predecible** (leyes de escala). Chinchilla mostró que los datos importan tanto como el tamaño. Hoy también se escala el cómputo **al responder**.",
      ej: `**Aplicar la regla de Chinchilla.** Quieres un modelo de 8 mil millones de parámetros:
1. Tokens «óptimos» ≈ 20 × 8 000 millones = 160 mil millones de tokens.
2. Cómputo aproximado de entrenamiento ≈ 6 × parámetros × tokens = 6 × 8×10⁹ × 1,6×10¹¹ ≈ 7,7×10²¹ operaciones.
3. En la práctica, muchos modelos de ese tamaño se entrenan con 10 a 100 veces más tokens para que rindan más al usarlos.`,
      real: "Meta reportó haber entrenado modelos Llama 3 de 8 mil millones de parámetros con unos 15 billones de tokens (2024), muy por encima de la regla de Chinchilla, para obtener un modelo pequeño pero muy capaz.",
      aba: "Para Doña Mary, la consecuencia práctica es que hoy existen modelos pequeños muy buenos que corren rápido y barato, suficientes para escribir mensajes y organizar pedidos.",
      mitos: ["«El modelo más grande siempre es el mejor para todo.» Uno más pequeño bien entrenado puede ser suficiente y más barato.", "«Escalar resolverá automáticamente todos los problemas.» Persisten alucinaciones, sesgos y límites de datos y energía."],
      act: ["Con la calculadora C3, compara la memoria de un modelo de 8 mil millones y uno de 70 mil millones en 4 bits. ¿Cuál podrías usar en una laptop?", "8 mil millones en 4 bits ≈ 4–5 GB: cabe en muchas laptops. 70 mil millones ≈ 35–42 GB: requiere equipo especial. El modelo pequeño puede bastar para tareas sencillas."],
      quiz: [
        { t: "om", p: "Las leyes de escala dicen que la pérdida baja de forma predecible al aumentar…", o: ["Parámetros, datos y cómputo", "Colores y fuentes", "Usuarios y anuncios", "Solo el número de capas"], c: 0, e: "Kaplan y colegas, 2020." },
        { t: "om", p: "La lección principal de Chinchilla fue que…", o: ["Muchos modelos estaban sub-entrenados: hacían falta más datos", "Los modelos grandes no sirven", "Los datos no importan", "Hay que usar menos cómputo siempre"], c: 0, e: "Equilibrar tamaño y datos." },
        { t: "om", p: "La regla aproximada de Chinchilla es…", o: ["Unos 20 tokens por parámetro", "1 token por parámetro", "1 000 parámetros por token", "Ninguna"], c: 0, e: "Para el óptimo de cómputo." },
        { t: "vf", p: "Algunas capacidades «emergentes» parecen más graduales cuando se miden con otras métricas.", c: true, e: "Debate de 2023 en adelante." },
        { t: "om", p: "Una nueva forma de escalar es…", o: ["Dar más cómputo al momento de responder", "Usar menos datos", "Quitar la atención", "Eliminar los tokens"], c: 0, e: "Modelos que «piensan» más." }
      ],
      res: ["Más parámetros, datos y cómputo bajan la pérdida de forma predecible.", "Chinchilla: los datos importan tanto como el tamaño (~20 tokens por parámetro).", "Hoy se entrenan modelos pequeños con muchísimos datos.", "Las «capacidades emergentes» están en debate.", "Límites: datos, energía y costo; nuevo eje: cómputo al responder."]
    },
    {
      id: "9-9", t: "¿Qué pasa dentro? Interpretabilidad", d: "Neuronas, características, circuitos y lo que aún no se sabe.", min: 40, k: "interpretabilidad caracteristicas circuitos caja negra superposicion",
      preg: "Si un modelo tiene miles de millones de números, ¿se puede saber qué «piensa» por dentro?",
      obj: ["Definir la interpretabilidad.", "Explicar las ideas de características y circuitos.", "Reconocer avances y límites a 2026."],
      txt: `La **interpretabilidad** busca entender **qué representan** y **cómo calculan** los modelos por dentro. Es importante para la seguridad, para corregir errores y para confiar en sus decisiones.

## El problema
Las neuronas de un modelo de lenguaje no suelen significar una sola cosa: una misma neurona puede activarse con temas sin relación (se llaman neuronas **polisemánticas**). Una explicación es la **superposición**: el modelo guarda más conceptos que neuronas, repartidos en combinaciones.

## Características
Con técnicas como los **autocodificadores dispersos** (*sparse autoencoders*), investigadores han descompuesto la actividad interna en millones de **características** más claras. En 2024, Anthropic publicó que en uno de sus modelos encontró características para conceptos como el puente Golden Gate, errores de programación o adulación, y que al **amplificar** una característica cambiaba el comportamiento del modelo (por ejemplo, una versión que mencionaba el Golden Gate en todo).

## Circuitos
Más allá de conceptos sueltos, se estudian **circuitos**: cadenas de características y cabezas de atención que juntas realizan una tarea (por ejemplo, las cabezas de inducción para copiar patrones, o los pasos internos para responder una pregunta de dos saltos). En 2025 se publicaron trabajos que trazan estos circuitos en modelos de producción para ejemplos concretos.

## Límites (a 2026)
- Solo se entiende una **fracción** de lo que ocurre.
- Las técnicas son costosas y no explican todo el modelo.
- Lo que el modelo **escribe** como explicación de su razonamiento no siempre coincide con el cálculo interno real.

Aun así, la interpretabilidad avanzó mucho y es una de las líneas de investigación más activas en seguridad de la IA.`,
      clave: "La **interpretabilidad** intenta ver dentro del modelo. Las neuronas mezclan conceptos (superposición), pero se pueden extraer **características** y trazar **circuitos**. Avanza rápido, aunque aún se entiende solo una parte.",
      ej: `**Por qué una neurona puede significar varias cosas.** Imagina 3 neuronas y 6 conceptos.
1. Si cada concepto tuviera su neurona, solo cabrían 3 conceptos.
2. Con superposición, «perro» puede ser (1, 0, 0,2), «queso» (0,1; 1; 0), «lunes» (0; 0,2; 1)… y otros 3 conceptos como combinaciones distintas.
3. Mirando solo la neurona 1, se activa con «perro» y un poco con «queso»: parece confusa.
4. Un autocodificador disperso busca las direcciones que corresponden a cada concepto.`,
      real: "En mayo de 2024 Anthropic presentó durante un tiempo «Golden Gate Claude», una versión de su modelo con una característica interna amplificada que relacionaba casi cualquier tema con el puente Golden Gate: una demostración pública de que esas características influyen en la conducta.",
      aba: "Para un negocio, la consecuencia práctica es humilde: nadie puede garantizar exactamente por qué un modelo respondió algo. Por eso, en decisiones importantes, las personas revisan y deciden.",
      mitos: ["«Nadie tiene idea de lo que pasa dentro.» Hay avances concretos con características y circuitos.", "«Si el modelo explica su razonamiento, esa es la verdad de lo que calculó.» La explicación escrita puede no coincidir con el cálculo interno."],
      act: ["Pide a un chatbot que resuelva un problema y explique su razonamiento. Luego cambia un dato del problema y compara si la explicación cambia de forma coherente.", "A veces la explicación cambia de forma lógica y a veces no. Sirve para recordar que una explicación bien escrita no es una ventana directa al cálculo interno."],
      quiz: [
        { t: "om", p: "La interpretabilidad estudia…", o: ["Qué representan y cómo calculan los modelos por dentro", "Cómo traducir idiomas", "Cómo cobrar por tokens", "Cómo dibujar gráficas"], c: 0, e: "Ver dentro de la «caja negra»." },
        { t: "om", p: "Una neurona polisemántica…", o: ["Se activa con varios conceptos distintos", "Solo responde a un concepto", "No se activa nunca", "Es una neurona biológica"], c: 0, e: "Por la superposición." },
        { t: "om", p: "Los autocodificadores dispersos se usan para…", o: ["Extraer características más claras de la actividad interna", "Comprimir fotos", "Entrenar más rápido", "Traducir"], c: 0, e: "Separan conceptos superpuestos." },
        { t: "vf", p: "La explicación que escribe un modelo siempre coincide con su cálculo interno.", c: false, e: "Puede no coincidir." },
        { t: "om", p: "Un «circuito» en interpretabilidad es…", o: ["Una cadena de componentes que juntos hacen una tarea", "Un cable eléctrico", "Una carrera de autos", "Un tipo de token"], c: 0, e: "Por ejemplo, cabezas de inducción." }
      ],
      res: ["La interpretabilidad busca entender el interior de los modelos.", "Las neuronas mezclan conceptos por superposición.", "Se extraen características con autocodificadores dispersos.", "Se trazan circuitos que realizan tareas concretas.", "Se entiende solo una parte; las explicaciones escritas no son prueba del cálculo interno."]
    }
  ]
});
