// M8. El lenguaje convertido en números
registrarModulo({
  id: "m8", n: 8, nivel: 3, titulo: "El lenguaje convertido en números", quizMin: 25, quizN: 15,
  objetivo: "Explicar tokens, embeddings y cómo un modelo de lenguaje predice la siguiente palabra.",
  clave: "lenguaje tokens tokenizacion embeddings vectores similitud coseno modelo de lenguaje siguiente palabra temperatura muestreo ventana de contexto",
  labs: ["L15", "L16", "L17"], calcs: ["C2"],
  actividades: ["Tokeniza en [L15](#/lab/L15) un mensaje de WhatsApp tuyo y cuenta los tokens.", "Genera frases con temperatura 0,2, 1 y 2,5 en [L17](#/lab/L17) y describe la diferencia.", "Calcula con [C2](#/calc/C2) cuánto costaría responder 50 mensajes al día con un modelo por API."],
  extra: [
    { t: "ord", p: "Ordena lo que pasa con tu mensaje dentro de un modelo de lenguaje.", o: ["El texto se corta en tokens", "Cada token se convierte en un número y luego en un embedding", "El modelo calcula probabilidades para el siguiente token", "Se elige un token y se repite"], e: "Texto → tokens → vectores → probabilidades → elegir y repetir.", lec: "8-5" },
    { t: "om", p: "Si una conversación supera la ventana de contexto, lo más probable es que el modelo…", o: ["Olvide o no vea la parte más antigua", "Se vuelva más inteligente", "Responda más rápido", "Pida más memoria al usuario"], c: 0, e: "Solo puede atender a lo que cabe en su ventana.", lec: "8-8" }
  ],
  lecciones: [
    {
      id: "8-1", t: "Por qué el lenguaje es difícil", d: "Ambigüedad, contexto e ironía.", min: 30, k: "lenguaje natural ambiguedad contexto ironia",
      preg: "«Vi a la señora con el telescopio». ¿Quién tenía el telescopio?",
      obj: ["Reconocer las fuentes de dificultad del lenguaje humano.", "Explicar por qué las reglas no bastaron.", "Entender el papel del contexto."],
      txt: `El lenguaje humano es una de las cosas más difíciles para una máquina.

## Fuentes de dificultad
| Problema | Ejemplo |
|---|---|
| **Ambigüedad de palabras** | «banco» (para sentarse o de dinero); «cola» (de animal, fila o refresco) |
| **Ambigüedad de estructura** | «Vi a la señora con el telescopio» |
| **Referencias** | «Juan le dijo a Pedro que **él** ganó». ¿Quién ganó? |
| **Contexto y conocimiento del mundo** | «No cabe en la maleta porque es demasiado grande». ¿Qué es grande? |
| **Ironía y tono** | «¡Qué bonito día!» bajo una tormenta |
| **Variantes regionales** | «Ahorita», «guagua», «chamba», «pibe» |
| **Errores y abreviaturas** | «xq», «k onda», faltas de ortografía |

## Por qué fallaron las reglas
Durante décadas se intentó escribir gramáticas y diccionarios completos. Siempre aparecían excepciones. El lenguaje cambia, se mezcla y depende del contexto.

## La idea que funcionó
En vez de reglas, **aprender del uso**. Como dijo el lingüista J. R. Firth (1957): «conocerás una palabra por la compañía que mantiene». Si «café» y «té» aparecen en contextos parecidos («una taza de ___ caliente»), deben significar cosas parecidas. Los embeddings (lección 8.3) y los modelos de lenguaje aplican esta idea con enormes cantidades de texto.`,
      clave: "El lenguaje es **ambiguo**, depende del **contexto** y cambia sin parar. Las reglas no alcanzaron; funcionó **aprender del uso**: una palabra se conoce por las palabras que la acompañan.",
      ej: `**Resolver «cola» con contexto.**
1. «Hay mucha **cola** en el banco» → palabras vecinas: banco, mucha, hay → **fila**.
2. «El perro movía la **cola**» → perro, movía → **parte del animal**.
3. «Una **cola** bien fría, por favor» → fría, por favor → **refresco**.
Un modelo de lenguaje hace esto calculando cómo se relaciona cada palabra con sus vecinas (atención, módulo 9).`,
      real: "El «desafío de esquemas de Winograd» (2012) usa frases como la de la maleta para medir comprensión. Fue muy difícil para las máquinas hasta que los grandes modelos de lenguaje lograron resolver la mayoría hacia 2019–2020.",
      aba: "Un cliente escribe «¿tienes de la que me llevé la otra vez?». Para responder, hay que saber quién es y qué compró. Un chatbot sin ese contexto no puede adivinarlo: hay que dárselo (módulo 13).",
      mitos: ["«Un diccionario completo basta para entender un idioma.» Falta el contexto, la intención y el conocimiento del mundo.", "«Si el modelo entiende inglés, entiende igual el español de todas las regiones.» Depende de los datos con que se entrenó."],
      act: ["Escribe 5 frases ambiguas del español de tu región (doble sentido, palabras regionales). Pruébalas con un chatbot y anota cuáles interpreta bien.", "Los modelos suelen resolver bien la ambigüedad común, pero fallan más con expresiones muy locales o recientes, porque aparecieron poco en sus datos."],
      quiz: [
        { t: "om", p: "En «el banco cerró temprano», «banco» probablemente significa…", o: ["Asiento", "Institución financiera", "Grupo de peces", "Arena"], c: 1, e: "El contexto «cerró temprano» lo indica." },
        { t: "om", p: "La idea de Firth sobre el significado dice que…", o: ["Una palabra se conoce por las palabras que la acompañan", "Las palabras no tienen significado", "Solo importan las reglas", "Hay que memorizar diccionarios"], c: 0, e: "Base de los embeddings." },
        { t: "vf", p: "La ironía es fácil de detectar solo con las palabras.", c: false, e: "Depende del tono y del contexto." },
        { t: "om", p: "«No cabe en la maleta porque es demasiado grande». Lo grande es…", o: ["La maleta", "Lo que no cabe", "El cuarto", "Nada"], c: 1, e: "Requiere conocimiento del mundo." },
        { t: "om", p: "¿Por qué fallaron los sistemas basados solo en reglas gramaticales?", o: ["Siempre aparecían excepciones y el lenguaje cambia", "Eran muy rápidos", "No había computadoras", "Por falta de diccionarios"], c: 0, e: "El lenguaje es demasiado variable." }
      ],
      res: ["El lenguaje es ambiguo en palabras, estructura y referencias.", "Depende del contexto, del tono y del conocimiento del mundo.", "Las reglas no alcanzaron.", "Funcionó aprender del uso: el significado por la compañía.", "Las variantes regionales siguen siendo un reto."]
    },
    {
      id: "8-2", t: "Tokens y tokenización", d: "Palabras, pedazos y por qué «cuentan» los tokens.", min: 40, e: true, lab: "L15", k: "token tokens tokenizacion bpe vocabulario",
      preg: "Los servicios de IA cobran «por token». ¿Qué es exactamente un token?",
      obj: ["Definir token y tokenización.", "Explicar por qué se usan pedazos de palabras.", "Estimar tokens de un texto y su impacto en costo y límites."],
      txt: `Un modelo de lenguaje no lee letras ni palabras completas: lee **tokens**, pedazos de texto que pueden ser una palabra completa, una parte de palabra, un signo o un espacio.

## ¿Por qué pedazos?
- Si cada **letra** fuera un token, los textos serían larguísimos.
- Si cada **palabra** fuera un token, el vocabulario sería infinito (nombres, palabras nuevas, errores de escritura).
- Con **subpalabras**, las palabras comunes son un solo token y las raras se arman con pedazos: «inteligencia» puede ser 1 token y «superpaquetote» quizá 3 o 4.

## Cómo se crea el vocabulario
El método más común, **BPE** (*byte pair encoding*), empieza con caracteres y va uniendo los pares que más se repiten en los datos hasta llegar a un tamaño elegido (por ejemplo, 50 000 o 200 000 tokens). Cada token tiene un número de identificación.

## Consecuencias prácticas
1. **Costo**: las API cobran por millón de tokens de entrada y de salida (calculadora [C2](#/calc/C2)).
2. **Límites**: la ventana de contexto se mide en tokens (lección 8.8).
3. **Idiomas**: los tokenizadores entrenados sobre todo con inglés parten el español en más pedazos, así que el mismo mensaje puede costar más tokens en español.
4. **Errores curiosos**: como el modelo no «ve» letras sueltas, contar las letras de una palabra o escribirla al revés le puede costar trabajo.

## Regla aproximada
En inglés, 1 token ≈ ¾ de palabra. En español suele haber algo más de tokens por palabra. Para estimar, cuenta **entre 1,3 y 1,7 tokens por palabra** (varía por modelo).`,
      clave: "Los **tokens** son pedazos de texto (palabras o partes). El modelo solo ve sus números. Todo se mide en tokens: **costo**, **límites** de contexto y velocidad.",
      ej: `**Tokenizar a mano con un vocabulario pequeño.** Vocabulario: [« la», « tienda», « abre», « temprano», «temp», «rano», « domingo», «s»].
1. «la tienda abre temprano» → [« la», « tienda», « abre», « temprano»] = 4 tokens.
2. «domingos» → [« domingo», «s»] = 2 tokens.
3. Una palabra que no está, como «abarrotes», se partiría en pedazos más pequeños, hasta letras sueltas si hace falta.`,
      dentro: "Abajo está el tokenizador del laboratorio L15. Escribe palabras comunes y raras y mira cómo cambian los cortes.",
      real: "Los tokenizadores de los modelos de OpenAI pasaron de unos 50 000 tokens (GPT-2) a unos 200 000 en modelos de 2024, en parte para representar mejor idiomas distintos del inglés con menos tokens.",
      aba: "Si Doña Mary paga una API para responder WhatsApp, los mensajes largos con todo su catálogo pegado en cada pregunta gastan muchos tokens. Mandar solo lo necesario ahorra dinero.",
      mitos: ["«Un token es una palabra.» A veces sí, a veces es un pedazo o un signo.", "«El modelo lee letra por letra.» Lee tokens; por eso falla al contar letras."],
      act: ["En el laboratorio L15 escribe el mismo mensaje en español y en inglés (si sabes) o con y sin faltas de ortografía. Compara cuántos tokens salen.", "Las palabras con faltas o poco comunes se parten en más pedazos. Escribir claro no solo ayuda a que el modelo entienda: también usa menos tokens."],
      quiz: [
        { t: "om", p: "Un token es…", o: ["Un pedazo de texto: palabra, parte de palabra o signo", "Una moneda digital", "Un párrafo", "Una imagen"], c: 0, e: "Es la unidad que lee el modelo." },
        { t: "om", p: "Las API de modelos de lenguaje suelen cobrar…", o: ["Por token de entrada y salida", "Por letra", "Por minuto de pantalla", "Una sola vez para siempre"], c: 0, e: "Por millón de tokens." },
        { t: "vf", p: "Una palabra rara suele dividirse en varios tokens.", c: true, e: "Se arma con subpalabras." },
        { t: "om", p: "BPE es un método para…", o: ["Crear el vocabulario de tokens", "Comprimir fotos", "Entrenar redes convolucionales", "Medir la temperatura"], c: 0, e: "Une los pares de caracteres más frecuentes." },
        { t: "om", p: "¿Por qué a un modelo le puede costar contar las letras de una palabra?", o: ["Porque ve tokens, no letras", "Porque no sabe contar nunca", "Porque está cansado", "No le cuesta"], c: 0, e: "La palabra puede ser un solo token." }
      ],
      res: ["El modelo lee tokens, no letras ni palabras.", "Los tokens son subpalabras: un equilibrio entre letras y palabras.", "BPE crea el vocabulario uniendo pares frecuentes.", "Costo, límites y velocidad se miden en tokens.", "El español suele usar algo más de tokens por palabra."]
    },
    {
      id: "8-3", t: "Embeddings: palabras como puntos", d: "El significado como posición en un mapa.", min: 45, e: true, lab: "L16", k: "embedding embeddings vectores significado word2vec espacio semantico",
      preg: "¿Cómo puede una máquina saber que «perro» se parece más a «gato» que a «tortilla»?",
      obj: ["Definir embedding.", "Explicar cómo se aprenden los embeddings del contexto.", "Interpretar distancias en un espacio de embeddings."],
      txt: `Un **embedding** es una lista de números (un vector) que representa el **significado** de un token, una palabra, una frase o un documento. Cosas con significado parecido tienen vectores **cercanos**.

## Del número de token al significado
El número de token (por ejemplo, «perro» = 18 342) no dice nada del significado: es como un número de lista. Por eso cada token se traduce a un embedding de cientos o miles de números, **aprendidos** durante el entrenamiento.

## ¿Cómo se aprenden?
Con la idea de Firth: palabras que aparecen en contextos parecidos reciben vectores parecidos.
- «El ___ ladra en el patio» → perro.
- «El ___ maúlla en el patio» → gato.
- Comparten «el ___ … en el patio»: quedan cerca.

En 2013, **word2vec** (Google, Tomas Mikolov y colegas) popularizó esta técnica entrenando una red pequeña para predecir palabras vecinas. Hoy los embeddings se aprenden dentro de los grandes modelos.

## Un mapa de significados
Imagina un mapa donde:
- Frutas, bebidas, animales y profesiones forman «barrios».
- Las direcciones tienen sentido: hay una dirección aproximada de «masculino → femenino» o de «país → capital».

En la práctica tienen cientos de dimensiones sin nombre; para verlos se proyectan a 2D (como en el laboratorio).

## Más allá de las palabras
Hay embeddings de frases, párrafos, imágenes, productos y usuarios. Son la base de la **búsqueda por significado** y del RAG (módulo 13): «¿cuánto cuesta el envío?» queda cerca de «la entrega cuesta $15», aunque no comparten palabras.`,
      clave: "Un **embedding** es un vector que representa el **significado**: lo parecido queda **cerca**. Se aprende del contexto en que aparecen las palabras y es la base de la búsqueda por significado.",
      ej: `**Distancias en un mapa de 2 dimensiones** (inventado para el ejemplo): perro (2, 8), gato (2,5; 7,5), tortilla (9, 1).
1. perro–gato: √(0,5² + 0,5²) ≈ 0,71.
2. perro–tortilla: √(7² + 7²) ≈ 9,9.
3. «gato» está unas 14 veces más cerca de «perro» que «tortilla».
En un modelo real son cientos de dimensiones, pero la idea es igual.`,
      dentro: "En el laboratorio de abajo toca una palabra y verás sus vecinas más parecidas. Las dimensiones aquí tienen nombre para que las entiendas; en un modelo real se aprenden solas.",
      real: "Los buscadores de comercio electrónico usan embeddings para que «tenis para correr» encuentre «zapatillas deportivas» aunque no compartan palabras. Las plataformas de música y video los usan para recomendar.",
      aba: "Con embeddings, un buscador del catálogo de Doña Mary encontraría «Coca» al escribir «refresco de cola», o «jabón para trastes» al escribir «lavatrastes».",
      mitos: ["«Cada dimensión significa algo claro.» Casi nunca; el significado está repartido.", "«Los embeddings entienden como una persona.» Capturan patrones de uso, incluidos los sesgos del texto."],
      act: ["En el laboratorio L16, toca «leche», «tienda» y «princesa». Anota sus 3 vecinas. ¿Tienen sentido?", "Verás barrios: bebidas, lugares, realeza. Prueba también «doctora»: queda cerca de «doctor» y de «mujer». En modelos reales, a veces aparecen asociaciones estereotipadas porque el texto de internet las tiene."],
      quiz: [
        { t: "om", p: "Un embedding es…", o: ["Un vector que representa el significado", "Un tipo de token", "Una imagen comprimida", "Un error del modelo"], c: 0, e: "Lista de números con significado." },
        { t: "om", p: "En un buen espacio de embeddings, «café» queda cerca de…", o: ["«té»", "«martillo»", "«montaña»", "«siete»"], c: 0, e: "Aparecen en contextos parecidos." },
        { t: "vf", p: "Los embeddings se aprenden a partir de los contextos en que aparecen las palabras.", c: true, e: "Idea de Firth aplicada." },
        { t: "om", p: "¿Qué técnica de 2013 popularizó los embeddings de palabras?", o: ["word2vec", "ELIZA", "YOLO", "AlexNet"], c: 0, e: "De Google." },
        { t: "om", p: "La búsqueda por significado usa embeddings para…", o: ["Encontrar textos parecidos aunque no compartan palabras", "Contar letras", "Traducir imágenes", "Cobrar menos"], c: 0, e: "Base del RAG." }
      ],
      res: ["Un embedding es un vector de significado.", "Lo parecido queda cerca.", "Se aprende del contexto (word2vec, modelos actuales).", "Hay embeddings de palabras, frases, imágenes, productos.", "Son la base de la búsqueda por significado."]
    },
    {
      id: "8-4", t: "Similitud y analogías", d: "Coseno; «rey − hombre + mujer».", min: 40, k: "similitud coseno analogias aritmetica vectores",
      preg: "Si a «rey» le quitas «hombre» y le sumas «mujer», ¿qué obtienes?",
      obj: ["Calcular la similitud coseno de dos vectores pequeños.", "Explicar las analogías con vectores.", "Reconocer sus límites."],
      txt: `## Similitud coseno
Mide si dos vectores **apuntan en la misma dirección**, sin importar su largo:

> coseno = (a·b) / (|a| × |b|)

donde a·b es el **producto punto** (multiplicar posición por posición y sumar) y |a| es el largo del vector.
| Valor | Significado |
|---|---|
| 1 | Misma dirección: muy parecidos |
| 0 | Perpendiculares: sin relación |
| −1 | Direcciones opuestas |

Se prefiere a la distancia en embeddings porque un texto largo y uno corto sobre el mismo tema apuntan igual aunque tengan largos distintos.

## Analogías
Con word2vec se descubrió que la **aritmética de vectores** captura relaciones:

> rey − hombre + mujer ≈ reina

La diferencia «hombre → mujer» es parecida a «rey → reina». Otras: «Madrid − España + Francia ≈ París».

## Límites
- Funciona en ejemplos llamativos, pero no siempre; muchos resultados publicados excluían las palabras de entrada para que funcionaran.
- Refleja **sesgos**: en 2016 un estudio («Man is to Computer Programmer as Woman is to Homemaker?») mostró analogías estereotipadas en embeddings entrenados con noticias.
- Los modelos modernos usan embeddings que **cambian con el contexto**: «banco» tiene vectores distintos en «banco de peces» y «banco de dinero».`,
      clave: "La **similitud coseno** mide si dos vectores apuntan igual (1 = muy parecidos). Las **analogías** funcionan como aritmética de vectores, aunque no siempre y con sesgos incluidos.",
      ej: `**Coseno a mano.** a = (1, 2, 0), b = (2, 4, 1).
1. Producto punto: 1·2 + 2·4 + 0·1 = 10.
2. |a| = √(1 + 4 + 0) = √5 ≈ 2,24. |b| = √(4 + 16 + 1) = √21 ≈ 4,58.
3. Coseno = 10 / (2,24 × 4,58) ≈ 0,98 → **muy parecidos**.
**Analogía** con vectores [realeza, masculino, femenino]: rey (1, 1, 0) − hombre (0, 1, 0) + mujer (0, 0, 1) = (1, 0, 1) = reina.`,
      real: "Los buscadores semánticos y bases vectoriales (como las usadas en RAG) calculan millones de similitudes coseno por segundo para encontrar los fragmentos más parecidos a una pregunta.",
      aba: "Con similitud coseno, Doña Mary puede agrupar mensajes de clientes parecidos («¿a qué hora abren?», «¿ya abrieron?», «¿horario del domingo?») y responderlos con la misma plantilla.",
      mitos: ["«Las analogías siempre funcionan.» Funcionan en algunos casos llamativos.", "«Los embeddings son neutrales.» Reflejan los sesgos del texto con que se entrenaron."],
      act: ["En el laboratorio L16, prueba las analogías «princesa − mujer + hombre», «gatito − gato + perro» y «doctora − mujer + hombre».", "Deberían dar «príncipe», «cachorro» y «doctor». Inventa una que no funcione y piensa por qué: falta una dimensión que capture esa relación."],
      quiz: [
        { t: "om", p: "Una similitud coseno de 1 significa…", o: ["Vectores en la misma dirección", "Vectores opuestos", "Sin relación", "Error"], c: 0, e: "Máxima similitud." },
        { t: "om", p: "El producto punto de (1, 2) y (3, 4) es…", o: ["11", "10", "7", "14"], c: 0, e: "1·3 + 2·4 = 11." },
        { t: "om", p: "«rey − hombre + mujer» suele dar…", o: ["reina", "rey", "hombre", "perro"], c: 0, e: "La analogía clásica de word2vec." },
        { t: "vf", p: "Los embeddings pueden reflejar estereotipos presentes en el texto de entrenamiento.", c: true, e: "Lo mostraron estudios desde 2016." },
        { t: "om", p: "En los modelos modernos, el embedding de «banco»…", o: ["Cambia según el contexto de la frase", "Es siempre igual", "No existe", "Es una imagen"], c: 0, e: "Son embeddings contextuales." }
      ],
      res: ["La similitud coseno compara direcciones de vectores.", "1 = muy parecidos; 0 = sin relación.", "Las analogías se calculan con aritmética de vectores.", "No siempre funcionan y reflejan sesgos.", "Los modelos modernos usan embeddings que dependen del contexto."]
    },
    {
      id: "8-5", t: "Un modelo de lenguaje predice la siguiente palabra", d: "Probabilidades sobre el vocabulario.", min: 40, e: true, k: "modelo de lenguaje prediccion siguiente palabra token probabilidad autorregresivo",
      preg: "Si te digo «Buenos días, ¿cómo…», ¿qué palabra esperas? Acabas de hacer lo que hace un modelo de lenguaje.",
      obj: ["Definir un modelo de lenguaje.", "Explicar la generación token por token.", "Entender por qué «predecir la siguiente palabra» produce habilidades sorprendentes."],
      txt: `Un **modelo de lenguaje** es un modelo que, dado un texto, calcula la **probabilidad de cada token posible como siguiente**.

> «La tienda abre a las…» → «siete» 31 %, «ocho» 27 %, «nueve» 12 %, «diez» 6 %, …

## Generar texto
Para escribir, el modelo repite un ciclo (se llama **autorregresivo**):
1. Lee todo el texto hasta ahora.
2. Calcula las probabilidades del siguiente token.
3. Elige uno (lección 8.7).
4. Lo agrega al texto y vuelve al paso 1.

Una respuesta de 300 palabras son unos 400 ciclos.

## Por qué algo tan simple da tanto
Para predecir bien la siguiente palabra en **cualquier** texto de internet, el modelo tiene que captar muchísimas cosas:
- Gramática: después de «los» viene un plural.
- Hechos: «La capital de Francia es…» → París.
- Razonamiento: «Si tengo 3 manzanas y como una, me quedan…» → 2.
- Estilo y tono: un poema, un contrato o un mensaje de WhatsApp.

Ilya Sutskever, cofundador de OpenAI, lo ha resumido diciendo que predecir bien el siguiente token obliga a entender en buena medida el texto. Si eso es «entender» como un humano sigue en debate.

## Lo que esto implica
- El modelo **no busca** la respuesta en una base de datos: **genera** lo más probable.
- Por eso puede **alucinar**: si la respuesta correcta no fue frecuente en sus datos, genera algo que *suena* correcto.
- Un modelo «base» solo continúa textos; para que **responda como asistente** hace falta el ajuste de la lección 10.5.`,
      clave: "Un modelo de lenguaje calcula **probabilidades del siguiente token** y genera texto repitiendo **elegir → agregar → volver a predecir**. Predecir bien exige captar gramática, hechos y razonamiento, pero no garantiza verdad.",
      ej: `**Generar 3 tokens a mano** con probabilidades inventadas:
1. Texto: «Hoy hay» → «tamales» 40 %, «pan» 30 %, «promoción» 20 %… Elegimos **tamales**.
2. «Hoy hay tamales» → «de» 50 %, «calientes» 30 %… Elegimos **de**.
3. «Hoy hay tamales de» → «rajas» 35 %, «pollo» 30 %, «dulce» 20 %… Elegimos **rajas**.
Resultado: «Hoy hay tamales de rajas». Cada token depende de todo lo anterior.`,
      real: "El teclado predictivo de tu celular es un modelo de lenguaje muy pequeño: sugiere la siguiente palabra. Los chatbots hacen lo mismo con modelos miles de veces más grandes y con el texto completo como contexto.",
      aba: "Cuando Doña Mary escribe «Gracias por su», el teclado sugiere «preferencia». Es un mini modelo de lenguaje que aprendió de sus propios mensajes.",
      mitos: ["«El chatbot busca la respuesta en internet cada vez.» Genera token por token; algunos además pueden buscar.", "«Si lo generó, lo sabe.» Generar lo probable no es verificar lo verdadero."],
      act: ["Escribe el inicio de 5 frases y, para cada una, anota las 3 palabras que crees más probables con un porcentaje. Compáralas con lo que sugiere el teclado de tu celular.", "Verás que tus probabilidades dependen mucho del contexto, igual que las del modelo. Con frases muy comunes («feliz…» → «cumpleaños») la probabilidad se concentra en una opción."],
      quiz: [
        { t: "om", p: "Un modelo de lenguaje calcula…", o: ["La probabilidad del siguiente token", "El precio de las palabras", "La traducción exacta siempre", "Cuántas letras hay"], c: 0, e: "Esa es su tarea básica." },
        { t: "om", p: "Generar texto token por token, usando lo ya generado, se llama…", o: ["Autorregresivo", "Supervisado", "Agrupamiento", "Convolucional"], c: 0, e: "Cada salida se vuelve entrada." },
        { t: "vf", p: "Un modelo de lenguaje siempre consulta una base de datos de hechos verificados.", c: false, e: "Genera lo probable según lo aprendido." },
        { t: "om", p: "¿Por qué un modelo puede alucinar?", o: ["Porque genera lo que suena probable, no lo que verificó", "Porque está roto", "Porque no tiene electricidad", "Nunca alucina"], c: 0, e: "Probable no es igual a verdadero." },
        { t: "om", p: "El teclado predictivo del celular es…", o: ["Un modelo de lenguaje pequeño", "Un sistema experto médico", "Una red de visión", "Nada relacionado"], c: 0, e: "Predice la siguiente palabra." }
      ],
      res: ["Un modelo de lenguaje predice el siguiente token.", "Genera texto en un ciclo autorregresivo.", "Predecir bien exige captar gramática, hechos y razonamiento.", "Genera lo probable, por eso puede alucinar.", "El teclado predictivo es un ejemplo pequeño."]
    },
    {
      id: "8-6", t: "De los n-gramas a las redes", d: "Contar frente a aprender.", min: 35, k: "ngramas bigramas markov conteo redes neuronales lenguaje",
      preg: "¿Se podría hacer un modelo de lenguaje solo contando qué palabra sigue a cuál?",
      obj: ["Explicar los modelos de n-gramas.", "Identificar sus límites.", "Entender qué aportaron las redes neuronales."],
      txt: `## Modelos de n-gramas
Antes de las redes, los modelos de lenguaje **contaban**. Un **bigrama** es un par de palabras seguidas; un **trigrama**, tres.

> P(«leche» | «compra») = veces que aparece «compra leche» / veces que aparece «compra»

Ya en 1948 Claude Shannon generó textos con este método para mostrar cómo se parecen cada vez más al inglés al usar más palabras de contexto. Los n-gramas se usaron durante décadas en reconocimiento de voz, teclados y traducción.

## Sus límites
1. **Contexto corto**: un trigrama solo ve 2 palabras atrás. En «El gato que vivía con mi abuela en el rancho **estaba**…» ya olvidó al gato.
2. **Escasez**: la mayoría de combinaciones de 5 palabras nunca aparecieron en los datos, aunque sean perfectamente normales.
3. **Sin generalización**: si vio «compra leche» pero nunca «compra jugo», no sabe que se parecen.

## Lo que aportaron las redes
En 2003, Yoshua Bengio y su equipo propusieron un **modelo de lenguaje neuronal** con embeddings: palabras parecidas comparten información, así que aprender sobre «leche» ayuda con «jugo». Después vinieron las recurrentes (contexto más largo) y los transformers (contexto de miles de tokens y atención a todo a la vez).

| | n-gramas | Redes neuronales modernas |
|---|---|---|
| Cómo aprenden | Contando | Ajustando pesos |
| Contexto | 1 a 4 palabras | Miles a millones de tokens |
| Generalización | Ninguna | Por similitud de embeddings |`,
      clave: "Los **n-gramas** cuentan qué palabras siguen a otras. Son simples pero ven poco contexto y no generalizan. Las **redes** con embeddings comparten lo aprendido entre palabras parecidas y ven mucho más contexto.",
      ej: `**Calcular un bigrama.** Texto: «la señora compra leche. el niño compra pan. la señora compra pan.»
1. «compra» aparece 3 veces.
2. Le sigue «leche» 1 vez y «pan» 2 veces.
3. P(pan | compra) = 2/3 ≈ 67 %; P(leche | compra) = 1/3 ≈ 33 %.
4. P(jugo | compra) = 0: nunca lo vio, aunque sea razonable. Ese es el problema de la escasez.`,
      real: "Durante años, los sistemas de traducción estadística de los grandes buscadores usaron modelos de n-gramas entrenados con billones de palabras de la web. Fueron reemplazados por redes neuronales hacia 2016–2017.",
      aba: "El laboratorio L17 es un modelo de bigramas entrenado con frases de una tienda. Verás que produce frases de abarrotes, pero a veces mezcla cosas sin sentido porque solo ve una palabra atrás.",
      mitos: ["«Los chatbots solo cuentan palabras.» Los modelos modernos aprenden representaciones, no solo conteos.", "«Más n (más palabras) siempre es mejor en n-gramas.» Aumenta la escasez de datos."],
      act: ["Con el texto del ejemplo, calcula P(señora | la) y P(niño | el).", "«la» aparece 2 veces y siempre le sigue «señora»: 100 %. «el» aparece 1 vez seguido de «niño»: 100 %. Con tan pocos datos, el modelo es tajante y frágil."],
      quiz: [
        { t: "om", p: "Un bigrama es…", o: ["Un par de palabras seguidas", "Un modelo de imágenes", "Dos gramos", "Un tipo de red"], c: 0, e: "Base de los modelos de conteo." },
        { t: "om", p: "Si «compra» aparece 4 veces y 3 va seguida de «pan», P(pan | compra) es…", o: ["0,75", "0,25", "3", "4"], c: 0, e: "3/4." },
        { t: "vf", p: "Un modelo de trigramas puede relacionar palabras que están a 20 palabras de distancia.", c: false, e: "Solo ve 2 palabras atrás." },
        { t: "om", p: "La gran ventaja de los modelos neuronales sobre los n-gramas es…", o: ["Generalizan por similitud entre palabras y ven más contexto", "Son más simples", "No necesitan datos", "Cuentan más rápido"], c: 0, e: "Gracias a los embeddings." },
        { t: "om", p: "¿Quién generó texto con n-gramas en 1948?", o: ["Claude Shannon", "Alan Turing", "Geoffrey Hinton", "Ada Lovelace"], c: 0, e: "En su teoría de la información." }
      ],
      res: ["Los n-gramas cuentan secuencias de palabras.", "Se usaron décadas en voz, teclados y traducción.", "Ven poco contexto y sufren escasez de datos.", "Los modelos neuronales (2003 en adelante) generalizan con embeddings.", "Los transformers llevaron el contexto a miles de tokens."]
    },
    {
      id: "8-7", t: "Temperatura y muestreo", d: "Creativo frente a predecible.", min: 40, e: true, lab: "L17", k: "temperatura muestreo top-p top-k voraz aleatoriedad creatividad",
      preg: "¿Por qué si le pides lo mismo dos veces a un chatbot, a veces te da respuestas distintas?",
      obj: ["Explicar cómo se elige el siguiente token.", "Describir el efecto de la temperatura.", "Elegir ajustes según la tarea."],
      txt: `Una vez calculadas las probabilidades, hay que **elegir** un token. Hay varias estrategias:

## Estrategias
| Estrategia | Cómo elige | Resultado |
|---|---|---|
| **Voraz** | Siempre el más probable | Predecible, a veces repetitivo |
| **Muestreo** | Al azar, según las probabilidades | Variado |
| **Top-k** | Al azar entre los k más probables | Evita opciones absurdas |
| **Top-p** (núcleo) | Al azar entre los más probables que suman p (por ejemplo, 90 %) | Se adapta a la situación |

## La temperatura
Antes de elegir, las probabilidades se «aplanan» o se «afilan»:
- **Temperatura baja** (0 a 0,3): las opciones probables se vuelven casi seguras → respuestas **consistentes**. Útil para datos, código, extraer información.
- **Temperatura 1**: probabilidades tal como las calculó el modelo.
- **Temperatura alta** (1,5 o más): las opciones raras ganan peso → respuestas **creativas**… o incoherentes.

Técnicamente se dividen las puntuaciones entre la temperatura antes del softmax.

## Por qué cambia la respuesta
Con muestreo, cada vez que preguntas se lanzan «dados» distintos. Por eso dos respuestas pueden diferir, y por eso conviene **regenerar** o pedir varias opciones cuando buscas ideas.

## En la práctica
Las aplicaciones de chat fijan estos valores por ti. Por API puedes elegirlos. Una temperatura baja **no elimina** las alucinaciones: solo hace más repetible la respuesta.`,
      clave: "El modelo da probabilidades; la **estrategia de muestreo** y la **temperatura** deciden qué token se elige. **Baja** = consistente; **alta** = creativa y arriesgada. Por eso las respuestas varían.",
      ej: `**Efecto de la temperatura.** Probabilidades originales para la siguiente palabra: «siete» 50 %, «ocho» 30 %, «once» 20 %.
1. Temperatura 0,5 (elevar a 1/0,5 = 2 y normalizar): 0,25 : 0,09 : 0,04 → **66 %, 24 %, 11 %**. Se concentra en «siete».
2. Temperatura 2 (elevar a 0,5): 0,71 : 0,55 : 0,45 → **42 %, 32 %, 26 %**. Se reparte más.
3. Voraz: siempre «siete».`,
      dentro: "En el laboratorio de abajo mueve la temperatura y mira cómo cambian las barras de probabilidad y las frases generadas.",
      real: "Las documentaciones de las API de modelos de lenguaje recomiendan temperaturas bajas para tareas de extracción, clasificación y código, y más altas para lluvia de ideas y textos creativos.",
      aba: "Para su lista de precios, Doña Mary quiere temperatura baja (siempre igual). Para ideas de nombres para su promoción navideña, le sirve temperatura alta y pedir 10 opciones.",
      mitos: ["«Temperatura 0 garantiza la verdad.» Solo da la respuesta más probable, que puede ser falsa.", "«Si responde distinto, está fallando.» Es el muestreo funcionando."],
      act: ["En el laboratorio L17, con la palabra «la», genera frases con temperatura 0,2, 1 y 2,5. Describe cada resultado en una línea.", "Con 0,2 salen casi siempre las mismas frases; con 1, variedad razonable; con 2,5, combinaciones extrañas. Así se ve el compromiso entre consistencia y creatividad."],
      quiz: [
        { t: "om", p: "Con temperatura baja, las respuestas son…", o: ["Más consistentes y predecibles", "Más locas", "Más largas siempre", "Más caras"], c: 0, e: "Se concentra en lo más probable." },
        { t: "om", p: "La estrategia voraz elige…", o: ["Siempre el token más probable", "Al azar", "El menos probable", "El más largo"], c: 0, e: "Es determinista." },
        { t: "vf", p: "Temperatura 0 elimina las alucinaciones.", c: false, e: "Solo hace la respuesta más repetible." },
        { t: "om", p: "Para pedir ideas creativas conviene…", o: ["Temperatura más alta y varias opciones", "Temperatura 0", "No usar IA", "Un solo intento"], c: 0, e: "Más variedad." },
        { t: "om", p: "Top-p (núcleo) elige al azar entre…", o: ["Los tokens más probables que juntos suman p", "Todos los tokens", "Solo el último", "Los menos probables"], c: 0, e: "Se adapta a cada situación." }
      ],
      res: ["El modelo da probabilidades; luego se elige un token.", "Estrategias: voraz, muestreo, top-k, top-p.", "Temperatura baja: consistente; alta: creativa.", "El muestreo explica por qué cambian las respuestas.", "La temperatura no corrige alucinaciones."]
    },
    {
      id: "8-8", t: "La ventana de contexto", d: "Cuánto «recuerda» en una conversación.", min: 35, k: "ventana de contexto memoria conversacion tokens limite",
      preg: "En una conversación muy larga, el chatbot «olvida» algo que le dijiste al principio. ¿Por qué?",
      obj: ["Definir la ventana de contexto.", "Explicar cómo funciona la «memoria» de un chat.", "Aplicar estrategias para conversaciones largas."],
      txt: `La **ventana de contexto** es la cantidad máxima de tokens que el modelo puede considerar a la vez: tu mensaje, la conversación anterior, las instrucciones del sistema, los documentos adjuntos **y** la respuesta que genera.

## Tamaños
Los primeros modelos de 2020 manejaban unos 2 000 tokens (unas pocas páginas). A 2026, muchos modelos manejan **cientos de miles** de tokens y algunos alrededor de **un millón o más** (varios libros). Verifica el de tu herramienta: cambia rápido.

## Cómo «recuerda» un chat
El modelo **no tiene memoria propia entre mensajes**. En cada turno, la aplicación le vuelve a enviar **toda la conversación** (o lo que quepa). Si la conversación supera la ventana:
- Se recortan los mensajes más antiguos, o
- La aplicación los resume.

Algunas aplicaciones añaden «memorias» guardadas aparte (preferencias, datos que pediste recordar) y las insertan en el contexto: es una función de la aplicación, no del modelo.

## Más contexto no siempre es mejor
- **Costo**: cada token de contexto se paga en cada mensaje.
- **Atención diluida**: con textos larguísimos, los modelos a veces pasan por alto datos en medio (estudios llamaron a esto «perdido en el medio»).
- **Velocidad**: más contexto, respuestas más lentas.

## Buenas prácticas
1. Empieza una conversación nueva para un tema nuevo.
2. Repite al inicio lo esencial (quién eres, qué necesitas).
3. Pega solo los documentos relevantes, o usa RAG (módulo 13).
4. Pide resúmenes de la conversación cuando se alarga.`,
      clave: "La **ventana de contexto** es todo lo que el modelo ve a la vez, medido en tokens. El modelo **no recuerda** entre mensajes: la app le reenvía la conversación. Lo que no cabe, se pierde o se resume.",
      ej: `**¿Cabe el catálogo?** Doña Mary quiere pegar su catálogo de 600 productos (≈ 15 tokens por línea) en cada pregunta.
1. Catálogo: 600 × 15 = 9 000 tokens.
2. Pregunta + respuesta: ≈ 500 tokens.
3. Cabe sin problema en una ventana de 128 000 tokens.
4. Pero si hace 100 preguntas al día por API, paga 100 × 9 500 ≈ 950 000 tokens diarios. Con RAG enviaría solo las 20 líneas relevantes (≈ 300 tokens).`,
      real: "Un estudio de 2023 («Lost in the Middle», Liu y colegas) encontró que varios modelos usaban mejor la información al inicio y al final de contextos largos que la del medio. Los modelos posteriores mejoraron, pero la recomendación de poner lo importante al principio sigue siendo útil.",
      aba: "Doña Mary tenía una sola conversación con el chatbot desde hacía meses y las respuestas empeoraban. Ahora abre una conversación por tema: «promociones», «pedidos», «mensajes a clientes».",
      mitos: ["«El chatbot me conoce porque hablamos ayer.» Solo si la app guardó memorias o reenvía esa conversación.", "«Con ventana enorme, puedo pegar todo sin pensar.» Cuesta más y puede diluir la atención."],
      act: ["En una conversación larga con un chatbot, pregúntale por un detalle que mencionaste al principio. Luego abre una conversación nueva y pregunta lo mismo.", "En la nueva conversación no lo sabrá (salvo memorias guardadas). Esto demuestra que la «memoria» es el contexto que la app le envía en cada turno."],
      quiz: [
        { t: "om", p: "La ventana de contexto se mide en…", o: ["Tokens", "Minutos", "Megapíxeles", "Pesos"], c: 0, e: "Incluye entrada y salida." },
        { t: "om", p: "En un chat, el modelo «recuerda» la conversación porque…", o: ["La app le reenvía los mensajes anteriores en cada turno", "Tiene memoria permanente propia", "Lo graba en su cerebro", "No la recuerda nunca"], c: 0, e: "El modelo no guarda estado entre llamadas." },
        { t: "vf", p: "Más contexto siempre mejora la respuesta y no cuesta más.", c: false, e: "Cuesta más y puede diluir la atención." },
        { t: "om", p: "Si una conversación supera la ventana, normalmente…", o: ["Se recortan o resumen los mensajes antiguos", "El modelo se vuelve más inteligente", "Se borra internet", "Nada cambia"], c: 0, e: "Lo antiguo deja de verse." },
        { t: "om", p: "Una buena práctica para temas distintos es…", o: ["Abrir conversaciones separadas", "Usar siempre la misma conversación", "Escribir sin puntuación", "Pegar todos los documentos"], c: 0, e: "Mantiene el contexto limpio." }
      ],
      res: ["La ventana de contexto es lo que el modelo ve a la vez.", "Se mide en tokens e incluye la respuesta.", "El modelo no recuerda entre mensajes: la app reenvía la conversación.", "Más contexto cuesta más y puede diluir la atención.", "Separa temas, resume y pega solo lo relevante."]
    }
  ]
});
